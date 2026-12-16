COURSE.add({
  id: "m02",
  title: "Variables & Numbers",
  tagline: "Store information, do maths, and talk to the person using your program.",
  lessons: [
    {
      id: "m02-l1",
      title: "Variables: labelled boxes",
      minutes: 12,
      intro: "Programs need to remember things. Variables are how they do it.",
      body: [
        { t: "text", html: `<p>So far your programs have printed fixed text. Real programs need to <b>remember</b> things: a name, a score, a price. For that we use <b>variables</b>.</p>
<p>A variable is a <b>name</b> that points to a <b>value</b>. You create one with a single equals sign:</p>` },
        { t: "code", code: `age = 21
city = "Edinburgh"
print(age)
print(city)`, run: true },
        { t: "analogy", html: `Picture a box with a sticky label on it. <code>age = 21</code> means "take a box, write <b>age</b> on the label, and put <b>21</b> inside". Later, whenever you say <code>age</code>, Python opens that box and uses what's inside.` },
        { t: "warn", html: `In Python, <code>=</code> does <b>not</b> mean "is equal to" like in maths. It means <b>"store the value on the right in the name on the left"</b>. Read <code>age = 21</code> out loud as "age <i>gets</i> 21".` },
        { t: "text", html: `<p>Notice: <code>print(age)</code> has no quotes. Without quotes Python looks inside the box. With quotes it would print the word itself:</p>` },
        { t: "code", code: `name = "Maya"
print(name)
print("name")`, run: true },
        { t: "predict", code: `fruit = "mango"
print("fruit")
print(fruit)`, answer: "fruit\nmango", explain: `The first print has quotes, so it shows the word <code>fruit</code> exactly. The second has no quotes, so Python opens the box called fruit and prints what's inside: <code>mango</code>.` },
        { t: "text", html: `<p>Variables can be used together with other text using commas, just like before:</p>` },
        { t: "code", code: `name = "Maya"
age = 21
print(name, "is", age, "years old")`, run: true },
        { t: "text", html: `<h3>Naming rules</h3><p>Python is strict about what a variable name can look like:</p>` },
        { t: "table", head: ["Rule", "Good", "Not allowed"], rows: [
          ["Letters, digits and underscores only", "<code>my_score</code>", "<code>my-score</code>, <code>my score</code>"],
          ["Can't start with a digit", "<code>player1</code>", "<code>1player</code>"],
          ["Can't be a Python keyword", "<code>total</code>", "<code>if</code>, <code>for</code>, <code>class</code>"],
          ["Case-sensitive", "<code>name</code> and <code>Name</code> are different boxes", ""],
        ]},
        { t: "tip", html: `Pythonistas write names in lowercase with underscores between words: <code>first_name</code>, <code>total_price</code>. This style is called <b>snake_case</b>. Choose names that say what's inside: <code>price</code> is much better than <code>x</code>.` },
        { t: "quiz", q: "Which of these is a valid variable name?", options: ["2nd_place", "best-friend", "favourite_food", "my name"], answer: 2, explain: "<code>favourite_food</code> uses only letters and an underscore. <code>2nd_place</code> starts with a digit, <code>best-friend</code> has a minus sign (Python would think you're subtracting), and <code>my name</code> has a space." },
      ],
      simpler: `<p>Think of your phone's contacts. You save the number 07700 900123 under the name "Mum". After that, you don't type the number every time; you just tap "Mum".</p>
<p>A variable is the same: <code>mum = "07700 900123"</code> saves the value under a name. From then on you just use the name <code>mum</code>, and Python looks up the value for you.</p>`,
      exercises: [
        {
          id: "m02-l1-e1",
          title: "Your first variables",
          prompt: `<p>Create a variable called <code>name</code> holding your name (as text), and a variable called <code>age</code> holding your age (as a number). Then print them like this:</p><pre class="expected">Ananya\n21</pre><p>(With your own name and age.)</p>`,
          starter: `# Create the variables here\n\n# Print them here\n`,
          hints: [
            "Create a variable with <code>=</code>: <code>name = \"Ananya\"</code>",
            "Numbers don't need quotes: <code>age = 21</code>",
            "Print each one on its own line: <code>print(name)</code> then <code>print(age)</code>",
          ],
          solution: `name = "Ananya"\nage = 21\nprint(name)\nprint(age)`,
          explain: `<p><code>name = "Ananya"</code> stores text (in quotes) in a box called name. <code>age = 21</code> stores a number. <code>print(name)</code> has no quotes, so Python prints what's <i>inside</i> the box.</p>`,
          tests: `
assert "name" in globals() and "age" in globals(), "I need variables called name and age."
assert isinstance(name, str), "name should be text, so put the value in quotes, like name = \\"Ananya\\""
assert name.strip() != "", "name is empty. Put your name inside the quotes."
assert isinstance(age, int), "age should be a whole number without quotes, like age = 21"
lines = [l.strip() for l in _output.strip().split("\\n") if l.strip()]
assert lines == [name, str(age)], "Expected two lines: your name, then your age. You printed:\\n" + _output
`,
        },
        {
          id: "m02-l1-e2",
          title: "A little profile card",
          prompt: `<p>The variables are already created for you. Using <b>only the variables</b> (don't type the values again), print exactly:</p><pre class="expected">Name: Zara\nFavourite food: biryani\nLucky number: 7</pre>`,
          starter: `name = "Zara"\nfood = "biryani"\nlucky = 7\n\n# Print the card below\n`,
          hints: [
            "Print the label in quotes and the variable without: <code>print(\"Name:\", name)</code>",
            "The comma adds the space after the colon for you.",
            "You need three print lines.",
          ],
          solution: `name = "Zara"\nfood = "biryani"\nlucky = 7\nprint("Name:", name)\nprint("Favourite food:", food)\nprint("Lucky number:", lucky)`,
          explain: `<p>Each line mixes a fixed label (in quotes) with a variable (no quotes). Because you used the variables, changing <code>name = "Zara"</code> to another name would update the card automatically. That's the whole point of variables.</p>`,
          tests: `
want = "Name: Zara\\nFavourite food: biryani\\nLucky number: 7"
got = "\\n".join(l.rstrip() for l in _output.strip().split("\\n"))
assert got == want, "Expected:\\n" + want + "\\n\\nYou printed:\\n" + got
code_lines = [l for l in _src.split("\\n") if "print" in l]
assert not any("Zara" in l or "biryani" in l for l in code_lines), "Use the variables name and food inside print, instead of typing the values again."
`,
        },
      ],
      recap: [
        "A variable is a name that stores a value: <code>score = 10</code>.",
        "<code>=</code> means \"store\", not \"equals\".",
        "Names: letters, digits, underscores; no starting digit; case-sensitive; use snake_case.",
      ],
    },

    {
      id: "m02-l2",
      title: "Changing variables",
      minutes: 14,
      intro: "Values in boxes can change. Learning to track them is your first big logic skill.",
      body: [
        { t: "text", html: `<p>A variable can be given a new value at any time. The old value is thrown away and replaced:</p>` },
        { t: "code", code: `mood = "sleepy"
print(mood)
mood = "happy"
print(mood)`, run: true },
        { t: "text", html: `<p>Here's the line that confuses almost every beginner:</p>` },
        { t: "code", code: `score = 10
score = score + 5
print(score)`, run: true },
        { t: "text", html: `<p>In maths, <code>score = score + 5</code> is impossible. But remember, <code>=</code> means "store". Python always does things in this order:</p>` },
        { t: "steps", title: "How Python runs score = score + 5", items: [
          "First it works out the <b>right side</b>: look inside score (10), add 5, giving 15.",
          "Then it stores that result in the name on the <b>left</b>: score now holds 15.",
        ]},
        { t: "analogy", html: `It's like a piggy bank. "Piggy bank = what's in the piggy bank + 5 pounds" means: look at what's in there, add a fiver, and that's the new amount.` },
        { t: "text", html: `<p>Because this is so common, Python has a shortcut: <code>score += 5</code> means exactly <code>score = score + 5</code>. There's also <code>-=</code>, <code>*=</code> and <code>/=</code>.</p>
<h3>Trace tables</h3><p>When variables change, programmers track them with a <b>trace table</b>: one row per line, writing down each variable's value after that line runs. It's the best way to train your logical brain. Here's one for this program:</p>` },
        { t: "code", code: `a = 3
b = a + 2
a = a * 2
b = b - a
print(a, b)`, run: true },
        { t: "table", caption: "Trace table", head: ["Line", "Code", "a", "b"], rows: [
          ["1", "<code>a = 3</code>", "3", "-"],
          ["2", "<code>b = a + 2</code>", "3", "5"],
          ["3", "<code>a = a * 2</code>", "6", "5"],
          ["4", "<code>b = b - a</code>", "6", "-1"],
        ]},
        { t: "tip", html: `Notice on line 3 that changing <code>a</code> did <b>not</b> change <code>b</code>. <code>b = a + 2</code> computed 5 once and stored it. It doesn't remember how it got there.` },
        { t: "predict", code: `x = 4
y = x
x = x + 10
print(x)
print(y)`, answer: "14\n4", explain: `<code>y = x</code> copies the value 4 into y at that moment. Later x becomes 14, but y keeps its own 4.` },
        { t: "predict", code: `coins = 2
coins += 3
coins *= 2
coins -= 1
print(coins)`, answer: "9", explain: `2, then +3 gives 5, then *2 gives 10, then -1 gives 9. Draw it as a trace table if it helps!` },
        { t: "quiz", q: "After <code>n = 5</code> then <code>n = n * n</code>, what is in n?", options: ["5", "10", "25", "An error"], answer: 2, explain: "The right side uses the current n (5): 5 * 5 = 25, which is stored back in n." },
      ],
      simpler: `<p>Imagine a whiteboard with "score" written at the top and the number 10 underneath. <code>score = score + 5</code> means: read the number on the board (10), add 5 in your head (15), wipe the board, and write 15.</p>
<p>The board only ever holds one number. Writing a new one rubs out the old one.</p>`,
      exercises: [
        {
          id: "m02-l2-e1",
          title: "Level up",
          prompt: `<p>A game character starts with <code>level = 1</code>. Using <code>+=</code>, increase the level by 1 <b>three times</b>, printing the level after each increase:</p><pre class="expected">2\n3\n4</pre>`,
          starter: `level = 1\n`,
          hints: [
            "<code>level += 1</code> adds one to level.",
            "After each <code>level += 1</code> line, add a <code>print(level)</code>.",
          ],
          solution: `level = 1\nlevel += 1\nprint(level)\nlevel += 1\nprint(level)\nlevel += 1\nprint(level)`,
          explain: `<p>Each <code>level += 1</code> reads the current level, adds 1 and stores it back. Printing between them shows the value changing: 2, 3, 4. (Soon you'll learn loops, which do repeated steps like this for you.)</p>`,
          tests: `
assert _output.split() == ["2", "3", "4"], "Expected 2, 3 and 4 on separate lines. You printed:\\n" + _output
assert _src.count("+=") >= 3, "Use += to increase the level each time."
assert level == 4, "At the end, level should be 4."
`,
        },
        {
          id: "m02-l2-e2",
          title: "Swap two drinks",
          prompt: `<p>You have <code>left = "tea"</code> and <code>right = "coffee"</code>. Swap them so <code>left</code> holds "coffee" and <code>right</code> holds "tea". <b>Don't type the words "tea" or "coffee" again</b>; move the values between variables.</p><p>The print at the end is already written and should show:</p><pre class="expected">coffee tea</pre>`,
          starter: `left = "tea"\nright = "coffee"\n\n# Swap them here\n\nprint(left, right)\n`,
          hints: [
            "If you do <code>left = right</code> first, the tea is lost forever! Draw a trace table to see why.",
            "Use a third, temporary variable to hold one value safely, like a spare cup.",
            "<code>temp = left</code>, then <code>left = right</code>, then <code>right = temp</code>.",
          ],
          solution: `left = "tea"\nright = "coffee"\ntemp = left\nleft = right\nright = temp\nprint(left, right)`,
          explain: `<p>To swap two cups of drink you need an empty third cup. <code>temp = left</code> saves the tea. <code>left = right</code> puts coffee in left (the tea is safe in temp). <code>right = temp</code> puts the tea into right.</p><p>Bonus: Python also has a one-line swap, <code>left, right = right, left</code>.</p>`,
          tests: `
assert left == "coffee" and right == "tea", "After swapping, left should be 'coffee' and right should be 'tea'. Right now left = " + repr(left) + ", right = " + repr(right)
assert _src.count('"tea"') + _src.count("'tea'") == 1 and _src.count('"coffee"') + _src.count("'coffee'") == 1, "Swap using the variables, without typing 'tea' or 'coffee' again."
assert _output.strip() == "coffee tea", "Expected 'coffee tea', got " + repr(_output.strip())
`,
        },
        {
          id: "m02-l2-e3",
          title: "Trace it",
          prompt: `<p>Trace this program in your head (or on paper with a trace table). Then set the variable <code>answer</code> to the number you think it prints at the end. <b>Don't run the code inside</b>; just work it out!</p><pre>p = 2
q = p + 3
p = q * 2
q = q - p
print(q)</pre>`,
          starter: `answer = 0  # change 0 to your prediction\n`,
          hints: [
            "Line by line: p = 2. Then q = 2 + 3.",
            "Then p = q * 2, using the new q.",
            "Finally q = q - p. It can be negative!",
          ],
          solution: `answer = -5`,
          explain: `<p>p = 2, q = 5, p = 10, q = 5 - 10 = -5.</p>`,
          tests: `
assert isinstance(answer, int), "answer should be a number."
assert answer == -5, "Not quite, you said " + str(answer) + ". Make a trace table with columns p and q, and update one value per line."
`,
        },
      ],
      recap: [
        "Giving a variable a new value replaces the old one.",
        "<code>x = x + 1</code>: work out the right side first, then store it on the left. Shortcut: <code>x += 1</code>.",
        "Trace tables track each variable's value line by line.",
      ],
    },

    {
      id: "m02-l3",
      title: "Numbers and maths",
      minutes: 14,
      intro: "Python is a brilliant calculator. Here are all its operators, and the few surprises.",
      body: [
        { t: "text", html: `<p>Python has two main kinds of numbers:</p>
<ul><li><b>int</b> (integer): whole numbers like <code>7</code>, <code>-3</code>, <code>1000</code></li>
<li><b>float</b>: numbers with a decimal point like <code>3.14</code>, <code>0.5</code>, <code>2.0</code></li></ul>
<p>You can check the type of any value with <code>type()</code>:</p>` },
        { t: "code", code: `print(type(7))
print(type(7.0))
print(type("7"))`, run: true },
        { t: "text", html: `<p>Here are Python's maths operators:</p>` },
        { t: "table", head: ["Operator", "Meaning", "Example", "Result"], rows: [
          ["<code>+</code>", "add", "<code>7 + 2</code>", "9"],
          ["<code>-</code>", "subtract", "<code>7 - 2</code>", "5"],
          ["<code>*</code>", "multiply", "<code>7 * 2</code>", "14"],
          ["<code>/</code>", "divide (always gives a float)", "<code>7 / 2</code>", "3.5"],
          ["<code>//</code>", "whole-number division (rounds down)", "<code>7 // 2</code>", "3"],
          ["<code>%</code>", "remainder (\"modulo\")", "<code>7 % 2</code>", "1"],
          ["<code>**</code>", "power", "<code>7 ** 2</code>", "49"],
        ]},
        { t: "code", code: `print(7 / 2)
print(7 // 2)
print(7 % 2)
print(2 ** 10)
print(10 / 2)`, run: true },
        { t: "tip", html: `<code>/</code> always gives a float, even when it divides evenly: <code>10 / 2</code> is <code>5.0</code>, not <code>5</code>.` },
        { t: "analogy", html: `<code>//</code> and <code>%</code> are a pair. Share 17 sweets between 5 friends: everyone gets <code>17 // 5 = 3</code> sweets, and <code>17 % 5 = 2</code> are left over. You'll use <code>%</code> a lot: <code>n % 2</code> is 0 for even numbers and 1 for odd ones.` },
        { t: "text", html: `<h3>Order of operations</h3><p>Python follows the same rules as maths class (BODMAS / PEMDAS): brackets first, then <code>**</code>, then <code>* / // %</code>, then <code>+ -</code>. Operators at the same level go left to right.</p>` },
        { t: "code", code: `print(2 + 3 * 4)
print((2 + 3) * 4)
print(10 - 2 - 3)`, run: true },
        { t: "predict", code: `print(17 // 5)
print(17 % 5)
print(2 + 2 ** 3)`, answer: "3\n2\n10", explain: `17 split into fives: 3 whole fives, remainder 2. In the last line, power comes before adding: 2 ** 3 = 8, then 2 + 8 = 10.` },
        { t: "text", html: `<p>One surprise: computers store floats in binary, so some decimals can't be stored exactly. Use <code>round(value, digits)</code> to tidy up:</p>` },
        { t: "code", code: `print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
print(round(3.14159, 3))`, run: true },
        { t: "warn", html: `Dividing by zero is an error: <code>5 / 0</code> gives <code>ZeroDivisionError</code>.` },
        { t: "quiz", q: "What does <code>25 % 7</code> give?", options: ["3", "4", "3.57", "18"], answer: 1, explain: "7 goes into 25 three times (21), and 25 - 21 leaves a remainder of 4." },
      ],
      simpler: `<p>Think about a pizza with 7 slices and 2 people.</p>
<ul><li><code>7 / 2 = 3.5</code>: everyone gets three and a half slices (cutting slices allowed).</li>
<li><code>7 // 2 = 3</code>: everyone gets 3 whole slices (no cutting).</li>
<li><code>7 % 2 = 1</code>: and 1 slice is left over (which you obviously eat).</li></ul>
<p><code>**</code> is "to the power of": <code>3 ** 2</code> is 3 squared, 9.</p>`,
      exercises: [
        {
          id: "m02-l3-e1",
          title: "Sweets for friends",
          prompt: `<p>There are <code>sweets = 47</code> sweets and <code>friends = 6</code> friends. Print how many sweets each friend gets (whole sweets only), then how many are left over:</p><pre class="expected">Each friend gets 7\nLeft over: 5</pre><p>Use the variables and operators; don't type 7 or 5 in your code.</p>`,
          starter: `sweets = 47\nfriends = 6\n`,
          hints: [
            "Whole-number division is <code>//</code>.",
            "The remainder is <code>%</code>.",
            "<code>print(\"Each friend gets\", sweets // friends)</code>",
          ],
          solution: `sweets = 47\nfriends = 6\nprint("Each friend gets", sweets // friends)\nprint("Left over:", sweets % friends)`,
          explain: `<p>47 // 6 = 7 because 6 fits into 47 seven whole times (42). 47 % 6 = 5 is what remains.</p>`,
          tests: `
assert _output.strip().split("\\n") == ["Each friend gets 7", "Left over: 5"], "Expected:\\nEach friend gets 7\\nLeft over: 5\\nYou printed:\\n" + _output
assert "//" in _src and "%" in _src, "Use // and % so Python does the working out."
`,
        },
        {
          id: "m02-l3-e2",
          title: "Area of a circle",
          prompt: `<p>Given <code>radius = 5</code>, calculate the area of a circle (pi times radius squared, with <code>pi = 3.14159</code>) and store it in a variable called <code>area</code>. Then print it rounded to 2 decimal places:</p><pre class="expected">78.54</pre>`,
          starter: `pi = 3.14159\nradius = 5\n`,
          hints: [
            "Radius squared is <code>radius ** 2</code>.",
            "<code>area = pi * radius ** 2</code> (the power happens first, as in maths).",
            "<code>print(round(area, 2))</code>",
          ],
          solution: `pi = 3.14159\nradius = 5\narea = pi * radius ** 2\nprint(round(area, 2))`,
          explain: `<p><code>**</code> is done before <code>*</code>, so <code>pi * radius ** 2</code> is pi times 25 = 78.53975. <code>round(area, 2)</code> keeps 2 decimal places: 78.54.</p>`,
          tests: `
assert "area" in globals(), "Store the result in a variable called area."
assert abs(area - 78.53975) < 0.001, "area should be about 78.54, but it's " + repr(area) + ". Did you square the radius with ** 2?"
assert _output.strip() == "78.54", "Print the area rounded to 2 decimals. You printed " + repr(_output.strip())
`,
        },
        {
          id: "m02-l3-e3",
          title: "Minutes to hours",
          prompt: `<p>A film is <code>total = 135</code> minutes long. Print it in hours and minutes:</p><pre class="expected">2 hours and 15 minutes</pre><p>Your code must work for any value of total, so calculate it with operators.</p>`,
          starter: `total = 135\n`,
          hints: [
            "There are 60 minutes in an hour.",
            "Hours: <code>total // 60</code>. Minutes left over: <code>total % 60</code>.",
            "<code>print(hours, \"hours and\", minutes, \"minutes\")</code>",
          ],
          solution: `total = 135\nhours = total // 60\nminutes = total % 60\nprint(hours, "hours and", minutes, "minutes")`,
          explain: `<p>This is the classic // and % pair: 135 // 60 = 2 whole hours, 135 % 60 = 15 minutes left over.</p>`,
          tests: `
assert _output.strip() == "2 hours and 15 minutes", "Expected '2 hours and 15 minutes', got " + repr(_output.strip())
src2 = _src.replace("total = 135", "total = 200", 1)
assert src2 != _src, "Keep the line total = 135 at the top."
g = {}
import io, contextlib
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    exec(src2, g)
assert buf.getvalue().strip() == "3 hours and 20 minutes", "Your code should work for any total. With total = 200 it should print '3 hours and 20 minutes' but printed " + repr(buf.getvalue().strip())
`,
        },
      ],
      recap: [
        "<b>int</b> = whole numbers, <b>float</b> = decimals.",
        "<code>/</code> divides (float), <code>//</code> whole division, <code>%</code> remainder, <code>**</code> power.",
        "Brackets, then powers, then * / // %, then + -.",
        "<code>round(x, 2)</code> rounds to 2 decimal places.",
      ],
    },

    {
      id: "m02-l4",
      title: "Input and converting types",
      minutes: 14,
      intro: "Make your programs ask questions, and learn why '5' is not 5.",
      body: [
        { t: "text", html: `<p><code>input()</code> lets your program ask the user to type something. Whatever they type is returned, so you can store it in a variable:</p>` },
        { t: "code", code: `name = input("What's your name? ")
print("Nice to meet you,", name)`, run: true, inputs: ["Priya"] },
        { t: "tip", html: `On this site, the answers to <code>input()</code> come from the <b>Inputs</b> box under the editor, one per line. For this example we typed "Priya" in for you.` },
        { t: "text", html: `<p>Now a very important rule: <b><code>input()</code> always gives you text</b>, even if the person types a number. Watch what happens:</p>` },
        { t: "code", code: `age = input("How old are you? ")
print(age + 1)`, run: true, inputs: ["21"], error: true },
        { t: "text", html: `<p>A <code>TypeError</code>! <code>age</code> holds the text <code>"21"</code>, and Python refuses to add the number 1 to a piece of text. We need to <b>convert</b> it first:</p>` },
        { t: "table", head: ["Function", "Converts to", "Example", "Result"], rows: [
          ["<code>int()</code>", "whole number", "<code>int(\"21\")</code>", "21"],
          ["<code>float()</code>", "decimal number", "<code>float(\"2.5\")</code>", "2.5"],
          ["<code>str()</code>", "text", "<code>str(21)</code>", "\"21\""],
        ]},
        { t: "code", code: `age = int(input("How old are you? "))
print("Next year you'll be", age + 1)`, run: true, inputs: ["21"] },
        { t: "steps", title: "Reading int(input(...)) from the inside out", items: [
          "<code>input(\"How old are you? \")</code> asks the question and gets the text \"21\".",
          "<code>int(...)</code> turns that text into the number 21.",
          "<code>age = ...</code> stores the number 21 in age.",
        ]},
        { t: "analogy", html: `Text and numbers are like a photo of a cake and a real cake. "21" is a picture of the number: you can look at it, but you can't eat it (do maths with it). <code>int()</code> turns the photo into the real thing.` },
        { t: "predict", code: `a = "5"
b = "3"
print(a + b)
print(int(a) + int(b))`, answer: "53\n8", explain: `Adding two pieces of text glues them together, so "5" + "3" is "53". After converting to numbers, 5 + 3 is 8.` },
        { t: "warn", html: `<code>int("hello")</code> or <code>int("2.5")</code> give a <code>ValueError</code>: the text must look like a whole number. For decimals use <code>float()</code>.` },
        { t: "quiz", q: "The user types 10 for <code>x = input()</code>. What is <code>x * 2</code>?", options: ["20", "\"1010\"", "An error", "\"20\""], answer: 1, explain: "x is the text \"10\". Multiplying text by 2 repeats it: \"1010\". Surprising, right? That's why we convert with int()." },
      ],
      simpler: `<p>Whatever someone types on a keyboard is just <b>characters</b>, like letters on a page. Python can't do maths with letters. <code>int()</code> is a translator: it reads the characters "2" and "1" and gives you back the actual number 21.</p>
<p>So the recipe is always: <code>number = int(input("question "))</code>.</p>`,
      exercises: [
        {
          id: "m02-l4-e1",
          title: "Greeting machine",
          prompt: `<p>Ask the user for their name with the prompt <code>Name: </code>, then print <code>Hello,</code> followed by the name and an exclamation mark, like this (if they type Riya):</p><pre class="expected">Name: Riya\nHello, Riya!</pre><p>(The first line appears because of the input prompt.)</p>`,
          starter: ``,
          inputs: ["Riya"],
          hints: [
            "<code>name = input(\"Name: \")</code>",
            "To stick the ! right after the name (no space), join text with <code>+</code>: <code>\"Hello, \" + name + \"!\"</code>",
          ],
          solution: `name = input("Name: ")\nprint("Hello, " + name + "!")`,
          explain: `<p><code>input("Name: ")</code> shows the prompt and returns what was typed. <code>+</code> glues pieces of text together with no extra spaces, so the ! sits right after the name.</p>`,
          tests: `
lines = _output.strip().split("\\n")
assert lines[-1].strip() == "Hello, Riya!", "With the input Riya, the last line should be 'Hello, Riya!'. You printed " + repr(lines[-1])
other = _run_with(["Sam"]).strip().split("\\n")[-1].strip()
assert other == "Hello, Sam!", "Use the name that was typed in. With input Sam I expected 'Hello, Sam!' but got " + repr(other)
`,
        },
        {
          id: "m02-l4-e2",
          title: "Age next year",
          prompt: `<p>Ask <code>Age: </code>, and print how old the person will be in 10 years:</p><pre class="expected">Age: 21\nIn 10 years you will be 31</pre>`,
          starter: `age = input("Age: ")\nprint("In 10 years you will be", age + 10)\n`,
          inputs: ["21"],
          hints: [
            "Run it: the error tells you that text and numbers can't be added.",
            "Convert the input to a whole number with <code>int(...)</code>.",
            "<code>age = int(input(\"Age: \"))</code>",
          ],
          solution: `age = int(input("Age: "))\nprint("In 10 years you will be", age + 10)`,
          explain: `<p><code>input()</code> gives text. Wrapping it in <code>int()</code> makes it a number, so <code>age + 10</code> is real maths.</p>`,
          tests: `
last = _output.strip().split("\\n")[-1].strip()
assert last == "In 10 years you will be 31", "With input 21 expected 'In 10 years you will be 31', got " + repr(last)
o = _run_with(["45"]).strip().split("\\n")[-1].strip()
assert o == "In 10 years you will be 55", "With input 45 expected 'In 10 years you will be 55', got " + repr(o)
`,
        },
        {
          id: "m02-l4-e3",
          title: "Add two decimals",
          prompt: `<p>Ask for two numbers (prompts <code>First: </code> and <code>Second: </code>). They might have decimals. Print their sum:</p><pre class="expected">First: 2.5\nSecond: 1.25\nSum: 3.75</pre>`,
          starter: ``,
          inputs: ["2.5", "1.25"],
          hints: [
            "Decimals need <code>float()</code>, not <code>int()</code>.",
            "<code>a = float(input(\"First: \"))</code>, and the same for b.",
            "<code>print(\"Sum:\", a + b)</code>",
          ],
          solution: `a = float(input("First: "))\nb = float(input("Second: "))\nprint("Sum:", a + b)`,
          explain: `<p><code>float()</code> converts text like "2.5" into the decimal number 2.5. Then <code>a + b</code> adds them properly instead of gluing the text together.</p>`,
          tests: `
last = _output.strip().split("\\n")[-1].strip()
assert last == "Sum: 3.75", "With 2.5 and 1.25 expected 'Sum: 3.75', got " + repr(last)
o = _run_with(["10", "0.5"]).strip().split("\\n")[-1].strip()
assert o == "Sum: 10.5", "With 10 and 0.5 expected 'Sum: 10.5', got " + repr(o)
`,
        },
      ],
      recap: [
        "<code>input(\"prompt\")</code> asks a question and returns the answer as <b>text</b>.",
        "Convert with <code>int()</code>, <code>float()</code> or <code>str()</code>.",
        "Pattern: <code>n = int(input(\"Number: \"))</code>.",
      ],
    },

    {
      id: "m02-l5",
      title: "Build: little calculators",
      minutes: 15,
      intro: "Put it all together and build tools you'd actually use.",
      body: [
        { t: "text", html: `<p>You now know enough to build useful little programs. Almost every program follows the same three-step shape:</p>` },
        { t: "steps", title: "Input, process, output", items: [
          "<b>Input</b>: get the data (from <code>input()</code> or variables).",
          "<b>Process</b>: calculate with it.",
          "<b>Output</b>: <code>print()</code> the result clearly.",
        ]},
        { t: "analogy", html: `A juicer: oranges go in (input), it squeezes them (process), juice comes out (output). Before writing any code, ask yourself: what goes in, what happens to it, what comes out?` },
        { t: "text", html: `<p>Here's a tip calculator built that way. Read it line by line before running:</p>` },
        { t: "code", code: `# Input
bill = float(input("Bill amount: "))
tip_percent = int(input("Tip %: "))

# Process
tip = bill * tip_percent / 100
total = bill + tip

# Output
print("Tip:", round(tip, 2))
print("Total:", round(total, 2))`, run: true, inputs: ["40", "15"] },
        { t: "tip", html: `Use comments to label the three parts. It makes your programs easy to read, and planning in steps is how professionals think.` },
        { t: "text", html: `<p>Converting temperature uses a formula: Fahrenheit = Celsius times 9/5, plus 32.</p>` },
        { t: "code", code: `celsius = 25
fahrenheit = celsius * 9 / 5 + 32
print(celsius, "C is", fahrenheit, "F")`, run: true },
        { t: "predict", code: `price = 20
quantity = 3
discount = 10
total = price * quantity - discount
print(total)`, answer: "50", explain: `Multiplication first: 20 * 3 = 60, then subtract the discount: 60 - 10 = 50.` },
        { t: "quiz", q: "In the tip calculator, why do we use <code>float()</code> for the bill?", options: ["Because float is faster", "Because a bill can have pence/decimals like 23.50", "Because input() only works with float", "No reason, int is the same"], answer: 1, explain: "Bills often have decimals. int(\"23.50\") would crash with ValueError, but float handles it." },
      ],
      simpler: `<p>Writing a calculator is like doing a word problem at school, but you let Python do the arithmetic. First write down what you're given (the inputs), then the formula (the process), then say the answer clearly (the output). Same three steps, every time.</p>`,
      exercises: [
        {
          id: "m02-l5-e1",
          title: "Split the bill",
          prompt: `<p>Dinner with friends! Ask for the bill (<code>Bill: </code>) and number of people (<code>People: </code>). Print each person's share rounded to 2 decimals:</p><pre class="expected">Bill: 90\nPeople: 4\nEach pays: 22.5</pre>`,
          starter: `# Input\n\n# Process\n\n# Output\n`,
          inputs: ["90", "4"],
          hints: [
            "The bill can have decimals, so use <code>float(input(...))</code>. People is a whole number: <code>int(input(...))</code>.",
            "Share = bill / people.",
            "<code>print(\"Each pays:\", round(share, 2))</code>",
          ],
          solution: `bill = float(input("Bill: "))\npeople = int(input("People: "))\nshare = bill / people\nprint("Each pays:", round(share, 2))`,
          explain: `<p>Input: bill as a float, people as an int. Process: divide. Output: round to 2 decimal places, because money has pence.</p>`,
          tests: `
last = _output.strip().split("\\n")[-1].strip()
assert last == "Each pays: 22.5", "With 90 and 4 expected 'Each pays: 22.5', got " + repr(last)
o = _run_with(["100", "3"]).strip().split("\\n")[-1].strip()
assert o == "Each pays: 33.33", "With 100 and 3 expected 'Each pays: 33.33' (rounded to 2 decimals), got " + repr(o)
o = _run_with(["45.5", "2"]).strip().split("\\n")[-1].strip()
assert o == "Each pays: 22.75", "With 45.5 and 2 expected 'Each pays: 22.75', got " + repr(o)
`,
        },
        {
          id: "m02-l5-e2",
          title: "Temperature converter",
          prompt: `<p>Ask for a temperature in Celsius (<code>Celsius: </code>, may be a decimal) and print it in Fahrenheit (F = C * 9 / 5 + 32), rounded to 1 decimal:</p><pre class="expected">Celsius: 37\nFahrenheit: 98.6</pre>`,
          starter: ``,
          inputs: ["37"],
          hints: [
            "<code>c = float(input(\"Celsius: \"))</code>",
            "<code>f = c * 9 / 5 + 32</code>",
            "<code>print(\"Fahrenheit:\", round(f, 1))</code>",
          ],
          solution: `c = float(input("Celsius: "))\nf = c * 9 / 5 + 32\nprint("Fahrenheit:", round(f, 1))`,
          explain: `<p>The formula goes straight into Python. Multiplication and division happen before + 32, exactly as in maths, so no brackets are needed.</p>`,
          tests: `
last = _output.strip().split("\\n")[-1].strip()
assert last == "Fahrenheit: 98.6", "With 37 expected 'Fahrenheit: 98.6', got " + repr(last)
for c, f in [("0", "32.0"), ("100", "212.0"), ("-40", "-40.0"), ("21.5", "70.7")]:
    o = _run_with([c]).strip().split("\\n")[-1].strip()
    assert o == "Fahrenheit: " + f, "With " + c + " expected 'Fahrenheit: " + f + "', got " + repr(o)
`,
        },
        {
          id: "m02-l5-e3",
          title: "Seconds breakdown",
          prompt: `<p>Ask for a number of seconds (<code>Seconds: </code>) and break it into hours, minutes and seconds:</p><pre class="expected">Seconds: 3725\n1 h 2 min 5 s</pre><p>This is a real logic puzzle. Think before you type!</p>`,
          starter: ``,
          inputs: ["3725"],
          hints: [
            "An hour has 3600 seconds. Hours = <code>total // 3600</code>.",
            "What's left after the hours? <code>rest = total % 3600</code>.",
            "From the rest: minutes = <code>rest // 60</code>, seconds = <code>rest % 60</code>.",
            "<code>print(h, \"h\", m, \"min\", s, \"s\")</code>",
          ],
          solution: `total = int(input("Seconds: "))\nh = total // 3600\nrest = total % 3600\nm = rest // 60\ns = rest % 60\nprint(h, "h", m, "min", s, "s")`,
          explain: `<p>Peel off the biggest unit first. 3725 // 3600 = 1 hour, leaving 3725 % 3600 = 125 seconds. 125 // 60 = 2 minutes, and 125 % 60 = 5 seconds. Breaking a problem into smaller steps like this is the heart of programming.</p>`,
          tests: `
last = _output.strip().split("\\n")[-1].strip()
assert last == "1 h 2 min 5 s", "With 3725 expected '1 h 2 min 5 s', got " + repr(last)
for t, w in [("59", "0 h 0 min 59 s"), ("7200", "2 h 0 min 0 s"), ("86399", "23 h 59 min 59 s")]:
    o = _run_with([t]).strip().split("\\n")[-1].strip()
    assert o == w, "With " + t + " seconds expected '" + w + "', got " + repr(o)
`,
        },
      ],
      recap: [
        "Most programs are input, process, output.",
        "Plan the formula first, then translate it into Python.",
        "Big units first: use <code>//</code> to take them out and <code>%</code> for what's left.",
      ],
    },
  ],
});
