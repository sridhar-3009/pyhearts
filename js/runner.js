// Runs Python in a Web Worker using Pyodide (Python compiled for the browser).
// A worker keeps the page responsive, and lets us stop runaway loops.
(function () {
  const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  const TIMEOUT_MS = 10000;

  const workerSource = `
    importScripts("${PYODIDE_URL}pyodide.js");
    let py = null;
    const ready = (async () => {
      py = await loadPyodide({ indexURL: "${PYODIDE_URL}" });
      postMessage({ type: "ready" });
    })().catch(e => postMessage({ type: "fatal", message: String(e) }));
    self.onmessage = async (e) => {
      const msg = e.data;
      if (msg.type === "init") {
        await ready;
        py.runPython(msg.harness);
        self.__run = py.globals.get("__run__");
        return;
      }
      if (msg.type === "run") {
        await ready;
        try {
          const json = self.__run(msg.code, msg.tests || "", py.toPy(msg.inputs || []));
          postMessage({ type: "result", id: msg.id, result: JSON.parse(json) });
        } catch (err) {
          postMessage({ type: "result", id: msg.id, result: { output: "", error: { type: "InternalError", msg: String(err), line: null }, test: null } });
        }
      }
    };
  `;

  let worker = null;
  let readyPromise = null;
  let pending = null; // { id, resolve, timer }
  let nextId = 1;
  const listeners = new Set();
  let status = "idle";

  function setStatus(s) { status = s; listeners.forEach(fn => fn(s)); }

  function start() {
    const blob = new Blob([workerSource], { type: "text/javascript" });
    worker = new Worker(URL.createObjectURL(blob));
    setStatus("loading");
    readyPromise = new Promise((resolve, reject) => {
      worker.onmessage = (e) => {
        const m = e.data;
        if (m.type === "ready") {
          worker.postMessage({ type: "init", harness: window.PY_HARNESS });
          setStatus("ready");
          resolve();
        } else if (m.type === "fatal") {
          setStatus("error");
          reject(new Error(m.message));
        } else if (m.type === "result" && pending && pending.id === m.id) {
          clearTimeout(pending.timer);
          const p = pending; pending = null;
          setStatus("ready");
          p.resolve(m.result);
        }
      };
      worker.onerror = (e) => { setStatus("error"); reject(e); };
    });
    return readyPromise;
  }

  function restart() {
    if (worker) worker.terminate();
    worker = null;
    return start();
  }

  async function run(code, { tests = "", inputs = [] } = {}) {
    if (!worker) start();
    try { await readyPromise; } catch (e) {
      return { output: "", error: { type: "LoadError", msg: "Python could not load. Check the internet connection, then refresh the page.", line: null }, test: null };
    }
    if (pending) return { output: "", error: { type: "Busy", msg: "Still running the previous code.", line: null }, test: null };
    const id = nextId++;
    setStatus("running");
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        pending = null;
        restart();
        resolve({ output: "", error: { type: "Timeout", msg: "Your code ran for more than 10 seconds, so I stopped it.", line: null }, test: null });
      }, TIMEOUT_MS);
      pending = { id, resolve, timer };
      worker.postMessage({ type: "run", id, code, tests, inputs });
    });
  }

  window.PyRunner = {
    warmUp() { if (!worker) start(); },
    run,
    onStatus(fn) { listeners.add(fn); fn(status); return () => listeners.delete(fn); },
    get status() { return status; },
  };
})();
