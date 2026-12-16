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

// ── Enrichment: extra explanation, real-life examples, common mistakes, walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m02");
  const L = (id) => m.lessons.find(l => l.id === id);
  const E = (id) => m.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const add = (id, blocks) => { const b = L(id).body; let i = b.length; for (let j = b.length - 1; j >= 0; j--) if (b[j].t === "quiz") { i = j; break; } b.splice(i, 0, ...blocks); };
  const simpler = (id, html) => { L(id).simpler += html; };
  const walk = (id, html, ...hints) => { const e = E(id); e.explain += html; e.hints.push(...hints); };

  // ── Lesson 1: variables ──
  add("m02-l1", [
    { t: "text", html: `<h3>Why bother with variables?</h3><p>Imagine a shop program that uses the price £4 in twenty different places. When the price changes to £5, you'd have to find and fix all twenty. With a variable, you write <code>price = 4</code> once, use <code>price</code> everywhere, and change one line when the price changes. Variables also give values <b>meaning</b>: <code>price * qty</code> tells a story, while <code>4 * 3</code> is just numbers.</p><h3>Walking through it line by line</h3><ol><li><code>price = 4</code>: Python makes a box, writes "price" on its label, and puts 4 inside.</li><li><code>qty = 3</code>: a second box called "qty" holding 3.</li><li><code>total = price * qty</code>: Python looks inside both boxes (4 and 3), multiplies them, and puts 12 in a new box called "total".</li><li><code>print("Total:", total)</code>: Python looks inside "total" and shows 12.</li></ol><p>Good names make code easy to read: <code>total_price</code> beats <code>tp</code>, and <code>tp</code> beats <code>x</code>. Use lowercase words joined with underscores. Python people call this snake_case.</p>` },
    { t: "code", code: `price = 4\nqty = 3\ntotal = price * qty\nprint("Total:", total)`, run: true },
    { t: "fun", html: `Your Instagram follower count, your phone's battery percentage, the number on your Spotify "Liked Songs" playlist: each one is a variable inside a program, a named box holding a value that gets updated when things change.` },
    { t: "mistake", html: `<p>Putting the variable name in quotes when you print it:</p><pre class="code">name = "Riya"\nprint("name")</pre><p>This prints the word <b>name</b>, not Riya! Quotes mean "this exact text". <b>Fix:</b> no quotes around a variable: <code>print(name)</code> looks inside the box and prints <b>Riya</b>.</p>` },
  ]);
  walk("m02-l1-e1", `<p><b>Line by line:</b></p><ol><li><code>name = "Ananya"</code> stores text, so it needs quotes.</li><li><code>age = 21</code> stores a number, so no quotes.</li><li><code>print(name)</code> looks inside the name box and shows it.</li><li><code>print(age)</code> does the same for age, on the next line.</li></ol>`,
    `It looks like:<br><code>name = "..."</code><br><code>age = number</code><br><code>print(name)</code><br><code>print(age)</code>`);
  walk("m02-l1-e2", `<p><b>Line by line:</b> each print has two parts: a label in quotes (shown exactly) and a variable without quotes (Python fetches its value). <code>print("Name:", name)</code> becomes "Name: Zara". Because you used the variables, changing <code>name</code> at the top would update the output automatically.</p>`,
    `It looks like: <code>print("Label:", variable)</code>, three times.`);

  // ── Lesson 2: changing variables ──
  add("m02-l2", [
    { t: "text", html: `<h3>Why <code>x = x + 1</code> isn't nonsense</h3><p>In maths, <code>x = x + 1</code> is impossible. In Python, <code>=</code> isn't "equals", it's "store". And Python always works out the <b>right side first</b>, then stores the result in the name on the left. So for <code>x = x + 1</code> when x is 5:</p><ol><li>Right side: look inside x (5), add 1, get 6.</li><li>Store 6 in x. The old 5 is replaced.</li></ol><p>The shortcuts do the same thing with less typing: <code>x += 1</code> (add), <code>x -= 2</code> (subtract), <code>x *= 3</code> (multiply). Read <code>lives -= 1</code> as "lives goes down by one".</p>` },
    { t: "code", code: `lives = 3\nprint("Lives:", lives)\nlives -= 1\nprint("Ouch! Lives:", lives)\nlives += 2\nprint("Bonus! Lives:", lives)`, run: true },
    { t: "fun", html: `Your step-counter app does <code>steps = steps + 1</code> every time your phone feels a step. A bank app does <code>balance = balance - price</code> when you pay for coffee. Every score in every game you've played went up with a line just like <code>score += 10</code>.` },
    { t: "mistake", html: `<p>Doing the maths but not storing it:</p><pre class="code">score = 10\nscore + 5\nprint(score)</pre><p>This prints <b>10</b>. <code>score + 5</code> calculates 15 and then throws it away, because nothing stored it. <b>Fix:</b> <code>score = score + 5</code> or <code>score += 5</code>.</p>` },
  ]);
  simpler("m02-l2", `<p>Think of a whiteboard with "score: 10" on it. To add 5, you read 10, work out 15, rub out the old number and write 15. That's exactly <code>score = score + 5</code>.</p>`);
  walk("m02-l2-e1", `<p>Each <code>level += 1</code> reads the current level, adds 1, and stores it back: 1 becomes 2, 2 becomes 3, 3 becomes 4. The print after each one shows the new value.</p>`,
    `It looks like a pair of lines, repeated three times: <code>level += 1</code> then <code>print(level)</code>.`);
  walk("m02-l2-e2", `<p>Bonus: Python also has a one-line swap, <code>left, right = right, left</code>, which you'll see again in DSA. But the temp-cup version shows you exactly what's happening.</p>`,
    `It looks like: <code>temp = left</code>, <code>left = right</code>, <code>right = temp</code>.`);
  walk("m02-l2-e3", `<p><b>The trace:</b></p><ol><li><code>p = 2</code>: p is 2.</li><li><code>q = p + 3</code>: q is 2 + 3 = 5.</li><li><code>p = q * 2</code>: uses the NEW q, so p is 10.</li><li><code>q = q - p</code>: q is 5 - 10 = -5.</li></ol><p>The final print shows q, which is -5. The trick is always using the latest value in each box.</p>`,
    `It looks like: <code>answer = the number you traced</code>`);

  // ── Lesson 3: numbers ──
  add("m02-l3", [
    { t: "text", html: `<h3>Three kinds of division, explained with sweets</h3><p>You have 17 sweets and 5 friends:</p><ul><li><code>17 / 5</code> is <b>3.4</b>: normal division, always gives a decimal (a <i>float</i>), even <code>10 / 2</code> gives 5.0.</li><li><code>17 // 5</code> is <b>3</b>: whole sweets each friend gets. It chops off the decimal part.</li><li><code>17 % 5</code> is <b>2</b>: the sweets left over (the remainder).</li></ul><p>Python also follows the maths order of operations: brackets first, then <code>**</code> (powers), then <code>* / // %</code>, and <code>+ -</code> last. When in doubt, add brackets. They never hurt and they make your intention clear.</p><p>Whole numbers are called <b>ints</b> (integers) and decimals are <b>floats</b>. Mixing them is fine: <code>2 + 0.5</code> is 2.5.</p>` },
    { t: "code", code: `print(17 / 5)\nprint(17 // 5)\nprint(17 % 5)\nprint(2 ** 10)\nprint((2 + 3) * 4, 2 + 3 * 4)`, run: true },
    { t: "predict", code: `print(7 // 2, 7 % 2)`, answer: "3 1", explain: "7 // 2 is how many whole 2s fit in 7: three. 7 % 2 is what's left over: 1. (Any odd number % 2 is 1, which is how programs test for odd numbers.)" },
    { t: "fun", html: `The <code>%</code> operator is everywhere. Apps check if a number is even with <code>n % 2 == 0</code>. Clocks wrap round with <code>% 12</code> or <code>% 24</code>. And when YouTube shows a 225-second video as <b>3:45</b>, it's doing <code>225 // 60</code> (3 minutes) and <code>225 % 60</code> (45 seconds).` },
    { t: "mistake", html: `<p>Forgetting brackets when calculating an average:</p><pre class="code">average = 10 + 20 / 2\nprint(average)</pre><p>This prints <b>20.0</b>, not 15, because division happens before addition: 20 / 2 = 10, then 10 + 10. <b>Fix:</b> <code>average = (10 + 20) / 2</code>.</p>` },
  ]);
  walk("m02-l3-e1", `<p><b>Line by line:</b> <code>sweets // friends</code> is 47 // 6 = 7, because six friends times seven sweets is 42. <code>sweets % friends</code> is what's left: 47 - 42 = 5. Using the variables (not 47 and 6) means the code still works if the numbers change.</p>`,
    `It looks like: <code>print("Each friend gets", a // b)</code> and <code>print("Left over:", a % b)</code>`);
  walk("m02-l3-e2", `<p><b>Line by line:</b> <code>radius ** 2</code> is 5 × 5 = 25. Then <code>pi * 25</code> is 78.53975. Python does the power before the multiply, so no brackets are needed. <code>round(area, 2)</code> keeps two decimals: 78.54.</p>`,
    `It looks like: <code>area = pi * radius ** 2</code> then <code>print(round(area, 2))</code>`);
  walk("m02-l3-e3", `<p><b>Line by line:</b> <code>total // 60</code> asks how many full hours fit: 135 // 60 = 2. <code>total % 60</code> gives the minutes left over: 135 - 120 = 15. The print joins the numbers and words with spaces automatically.</p>`,
    `It looks like: <code>hours = total // 60</code>, <code>minutes = total % 60</code>, then one print.`);

  // ── Lesson 4: input ──
  add("m02-l4", [
    { t: "text", html: `<h3>What <code>input()</code> really does</h3><p>When Python reaches <code>input("Age: ")</code>, it shows the prompt, <b>pauses</b>, and waits for the person to type something and press Enter. Whatever they typed comes back as <b>text</b>, always, even if it looks like a number. The keyboard only sends characters, so "21" arrives as the two characters 2 and 1.</p><p>That's why we wrap it: <code>age = int(input("Age: "))</code>. Read it from the inside out:</p><ol><li><code>input("Age: ")</code> runs first and gives the text <code>"21"</code>.</li><li><code>int(...)</code> turns that text into the number 21.</li><li><code>age = ...</code> stores the number.</li></ol><p>Use <code>int()</code> for whole numbers and <code>float()</code> for numbers that might have decimals. On this site, type your inputs in the <b>Inputs</b> box under the editor, one per line, before pressing Run.</p>` },
    { t: "code", code: `name = input("What's your name? ")\nprint("Hi", name, "nice to meet you!")`, run: true, inputs: ["Hari"] },
    { t: "fun", html: `Every login box, search bar and WhatsApp message field is <code>input</code>: the program receives your text and decides what to do with it. When you type 25 into an "age" box on a website, the site really receives the text "25" and converts it, exactly like <code>int()</code>.` },
    { t: "mistake", html: `<p>Using <code>int()</code> when the number has a decimal point:</p><pre class="code">price = int(input("Price: "))   # she types 2.5</pre><p>This crashes with <code>ValueError: invalid literal for int()</code>, because "2.5" isn't a whole number. <b>Fix:</b> use <code>float(input("Price: "))</code> for prices, heights, temperatures and anything else that can have decimals.</p>` },
  ]);
  simpler("m02-l4", `<p>Remember the rule in five words: <b>input always gives you text</b>. If you want to do maths with it, convert it first with <code>int()</code> or <code>float()</code>.</p>`);
  walk("m02-l4-e1", `<p><b>Line by line:</b> <code>input("Name: ")</code> shows the prompt and waits, and the typed name is stored in <code>name</code>. Then <code>"Hello, " + name + "!"</code> glues three pieces of text together with no extra spaces, so the ! sits right after the name.</p>`,
    `It looks like: <code>name = input("Name: ")</code> then <code>print("Hello, " + name + "!")</code>`);
  walk("m02-l4-e2", `<p><b>Line by line:</b> <code>input("Age: ")</code> gives text like "21". <code>int(...)</code> turns it into the number 21, which is stored in <code>age</code>. Then <code>age + 10</code> is real maths, 31, printed after the label. Without <code>int</code>, Python would try to add text and a number and crash.</p>`,
    `It looks like: <code>age = int(input("Age: "))</code> then <code>print("In 10 years you will be", age + 10)</code>`);
  walk("m02-l4-e3", `<p><b>Line by line:</b> each input is wrapped in <code>float()</code>, because the numbers can have decimals: "2.5" becomes 2.5 and "1.25" becomes 1.25. Then <code>a + b</code> is a real sum, 3.75. With <code>int()</code> instead, "2.5" would crash the program.</p>`,
    `It looks like: <code>a = float(input("First: "))</code>, the same for b, then <code>print("Sum:", a + b)</code>`);

  // ── Lesson 5: calculators ──
  add("m02-l5", [
    { t: "text", html: `<h3>The recipe behind every small program: Input, Process, Output</h3><p>Almost every program you'll write in this module has the same three parts:</p><ol><li><b>Input:</b> get the values (from <code>input()</code> or variables). Convert them to numbers.</li><li><b>Process:</b> do the calculation and store the result in a well-named variable.</li><li><b>Output:</b> print the result neatly, rounded if needed.</li></ol><p>Before writing code, say the plan in English. For a tip calculator: "Ask for the bill. Work out 10% of it. Add it to the bill. Print both." Now each sentence becomes one line of code. Planning first is the secret to never staring at a blank editor: you're not inventing code, you're translating your sentences.</p><p>Let's see the tip calculator built from that exact plan. Each line matches one sentence.</p>` },
    { t: "code", code: `bill = float(input("Bill: "))\ntip = bill * 0.1\nprint("Tip:", round(tip, 2))\nprint("Total:", round(bill + tip, 2))`, run: true, inputs: ["40"] },
    { t: "fun", html: `The fare estimate in a taxi app, the currency converter at the top of Google, a BMI calculator, the "you save £3.20" line in a shopping cart: they're all Input, Process, Output programs, just like the ones you're building now, only with a nicer screen on top.` },
    { t: "mistake", html: `<p>Forgetting how many decimals to keep:</p><pre class="code">print(round(22.456))</pre><p>This prints <b>22</b>, because <code>round()</code> with one value rounds to a whole number. <b>Fix:</b> tell it how many decimal places you want: <code>round(22.456, 2)</code> gives <b>22.46</b>.</p>` },
  ]);
  simpler("m02-l5", `<p>Next time you're stuck, write three comments first: <code># input</code>, <code># process</code>, <code># output</code>. Then fill in one line under each. Small steps, never a blank page.</p>`);
  walk("m02-l5-e1", `<p><b>Line by line:</b> the bill can have pence, so it uses <code>float</code>. People is a whole number, so it uses <code>int</code>. <code>share = bill / people</code> divides it up, and <code>round(share, 2)</code> keeps it to pounds and pence.</p>`,
    `It looks like: two input lines, <code>share = bill / people</code>, then <code>print("Each pays:", round(share, 2))</code>`);
  walk("m02-l5-e2", `<p><b>Line by line:</b> <code>float(input(...))</code> reads the Celsius value, which might have decimals. The formula <code>c * 9 / 5 + 32</code> follows the maths order: multiply and divide first, then add 32. For 37 that's 98.6. <code>round(f, 1)</code> keeps one decimal.</p>`,
    `It looks like: <code>c = float(input("Celsius: "))</code>, <code>f = c * 9 / 5 + 32</code>, <code>print("Fahrenheit:", round(f, 1))</code>`);
  walk("m02-l5-e3", ``, `It looks like: <code>h = total // 3600</code>, <code>rest = total % 3600</code>, <code>m = rest // 60</code>, <code>s = rest % 60</code>`);
})();
