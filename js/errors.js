// Turns Python error messages into a calm, plain-English explanation.
(function () {
  const E = {
    SyntaxError: {
      what: "Python couldn't read this line. It's like a sentence with a missing full stop: the grammar is off.",
      fix: ["Check for a missing <code>:</code> at the end of <code>if</code>, <code>for</code>, <code>while</code>, <code>def</code> or <code>class</code> lines.",
            "Check that every <code>(</code>, <code>[</code>, <code>{</code> and quote mark has a partner that closes it.",
            "Use <code>==</code> to compare and <code>=</code> to store a value."]
    },
    IndentationError: {
      what: "The spaces at the start of a line are off. Python uses indentation (the spaces at the start) to know which lines belong together.",
      fix: ["After a line ending in <code>:</code>, the next line must be indented by 4 spaces (press Tab).",
            "Lines in the same block must start at exactly the same column.",
            "Delete stray spaces at the start of lines that shouldn't be indented."]
    },
    TabError: { what: "Tabs and spaces are mixed in the indentation.", fix: ["Re-indent the block with the Tab key in this editor; it always inserts 4 spaces."] },
    NameError: {
      what: "Python found a name it doesn't know. Either it was never created, or it's spelled differently somewhere.",
      fix: ["Check the spelling and capital letters: <code>Name</code> and <code>name</code> are different.",
            "Make sure the variable gets a value <em>before</em> the line that uses it.",
            "Text needs quotes: <code>print(hello)</code> looks for a variable; <code>print(\"hello\")</code> prints the word."]
    },
    TypeError: {
      what: "Two things that don't fit together were combined, like adding a word to a number.",
      fix: ["Convert first: <code>int(\"5\")</code> turns text into a number and <code>str(5)</code> turns a number into text.",
            "<code>input()</code> always gives text. Wrap it in <code>int(...)</code> if you need a number.",
            "If it says something about 'arguments', check that you passed the right number of values to the function."]
    },
    ValueError: {
      what: "The type was right, but the value didn't make sense. For example, <code>int(\"hello\")</code>: it's text, but not text that looks like a number.",
      fix: ["Print the value just before this line to see what it actually is.", "Check for extra spaces or letters in the text you're converting."]
    },
    IndexError: {
      what: "You asked for a position that doesn't exist. A list of 3 items has positions 0, 1 and 2, so position 3 is outside it.",
      fix: ["Positions start at 0, so the last one is <code>len(x) - 1</code>.", "Check the range of your loop: <code>range(len(x))</code> stops at the right place."]
    },
    KeyError: {
      what: "That key isn't in the dictionary.",
      fix: ["Check spelling and capitals of the key.", "Use <code>d.get(key)</code> to get <code>None</code> instead of an error, or check with <code>if key in d:</code> first."]
    },
    ZeroDivisionError: { what: "Something was divided by zero, which has no answer in maths.", fix: ["Check with an <code>if</code> that the bottom number isn't 0 before dividing."] },
    AttributeError: {
      what: "That kind of value doesn't have the method or property you asked for, e.g. calling <code>.append()</code> on text.",
      fix: ["Check what type the value really is: <code>print(type(x))</code>.", "Check the spelling of the method name."]
    },
    RecursionError: { what: "A function kept calling itself and never stopped.", fix: ["Make sure your recursive function has a base case that returns without calling itself.", "Make sure each call moves closer to that base case."] },
    EOFError: { what: "Your code asked for input, but there was nothing left to read.", fix: ["Type values into the <b>Inputs</b> box under the editor, one per line."] },
    Timeout: { what: "The code ran for too long, so it was stopped. This is almost always a loop that never ends.", fix: ["In a <code>while</code> loop, make sure something inside the loop changes the condition so it eventually becomes False.", "Add a <code>print()</code> inside the loop to watch what's happening."] },
    UnboundLocalError: { what: "Inside a function you used a variable before giving it a value in that function.", fix: ["Give the variable a value inside the function first, or pass it in as a parameter."] },
    ModuleNotFoundError: { what: "Python couldn't find that module.", fix: ["Check the spelling. In this site only Python's built-in modules (math, random, collections, ...) are available."] },
    AssertionError: { what: "An <code>assert</code> check failed: something you said should be True was False.", fix: ["Print the values in the assert to see what they really are."] },
    RuntimeError: { what: "Something went wrong while the code was running.", fix: ["Read the message closely; it usually names the problem."] },
    LoadError: { what: "Python couldn't load in the browser.", fix: ["Python is downloaded the first time (about 10 MB). Check the internet connection, then refresh."] },
  };

  function esc(s) { return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  function explain(err) {
    const info = E[err.type] || { what: "Something went wrong while running the code.", fix: ["Read the message, then look at the line it points to.", "Print values just before that line to see what's going on."] };
    const where = err.line ? `<div class="err-line">Line ${err.line}${err.text ? `: <code>${esc(err.text.trim())}</code>` : ""}</div>` : "";
    return `
      <div class="err-head"><span class="err-type">${esc(err.type)}</span> <span class="err-msg">${esc(err.msg)}</span></div>
      ${where}
      <div class="err-what"><b>What it means:</b> ${info.what}</div>
      <ul class="err-fix">${info.fix.map(f => `<li>${f}</li>`).join("")}</ul>`;
  }

  window.ErrorHelp = { explain, esc };
})();
