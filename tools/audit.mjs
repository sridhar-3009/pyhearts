// Content quality audit: explanation depth, broken HTML, missing pieces.
// Usage: node tools/audit.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/course.js"), "utf8"), ctx);
for (const f of fs.readdirSync(path.join(root, "content")).filter(f => f.endsWith(".js")).sort()) {
  if (f.startsWith("gym2")) ctx.GYM = ctx.GYM || [];
  vm.runInContext(fs.readFileSync(path.join(root, "content", f), "utf8"), ctx);
}
const txt = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&\w+;/g, " ").replace(/\s+/g, " ").trim();
const words = (h) => txt(h).split(" ").filter(Boolean).length;
const issues = [];
const VOID = new Set(["br", "hr", "img", "input", "wbr"]);
function html(where, h) {
  const stack = [];
  for (const m of String(h || "").matchAll(/<\/?([a-zA-Z0-9]+)[^>]*?>/g)) {
    const tag = m[1].toLowerCase(); if (VOID.has(tag)) continue;
    if (m[0].startsWith("</")) { if (stack.pop() !== tag) { issues.push(`${where}: HTML tag mismatch near ${m[0]}`); return; } }
    else if (!m[0].endsWith("/>")) stack.push(tag);
  }
  if (stack.length) issues.push(`${where}: unclosed <${stack.join(">, <")}>`);
  if (/\bundefined\b|\bTODO\b|lorem/i.test(txt(h))) issues.push(`${where}: placeholder text`);
}
const stats = [];
for (const m of ctx.COURSE.modules) for (const l of m.lessons) {
  const b = l.body || [];
  const textWords = b.filter(x => ["text", "analogy", "tip", "warn", "steps", "fun", "mistake"].includes(x.t)).reduce((a, x) => a + words(x.html || (x.items || []).join(" ")), 0);
  const kinds = new Set(b.map(x => x.t));
  stats.push([l.id, textWords]);
  if (textWords < 300) issues.push(`${l.id}: thin explanation (${textWords} words of teaching text)`);
  if (!kinds.has("analogy")) issues.push(`${l.id}: no analogy`);
  if (!kinds.has("fun")) issues.push(`${l.id}: no 'In real life' block`);
  if (!kinds.has("mistake")) issues.push(`${l.id}: no 'Common mistake' block`);
  if (!kinds.has("predict")) issues.push(`${l.id}: no predict`);
  if (!kinds.has("quiz")) issues.push(`${l.id}: no quiz`);
  if (!kinds.has("code")) issues.push(`${l.id}: no code example`);
  if (words(l.simpler) < 40) issues.push(`${l.id}: short 'simpler' (${words(l.simpler)} words)`);
  if ((l.recap || []).length < 2) issues.push(`${l.id}: short recap`);
  b.forEach((x, i) => { html(`${l.id} block ${i}`, x.html || x.q || x.explain || (x.items || []).join("")); if (x.t === "quiz" || x.t === "predict") { if (words(x.explain) < 8) issues.push(`${l.id} block ${i}: quiz/predict explanation too short`); html(`${l.id} block ${i} explain`, x.explain); } });
  html(`${l.id} simpler`, l.simpler);
  for (const e of l.exercises) {
    html(`${e.id} prompt`, e.prompt); html(`${e.id} explain`, e.explain); (e.hints || []).forEach((h, j) => html(`${e.id} hint ${j}`, h));
    if ((e.hints || []).length < 2) issues.push(`${e.id}: fewer than 2 hints`);
    if (words(e.explain) < 20) issues.push(`${e.id}: short solution explanation (${words(e.explain)} words)`);
    if (words(e.prompt) < 12) issues.push(`${e.id}: short prompt`);
  }
}
for (const g of ctx.GYM || []) { html(`gym ${g.id}`, g.q); html(`gym ${g.id} explain`, g.explain); if (words(g.explain) < 12) issues.push(`gym ${g.id}: short explanation`); }
for (const d of ctx.DRILLS || []) { html(`drill ${d.id}`, d.task); html(`drill ${d.id} hint`, d.hint); if (words(d.explain) < 6) issues.push(`drill ${d.id}: short explain`); }
stats.sort((a, b) => a[1] - b[1]);
console.log("Thinnest lessons:", stats.slice(0, 8).map(s => s.join("=")).join(", "));
console.log("Median teaching words per lesson:", stats[Math.floor(stats.length / 2)][1]);
console.log(issues.length ? `${issues.length} issue(s):\n - ` + issues.join("\n - ") : "No issues ✔");
