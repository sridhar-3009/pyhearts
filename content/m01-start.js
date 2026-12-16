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
