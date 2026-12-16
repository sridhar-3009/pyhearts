// A small code editor: a transparent textarea over a syntax-highlighted <pre>.
// Tab = 4 spaces, Enter keeps indentation (and adds 4 after ':'), Shift+Tab dedents,
// Ctrl/Cmd+Enter runs, Ctrl/Cmd+/ toggles comments.
(function () {
  const KW = new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
  const BI = new Set("print input len range int float str bool list dict set tuple type sum min max abs round sorted reversed enumerate zip map filter any all open isinstance super object Exception ValueError TypeError KeyError IndexError ZeroDivisionError self".split(" "));

  function esc(s) { return s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])); }

  function highlight(code) {
    const re = /("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|[rRbBfF]{0,2}"(?:\\.|[^"\\\n])*"?|[rRbBfF]{0,2}'(?:\\.|[^'\\\n])*'?)|(#[^\n]*)|(\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\b)|(@\w+)|([A-Za-z_]\w*)|([^\sA-Za-z_\d"'#]+)|(\s+)/g;
    let out = "", m, prevWord = "";
    while ((m = re.exec(code))) {
      const [t, str, com, num, deco, word, op] = m;
      if (str) out += `<span class="t-str">${esc(str)}</span>`;
      else if (com) out += `<span class="t-com">${esc(com)}</span>`;
      else if (num) out += `<span class="t-num">${esc(num)}</span>`;
      else if (deco) out += `<span class="t-deco">${esc(deco)}</span>`;
      else if (word) {
        if (KW.has(word)) out += `<span class="t-kw">${word}</span>`;
        else if (prevWord === "def" || prevWord === "class") out += `<span class="t-fn">${word}</span>`;
        else if (BI.has(word)) out += `<span class="t-bi">${word}</span>`;
        else out += esc(word);
        prevWord = word;
        continue;
      } else if (op) out += `<span class="t-op">${esc(op)}</span>`;
      else out += esc(t);
      if (!/^\s+$/.test(t)) prevWord = "";
    }
    return out;
  }

  function create(host, { value = "", onRun, onChange, minLines = 6, autoPair = true } = {}) {
    host.classList.add("ed");
    host.innerHTML = `<div class="ed-gutter" aria-hidden="true"></div><div class="ed-body"><pre class="ed-hl" aria-hidden="true"></pre><textarea class="ed-ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Code editor"></textarea></div>`;
    const ta = host.querySelector(".ed-ta");
    const hl = host.querySelector(".ed-hl");
    const gut = host.querySelector(".ed-gutter");
    ta.value = value;

    function render() {
      hl.innerHTML = highlight(ta.value) + "\n";
      const n = Math.max(ta.value.split("\n").length, minLines);
      gut.innerHTML = Array.from({ length: n }, (_, i) => `<div>${i + 1}</div>`).join("");
      ta.style.height = "0px";
      ta.style.height = Math.max(ta.scrollHeight, minLines * 22 + 24) + "px";
    }
    function edit(start, end, text, selStart, selEnd) {
      ta.setSelectionRange(start, end);
      // execCommand keeps the browser's undo history working.
      if (!document.execCommand("insertText", false, text)) {
        ta.setRangeText(text, start, end, "end");
      }
      if (selStart != null) ta.setSelectionRange(selStart, selEnd ?? selStart);
      render(); onChange && onChange(ta.value);
    }
    function lineBounds(pos) {
      const s = ta.value.lastIndexOf("\n", pos - 1) + 1;
      let e = ta.value.indexOf("\n", pos); if (e < 0) e = ta.value.length;
      return [s, e];
    }

    ta.addEventListener("input", () => { render(); onChange && onChange(ta.value); });
    ta.addEventListener("keydown", (e) => {
      const v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") { e.preventDefault(); onRun && onRun(); return; }
      if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        e.preventDefault();
        const [ls] = lineBounds(s); const [, le] = lineBounds(en);
        const lines = v.slice(ls, le).split("\n");
        const allC = lines.every(l => /^\s*#/.test(l) || !l.trim());
        const next = lines.map(l => !l.trim() ? l : allC ? l.replace(/^(\s*)# ?/, "$1") : l.replace(/^(\s*)/, "$1# ")).join("\n");
        edit(ls, le, next, ls, ls + next.length);
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        if (s !== en && v.slice(s, en).includes("\n") || e.shiftKey) {
          const [ls] = lineBounds(s); const [, le] = lineBounds(en);
          const lines = v.slice(ls, le).split("\n");
          const next = lines.map(l => e.shiftKey ? l.replace(/^ {1,4}/, "") : "    " + l).join("\n");
          edit(ls, le, next, ls, ls + next.length);
        } else {
          edit(s, en, "    ");
        }
        return;
      }
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const [ls] = lineBounds(s);
        const line = v.slice(ls, s);
        let indent = line.match(/^\s*/)[0];
        if (/:\s*(#.*)?$/.test(line)) indent += "    ";
        else if (/^\s*(return|break|continue|pass|raise)\b/.test(line)) indent = indent.slice(0, Math.max(0, indent.length - 4));
        edit(s, en, "\n" + indent);
        return;
      }
      if (e.key === "Backspace" && s === en && s > 0) {
        const [ls] = lineBounds(s);
        const before = v.slice(ls, s);
        if (before.length && /^ +$/.test(before)) {
          e.preventDefault();
          const remove = before.length % 4 || 4;
          edit(s - remove, s, "");
        }
      }
      const pairs = { "(": ")", "[": "]", "{": "}" };
      if (autoPair && pairs[e.key] && s === en) { e.preventDefault(); edit(s, en, e.key + pairs[e.key], s + 1); return; }
      if (autoPair && [")", "]", "}"].includes(e.key) && s === en && v[s] === e.key) { e.preventDefault(); ta.setSelectionRange(s + 1, s + 1); }
    });

    render();
    return {
      get value() { return ta.value; },
      set value(x) { ta.value = x; render(); },
      focus() { ta.focus(); },
      // Insert a template at the cursor. "|" marks where the cursor goes;
      // new lines inside the template keep the current line's indentation.
      insert(tpl) {
        const v = ta.value, st = ta.selectionStart, en = ta.selectionEnd;
        const [ls] = lineBounds(st);
        const indent = v.slice(ls, st).match(/^\s*/)[0];
        const onBlank = !v.slice(ls, st).trim();
        let text = tpl.replace(/\n/g, "\n" + (onBlank ? v.slice(ls, st) : indent));
        const sel = v.slice(st, en);
        let caret = text.indexOf("|");
        text = text.replace("|", sel);
        if (caret < 0) caret = text.length;
        ta.focus();
        edit(st, en, text, st + caret, st + caret + sel.length);
      },
      el: host,
    };
  }

  window.Editor = { create, highlight };
})();
