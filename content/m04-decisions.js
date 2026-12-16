COURSE.add({
  id: "m04",
  title: "Making Decisions",
  tagline: "True, False, if and else: teach your programs to think.",
  lessons: [
    {
      id: "m04-l1",
      title: "True, False and comparisons",
      minutes: 12,
      intro: "Every decision a program makes comes down to one question: True or False?",
      body: [
        { t: "text", html: `<p>Python has a type with only two values: <code>True</code> and <code>False</code>. It's called a <b>boolean</b> (or <code>bool</code>), named after the mathematician George Boole.</p>
<p>You get booleans by <b>comparing</b> things:</p>` },
        { t: "code", code: `print(5 > 3)
print(5 < 3)
print(10 == 10)
print(10 != 10)`, run: true },
        { t: "table", head: ["Operator", "Means", "Example", "Result"], rows: [
          ["<code>==</code>", "equal to", "<code>3 == 3</code>", "True"],
          ["<code>!=</code>", "not equal to", "<code>3 != 4</code>", "True"],
          ["<code>&gt;</code>", "greater than", "<code>2 &gt; 5</code>", "False"],
          ["<code>&lt;</code>", "less than", "<code>2 &lt; 5</code>", "True"],
          ["<code>&gt;=</code>", "greater than or equal", "<code>5 &gt;= 5</code>", "True"],
          ["<code>&lt;=</code>", "less than or equal", "<code>6 &lt;= 5</code>", "False"],
        ]},
        { t: "warn", html: `<code>=</code> and <code>==</code> are completely different. <code>x = 5</code> <b>stores</b> 5 in x. <code>x == 5</code> <b>asks</b> "is x equal to 5?" and answers True or False. Mixing them up is the number one beginner bug.` },
        { t: "analogy", html: `A comparison is a yes/no question. <code>age &gt;= 18</code> is a bouncer asking "Are you 18 or over?" The answer is always just yes (True) or no (False).` },
        { t: "text", html: `<p>You can store the answer in a variable, and compare strings too. String comparison is case-sensitive:</p>` },
        { t: "code", code: `age = 20
is_adult = age >= 18
print(is_adult)
print("cat" == "cat")
print("Cat" == "cat")
print(type(True))`, run: true },
        { t: "tip", html: `Python lets you chain comparisons like in maths: <code>0 &lt;= score &lt;= 100</code> checks that score is between 0 and 100.` },
        { t: "predict", code: `x = 7
print(x > 5)
print(x == 7.0)
print(x != 7)
print(3 < x <= 7)`, answer: "True\nTrue\nFalse\nTrue", explain: `7 is greater than 5. 7 equals 7.0 (same value). 7 != 7 is False because they ARE equal. And 3 < 7 <= 7 is True because both parts hold.` },
        { t: "quiz", q: "Which line checks whether <code>password</code> is \"opensesame\"?", options: ["password = \"opensesame\"", "password == \"opensesame\"", "password is opensesame", "password => \"opensesame\""], answer: 1, explain: "== compares. A single = would store the value instead of checking it." },
      ],
      simpler: `<p>Think of a light switch with only two positions: ON (True) and OFF (False). Every comparison flips the switch to one of them. "Is 5 bigger than 3?" ON. "Is 2 bigger than 9?" OFF.</p>
<p>One = puts something in a box. Two == asks a question.</p>`,
      exercises: [
        {
          id: "m04-l1-e1",
          title: "Is it a pass?",
          prompt: `<p>A test is passed with 50 or more. Given <code>score = 63</code>, create a variable <code>passed</code> that holds <code>True</code> or <code>False</code> using a comparison, then print it:</p><pre class="expected">True</pre>`,
          starter: `score = 63\n`,
          hints: [
            "\"50 or more\" is <code>&gt;= 50</code>.",
            "<code>passed = score &gt;= 50</code>",
          ],
          solution: `score = 63\npassed = score >= 50\nprint(passed)`,
          explain: `<p><code>score &gt;= 50</code> is a question that Python answers with True. Storing it in a variable lets you use the answer later.</p>`,
          tests: `
assert "passed" in globals(), "Create a variable called passed."
assert passed is True, "With score = 63, passed should be True, but it is " + repr(passed)
assert ">=" in _src, "Use a comparison like score >= 50, so it works for any score."
assert _output.strip() == "True", "Print passed. You printed " + repr(_output.strip())
`,
        },
        {
          id: "m04-l1-e2",
          title: "Comparison detective",
          prompt: `<p>Ask for two whole numbers (prompts <code>a: </code> and <code>b: </code>). Print three lines: whether a equals b, whether a is bigger than b, and whether a is less than or equal to b:</p><pre class="expected">a: 4\nb: 9\nFalse\nFalse\nTrue</pre>`,
          starter: ``,
          inputs: ["4", "9"],
          hints: [
            "Remember <code>int(input(...))</code>, otherwise you'll compare text.",
            "<code>print(a == b)</code>, <code>print(a &gt; b)</code>, <code>print(a &lt;= b)</code>",
          ],
          solution: `a = int(input("a: "))\nb = int(input("b: "))\nprint(a == b)\nprint(a > b)\nprint(a <= b)`,
          explain: `<p>Each comparison prints True or False. Converting with int() matters here: as text, "10" &lt; "9" is True, because text compares letter by letter!</p>`,
          tests: `
for ins, want in [(["4", "9"], ["False", "False", "True"]), (["5", "5"], ["True", "False", "True"]), (["10", "9"], ["False", "True", "False"])]:
    lines = [l.strip() for l in _run_with(ins).strip().split("\\n")][-3:]
    assert lines == want, "With a=" + ins[0] + " and b=" + ins[1] + " expected " + ", ".join(want) + " but got " + ", ".join(lines) + ". Did you convert with int()?"
`,
        },
      ],
      recap: [
        "Booleans are <code>True</code> or <code>False</code>.",
        "Compare with <code>== != &gt; &lt; &gt;= &lt;=</code>.",
        "<code>=</code> stores; <code>==</code> compares.",
      ],
    },

    {
      id: "m04-l2",
      title: "if and else",
      minutes: 14,
      intro: "Run some code only when a condition is True, and something else otherwise.",
      body: [
        { t: "text", html: `<p>Now your programs can choose what to do. An <code>if</code> statement runs a block of code <b>only if</b> a condition is True:</p>` },
        { t: "code", code: `temperature = 28
if temperature > 25:
    print("It's hot! Wear sunscreen.")
print("Have a nice day")`, run: true },
        { t: "steps", title: "The shape of an if", items: [
          "The word <code>if</code>, then a condition, then a <b>colon</b> <code>:</code>.",
          "The lines that belong to the if are <b>indented</b> by 4 spaces. This is the \"block\".",
          "When the indentation ends, the if is over. That line always runs.",
        ]},
        { t: "text", html: `<p>Add <code>else</code> for what to do when the condition is False. Exactly one of the two blocks will run, never both:</p>` },
        { t: "code", code: `age = 15
if age >= 18:
    print("You can vote.")
else:
    print("Not yet!")
    print("Only", 18 - age, "years to go.")`, run: true },
        { t: "analogy", html: `It's a fork in a path. The condition is the signpost: if it says True you go left (the if block), otherwise you go right (the else block). Either way, both paths meet again afterwards.` },
        { t: "warn", html: `Indentation is not decoration in Python: it's how Python knows which lines are inside the if. Forgetting the colon or the indent gives a <code>SyntaxError</code> or <code>IndentationError</code>.` },
        { t: "code", code: `x = 5
if x > 3
    print("big")`, run: true, error: true },
        { t: "text", html: `<p>A classic use of <code>%</code> from Module 2: a number is even if dividing by 2 leaves remainder 0.</p>` },
        { t: "code", code: `n = int(input("Number: "))
if n % 2 == 0:
    print(n, "is even")
else:
    print(n, "is odd")`, run: true, inputs: ["7"] },
        { t: "predict", code: `money = 10
price = 12
if money >= price:
    print("Buy it")
    money = money - price
else:
    print("Save up")
print(money)`, answer: "Save up\n10", explain: `10 >= 12 is False, so the else block runs and money is never changed. The last print isn't indented, so it always runs: 10.` },
        { t: "predict", code: `x = 3
if x > 1:
    x = x * 2
if x > 5:
    x = x + 100
print(x)`, answer: "106", explain: `These are two separate ifs, checked one after the other. First, 3 > 1 so x becomes 6. Then 6 > 5 is True as well, so x becomes 106.` },
        { t: "quiz", q: "How does Python know which lines belong inside an if?", options: ["They are in curly braces", "They are indented under the if line", "They end with a semicolon", "They are in capital letters"], answer: 1, explain: "Indentation (normally 4 spaces) marks the block. The editor adds it automatically after a colon." },
      ],
      simpler: `<p><code>if</code> is just "if this is true, do that". Like: if it's raining, take an umbrella. <code>else</code> is "otherwise": otherwise, take sunglasses.</p>
<p>The colon <code>:</code> is like saying "then...", and the indented lines are the things you do.</p>`,
      exercises: [
        {
          id: "m04-l2-e1",
          title: "Even or odd",
          prompt: `<p>Ask for a whole number (prompt <code>Number: </code>) and print <code>even</code> or <code>odd</code>:</p><pre class="expected">Number: 14\neven</pre>`,
          starter: ``,
          inputs: ["14"],
          hints: [
            "<code>n % 2</code> is 0 for even numbers.",
            "<code>if n % 2 == 0:</code> then the indented print, then <code>else:</code>.",
          ],
          solution: `n = int(input("Number: "))\nif n % 2 == 0:\n    print("even")\nelse:\n    print("odd")`,
          explain: `<p>The remainder after dividing by 2 is either 0 (even) or 1 (odd). This pattern, <code>n % 2 == 0</code>, is one you'll use for the rest of your coding life.</p>`,
          tests: `
for n, w in [("14", "even"), ("7", "odd"), ("0", "even"), ("-3", "odd")]:
    last = _run_with([n]).strip().split("\\n")[-1].strip()
    assert last == w, "For " + n + " expected " + w + " but got " + repr(last)
`,
        },
        {
          id: "m04-l2-e2",
          title: "Password check",
          prompt: `<p>Ask for a password (prompt <code>Password: </code>). If it's exactly <code>python123</code> print <code>Access granted</code>, otherwise print <code>Access denied</code>.</p><pre class="expected">Password: python123\nAccess granted</pre>`,
          starter: ``,
          inputs: ["python123"],
          hints: [
            "Compare strings with <code>==</code>.",
            "<code>if password == \"python123\":</code>",
          ],
          solution: `password = input("Password: ")\nif password == "python123":\n    print("Access granted")\nelse:\n    print("Access denied")`,
          explain: `<p>String comparison is exact: "Python123" (capital P) would be denied. That's how real password checks work too.</p>`,
          tests: `
for p, w in [("python123", "Access granted"), ("Python123", "Access denied"), ("hello", "Access denied")]:
    last = _run_with([p]).strip().split("\\n")[-1].strip()
    assert last == w, "For the password " + repr(p) + " expected " + repr(w) + " but got " + repr(last)
`,
        },
        {
          id: "m04-l2-e3",
          title: "The bigger number",
          prompt: `<p>Ask for two numbers (<code>a: </code> and <code>b: </code>, may be decimals) and print the bigger one. If they're equal, print either one. <b>Don't use the max() function</b>; use if/else.</p><pre class="expected">a: 3.5\nb: 8\n8.0</pre>`,
          starter: ``,
          inputs: ["3.5", "8"],
          hints: [
            "Use <code>float(input(...))</code> for both.",
            "<code>if a &gt; b:</code> print a, <code>else:</code> print b.",
          ],
          solution: `a = float(input("a: "))\nb = float(input("b: "))\nif a > b:\n    print(a)\nelse:\n    print(b)`,
          explain: `<p>If a is bigger, print a. Otherwise b is bigger or they're equal, and printing b is correct in both cases. Thinking about the "equal" case is a sign of a careful programmer.</p>`,
          tests: `
assert "max(" not in _src, "Try it with if/else instead of max()."
for ins, w in [(["3.5", "8"], 8.0), (["10", "2"], 10.0), (["4", "4"], 4.0), (["-1", "-5"], -1.0)]:
    last = _run_with(ins).strip().split("\\n")[-1].strip()
    try:
        val = float(last)
    except ValueError:
        val = None
    assert val == w, "With a=" + ins[0] + ", b=" + ins[1] + " expected " + str(w) + " but got " + repr(last)
`,
        },
      ],
      recap: [
        "<code>if condition:</code> runs the indented block only when the condition is True.",
        "<code>else:</code> runs when it's False. Exactly one of them runs.",
        "Colon at the end, 4-space indent for the block.",
      ],
    },

    {
      id: "m04-l3",
      title: "elif: more than two choices",
      minutes: 13,
      intro: "Check several conditions in order and pick the first one that fits.",
      body: [
        { t: "text", html: `<p>Sometimes there are more than two options. <code>elif</code> (short for "else if") adds extra checks. Python tests them <b>from top to bottom</b> and runs only the <b>first</b> block whose condition is True. The rest are skipped.</p>` },
        { t: "code", code: `score = 72
if score >= 90:
    print("A")
elif score >= 70:
    print("B")
elif score >= 50:
    print("C")
else:
    print("Fail")`, run: true },
        { t: "steps", title: "What happens with score = 72", items: [
          "Is 72 >= 90? False, so skip.",
          "Is 72 >= 70? True, so print B...",
          "...and stop. The remaining elif and else are not even checked.",
        ]},
        { t: "analogy", html: `It's like sorting post into pigeonholes from the top: you check the first slot, then the next, and the moment a letter fits, you drop it in and move on. The <code>else</code> is the "everything else" box at the bottom.` },
        { t: "warn", html: `Order matters! If you check <code>score &gt;= 50</code> first, a score of 95 would get a C, because 95 &gt;= 50 is True and Python stops at the first True. Put the strictest condition first.` },
        { t: "predict", code: `x = 95
if x >= 50:
    print("C")
elif x >= 70:
    print("B")
elif x >= 90:
    print("A")`, answer: "C", explain: `95 >= 50 is True, so it prints C and stops, even though A would be correct. Wrong order is a classic logic bug.` },
        { t: "text", html: `<p>Compare <b>one if/elif chain</b> with <b>several separate ifs</b>. Separate ifs are all checked, so more than one can run:</p>` },
        { t: "code", code: `n = 15
if n % 3 == 0:
    print("divisible by 3")
if n % 5 == 0:
    print("divisible by 5")`, run: true },
        { t: "predict", code: `n = 15
if n % 3 == 0:
    print("three")
elif n % 5 == 0:
    print("five")
else:
    print("neither")`, answer: "three", explain: `15 is divisible by 3, so "three" prints and the chain stops. "five" never gets a chance, even though 15 is divisible by 5 too.` },
        { t: "quiz", q: "In an if/elif/else chain, how many blocks run?", options: ["All the True ones", "Exactly one", "At most two", "None unless there's an else"], answer: 1, explain: "With an else at the end, exactly one block runs: the first True one, or the else if none are True. (Without an else, possibly zero.)" },
      ],
      simpler: `<p>Think of choosing an outfit: "If it's snowing, wear a coat. Else if it's raining, take an umbrella. Else if it's sunny, wear sunglasses. Otherwise, just go." You pick <b>one</b> thing, the first one that matches, and then you're out the door.</p>`,
      exercises: [
        {
          id: "m04-l3-e1",
          title: "Grade calculator",
          prompt: `<p>Ask for a score (<code>Score: </code>, whole number) and print the grade:</p>
<table class="mini"><tr><td>90 and above</td><td>A</td></tr><tr><td>80 to 89</td><td>B</td></tr><tr><td>70 to 79</td><td>C</td></tr><tr><td>60 to 69</td><td>D</td></tr><tr><td>below 60</td><td>F</td></tr></table>
<pre class="expected">Score: 84\nB</pre>`,
          starter: ``,
          inputs: ["84"],
          hints: [
            "Start with the highest grade: <code>if score &gt;= 90:</code>",
            "Then <code>elif score &gt;= 80:</code> and so on. You don't need to check \"&lt;= 89\", because the earlier check already handled 90+.",
            "End with <code>else:</code> for F.",
          ],
          solution: `score = int(input("Score: "))\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelif score >= 60:\n    print("D")\nelse:\n    print("F")`,
          explain: `<p>By the time Python reaches <code>elif score &gt;= 80</code>, it already knows the score is below 90, so this branch means "80 to 89". Ordering from highest to lowest keeps every condition simple.</p>`,
          tests: `
for s, g in [("84", "B"), ("90", "A"), ("100", "A"), ("89", "B"), ("70", "C"), ("65", "D"), ("60", "D"), ("59", "F"), ("0", "F")]:
    last = _run_with([s]).strip().split("\\n")[-1].strip()
    assert last == g, "A score of " + s + " should be " + g + " but your program printed " + repr(last)
`,
        },
        {
          id: "m04-l3-e2",
          title: "Ticket prices",
          prompt: `<p>Cinema tickets depend on age (<code>Age: </code>): under 5 is free, 5 to 15 costs 6, 16 to 64 costs 10, and 65 or over costs 7. Print the price like this:</p><pre class="expected">Age: 30\nPrice: 10</pre><p>For free tickets print <code>Price: 0</code>.</p>`,
          starter: ``,
          inputs: ["30"],
          hints: [
            "Here it's easiest to go from the youngest: <code>if age &lt; 5:</code> then <code>elif age &lt;= 15:</code> ...",
            "Store the price in a variable inside each branch, then print once at the end: <code>print(\"Price:\", price)</code>",
          ],
          solution: `age = int(input("Age: "))\nif age < 5:\n    price = 0\nelif age <= 15:\n    price = 6\nelif age <= 64:\n    price = 10\nelse:\n    price = 7\nprint("Price:", price)`,
          explain: `<p>Each branch just sets <code>price</code>, and there's one print at the end. This is cleaner than four prints, and if the message format changes you only change one line.</p>`,
          tests: `
for a, p in [("30", 10), ("4", 0), ("5", 6), ("15", 6), ("16", 10), ("64", 10), ("65", 7), ("90", 7), ("0", 0)]:
    last = _run_with([a]).strip().split("\\n")[-1].strip()
    assert last == "Price: " + str(p), "For age " + a + " expected 'Price: " + str(p) + "' but got " + repr(last) + ". Check the boundary ages carefully."
`,
        },
        {
          id: "m04-l3-e3",
          title: "FizzBuzz (one number)",
          prompt: `<p>A famous interview puzzle! Ask for a number (<code>Number: </code>). Print <code>FizzBuzz</code> if it's divisible by both 3 and 5, <code>Fizz</code> if only by 3, <code>Buzz</code> if only by 5, and otherwise the number itself.</p><pre class="expected">Number: 10\nBuzz</pre>`,
          starter: ``,
          inputs: ["10"],
          hints: [
            "\"Divisible by 3\" is <code>n % 3 == 0</code>.",
            "Divisible by both 3 and 5 means divisible by 15.",
            "Order matters! Check the FizzBuzz case <b>first</b>, otherwise 15 would stop at Fizz.",
          ],
          solution: `n = int(input("Number: "))\nif n % 15 == 0:\n    print("FizzBuzz")\nelif n % 3 == 0:\n    print("Fizz")\nelif n % 5 == 0:\n    print("Buzz")\nelse:\n    print(n)`,
          explain: `<p>The trick is the order. 15 is divisible by 3 too, so if you checked <code>% 3</code> first you'd print Fizz and stop. Most specific condition first. You'll do the full FizzBuzz with a loop in Module 5.</p>`,
          tests: `
for n, w in [("10", "Buzz"), ("9", "Fizz"), ("15", "FizzBuzz"), ("30", "FizzBuzz"), ("7", "7"), ("3", "Fizz")]:
    last = _run_with([n]).strip().split("\\n")[-1].strip()
    assert last == w, "For " + n + " expected " + w + " but got " + repr(last)
`,
        },
      ],
      recap: [
        "<code>elif</code> adds more conditions; Python checks top to bottom.",
        "Only the first True branch runs; the rest are skipped.",
        "Order matters: most specific / strictest condition first.",
      ],
    },

    {
      id: "m04-l4",
      title: "and, or, not",
      minutes: 14,
      intro: "Combine conditions with logic, the same logic that powers every computer chip.",
      body: [
        { t: "text", html: `<p>Often one condition isn't enough. Python has three <b>logical operators</b> to combine them:</p>
<ul><li><code>and</code>: True only if <b>both</b> sides are True</li>
<li><code>or</code>: True if <b>at least one</b> side is True</li>
<li><code>not</code>: flips True to False and False to True</li></ul>` },
        { t: "code", code: `age = 25
has_ticket = True
if age >= 18 and has_ticket:
    print("Welcome to the concert!")

day = "Saturday"
if day == "Saturday" or day == "Sunday":
    print("Weekend!")

raining = False
if not raining:
    print("Let's go for a walk")`, run: true },
        { t: "text", html: `<p>These <b>truth tables</b> show every possible combination. They're worth learning by heart:</p>` },
        { t: "table", caption: "and / or", head: ["A", "B", "A and B", "A or B"], rows: [
          ["True", "True", "True", "True"],
          ["True", "False", "False", "True"],
          ["False", "True", "False", "True"],
          ["False", "False", "False", "False"],
        ]},
        { t: "table", caption: "not", head: ["A", "not A"], rows: [["True", "False"], ["False", "True"]] },
        { t: "analogy", html: `<code>and</code> is a strict parent: "You can go out if you've done your homework <b>and</b> tidied your room." Both, or no. <code>or</code> is a relaxed one: "You can have cake <b>or</b> ice cream", and getting either one counts as a yes. <code>not</code> is the contrarian friend who says the opposite of whatever you say.` },
        { t: "warn", html: `A very common bug: <code>if day == "Saturday" or "Sunday":</code>. This does NOT do what it looks like, and it's always True! Each side of <code>or</code> must be a full comparison: <code>day == "Saturday" or day == "Sunday"</code>.` },
        { t: "predict", code: `a = True
b = False
print(a and b)
print(a or b)
print(not b)
print(not a or b)`, answer: "False\nTrue\nTrue\nFalse", explain: `True and False is False. True or False is True. not False is True. For the last one, not happens first: not a is False, then False or False is False.` },
        { t: "predict", code: `x = 12
print(x > 10 and x < 20)
print(x < 5 or x > 100)
print(not (x == 12))`, answer: "True\nFalse\nFalse", explain: `12 is between 10 and 20 (both sides True). 12 is neither below 5 nor above 100 (both False). x == 12 is True, and not flips it to False.` },
        { t: "tip", html: `Order of operations: <code>not</code> first, then <code>and</code>, then <code>or</code>. When in doubt, use brackets to make your intention clear: <code>(a or b) and c</code>.` },
        { t: "quiz", q: "When is <code>x &lt; 0 or x &gt; 10</code> True?", options: ["When x is between 0 and 10", "When x is outside the range 0 to 10", "Never", "Always"], answer: 1, explain: "It's True when x is below 0 OR above 10, meaning x is outside the range. A number can't be both, so and would never be True here." },
      ],
      simpler: `<p>Think about entering a club:</p>
<ul><li><b>and</b>: you need ID <i>and</i> a ticket. Missing either one means no entry.</li>
<li><b>or</b>: you can pay by cash <i>or</i> card. Either works.</li>
<li><b>not</b>: "not banned". If you're banned, that's False and you can't come in.</li></ul>`,
      exercises: [
        {
          id: "m04-l4-e1",
          title: "Ride the rollercoaster",
          prompt: `<p>To ride, you must be at least 140 cm tall <b>and</b> at least 12 years old. Ask for height (<code>Height: </code>) and age (<code>Age: </code>), and print <code>You can ride!</code> or <code>Sorry, not today</code>.</p><pre class="expected">Height: 150\nAge: 13\nYou can ride!</pre>`,
          starter: ``,
          inputs: ["150", "13"],
          hints: [
            "Both conditions must be True, so use <code>and</code>.",
            "<code>if height &gt;= 140 and age &gt;= 12:</code>",
          ],
          solution: `height = int(input("Height: "))\nage = int(input("Age: "))\nif height >= 140 and age >= 12:\n    print("You can ride!")\nelse:\n    print("Sorry, not today")`,
          explain: `<p>With <code>and</code>, failing either requirement means no ride. Notice the tests check edge cases like exactly 140 cm. "At least" means <code>&gt;=</code>.</p>`,
          tests: `
for ins, w in [(["150", "13"], "You can ride!"), (["140", "12"], "You can ride!"), (["139", "30"], "Sorry, not today"), (["180", "11"], "Sorry, not today"), (["100", "5"], "Sorry, not today")]:
    last = _run_with(ins).strip().split("\\n")[-1].strip()
    assert last == w, "Height " + ins[0] + ", age " + ins[1] + ": expected " + repr(w) + " but got " + repr(last)
`,
        },
        {
          id: "m04-l4-e2",
          title: "Weekend detector",
          prompt: `<p>Ask for a day (<code>Day: </code>). Print <code>Weekend</code> if it's Saturday or Sunday, otherwise <code>Weekday</code>. It should work whatever capitals she types ("saturday", "SUNDAY"...).</p><pre class="expected">Day: sunday\nWeekend</pre>`,
          starter: `day = input("Day: ")\nif day == "Saturday" or "Sunday":\n    print("Weekend")\nelse:\n    print("Weekday")\n`,
          inputs: ["sunday"],
          hints: [
            "The starter code has the classic or bug: try typing Monday and see what happens.",
            "Each side of or needs a full comparison: <code>day == \"saturday\" or day == \"sunday\"</code>",
            "Make the input lowercase first with <code>.lower()</code> so the capitals don't matter.",
          ],
          solution: `day = input("Day: ").lower()\nif day == "saturday" or day == "sunday":\n    print("Weekend")\nelse:\n    print("Weekday")`,
          explain: `<p>In the starter, <code>"Sunday"</code> on its own counts as True (non-empty text is "truthy", more on that next lesson), so the condition was always True. Writing both comparisons fully fixes it, and <code>.lower()</code> makes it ignore capitals.</p>`,
          tests: `
for d, w in [("sunday", "Weekend"), ("Saturday", "Weekend"), ("SUNDAY", "Weekend"), ("Monday", "Weekday"), ("friday", "Weekday")]:
    last = _run_with([d]).strip().split("\\n")[-1].strip()
    assert last == w, "For " + repr(d) + " expected " + w + " but got " + repr(last)
`,
        },
        {
          id: "m04-l4-e3",
          title: "Leap year",
          prompt: `<p>A year is a leap year if it's divisible by 4, <b>except</b> years divisible by 100, <b>unless</b> they're also divisible by 400. (So 2024 is a leap year, 1900 is not, 2000 is.) Ask for a year (<code>Year: </code>) and print <code>Leap year</code> or <code>Not a leap year</code>.</p><pre class="expected">Year: 2024\nLeap year</pre>`,
          starter: ``,
          inputs: ["2024"],
          hints: [
            "Write the rule as: (divisible by 4 and not divisible by 100) or divisible by 400.",
            "\"Not divisible by 100\" is <code>year % 100 != 0</code>.",
            "<code>if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:</code>",
          ],
          solution: `year = int(input("Year: "))\nif (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:\n    print("Leap year")\nelse:\n    print("Not a leap year")`,
          explain: `<p>Translating a rule written in English into a logical expression is a core programming skill. "Divisible by 4 except by 100" becomes <code>year % 4 == 0 and year % 100 != 0</code>; "unless by 400" becomes <code>or year % 400 == 0</code>. The brackets make the grouping clear.</p>`,
          tests: `
for y, w in [("2024", "Leap year"), ("2023", "Not a leap year"), ("1900", "Not a leap year"), ("2000", "Leap year"), ("2100", "Not a leap year"), ("1996", "Leap year")]:
    last = _run_with([y]).strip().split("\\n")[-1].strip()
    assert last == w, "For the year " + y + " expected " + repr(w) + " but got " + repr(last)
`,
        },
      ],
      recap: [
        "<code>and</code>: both must be True. <code>or</code>: at least one. <code>not</code>: flips it.",
        "Each side of <code>and</code>/<code>or</code> must be a full condition.",
        "Use brackets to make complex conditions clear.",
      ],
    },

    {
      id: "m04-l5",
      title: "Nested decisions and logic bugs",
      minutes: 15,
      intro: "Decisions inside decisions, what Python thinks is 'truthy', and the bugs to watch out for.",
      body: [
        { t: "text", html: `<p>You can put an <code>if</code> inside another <code>if</code>. This is called <b>nesting</b>. The inner block is indented one level further:</p>` },
        { t: "code", code: `has_account = True
password_ok = False
if has_account:
    if password_ok:
        print("Logged in")
    else:
        print("Wrong password")
else:
    print("Please sign up")`, run: true },
        { t: "analogy", html: `Nested ifs are like a flowchart or a "choose your own adventure" book: "Do you have an account? Yes, then: is the password right? Yes, then log in." Each question only gets asked if you reached it.` },
        { t: "tip", html: `Nesting more than 2 or 3 levels gets hard to read. Often you can flatten it with <code>and</code>/<code>elif</code>: <code>if has_account and password_ok:</code>.` },
        { t: "predict", code: `x = 8
if x > 5:
    if x > 10:
        print("huge")
    else:
        print("medium")
else:
    print("small")`, answer: "medium", explain: `8 > 5 is True, so we go inside. Then 8 > 10 is False, so the inner else runs: medium.` },
        { t: "text", html: `<h3>Truthiness</h3><p>An <code>if</code> doesn't need a comparison: any value can be used as a condition. Python treats these as <b>False</b> ("falsy"): <code>0</code>, <code>0.0</code>, <code>""</code> (empty string), <code>None</code>, and empty collections. <b>Everything else is True</b> ("truthy").</p>` },
        { t: "code", code: `name = input("Name (or leave blank): ")
if name:
    print("Hello,", name)
else:
    print("You didn't type anything!")
print(bool(0), bool(42), bool(""), bool("hi"))`, run: true, inputs: [""] },
        { t: "predict", code: `print(bool("False"))
print(bool(0))
print(bool(" "))`, answer: "True\nFalse\nTrue", explain: `"False" is non-empty text, so it's truthy! 0 is falsy. " " contains a space, so it's not empty: truthy.` },
        { t: "text", html: `<h3>Common logic bugs</h3>` },
        { t: "table", head: ["Bug", "Wrong", "Right"], rows: [
          ["= instead of ==", "<code>if x = 5:</code>", "<code>if x == 5:</code>"],
          ["Incomplete or", "<code>if c == \"a\" or \"b\":</code>", "<code>if c == \"a\" or c == \"b\":</code>"],
          ["Wrong order in elif", "<code>if s &gt;= 50 ... elif s &gt;= 90</code>", "biggest first"],
          ["Comparing text to number", "<code>if input() == 5:</code>", "<code>if int(input()) == 5:</code>"],
          ["Boundary off by one", "<code>age &gt; 18</code> for \"18 or over\"", "<code>age &gt;= 18</code>"],
        ]},
        { t: "predict", code: `answer = "5"
if answer == 5:
    print("match")
else:
    print("no match")`, answer: "no match", explain: `"5" (text) is not equal to 5 (a number). They look the same when printed, but they're different types. This is why we convert input() with int().` },
        { t: "warn", html: `Always test the <b>boundaries</b>: if your rule says "18 or over", try 17, 18 and 19. Most real-world bugs live at the edges.` },
        { t: "quiz", q: "Which of these is falsy?", options: ["\"0\"", "[0]", "0", "\"None\""], answer: 2, explain: "Only the number 0 is falsy here. \"0\" and \"None\" are non-empty strings, and [0] is a non-empty list, so they're all truthy." },
      ],
      simpler: `<p>Nested ifs: a question inside a question. "Are you hungry? If yes: do you want sweet or savoury?" You only get asked the second question if you said yes to the first.</p>
<p>Truthiness: Python treats "nothing" as False: zero, empty text, an empty list. Anything with <i>something</i> in it counts as True.</p>`,
      exercises: [
        {
          id: "m04-l5-e1",
          title: "Empty name check",
          prompt: `<p>Ask for a name (<code>Name: </code>). Remove spaces from the ends. If nothing is left, print <code>Name required</code>; otherwise print <code>Welcome,</code> and the name. Use truthiness: <code>if name:</code>.</p><pre class="expected">Name: Ana\nWelcome, Ana</pre>`,
          starter: ``,
          inputs: ["Ana"],
          hints: [
            "<code>name = input(\"Name: \").strip()</code>",
            "An empty string is falsy, so <code>if name:</code> is True only when something was typed.",
          ],
          solution: `name = input("Name: ").strip()\nif name:\n    print("Welcome,", name)\nelse:\n    print("Name required")`,
          explain: `<p>After strip(), "   " becomes "", which is falsy. So the else runs for blank input. <code>if name:</code> is a neat Pythonic way of saying "if name is not empty".</p>`,
          tests: `
for n, w in [("Ana", "Welcome, Ana"), ("", "Name required"), ("   ", "Name required"), ("  Leo ", "Welcome, Leo")]:
    last = _run_with([n]).rstrip("\\n").split("\\n")[-1].strip()
    if not n.strip():
        last = last.replace("Name:", "").strip()
    assert last == w, "For the input " + repr(n) + " expected " + repr(w) + " but got " + repr(last)
`,
        },
        {
          id: "m04-l5-e2",
          title: "Fix the logic bugs",
          prompt: `<p>This program should give advice from the temperature (<code>Temp: </code>): 30 or more is <code>Very hot</code>, 20 to 29 is <code>Warm</code>, 10 to 19 is <code>Cool</code>, below 10 is <code>Cold</code>. It has <b>three</b> bugs. Test it with 35, 20, 10 and 5 to find them!</p>`,
          starter: `temp = input("Temp: ")\nif temp >= 10:\n    print("Cool")\nelif temp >= 30:\n    print("Very hot")\nelif temp > 20:\n    print("Warm")\nelse:\n    print("Cold")\n`,
          inputs: ["35"],
          hints: [
            "Bug 1: input() gives text. Convert it with int().",
            "Bug 2: the order. A temp of 35 stops at the first check. Put the biggest first.",
            "Bug 3: 20 should be Warm. Look closely at <code>&gt; 20</code>.",
          ],
          solution: `temp = int(input("Temp: "))\nif temp >= 30:\n    print("Very hot")\nelif temp >= 20:\n    print("Warm")\nelif temp >= 10:\n    print("Cool")\nelse:\n    print("Cold")`,
          explain: `<p>Three of the classic bugs in one: a text/number mix-up, the wrong elif order, and an off-by-one boundary (<code>&gt;</code> instead of <code>&gt;=</code>). Testing with values right on the boundaries is how you catch them.</p>`,
          tests: `
for t, w in [("35", "Very hot"), ("30", "Very hot"), ("29", "Warm"), ("20", "Warm"), ("19", "Cool"), ("10", "Cool"), ("9", "Cold"), ("-5", "Cold")]:
    last = _run_with([t]).strip().split("\\n")[-1].strip()
    assert last == w, "For " + t + " degrees expected " + repr(w) + " but got " + repr(last)
`,
        },
        {
          id: "m04-l5-e3",
          title: "Triangle classifier",
          prompt: `<p>Ask for three side lengths (<code>a: </code>, <code>b: </code>, <code>c: </code>, whole numbers). First check it can be a triangle: each side must be <b>shorter than the other two added together</b>. If not, print <code>Not a triangle</code>. Otherwise print <code>Equilateral</code> (all equal), <code>Isosceles</code> (exactly two equal) or <code>Scalene</code> (all different).</p><pre class="expected">a: 3\nb: 3\nc: 5\nIsosceles</pre>`,
          starter: ``,
          inputs: ["3", "3", "5"],
          hints: [
            "Valid triangle: <code>a &lt; b + c and b &lt; a + c and c &lt; a + b</code>.",
            "Use an outer if/else for valid vs not valid, and nest the type check inside.",
            "Equilateral: <code>a == b and b == c</code>. Isosceles: <code>a == b or b == c or a == c</code> (checked after equilateral!).",
          ],
          solution: `a = int(input("a: "))\nb = int(input("b: "))\nc = int(input("c: "))\nif a < b + c and b < a + c and c < a + b:\n    if a == b and b == c:\n        print("Equilateral")\n    elif a == b or b == c or a == c:\n        print("Isosceles")\n    else:\n        print("Scalene")\nelse:\n    print("Not a triangle")`,
          explain: `<p>The outer if checks validity, and the nested chain picks the type. Equilateral is checked before isosceles because an equilateral triangle also has "two equal sides". That's the most-specific-first rule again. This exercise uses everything in this module. Brilliant work if you got it!</p>`,
          tests: `
for ins, w in [(["3", "3", "5"], "Isosceles"), (["4", "4", "4"], "Equilateral"), (["3", "4", "5"], "Scalene"), (["1", "2", "3"], "Not a triangle"), (["10", "2", "3"], "Not a triangle"), (["5", "3", "5"], "Isosceles"), (["2", "7", "7"], "Isosceles")]:
    last = _run_with(ins).strip().split("\\n")[-1].strip()
    assert last == w, "For sides " + ", ".join(ins) + " expected " + repr(w) + " but got " + repr(last)
`,
        },
      ],
      recap: [
        "You can nest ifs; the inner block is indented further.",
        "Falsy: <code>0</code>, <code>\"\"</code>, <code>None</code>, empty collections. Everything else is truthy.",
        "Watch for: = vs ==, incomplete or, elif order, text vs numbers, boundaries.",
      ],
    },
  ],
});

