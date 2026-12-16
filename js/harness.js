// The Python side of the code runner.
// Used in two places: inside the browser (Pyodide web worker) and by
// tools/verify.mjs, which checks every exercise solution with real Python.
// Keep it plain standard-library Python.
(function (root) {
  root.PY_HARNESS = String.raw`
import sys, io, builtins, json, traceback

class _Out(io.StringIO):
    LIMIT = 200_000
    def write(self, s):
        if self.tell() > self.LIMIT:
            raise RuntimeError("Too much output (over 200,000 characters). Is a loop printing forever?")
        return super().write(s)

def _fmt_error(ex, fname="<your code>"):
    info = {"type": type(ex).__name__, "msg": str(ex), "line": None, "text": None}
    if isinstance(ex, SyntaxError) and ex.filename == fname:
        info["line"] = ex.lineno
        info["text"] = (ex.text or "").rstrip("\n")
        info["msg"] = ex.msg
    else:
        for fr in traceback.extract_tb(ex.__traceback__):
            if fr.filename == fname:
                info["line"] = fr.lineno
                info["text"] = fr.line
    return info

def _exec_user(src, inputs, g=None):
    out = _Out()
    queue = [str(x) for x in (inputs or [])]
    def fake_input(prompt=""):
        out.write(str(prompt))
        if not queue:
            raise EOFError("input() was called, but there are no inputs left. Type inputs in the 'Inputs' box under the editor, one per line.")
        v = queue.pop(0)
        out.write(v + "\n")
        return v
    if g is None:
        g = {"__name__": "__main__"}
    old_out, old_in = sys.stdout, builtins.input
    sys.stdout = out
    builtins.input = fake_input
    err = None
    try:
        exec(compile(src, "<your code>", "exec"), g)
    except SystemExit:
        pass
    except BaseException as ex:
        err = _fmt_error(ex)
    finally:
        sys.stdout = old_out
        builtins.input = old_in
    return g, out.getvalue(), err

def __run__(src, tests, inputs):
    g, output, err = _exec_user(src, inputs)
    result = {"output": output, "error": err, "test": None}
    if tests and err is None:
        def _run_with(new_inputs):
            # Re-run the learner's whole program with different inputs; returns its output.
            _, o, e = _exec_user(src, new_inputs)
            if e:
                raise AssertionError("With inputs " + repr(list(new_inputs)) + " your code raised " + e["type"] + ": " + e["msg"])
            return o
        def _capture(fn, *a, **k):
            # Call a function and return (return_value, printed_text).
            buf = _Out(); old = sys.stdout; sys.stdout = buf
            try:
                r = fn(*a, **k)
            finally:
                sys.stdout = old
            return r, buf.getvalue()
        tg = dict(g)
        tg.update({"_output": output, "_src": src, "_run_with": _run_with, "_capture": _capture, "_inputs": list(inputs or [])})
        old_out = sys.stdout
        sys.stdout = _Out()
        try:
            exec(compile(tests, "<checker>", "exec"), tg)
            result["test"] = {"passed": True}
        except AssertionError as ex:
            result["test"] = {"passed": False, "message": str(ex) or "Not quite yet. Compare your output with what the task asks for."}
        except BaseException as ex:
            info = _fmt_error(ex)
            result["test"] = {"passed": False, "message": "While checking, your code raised " + info["type"] + ": " + info["msg"]}
        finally:
            sys.stdout = old_out
    return json.dumps(result)
`;
})(typeof window !== "undefined" ? window : globalThis);
