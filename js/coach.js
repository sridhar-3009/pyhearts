// "Build it with me": turns a solution into small plain-English steps,
// so a learner who knows the idea but freezes at the keyboard can write it
// one line at a time.
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const C = (s) => `<code>${esc(s.trim())}</code>`;

  // Join physical lines into logical statements (open brackets / triple quotes).
  function statements(src) {
    const out = [];
    let buf = null, depth = 0, inTriple = false;
    for (const raw of src.replace(/\r/g, "").split("\n")) {
      const line = raw.replace(/\s+$/, "");
      if (buf === null) {
        if (!line.trim()) continue;
        buf = { text: line, indent: line.match(/^ */)[0].length };
      } else buf.text += "\n" + line;
      // track brackets and triple quotes, ignoring strings and comments roughly
      let i = 0;
      const t = line;
      while (i < t.length) {
        if (inTriple) { const j = t.indexOf(inTriple, i); if (j < 0) { i = t.length; break; } inTriple = false; i = j + 3; continue; }
        const ch = t[i];
        if ((ch === '"' || ch === "'") && t.slice(i, i + 3) === ch.repeat(3)) { inTriple = ch.repeat(3); i += 3; continue; }
        if (ch === '"' || ch === "'") { const j = t.indexOf(ch, i + 1); i = j < 0 ? t.length : j + 1; continue; }
        if (ch === "#") break;
        if ("([{".includes(ch)) depth++;
        if (")]}".includes(ch)) depth--;
        i++;
      }
      if (depth <= 0 && !inTriple) { out.push(buf); buf = null; depth = 0; }
    }
    if (buf) out.push(buf);
    return out;
  }

  function describeRange(args) {
    const a = splitArgs(args);
    if (a.length === 1) return `the numbers from 0 up to (but not including) ${C(a[0])}`;
    if (a.length === 2) return `the numbers from ${C(a[0])} up to (but not including) ${C(a[1])}`;
    return `the numbers from ${C(a[0])} towards ${C(a[1])}, stepping by ${C(a[2])}`;
  }
  function splitArgs(s) {
    const out = []; let d = 0, cur = "", q = null;
    for (const ch of s) {
      if (q) { cur += ch; if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if ("([{".includes(ch)) d++;
      if (")]}".includes(ch)) d--;
      if (ch === "," && d === 0) { out.push(cur.trim()); cur = ""; continue; }
      cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  const METHODS = {
    append: (o, a) => `Add ${C(a)} to the end of the list <b>${esc(o)}</b>.`,
    pop: (o, a) => a ? `Remove the item at position ${C(a)} from <b>${esc(o)}</b>.` : `Remove the last item from <b>${esc(o)}</b>.`,
    insert: (o, a) => { const p = splitArgs(a); return `Insert ${C(p[1] || "")} into <b>${esc(o)}</b> at position ${C(p[0] || "")}.`; },
    remove: (o, a) => `Remove the value ${C(a)} from <b>${esc(o)}</b>.`,
    add: (o, a) => `Add ${C(a)} to the set <b>${esc(o)}</b>.`,
    sort: (o, a) => `Sort <b>${esc(o)}</b> in place${a ? ` using ${C(a)}` : ""}.`,
    reverse: (o) => `Reverse <b>${esc(o)}</b> in place.`,
    extend: (o, a) => `Add every item of ${C(a)} to the end of <b>${esc(o)}</b>.`,
    update: (o, a) => `Update <b>${esc(o)}</b> with ${C(a)}.`,
    write: (o, a) => `Write ${C(a)} into the file <b>${esc(o)}</b>.`,
    appendleft: (o, a) => `Add ${C(a)} to the front of <b>${esc(o)}</b>.`,
    popleft: (o) => `Take the item off the front of <b>${esc(o)}</b>.`,
  };

  function describe(stmt, known) {
    const s = stmt.text.trim();
    let m;
    if (/^("""|''')/.test(s)) return null; // docstring
    if (s.startsWith("#")) return null;
    if ((m = s.match(/^def\s+(\w+)\s*\((.*)\)\s*(->\s*[^:]+)?:$/s))) {
      const ps = splitArgs(m[2]).filter(p => p !== "self");
      return `Start a function called <b>${esc(m[1])}</b> that takes ${ps.length ? ps.map(p => C(p)).join(", ") : "no inputs"}. The line ends with a colon <code>:</code>.`;
    }
    if ((m = s.match(/^class\s+(\w+)\s*(\((.*)\))?:$/))) return `Create a class called <b>${esc(m[1])}</b>${m[3] ? ` that builds on ${C(m[3])}` : ""}. End the line with <code>:</code>.`;
    if ((m = s.match(/^for\s+(.+?)\s+in\s+(.+):$/s))) {
      const v = m[1], it = m[2].trim();
      let r;
      if ((r = it.match(/^range\((.*)\)$/s))) return `Start a loop where ${C(v)} goes through ${describeRange(r[1])}. End with <code>:</code>.`;
      if ((r = it.match(/^enumerate\((.*)\)$/s))) return `Loop over ${C(splitArgs(r[1])[0])} with <code>enumerate</code>, so you get the position and the item each time (${C(v)}).`;
      if ((r = it.match(/^zip\((.*)\)$/s))) return `Loop over ${splitArgs(r[1]).map(C).join(" and ")} side by side with <code>zip</code>, naming the pair ${C(v)}.`;
      if ((r = it.match(/^(\w+)\.items\(\)$/))) return `Loop over every key and value in the dictionary <b>${esc(r[1])}</b>, calling them ${C(v)}.`;
      return `Loop over each item in ${C(it)}, calling it ${C(v)}. End with <code>:</code>.`;
    }
    if ((m = s.match(/^while\s+(.+):$/s))) return m[1].trim() === "True" ? `Start a loop that repeats forever (until a <code>break</code> or <code>return</code>).` : `Keep repeating while ${C(m[1])} is true. End with <code>:</code>.`;
    if ((m = s.match(/^(if|elif)\s+(.+?):\s+(\S.*)$/s)) && !/:$/.test(s)) { const inner = describe({ text: m[3] }, known); return `${m[1] === "if" ? "Check if" : "Otherwise, check if"} ${C(m[2])}, and on the same line after the colon: ${inner ? inner.charAt(0).toLowerCase() + inner.slice(1) : C(m[3])}`; }
    if ((m = s.match(/^if\s+(.+):$/s))) return `Check if ${C(m[1])}. End with <code>:</code>.`;
    if ((m = s.match(/^elif\s+(.+):$/s))) return `Otherwise, check if ${C(m[1])}.`;
    if (s === "else:") return `Otherwise (when nothing above was true): write <code>else:</code>`;
    if (s === "try:") return `Start a <code>try:</code> block for code that might fail.`;
    if ((m = s.match(/^except\s*(.*?)(\s+as\s+(\w+))?:$/))) return m[1] ? `If a ${C(m[1])} happens, handle it here${m[3] ? ` (call the error ${C(m[3])})` : ""}.` : `If any error happens, handle it here.`;
    if (s === "finally:") return `Add a <code>finally:</code> block that runs no matter what.`;
    if ((m = s.match(/^with\s+(.+)\s+as\s+(\w+):$/))) return `Open ${C(m[1])} with <code>with</code>, calling it ${C(m[2])}.`;
    if ((m = s.match(/^return\s*(.*)$/s))) return m[1] ? `Give back (return) ${C(m[1])}.` : `Stop the function here with <code>return</code>.`;
    if ((m = s.match(/^yield\s+(.*)$/s))) return `Hand out ${C(m[1])} with <code>yield</code>, then pause until the next value is needed.`;
    if (s === "break") return `Stop the loop right now with <code>break</code>.`;
    if (s === "continue") return `Skip to the next round of the loop with <code>continue</code>.`;
    if (s === "pass") return `Write <code>pass</code> (it means "do nothing").`;
    if ((m = s.match(/^raise\s+(.*)$/s))) return `Raise an error: ${C(m[1])}.`;
    if ((m = s.match(/^import\s+(.*)$/))) return `Import ${C(m[1])} so you can use it.`;
    if ((m = s.match(/^from\s+(\S+)\s+import\s+(.*)$/))) return `From the module ${C(m[1])}, import ${C(m[2])}.`;
    if ((m = s.match(/^@(.*)$/))) return `Decorate the function below with ${C("@" + m[1])}.`;
    if ((m = s.match(/^(global|nonlocal)\s+(.*)$/))) return `Say you mean the outer variable ${C(m[2])} with <code>${m[1]}</code>.`;
    if ((m = s.match(/^assert\s+(.*)$/s))) return `Check that ${C(m[1])} with <code>assert</code>.`;
    if ((m = s.match(/^print\((.*)\)$/s))) return m[1].trim() ? `Print ${C(m[1])}.` : `Print an empty line with <code>print()</code>.`;
    if ((m = s.match(/^([\w.\[\]"' ]+?)\s*([+\-*/%]|\/\/)=\s*(.+)$/s))) {
      const op = { "+": "Add", "-": "Subtract", "*": "Multiply", "/": "Divide", "//": "Floor-divide", "%": "Take the remainder of" }[m[2]];
      return m[2] === "+" ? `Add ${C(m[3])} to ${C(m[1])} (use <code>+=</code>).` : m[2] === "-" ? `Subtract ${C(m[3])} from ${C(m[1])} (use <code>-=</code>).` : `${op} ${C(m[1])} by ${C(m[3])} (use <code>${m[2]}=</code>).`;
    }
    if ((m = s.match(/^del\s+(.+)$/))) return `Delete ${C(m[1])} with <code>del</code>.`;
    if ((m = s.match(/^(\w+)\s*:\s*([\w\[\], .|]+?)(\s*=\s*(.+))?$/s)) && !/^(else|try|finally)$/.test(m[1])) return `Declare a field <b>${esc(m[1])}</b> of type ${C(m[2])}${m[4] ? `, with default ${C(m[4])}` : ""}.`;
    if ((m = s.match(/^([\w.]+)\.(\w+)\s*=\s*(?!=)(.+)$/s)) && m[1] !== "self") return `Set the <code>${esc(m[2])}</code> attribute of ${C(m[1])} to ${C(m[3])}.`;
    if ((m = s.match(/^([\w.]+)\[(.+)\]\s*=\s*(?!=)(.+)$/s)) && !/^self$/.test(m[1])) return `Store ${C(m[3])} in ${C(m[1])} at ${C(m[2])}.`;
    if ((m = s.match(/^(\w+)\[(.+)\]\s*=\s*(.+)$/s)) && !s.includes("==")) return `Store ${C(m[3])} in <b>${esc(m[1])}</b> at ${C(m[2])}.`;
    if ((m = s.match(/^self\.(\w+)\s*=\s*(.+)$/s))) return `Save ${C(m[2])} on the object as <code>self.${esc(m[1])}</code>.`;
    if ((m = s.match(/^([\w, *]+?)\s*=\s*(?!=)(.+)$/s))) {
      const names = m[1].split(",").map(x => x.trim()).filter(Boolean);
      const val = m[2].trim();
      if (names.length > 1) return `Set ${names.map(n => `<b>${esc(n)}</b>`).join(" and ")} at the same time to ${C(val)}.`;
      const n = names[0];
      const what = val === "[]" ? "an empty list" : val === "{}" ? "an empty dictionary" : val === "set()" ? "an empty set" : val === "0" ? "0" : val === '""' || val === "''" ? "empty text" : null;
      if (known.has(n)) return `Update <b>${esc(n)}</b> to ${what ? what : C(val)}.`;
      known.add(n);
      return `Make a variable called <b>${esc(n)}</b> and set it to ${what ? what : C(val)}.`;
    }
    if ((m = s.match(/^(\w+)\.(\w+)\((.*)\)$/s)) && METHODS[m[2]]) return METHODS[m[2]](m[1], m[3].trim());
    if ((m = s.match(/^([\w.\[\]"']+)\.(\w+)\((.*)\)$/s))) return METHODS[m[2]] ? METHODS[m[2]](m[1], m[3].trim()) : `Call the method ${C("." + m[2] + "()")} on ${C(m[1])}${m[3].trim() ? ` with ${C(m[3])}` : ""}.`;
    if ((m = s.match(/^(\w+)\((.*)\)$/s))) return `Call ${C(m[1] + "()")}${m[2].trim() ? ` with ${C(m[2])}` : ""}.`;
    return `Write this line: it starts with ${C(s.split(/\s|\(/)[0])}.`;
  }

  // Returns [{ html, code, indent, inStarter, where }]
  function steps(solution, starter) {
    const st = new Set((starter || "").split("\n").map(x => x.trim()).filter(x => x && !x.startsWith("#")));
    const known = new Set();
    const stm = statements(solution);
    const res = [];
    let prevIndent = 0, prevOpener = "";
    stm.forEach(x => {
      const html = describe(x, known);
      if (!html) return;
      let where = "";
      if (x.indent > prevIndent) where = `This goes <b>inside</b> the ${prevOpener || "block"} above: indent it by one Tab.`;
      else if (x.indent < prevIndent) where = `This line steps <b>out</b> of the block: ${x.indent === 0 ? "no indent at all" : "line it up with the " + (x.indent / 4 === 1 ? "first" : "outer") + " level"}.`;
      res.push({ html, code: x.text.split("\n").map(l => l.slice(Math.min(x.indent, (l.match(/^ */)[0] || "").length))).join("\n"), indent: x.indent, inStarter: st.has(x.text.trim()), where });
      prevIndent = x.indent;
      const t = x.text.trim();
      prevOpener = t.startsWith("def ") ? "function" : t.startsWith("for ") || t.startsWith("while ") ? "loop" : t.startsWith("if ") || t.startsWith("elif ") || t === "else:" ? "if-block" : t.startsWith("class ") ? "class" : "block";
    });
    return res;
  }

  window.Coach = { steps, statements, describe };
})();
