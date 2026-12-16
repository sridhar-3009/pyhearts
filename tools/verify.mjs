// Checks the whole course with real Python:
//  - every exercise solution passes its checker, and the starter code does not
//  - every "predict" answer matches what Python really prints
//  - every runnable example runs (or fails, if marked error: true)
// Usage: node tools/verify.mjs [content-file-filter]
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import os from "node:os";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const filter = process.argv[2] || "";
const ctx = { console };
ctx.window = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ["js/harness.js", "js/course.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const files = fs.readdirSync(path.join(root, "content")).filter(f => f.endsWith(".js")).sort();
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, "content", f), "utf8"), ctx, { filename: f });
if (ctx.GYM === undefined) ctx.GYM = [];

const problems = [];
const jobs = [];
const ids = new Set();
const dup = (id, where) => { if (!id) problems.push(`${where}: missing id`); else if (ids.has(id)) problems.push(`duplicate id ${id}`); ids.add(id); };

for (const m of ctx.COURSE.modules) {
  if (filter && !m.id.includes(filter)) continue;
  dup(m.id, "module");
  for (const l of m.lessons) {
    dup(l.id, m.id);
    for (const k of ["title", "intro", "body", "simpler", "exercises", "recap"]) if (!l[k]) problems.push(`${l.id}: missing ${k}`);
    (l.body || []).forEach((b, i) => {
      const where = `${l.id} block ${i} (${b.t})`;
      if (b.t === "quiz") {
        if (!(b.answer >= 0 && b.answer < b.options.length)) problems.push(`${where}: bad answer index`);
        if (!b.explain) problems.push(`${where}: missing explain`);
      } else if (b.t === "predict") {
        jobs.push({ kind: "predict", where, code: b.code, answer: b.answer, inputs: b.inputs || [] });
      } else if (b.t === "code" && b.run) {
        jobs.push({ kind: "example", where, code: b.code, error: !!b.error, inputs: b.inputs || [] });
      } else if (b.t === "parsons") {
        if (!Array.isArray(b.lines) || b.lines.length < 3) problems.push(`${where}: parsons needs 3+ lines`);
        else if (new Set(b.lines).size !== b.lines.length) problems.push(`${where}: parsons lines must be unique`);
        else jobs.push(b.output !== undefined ? { kind: "predict", where, code: b.lines.join("\n"), answer: b.output, inputs: [] } : { kind: "example", where, code: b.lines.join("\n"), error: false, inputs: [] });
      } else if (!["text", "code", "analogy", "tip", "warn", "steps", "table", "fun", "mistake"].includes(b.t)) {
        problems.push(`${where}: unknown block type`);
      }
    });
    for (const e of l.exercises || []) {
      dup(e.id, l.id);
      for (const k of ["title", "prompt", "hints", "solution", "explain", "tests"]) if (!e[k]) problems.push(`${e.id}: missing ${k}`);
      jobs.push({ kind: "solution", where: e.id, code: e.solution, tests: e.tests, inputs: e.inputs || [] });
      jobs.push({ kind: "starter", where: e.id, code: e.starter || "", tests: e.tests, inputs: e.inputs || [] });
    }
  }
}
for (const d of ctx.DRILLS || []) {
  dup(d.id, "drill");
  for (const k of ["topic", "task", "solution", "tests", "hint"]) if (!d[k]) problems.push(`drill ${d.id}: missing ${k}`);
  const pre = d.setup ? d.setup + "\n" : "";
  jobs.push({ kind: "solution", where: "drill " + d.id, code: pre + d.solution, tests: d.tests, inputs: d.inputs || [] });
  jobs.push({ kind: "starter", where: "drill " + d.id, code: pre + (d.starter || ""), tests: d.tests, inputs: d.inputs || [] });
}
for (const g of ctx.GYM || []) {
  dup(g.id, "gym");
  if (g.options && !(g.answer >= 0 && g.answer < g.options.length)) problems.push(`gym ${g.id}: bad answer index`);
  if (g.code && g.output !== undefined) jobs.push({ kind: "predict", where: "gym " + g.id, code: g.code, answer: g.output, inputs: [] });
}

const checker = `
import sys, json, signal
exec(sys.argv[1])
def alarm(*a): raise TimeoutError("took over 5s")
signal.signal(signal.SIGALRM, alarm)
jobs = json.load(sys.stdin)
res = []
for j in jobs:
    signal.alarm(5)
    try:
        r = json.loads(__run__(j["code"], j.get("tests", ""), j["inputs"]))
    except TimeoutError as e:
        r = {"output": "", "error": {"type": "Timeout", "msg": str(e)}, "test": None}
    signal.alarm(0)
    res.append(r)
print(json.dumps(res))
`;
const r = spawnSync("python3", ["-I", "-c", checker, ctx.PY_HARNESS], { input: JSON.stringify(jobs), maxBuffer: 1 << 28, cwd: fs.mkdtempSync(path.join(os.tmpdir(), "pyhearts-")) });
if (r.status !== 0) { console.error(r.stderr.toString()); process.exit(2); }
const results = JSON.parse(r.stdout.toString());
const norm = s => s.split("\n").map(x => x.trimEnd()).join("\n").trim();
jobs.forEach((j, i) => {
  const out = results[i];
  const err = out.error ? `${out.error.type}: ${out.error.msg}` : null;
  if (j.kind === "solution") {
    if (err) problems.push(`${j.where}: SOLUTION errors -> ${err}`);
    else if (!out.test || !out.test.passed) problems.push(`${j.where}: SOLUTION fails -> ${out.test && out.test.message}`);
  } else if (j.kind === "starter") {
    if (!err && out.test && out.test.passed) problems.push(`${j.where}: starter code already passes`);
  } else if (j.kind === "predict") {
    if (err) problems.push(`${j.where}: predict code errors -> ${err}`);
    else if (norm(out.output) !== norm(j.answer)) problems.push(`${j.where}: predict answer ${JSON.stringify(j.answer)} but Python prints ${JSON.stringify(out.output)}`);
  } else if (j.kind === "example") {
    if (j.error && !err) problems.push(`${j.where}: marked error:true but runs fine`);
    if (!j.error && err) problems.push(`${j.where}: example errors -> ${err}`);
  }
});

const nMods = ctx.COURSE.modules.length;
const nLessons = ctx.COURSE.modules.reduce((a, m) => a + m.lessons.length, 0);
const nEx = jobs.filter(j => j.kind === "solution").length;
console.log(`${nMods} modules, ${nLessons} lessons, ${nEx - (ctx.DRILLS || []).length} exercises, ${(ctx.DRILLS || []).length} drills, ${(ctx.GYM || []).length} gym puzzles, ${jobs.length} checks run`);
if (problems.length) { console.log(`\n${problems.length} problem(s):`); problems.forEach(p => console.log(" - " + p)); process.exit(1); }
console.log("All good ✔");
