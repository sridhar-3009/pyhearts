COURSE.add({
  id: "m01",
  title: "Hello, Python",
  tagline: "What programming really is, and your very first programs.",
  lessons: [
    {
      id: "m01-l1",
      title: "What is programming?",
      minutes: 8,
      intro: "Before any code: what a program actually is, and why Python is a lovely first language.",
      body: [
        { t: "text", html: `<p>A <b>program</b> is a list of instructions for a computer. That's it. The computer reads them one by one, from top to bottom, and does exactly what each one says.</p>
<p>The catch: a computer is very fast but has <b>no common sense</b>. It never guesses what you meant. If you tell it something slightly wrong, it does the wrong thing perfectly, or stops and complains. Learning to code is mostly learning to give instructions that are <em>precise</em>.</p>` },
        { t: "analogy", html: `Think of a recipe written for a robot chef. "Add some salt" would confuse it: how much is <i>some</i>? "Add 5 grams of salt" works. Programming is writing recipes that clear.` },
        { t: "text", html: `<p><b>Python</b> is a programming language: a set of words and rules that both you and the computer understand. It's used by Google, Netflix, NASA, scientists, data analysts and AI researchers, and it's famous for being readable. Python code often looks almost like English.</p>
<p>Here is a complete Python program. Press <b>Run</b> to see what it does.</p>` },
        { t: "code", code: `print("Hello! I am learning Python.")`, run: true },
        { t: "text", html: `<p>You just ran a program! <code>print</code> is an instruction that means "show this on the screen". The text inside the quotes is what gets shown.</p>
<p>On this site every example has a <b>Run</b> button, and every lesson ends with exercises where you write code yourself and a checker tells you if it's right. Python runs right here in your browser, so there's nothing to install.</p>` },
        { t: "steps", title: "How to use this site", items: [
          "Read the lesson slowly. Run every example, then change it a little and run it again: that's how you learn.",
          "When you see <b>Predict the output</b>, guess first, then check. Guessing trains your logical brain more than reading does.",
          "If something feels confusing, press <b>Explain it another way</b> at the bottom of the lesson.",
          "In exercises, use the hints one by one. The solution unlocks after a few attempts, and it's explained line by line.",
          "Errors are normal. Every error shows a plain-English explanation underneath.",
        ]},
        { t: "quiz", q: "A computer program is best described as…", options: ["A clever machine that understands what you mean", "A precise list of instructions the computer follows in order", "A website", "Something only mathematicians can write"], answer: 1, explain: "Exactly. Computers follow instructions precisely and in order. They don't guess what you meant, which is why precision matters." },
      ],
      simpler: `<p>Imagine you're texting a friend who does <i>exactly</i> what you write, word for word, and nothing else. If you write "put the kettle on", they put the kettle on, but they won't switch it on unless you say so!</p>
<p>A program is that text message, and the computer is that very literal friend. Python is the language you write the message in. <code>print("hi")</code> means "show the word hi on the screen".</p>`,
      exercises: [
        {
          id: "m01-l1-e1",
          title: "Your first program",
          prompt: `<p>Write a program that prints exactly:</p><pre class="expected">Hello, world!</pre><p>Capital H, a comma, a space, and an exclamation mark.</p>`,
          starter: `# Write your code below this line\n`,
          hints: [
            "Use the print instruction: <code>print(...)</code>",
            "Text must be inside quotes: <code>print(\"...\")</code>",
            "Check punctuation carefully: <code>Hello, world!</code>",
          ],
          solution: `print("Hello, world!")`,
          explain: `<p><code>print(...)</code> shows whatever is inside the brackets. The quotes tell Python "this is text, show it exactly as written". "Hello, world!" is the traditional first program every programmer writes. Welcome to the club!</p>`,
          tests: `
out = _output.strip()
assert out != "", "Nothing was printed. Use print(...) to show text."
assert out.lower().replace(" ", "") == "hello,world!" or out == "Hello, world!", "You printed: " + repr(out) + ". Expected: 'Hello, world!'"
assert out == "Hello, world!", "Very close! Check capital letters, the comma and the space. You printed " + repr(out)
`,
        },
        {
          id: "m01-l1-e2",
          title: "Introduce yourself",
          prompt: `<p>Print <b>two</b> lines. The first line must be <code>My name is</code> followed by your name, and the second line must be <code>I am learning Python</code>.</p><pre class="expected">My name is Ananya\nI am learning Python</pre><p>(Use your own name, of course.)</p>`,
          starter: ``,
          hints: [
            "Each <code>print</code> makes a new line, so you need two print instructions.",
            "Put them on separate lines of code, one under the other.",
          ],
          solution: `print("My name is Ananya")\nprint("I am learning Python")`,
          explain: `<p>Python runs lines from top to bottom. Each <code>print</code> finishes by moving to a new line, so two prints give two lines of output.</p>`,
          tests: `
lines = [l.strip() for l in _output.strip().split("\\n") if l.strip()]
assert len(lines) == 2, "I expected exactly 2 lines, but your program printed " + str(len(lines)) + "."
assert lines[0].startswith("My name is ") and len(lines[0]) > len("My name is "), "The first line should start with 'My name is ' followed by your name."
assert lines[1] == "I am learning Python", "The second line should be exactly 'I am learning Python'. You printed " + repr(lines[1])
`,
        },
      ],
      recap: [
        "A program is a precise list of instructions, run from top to bottom.",
        "<code>print(\"text\")</code> shows text on the screen.",
        "Text goes inside quotes.",
      ],
    },

    {
      id: "m01-l2",
      title: "Printing text and numbers",
      minutes: 10,
      intro: "print() is your window into what the program is doing. Let's master it.",
      body: [
        { t: "text", html: `<p>In Python, text is called a <b>string</b> (as in "a string of characters"). You can write strings with double quotes or single quotes; both work the same:</p>` },
        { t: "code", code: `print("I love pizza")\nprint('I love pasta too')`, run: true },
        { t: "tip", html: `Pick one style and stay consistent. If your text contains an apostrophe, use double quotes: <code>print("It's sunny")</code>.` },
        { t: "text", html: `<p><b>Numbers</b> don't need quotes. Without quotes, Python treats them as real numbers and can do maths with them:</p>` },
        { t: "code", code: `print(7)\nprint(3 + 4)\nprint("3 + 4")`, run: true },
        { t: "text", html: `<p>Look closely at that output. <code>3 + 4</code> without quotes is a <i>calculation</i>, so Python prints <code>7</code>. With quotes it's just <i>text</i> that happens to contain a plus sign, so Python prints it exactly as written.</p>
<p>You can print several things at once by separating them with commas. Python puts a space between them:</p>` },
        { t: "code", code: `print("I am", 21, "years old")\nprint("2 + 2 =", 2 + 2)`, run: true },
        { t: "predict", code: `print("5 * 2")\nprint(5 * 2)`, answer: "5 * 2\n10", explain: "The first line is text in quotes, so it's printed exactly. The second is a real calculation (* means multiply), so Python works it out: 10." },
        { t: "text", html: `<p>A <code>print()</code> with nothing inside prints an empty line, which is handy for spacing things out.</p>` },
        { t: "code", code: `print("Line one")\nprint()\nprint("Line three")`, run: true },
        { t: "quiz", q: "What does <code>print(\"10\" , 10)</code> show?", options: ["10 10", "20", "1010", "An error"], answer: 0, explain: "The comma means 'print these one after the other with a space'. The first is text \"10\", the second is the number 10. Both look like 10 on screen." },
      ],
      simpler: `<p>Quotes are like a shield: anything inside quotes is printed exactly as it is, letter for letter. Without quotes, Python first tries to <i>understand</i> what you wrote, so <code>2 + 3</code> becomes 5.</p>
<p>So: <code>print("2 + 3")</code> shows <b>2 + 3</b>, and <code>print(2 + 3)</code> shows <b>5</b>.</p>`,
      exercises: [
        {
          id: "m01-l2-e1",
          title: "Shopping list",
          prompt: `<p>Print this shopping list exactly, with the empty line in the middle:</p><pre class="expected">Shopping list:\n\n- apples\n- bread</pre>`,
          starter: ``,
          hints: ["You need 4 print instructions, one per line of output.", "An empty <code>print()</code> makes the blank line."],
          solution: `print("Shopping list:")\nprint()\nprint("- apples")\nprint("- bread")`,
          explain: `<p>Each <code>print</code> is one line. <code>print()</code> with nothing inside gives the blank line.</p>`,
          tests: `
want = "Shopping list:\\n\\n- apples\\n- bread"
got = _output.rstrip("\\n")
assert got.strip() != "", "Nothing was printed."
assert "\\n\\n" in got, "I can't see the empty line. Use print() with nothing inside."
assert got == want, "Close! Expected:\\n" + want + "\\n\\nYou printed:\\n" + got
`,
        },
        {
          id: "m01-l2-e2",
          title: "Python as a calculator",
          prompt: `<p>Print the answer to <code>123 + 456</code>, but make Python do the maths. Your output should look like this:</p><pre class="expected">123 + 456 = 579</pre><p>Don't type 579 yourself!</p>`,
          starter: ``,
          hints: ["Use a comma to print text and a calculation together.", "The text part is <code>\"123 + 456 =\"</code> and the calculation is <code>123 + 456</code> (no quotes)."],
          solution: `print("123 + 456 =", 123 + 456)`,
          explain: `<p>The text in quotes is shown as-is, the comma adds a space, and the calculation without quotes is worked out by Python.</p>`,
          tests: `
assert _output.strip() == "123 + 456 = 579", "Expected '123 + 456 = 579' but got " + repr(_output.strip())
assert "579" not in _src, "Let Python calculate it. Don't type 579 in your code."
`,
        },
      ],
      recap: [
        "Text is called a <b>string</b>; use quotes around it.",
        "Numbers without quotes can be used for maths.",
        "<code>print(a, b)</code> prints both with a space in between; <code>print()</code> prints an empty line.",
      ],
    },

    {
      id: "m01-l3",
      title: "How Python reads your code",
      minutes: 8,
      intro: "Order matters, and comments let you leave notes for humans.",
      body: [
        { t: "text", html: `<p>Python reads your program <b>from top to bottom, one line at a time</b>. It finishes one line before starting the next. Change the order and you change the result.</p>` },
        { t: "code", code: `print("Put on socks")\nprint("Put on shoes")`, run: true },
        { t: "text", html: `<p>Swap those two lines and you'd be putting socks on over your shoes. The computer wouldn't notice; it just follows the order.</p>
<h3>Comments</h3><p>Any line, or part of a line, that starts with <code>#</code> is a <b>comment</b>. Python completely ignores it. Comments are notes for humans, including future-you.</p>` },
        { t: "code", code: `# This program greets the user\nprint("Hi there!")   # this part is ignored too\n# print("This line won't run")`, run: true },
        { t: "tip", html: `A good habit: "commenting out" a line (putting # in front) is a quick way to switch it off without deleting it. In the editor, press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>/</kbd> to toggle comments.` },
        { t: "predict", code: `print("A")\n# print("B")\nprint("C")  # print("D")`, answer: "A\nC", explain: "Line 2 is fully a comment. On line 3, everything after # is ignored, so only C is printed." },
        { t: "quiz", q: "Why do programmers write comments?", options: ["To make the code run faster", "To explain the code to people reading it later", "Python requires them", "To print things"], answer: 1, explain: "Comments are for humans. Python skips them completely." },
      ],
      simpler: `<p>Python is like someone reading a list out loud: first line, second line, third line, never skipping ahead. A <code>#</code> is like writing a note in pencil in the margin: the reader skips over it.</p>`,
      exercises: [
        {
          id: "m01-l3-e1",
          title: "Fix the order",
          prompt: `<p>This program should print the steps for making tea in the right order:</p><pre class="expected">1. Boil water\n2. Add tea bag\n3. Pour water\n4. Enjoy</pre><p>But the lines are mixed up. Rearrange them. (Tip: cut and paste lines.)</p>`,
          starter: `print("3. Pour water")\nprint("1. Boil water")\nprint("4. Enjoy")\nprint("2. Add tea bag")\n`,
          hints: ["Python prints in the order the lines appear, top to bottom.", "Line with \"1.\" should be first, then \"2.\", and so on."],
          solution: `print("1. Boil water")\nprint("2. Add tea bag")\nprint("3. Pour water")\nprint("4. Enjoy")`,
          explain: `<p>Order of lines = order of actions. That's one of the most important ideas in all of programming.</p>`,
          tests: `
lines = _output.strip().split("\\n")
assert lines == ["1. Boil water", "2. Add tea bag", "3. Pour water", "4. Enjoy"], "The order is still off. You printed:\\n" + _output
`,
        },
        {
          id: "m01-l3-e2",
          title: "Switch off a line",
          prompt: `<p>This program prints a secret it shouldn't! <b>Without deleting anything</b>, turn the secret line into a comment so the output is only:</p><pre class="expected">Welcome to my program\nGoodbye</pre>`,
          starter: `print("Welcome to my program")\nprint("The secret password is banana123")\nprint("Goodbye")\n`,
          hints: ["Put a <code>#</code> at the start of the line you want Python to ignore."],
          solution: `print("Welcome to my program")\n# print("The secret password is banana123")\nprint("Goodbye")`,
          explain: `<p>The <code>#</code> turns the whole line into a comment, so Python skips it. The code is still there if you need it later.</p>`,
          tests: `
assert _output.strip().split("\\n") == ["Welcome to my program", "Goodbye"], "Expected only 2 lines: Welcome to my program / Goodbye. You printed:\\n" + _output
assert "banana123" in _src, "Don't delete the line; comment it out with # instead."
`,
        },
      ],
      recap: ["Python runs code top to bottom, one line at a time.", "<code>#</code> starts a comment, which Python ignores.", "Commenting out a line is a quick way to switch it off."],
    },

    {
      id: "m01-l4",
      title: "Errors are your friends",
      minutes: 12,
      intro: "Every programmer gets errors every day. Here's how to read them calmly.",
      body: [
        { t: "text", html: `<p>Here's a secret: professional programmers see error messages <b>all day long</b>. An error doesn't mean you're bad at this. It's Python saying "I didn't understand this part, can you check it?"</p>
<p>Run this broken program and look at what happens:</p>` },
        { t: "code", code: `print("Hello"`, run: true, error: true },
        { t: "text", html: `<p>Every error message tells you three useful things:</p>` },
        { t: "steps", title: "Reading an error", items: [
          "<b>The type</b> (like <code>SyntaxError</code>): what kind of problem it is.",
          "<b>The line number</b>: where Python noticed the problem. Look there first, and also at the line just above it.",
          "<b>The message</b>: a short description. Below it, this site adds a plain-English explanation and tips.",
        ]},
        { t: "text", html: `<p>The most common errors when starting out:</p>` },
        { t: "table", head: ["Mistake", "Example", "Error"], rows: [
          ["Missing bracket", "<code>print(\"hi\"</code>", "SyntaxError"],
          ["Missing quote", "<code>print(\"hi)</code>", "SyntaxError"],
          ["Text without quotes", "<code>print(hi)</code>", "NameError"],
          ["Wrong capitals", "<code>Print(\"hi\")</code>", "NameError"],
          ["Extra space at the start", "<code>&nbsp;&nbsp;print(\"hi\")</code>", "IndentationError"],
        ]},
        { t: "code", code: `Print("Capital P is a different word to Python")`, run: true, error: true },
        { t: "warn", html: `Python is <b>case-sensitive</b>: <code>print</code>, <code>Print</code> and <code>PRINT</code> are three different words to it. Only <code>print</code> exists.` },
        { t: "text", html: `<p><b>A bug</b> is a mistake in a program, and <b>debugging</b> is finding and fixing it. The name comes from 1947, when engineers found an actual moth stuck in a computer. Debugging calmly is the most valuable skill you'll learn here.</p>` },
        { t: "quiz", q: "<code>print(Hello)</code> gives a NameError. Why?", options: ["print is spelled wrong", "Hello has no quotes, so Python looks for something named Hello", "You can't print the word Hello", "Missing a colon"], answer: 1, explain: "Without quotes Python thinks Hello is the name of something (a variable, which you'll meet next). Nothing has that name, hence NameError." },
      ],
      simpler: `<p>An error is like a GPS saying "route not found". It doesn't mean you're a bad driver; it means one detail of the address is off. The error tells you <b>which line</b> to look at. Go there, compare it with a working example, and spot the difference: a missing bracket, quote, or a capital letter.</p>`,
      exercises: [
        {
          id: "m01-l4-e1",
          title: "Bug hunt #1",
          prompt: `<p>This program has <b>2 bugs</b>. Fix them so it prints:</p><pre class="expected">Debugging is fun\nI can fix anything\nPython is cool</pre><p>Run it first and read the error, then fix one bug at a time and run again.</p>`,
          starter: `print("Debugging is fun")\nPrint("I can fix anything")\nprint("Python is cool"\n`,
          hints: ["Run it and read the line number in the error.", "One line uses a capital P. Python only knows lowercase <code>print</code>.", "One line is missing its closing bracket <code>)</code>."],
          solution: `print("Debugging is fun")\nprint("I can fix anything")\nprint("Python is cool")`,
          explain: `<p>Bug 1: <code>Print</code> → <code>print</code> (case matters). Bug 2: the last line was missing its closing <code>)</code>. Notice Python stops at the <i>first</i> error it finds, so you fix one, run again, and it shows you the next. That's normal debugging.</p>`,
          tests: `
assert _output.strip().split("\\n") == ["Debugging is fun", "I can fix anything", "Python is cool"], "Output isn't quite right yet:\\n" + _output
`,
        },
        {
          id: "m01-l4-e2",
          title: "Bug hunt #2",
          prompt: `<p>Fix this program so it prints:</p><pre class="expected">Errors are friends\n2 + 2 = 4</pre>`,
          starter: `print("Errors are friends)\nprint(2 + 2 = 4)\n`,
          hints: ["The first line is missing a closing quote.", "On the second line, Python tries to calculate <code>2 + 2 = 4</code>, which isn't valid. Put the text part in quotes and let Python do the sum: <code>print(\"2 + 2 =\", 2 + 2)</code>"],
          solution: `print("Errors are friends")\nprint("2 + 2 =", 2 + 2)`,
          explain: `<p>Quotes must come in pairs. And in Python <code>=</code> doesn't mean "equals" in the maths sense; you'll learn its real meaning in the next module. To show the text, quote it.</p>`,
          tests: `
assert _output.strip().split("\\n") == ["Errors are friends", "2 + 2 = 4"], "Expected:\\nErrors are friends\\n2 + 2 = 4\\nYou printed:\\n" + _output
`,
        },
      ],
      recap: ["Errors are normal and helpful: read the type, the line number and the message.", "Python is case-sensitive.", "Quotes and brackets always come in pairs."],
    },
  ],
});