// ── Enrichment: extra explanation, real-life examples, common mistakes, walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m04");
  const L = (id) => m.lessons.find(l => l.id === id);
  const E = (id) => m.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const add = (id, blocks) => { const b = L(id).body; let i = b.length; for (let j = b.length - 1; j >= 0; j--) if (b[j].t === "quiz") { i = j; break; } b.splice(i, 0, ...blocks); };
  const simpler = (id, html) => { L(id).simpler += html; };
  const walk = (id, html, ...hints) => { const e = E(id); e.explain += html; e.hints.push(...hints); };

  // ── Lesson 1: booleans ──
  add("m04-l1", [
    { t: "text", html: `<h3>Questions with yes/no answers</h3><p>A comparison asks Python a yes/no question, and the answer is a special value: <code>True</code> or <code>False</code> (always with a capital letter). These are called <b>booleans</b>, after the mathematician George Boole.</p><p>The answer is a real value, just like a number, so you can store it in a variable: <code>is_adult = age &gt;= 18</code>. Let's walk through it with <code>age = 20</code>:</p><ol><li>Python works out the right side first: is 20 greater than or equal to 18? Yes.</li><li>So the right side becomes <code>True</code>.</li><li><code>True</code> is stored in <code>is_adult</code>.</li></ol><p>Comparing text works too. <code>==</code> checks if two strings are exactly the same, and it's case-sensitive: <code>"apple" == "Apple"</code> is False, because a small a and a capital A are different characters.</p><p>Remember the difference that trips everyone up: <code>=</code> stores a value, <code>==</code> asks "are these equal?".</p>` },
    { t: "code", code: `age = 20\nprint(age >= 18)\nprint(age == 21)\nprint("apple" == "Apple")\nis_adult = age >= 18\nprint(is_adult)`, run: true },
    { t: "predict", code: `print(3 > 2, 10 == 10.0, "a" < "b")`, answer: "True True True", explain: "3 > 2 is True. 10 and 10.0 are the same amount, so == is True. And strings compare alphabetically: a comes before b, so 'a' < 'b' is True." },
    { t: "fun", html: `Booleans are switches, and apps are full of them. The green "online" dot in WhatsApp, the dark-mode toggle, whether you've already liked a photo: each is a True or False stored somewhere, deciding what you see on screen.` },
    { t: "mistake", html: `<p>Using one equals sign to compare:</p><pre class="code">score = 10\nprint(score = 10)</pre><p>This gives an error, because <code>=</code> means "store", and you can't store inside print. <b>Fix:</b> to ask a question, use two equals signs: <code>print(score == 10)</code> prints <b>True</b>.</p>` },
  ]);
  simpler("m04-l1", `<p>Every comparison is a question you could answer with a nod or a shake of the head. Python's nod is <code>True</code> and its head shake is <code>False</code>. That's all a boolean is.</p>`);
  walk("m04-l1-e1", `<p><b>Line by line:</b> <code>score &gt;= 50</code> asks "is 63 at least 50?". The answer, <code>True</code>, is stored in <code>passed</code>, and print shows it. If the score were 40, the same line would store <code>False</code>.</p>`,
    `It looks like: <code>passed = score &gt;= 50</code> then <code>print(passed)</code>`);
  walk("m04-l1-e2", `<p><b>Line by line:</b> both inputs are converted with <code>int</code>, so Python compares numbers, not text. Then each print asks one question: <code>a == b</code> (same?), <code>a &gt; b</code> (bigger?), <code>a &lt;= b</code> (smaller or equal?), printing True or False for each.</p>`,
    `It looks like: two <code>int(input(...))</code> lines, then <code>print(a == b)</code>, <code>print(a &gt; b)</code>, <code>print(a &lt;= b)</code>`);

  // ── Lesson 2: if / else ──
  add("m04-l2", [
    { t: "text", html: `<h3>The anatomy of an if</h3><pre class="code">if temperature &gt; 20:\n    print("Wear a T-shirt")\nelse:\n    print("Take a jacket")</pre><ol><li><code>if</code>: the keyword that starts a decision.</li><li><code>temperature &gt; 20</code>: the question, which becomes True or False.</li><li><code>:</code>: the colon means "here comes the block for this decision".</li><li>The <b>indented</b> lines (4 spaces) are the block. They only run when the answer is True.</li><li><code>else:</code> is the other path. Its block only runs when the answer is False.</li></ol><p>Indentation isn't decoration in Python. It's how Python knows which lines belong to which path. Any line that goes back to the left edge is outside the decision and runs whatever happens.</p><p>Let's trace the example below with <code>temperature = 25</code>: 25 &gt; 20 is True, so both indented lines under <code>if</code> run, the <code>else</code> block is skipped, and the last line runs either way.</p>` },
    { t: "code", code: `temperature = 25\nif temperature > 20:\n    print("Wear a T-shirt")\n    print("Bring sunglasses")\nelse:\n    print("Take a jacket")\nprint("Have a nice day")`, run: true },
    { t: "fun", html: `Your phone runs something like <code>if battery &lt; 20:</code> to show the low-battery warning. Netflix checks <code>if profile_is_kids:</code> to hide grown-up shows. Every "Wrong password, try again" message comes from an <code>else</code>.` },
    { t: "mistake", html: `<p>Forgetting the colon:</p><pre class="code">if age &gt;= 18\n    print("Welcome")</pre><p>Python gives <code>SyntaxError: expected ':'</code>. <b>Fix:</b> every <code>if</code>, <code>elif</code> and <code>else</code> line ends with a colon: <code>if age &gt;= 18:</code>. In this editor, pressing Enter after the colon indents the next line for you.</p>` },
  ]);
  simpler("m04-l2", `<p>It's like a fork in a road with a signpost asking a question. Yes: go left (the <code>if</code> block). No: go right (the <code>else</code> block). Afterwards both roads join up again.</p>`);
  walk("m04-l2-e1", `<p><b>Line by line:</b> <code>n % 2</code> is the remainder after dividing by 2. For 14 that's 0, so <code>n % 2 == 0</code> is True and "even" prints. For 7 the remainder is 1, the test is False, and the <code>else</code> block prints "odd".</p>`,
    `It looks like:<br><code>if n % 2 == 0:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;print("even")</code><br><code>else:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;print("odd")</code>`);
  walk("m04-l2-e2", `<p><b>Line by line:</b> the typed text is stored in <code>password</code>. <code>password == "python123"</code> compares it character by character with the right password. Only an exact match is True and grants access. Anything else, even "Python123" with a capital P, goes to <code>else</code>.</p>`,
    `It looks like: <code>if password == "...":</code> with one indented print, then <code>else:</code> with the other.`);
  walk("m04-l2-e3", ``, `It looks like: <code>if a &gt; b:</code> then <code>print(a)</code>, <code>else:</code> then <code>print(b)</code>, each print indented.`);

  // ── Lesson 3: elif ──
  add("m04-l3", [
    { t: "text", html: `<h3>How Python reads an elif chain</h3><p>Python checks the conditions <b>from top to bottom</b> and stops at the <b>first one that's True</b>. It runs that block and skips everything else in the chain. If none are True, the <code>else</code> block runs.</p><p>Let's trace a score of 84 through a grade chain:</p><ol><li><code>score &gt;= 90</code>? 84 isn't. Move on.</li><li><code>score &gt;= 80</code>? Yes! Print "B" and <b>leave the chain</b>.</li><li>The checks for C, D and F are never even looked at.</li></ol><p>That's why you don't need <code>score &gt;= 80 and score &lt; 90</code>: if the score were 90 or more, the first check would already have caught it.</p><p><b>elif vs lots of ifs:</b> separate <code>if</code>s are each checked on their own, so several could run. An <code>elif</code> chain guarantees <b>exactly one</b> branch runs. Use a chain when the options are "one of these".</p>` },
    { t: "code", code: `score = 84\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("Keep going")`, run: true },
    { t: "fun", html: `"Free delivery over £20, otherwise £2.99" is an if/else. Spotify choosing between Free, Student, Premium and Family features is an elif chain. Even a parcel tracker's "Ordered / Shipped / Out for delivery / Delivered" is a chain choosing exactly one message.` },
    { t: "mistake", html: `<p>Putting the conditions in the wrong order:</p><pre class="code">score = 95\nif score &gt;= 60:\n    print("D")\nelif score &gt;= 90:\n    print("A")</pre><p>This prints <b>D</b> for a score of 95! The first check, 95 &gt;= 60, is True, so the chain stops there. <b>Fix:</b> with "at least" checks, start from the highest: check <code>&gt;= 90</code> first, then 80, 70, 60.</p>` },
  ]);
  simpler("m04-l3", `<p>Think of a row of doors, tried one by one from the left. You walk through the first door that opens and ignore the rest. <code>else</code> is the back door you use if none of them open.</p>`);
  walk("m04-l3-e1", `<p>With a score of 84: the 90 check is False, the 80 check is True, so "B" prints and the chain ends.</p>`,
    `It looks like: <code>if score &gt;= 90:</code> ... <code>elif score &gt;= 80:</code> ... (each with an indented print) ... <code>else:</code> for F.`);
  walk("m04-l3-e2", `<p>For age 30: under 5? No. 15 or under? No. 64 or under? Yes, so the price is 10. Storing the price and printing once avoids repeating print in every branch.</p>`,
    `It looks like: <code>if age &lt; 5:</code> <code>price = 0</code>, then <code>elif</code> branches setting price, then one <code>print("Price:", price)</code> at the end.`);
  walk("m04-l3-e3", ``, `It looks like: <code>if n % 15 == 0:</code> ... <code>elif n % 3 == 0:</code> ... <code>elif n % 5 == 0:</code> ... <code>else:</code> <code>print(n)</code>`);

  // ── Lesson 4: and, or, not ──
  add("m04-l4", [
    { t: "text", html: `<h3>Combining questions</h3><ul><li><code>A and B</code> is True only when <b>both</b> are True. Think "you need a ticket <i>and</i> an ID to board".</li><li><code>A or B</code> is True when <b>at least one</b> is True. Think "pay by card <i>or</i> cash".</li><li><code>not A</code> flips it: True becomes False, False becomes True.</li></ul><p>Let's trace <code>age &gt;= 18 and has_ticket</code> with age 20 and <code>has_ticket = True</code>: 20 &gt;= 18 is True, has_ticket is True, True and True is True. If either were False, the whole thing would be False.</p><p>Python is lazy in a clever way: with <code>and</code>, if the left side is False it doesn't bother checking the right side, because the answer must be False. With <code>or</code>, a True on the left is enough.</p><p>When you mix <code>and</code> with <code>or</code>, add brackets so the order is obvious, just like in maths: <code>(a or b) and c</code>.</p>` },
    { t: "code", code: `age = 20\nhas_ticket = True\nprint(age >= 18 and has_ticket)\nprint(age < 12 or age > 65)\nprint(not has_ticket)`, run: true },
    { t: "fun", html: `Two-factor login is pure boolean logic: <code>correct_password and (sms_code_ok or app_code_ok)</code>. Dating app filters like "age 25 to 30 and within 10 km" are <code>and</code> conditions. Your email spam filter combines dozens of these.` },
    { t: "mistake", html: `<p>Leaving out the variable on the second half:</p><pre class="code">if age &gt; 12 and &lt; 18:\n    print("Teenager")</pre><p>This is a <code>SyntaxError</code>, because "&lt; 18" isn't a complete question on its own. <b>Fix:</b> repeat the variable, <code>age &gt; 12 and age &lt; 18</code>, or use Python's neat shortcut <code>12 &lt; age &lt; 18</code>.</p>` },
  ]);
  simpler("m04-l4", `<p>Picture a bouncer at a club. With <code>and</code>, you need a ticket AND to be on the list. With <code>or</code>, either one gets you in. <code>not</code> is the bouncer saying the opposite of what you expected.</p>`);
  walk("m04-l4-e1", `<p><b>Line by line:</b> both inputs become numbers with <code>int</code>. The condition <code>height &gt;= 140 and age &gt;= 12</code> is only True if both parts are True. A tall 10-year-old fails the age part, so <code>else</code> prints "Sorry, not today".</p>`,
    `It looks like: <code>if height &gt;= 140 and age &gt;= 12:</code> with an indented print, then <code>else:</code>`);
  walk("m04-l4-e2", ``, `It looks like: <code>day = input("Day: ").lower()</code>, then <code>if day == "saturday" or day == "sunday":</code>`);
  walk("m04-l4-e3", ``, `It looks like: <code>if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:</code>`);

  // ── Lesson 5: nested decisions ──
  add("m04-l5", [
    { t: "text", html: `<h3>Decisions inside decisions</h3><p>Sometimes a second question only makes sense after the first answer is yes. "Are you logged in? If yes: are you an admin?" That's a <b>nested</b> if: an if inside another if's block, indented one more level.</p><p>Let's trace the example below with <code>logged_in = True</code> and <code>is_admin = False</code>:</p><ol><li>The outer <code>if logged_in:</code> is True, so we enter its block and print "Welcome back!".</li><li>Inside, <code>if is_admin:</code> is False, so the inner <code>else</code> runs: "Normal account".</li><li>The outer <code>else</code> ("Please log in") is skipped, because the outer condition was True.</li></ol><p>You can often flatten nesting with <code>and</code>, but nesting is clearer when the inner question depends on the outer one.</p><p><b>Truthiness:</b> Python treats some values as False even though they aren't booleans: <code>0</code>, the empty string <code>""</code>, and empty lists. Everything else counts as True. That's why <code>if name:</code> means "if the name isn't empty".</p>` },
    { t: "code", code: `logged_in = True\nis_admin = False\nif logged_in:\n    print("Welcome back!")\n    if is_admin:\n        print("Admin panel unlocked")\n    else:\n        print("Normal account")\nelse:\n    print("Please log in")`, run: true },
    { t: "fun", html: `Games are full of nested decisions: <code>if player_alive:</code> then <code>if touched_coin:</code> then add to the score. Card payments do the same: <code>if card_valid:</code> then <code>if balance &gt;= price:</code> approve, else "insufficient funds".` },
    { t: "mistake", html: `<p>Lining an <code>else</code> up with the wrong <code>if</code>:</p><pre class="code">if logged_in:\n    if is_admin:\n        print("Admin")\nelse:\n    print("Please log in")</pre><p>Here the <code>else</code> belongs to the <b>outer</b> if, because of its indentation. A logged-in normal user sees nothing at all! <b>Fix:</b> if you mean "not an admin", indent the <code>else</code> to line up with <code>if is_admin:</code>. In Python, the indentation decides which if an else belongs to.</p>` },
  ]);
  walk("m04-l5-e1", `<p><b>Line by line:</b> <code>.strip()</code> removes spaces, so "   " becomes "", an empty string. <code>if name:</code> is False for an empty string, so it prints "Name required". Any real name is truthy, so it prints the welcome.</p>`,
    `It looks like: <code>name = input("Name: ").strip()</code>, then <code>if name:</code> ... <code>else:</code> ...`);
  walk("m04-l5-e2", ``, `It looks like: <code>temp = int(input("Temp: "))</code>, then <code>if temp &gt;= 30:</code>, <code>elif temp &gt;= 20:</code>, <code>elif temp &gt;= 10:</code>, <code>else:</code>`);
  walk("m04-l5-e3", ``, `It looks like: an outer <code>if a &lt; b + c and b &lt; a + c and c &lt; a + b:</code> containing an inner if/elif/else, and an outer <code>else:</code> printing "Not a triangle".`);
})();