// ── Enrichment: extra explanation, real-life examples, common mistakes, walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m01");
  const L = (id) => m.lessons.find(l => l.id === id);
  const E = (id) => m.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  // insert blocks just before the lesson's last quiz, so the quiz stays near the end
  const add = (id, blocks) => { const b = L(id).body; let i = b.length; for (let j = b.length - 1; j >= 0; j--) if (b[j].t === "quiz") { i = j; break; } b.splice(i, 0, ...blocks); };
  const simpler = (id, html) => { L(id).simpler += html; };
  const walk = (id, html, ...hints) => { const e = E(id); e.explain += html; e.hints.push(...hints); };

  // ── Lesson 1 ──
  add("m01-l1", [
    { t: "text", html: `<h3>Why learn to code at all?</h3><p>Coding isn't really about computers. It's about <b>breaking a big problem into small, clear steps</b>. That skill helps everywhere: planning a trip, organising a budget, even explaining something to a friend. The computer is just a very patient helper that does the steps for you, millions of times a second, without ever getting bored.</p><p>And the best part: you don't need to be "a maths person". You need curiosity and the willingness to try, check, and try again. That's all.</p>` },
    { t: "predict", code: `print("Learning")\nprint("Python")\nprint("is fun")`, answer: "Learning\nPython\nis fun", explain: "Three print instructions, so three lines of output, in the same order as the code. Each print starts a fresh line." },
    { t: "fun", html: `Instagram's servers are built with Python (using a tool called Django). Netflix and Spotify use Python to study what people watch and listen to, so they can recommend your next favourite show or song. Scientists even used Python to help put together the first ever photo of a black hole in 2019. The same <code>print</code> you just used is the first step on that road.` },
    { t: "mistake", html: `<p>Typing code in a notes app or Word and pasting it in. Those apps turn straight quotes into curly “smart” quotes:</p><pre class="code">print(“Hello”)</pre><p>Python doesn't recognise curly quotes and gives a <code>SyntaxError: invalid character</code>. <b>Fix:</b> always type code straight into the editor, so you get plain quotes: <code>print("Hello")</code>.</p>` },
  ]);
  walk("m01-l1-e1", `<p><b>Line by line:</b> there's only one line! <code>print</code> is the instruction, the brackets hold what to show, and the quotes mark where the text starts and ends. Everything between the quotes, including the comma, the space and the exclamation mark, is printed exactly as you typed it.</p>`,
    `It looks like: <code>print("...")</code> with the exact text inside the quotes.`);
  walk("m01-l1-e2", `<p><b>Line by line:</b></p><ol><li><code>print("My name is Ananya")</code> shows the first sentence, then moves to a new line.</li><li><code>print("I am learning Python")</code> runs next, because Python always goes top to bottom, so it appears underneath.</li></ol><p>Two instructions, two lines of output. The order of your code is the order of what you see.</p>`,
    `It looks like:<br><code>print("My name is ...")</code><br><code>print("I am learning Python")</code>`);

  // ── Lesson 2 ──
  add("m01-l2", [
    { t: "analogy", html: `<code>print()</code> is like holding up a sign at the airport. Whatever you write on the sign, people see. If you write the words in quotes, they see those exact words. If you write a sum without quotes, Python works it out first and writes the answer on the sign.` },
    { t: "text", html: `<h3>What Python does with each value, step by step</h3><p>Let's walk through <code>print("I am", 21, "years old")</code> slowly, like Python does:</p><ol><li>It sees <code>"I am"</code>. Quotes, so it's text. Keep it exactly as written.</li><li>It sees a comma. That means "another value is coming, put a space between them".</li><li>It sees <code>21</code>. No quotes, so it's a real number.</li><li>Another comma, another space, then the text <code>"years old"</code>.</li><li>Finally it shows everything on one line: <code>I am 21 years old</code>.</li></ol><p>Notice you never typed the spaces next to the commas. Python adds one space between values for you. That's why <code>print("Hi", "Hari")</code> shows <code>Hi Hari</code> with a space.</p>` },
    { t: "code", code: `print("Score:", 10 + 5)\nprint("Lives:", 3)\nprint("Game", "over", "!")`, run: true },
    { t: "predict", code: `print(2 * 3, "2 * 3")`, answer: "6 2 * 3", explain: "The first value has no quotes, so Python calculates 2 * 3 = 6. The second is in quotes, so it's text and is shown as-is. The comma puts a space between them." },
    { t: "fun", html: `When a food delivery app shows <b>"Your total: £12.50"</b>, a program is doing exactly what you just did: printing some fixed text next to a value it calculated. And professional developers use <code>print</code> every day to peek inside their programs while hunting for bugs. It's called "print debugging", and even engineers at Google do it.` },
    { t: "mistake", html: `<p>Forgetting the comma between values:</p><pre class="code">print("I am" 21)</pre><p>Python sees text and a number squashed together with nothing joining them, and gives a <code>SyntaxError</code> (it even suggests "Perhaps you forgot a comma?"). <b>Fix:</b> <code>print("I am", 21)</code>.</p>` },
  ]);
  simpler("m01-l2", `<p>Try this in your head: <code>print("cats", 2 + 2)</code>. "cats" has quotes, so it stays as the word. <code>2 + 2</code> has no quotes, so it becomes 4. The comma adds a space. Result: <b>cats 4</b>.</p>`);
  walk("m01-l2-e1", `<p><b>Line by line:</b></p><ol><li><code>print("Shopping list:")</code> shows the title.</li><li><code>print()</code> has nothing inside, so it prints an empty line: the gap.</li><li><code>print("- apples")</code> and <code>print("- bread")</code> show the items. The dash is just text inside the quotes.</li></ol>`,
    `It looks like four lines: <code>print("...")</code>, <code>print()</code>, <code>print("...")</code>, <code>print("...")</code>.`);
  walk("m01-l2-e2", `<p><b>Line by line:</b> <code>"123 + 456 ="</code> is in quotes, so it's shown exactly as text. The comma adds a space. Then <code>123 + 456</code> has no quotes, so Python calculates it and shows 579. That's the trick: the same sum is text in one place and real maths in the other.</p>`,
    `It looks like: <code>print("text part", calculation)</code>`);

  // ── Lesson 3 ──
  add("m01-l3", [
    { t: "analogy", html: `Python reads your code like you follow a recipe: step 1, then step 2, then step 3. It never skips ahead to the dessert, and it never goes back unless you tell it to (you'll learn how with loops later).` },
    { t: "text", html: `<h3>Running a program, line by line</h3><p>When you press Run, Python does this:</p><ol><li>Read line 1. Do it completely.</li><li>Only then read line 2. Do it completely.</li><li>Keep going until there are no lines left. Then the program ends.</li></ol><p>That's why the order of your lines decides the order of what happens. Programmers call this <b>sequence</b>, and it's the first of the three big ideas in all programming (the other two, decisions and repetition, come later in this course).</p><h3>What makes a good comment?</h3><p>A comment should explain <b>why</b>, not repeat <b>what</b>. Compare:</p><pre class="code"># print hello          (not useful: we can see that)\n# Greet the user before showing the menu   (useful: explains the plan)</pre><p>Comments are also a brilliant way to <b>plan</b>. Before writing any code, write your steps as comments, then fill in the code under each one. Lots of professional programmers start exactly like that.</p>` },
    { t: "code", code: `# Step 1: greet the user\nprint("Welcome!")\n# Step 2: show today's tip\nprint("Tip: drink some water")\n# Step 3: say goodbye\nprint("See you tomorrow")`, run: true },
    { t: "fun", html: `The code that landed Apollo 11 on the Moon in 1969 is public today, and it's full of comments written by the engineers, including some funny ones like <code># TEMPORARY, I HOPE HOPE HOPE</code>. Good comments help people understand code decades later.` },
    { t: "mistake", html: `<p>Using a comment symbol from another language:</p><pre class="code">// this is my note\nprint("Hi")</pre><p>In Python, <code>//</code> means something else entirely (whole-number division), so this gives a <code>SyntaxError</code>. <b>Fix:</b> Python comments always start with <code>#</code>: <code># this is my note</code>.</p>` },
  ]);
  simpler("m01-l3", `<p>Picture it like a to-do list you tick off from the top: you can't tick item 3 before item 2. And anything with a <code>#</code> in front is like a sticky note on the list: helpful for you, but not a task to do.</p>`);
  walk("m01-l3-e1", `<p><b>Line by line:</b> Python runs the first line first, so the line with "1. Boil water" must be at the top. Then "2. Add tea bag", "3. Pour water", and finally "4. Enjoy". Nothing else changes: same four print lines, just in the right sequence.</p>`,
    `It looks like the same four <code>print(...)</code> lines, sorted by their number: 1, 2, 3, 4.`);
  walk("m01-l3-e2", `<p><b>Line by line:</b> line 1 prints the welcome. Line 2 now starts with <code>#</code>, so Python skips the whole line and the password never appears. Line 3 prints Goodbye. The secret line is still in the file; it's just switched off.</p>`,
    `Only the middle line changes. The other two lines stay exactly as they are.`,
    `It looks like: <code># print("The secret password is banana123")</code>`);

  // ── Lesson 4 ──
  add("m01-l4", [
    { t: "analogy", html: `An error message is like the warning light on a car's dashboard. It doesn't fix the car, but it tells you which part to look at, so you don't have to search the whole engine.` },
    { t: "text", html: `<h3>Two kinds of error</h3><p><b>Syntax errors</b> happen <i>before</i> anything runs. Python reads your whole program first, and if the grammar is broken (a missing bracket or quote), it refuses to start at all. Nothing gets printed.</p><p><b>Runtime errors</b> happen <i>while</i> the program runs. Lines before the problem run normally, and then Python stops at the broken line. Run this and look closely: the first line prints, and then the error appears.</p>` },
    { t: "code", code: `print("This line runs fine")\nprint(oops)\nprint("This line never runs")`, run: true, error: true },
    { t: "steps", title: "A calm debugging routine", items: [
      "Read the error type and the line number. Don't panic, just read.",
      "Go to that line, and also look at the line just above it.",
      "Compare it with a working example from the lesson. Spot the difference.",
      "Change <b>one</b> thing, then run again. Changing many things at once makes it hard to know what fixed it.",
    ]},
    { t: "predict", code: `print("Total:", 5 + 5)\nprint("Total: 5 + 5")`, answer: "Total: 10\nTotal: 5 + 5", explain: "On the first line the sum is outside the quotes, so Python calculates 10. On the second line everything is inside the quotes, so it's just text and is printed exactly as written." },
    { t: "fun", html: `Programmers have a famous trick called <b>rubber duck debugging</b>: you explain your code, line by line, out loud to a rubber duck (or a teddy, or your boyfriend). Very often you spot the bug halfway through explaining. It sounds silly, but it really works, and lots of professional developers keep a duck on their desk.` },
    { t: "mistake", html: `<p>Forgetting to close a quote:</p><pre class="code">print("Hello)</pre><p>Python keeps reading, looking for the closing quote, and never finds it. You get <code>SyntaxError: unterminated string literal</code>. <b>Fix:</b> every opening quote needs a closing partner: <code>print("Hello")</code>.</p>` },
  ]);
  simpler("m01-l4", `<p>When you see red, take one breath and read the first word of the error. It's a clue, not a punishment.</p>`);
  walk("m01-l4-e1", `<p>So the full fix is: line 2 becomes <code>print(...)</code> with a small p, and line 3 gets its <code>)</code> at the end.</p>`,
    `It looks like three identical-shaped lines: <code>print("...")</code>, each with a small p and a closing bracket.`);
  walk("m01-l4-e2", `<p><b>Line by line:</b> line 1 gets its closing quote, so it becomes <code>print("Errors are friends")</code>. On line 2, the text part goes in quotes and the real sum stays outside: <code>print("2 + 2 =", 2 + 2)</code>. Python prints the text, adds a space, then prints the result, 4.</p>`,
    `It looks like: <code>print("text")</code> on line 1 and <code>print("text", sum)</code> on line 2.`);
})();
