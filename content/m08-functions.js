COURSE.add({
  id: "m08",
  title: "Functions",
  tagline: "Build your own reusable tools: the single biggest step towards writing real programs.",
  lessons: [
    {
      id: "m08-l1",
      title: "Defining and calling functions",
      minutes: 12,
      intro: "Give a block of code a name, then run it whenever you like.",
      body: [
        { t: "text", html: `<p>You've already used lots of functions: <code>print()</code>, <code>len()</code>, <code>input()</code>, <code>range()</code>. Someone wrote those for you. Now you'll write your own.</p>
<p>A <b>function</b> is a named block of code. You write it once, and then you can run it as many times as you want just by using its name.</p>` },
        { t: "code", code: `def say_hello():
    print("Hello!")
    print("Nice to see you.")

say_hello()
say_hello()`, run: true },
        { t: "steps", title: "The parts of a function", items: [
          "<code>def</code> means \"define\": I'm about to create a function.",
          "<code>say_hello</code> is the name you choose. Same rules as variable names: lowercase, underscores, no spaces.",
          "<code>()</code> brackets come after the name. Later we'll put things inside them.",
          "<code>:</code> a colon ends the line, just like <code>if</code> and <code>for</code>.",
          "The <b>indented</b> lines underneath are the <b>body</b>: the code that runs when the function is called.",
        ]},
        { t: "analogy", html: `A function is like a recipe card. Writing the card (<code>def</code>) doesn't cook anything. Cooking only happens when someone says "make the pancakes!" (calling it: <code>make_pancakes()</code>). And you can make pancakes from the same card again and again.` },
        { t: "warn", html: `Defining a function does <b>not</b> run it. If you write a <code>def</code> and nothing happens when you press Run, check that you actually <i>called</i> it with its name and brackets: <code>say_hello()</code>.` },
        { t: "predict", code: `def cheer():
    print("Go!")

print("Start")
cheer()
print("Middle")
cheer()`, answer: "Start\nGo!\nMiddle\nGo!", explain: "The def only creates the function, it prints nothing. Then Python runs top to bottom: Start, then the call prints Go!, then Middle, then Go! again." },
        { t: "text", html: `<p>Why bother? Three big reasons:</p>
<ul><li><b>No repetition.</b> If you need the same 5 lines in 10 places, write them once.</li>
<li><b>Easy fixes.</b> Fix a bug in the function and it's fixed everywhere it's used.</li>
<li><b>Readable code.</b> <code>draw_border()</code> tells you what's happening far better than 5 mysterious lines.</li></ul>` },
        { t: "text", html: `<p>Functions can call other functions, too:</p>` },
        { t: "code", code: `def line():
    print("----------")

def banner():
    line()
    print("  WELCOME ")
    line()

banner()`, run: true },
        { t: "quiz", q: "What does this print?<pre>def hi():\n    print(\"hi\")</pre>", options: ["hi", "hi hi", "Nothing at all", "An error"], answer: 2, explain: "The function is defined but never called, so its body never runs. Nothing is printed." },
      ],
      simpler: `<p>Imagine teaching a friend a dance move and giving it a name: "the twirl". After that, you don't explain the steps again. You just shout "twirl!" and they do it.</p>
<p><code>def twirl():</code> is teaching the move. <code>twirl()</code> is shouting the name. Teaching alone doesn't make anyone dance; you have to shout the name.</p>`,
      exercises: [
        {
          id: "m08-l1-e1",
          title: "Your first function",
          prompt: `<p>Define a function called <code>greet</code> that prints exactly:</p><pre class="expected">Good morning!</pre><p>Then call it <b>three times</b>, so the output is that line three times.</p>`,
          starter: `# define greet here\n\n# call it three times\n`,
          hints: ["Start with <code>def greet():</code>", "Indent the <code>print(\"Good morning!\")</code> line under it with 4 spaces.", "After the function (not indented), write <code>greet()</code> three times."],
          solution: `def greet():\n    print("Good morning!")\n\ngreet()\ngreet()\ngreet()`,
          explain: `<p>The <code>def</code> block creates <code>greet</code>. The three un-indented <code>greet()</code> lines each run the body once, giving three lines of output.</p>`,
          tests: `
assert "greet" in dir() and callable(greet), "I can't find a function called greet. Did you write def greet():?"
lines = [l for l in _output.strip().split("\\n") if l.strip()]
assert len(lines) == 3, "Expected 3 lines of output but got " + str(len(lines)) + ". Did you call greet() three times?"
assert all(l.strip() == "Good morning!" for l in lines), "Each line should be exactly 'Good morning!'. You printed:\\n" + _output
r, printed = _capture(greet)
assert printed.strip() == "Good morning!", "Calling greet() once should print 'Good morning!'"
`,
        },
        {
          id: "m08-l1-e2",
          title: "A box maker",
          prompt: `<p>Write a function <code>box()</code> that prints this 3-line box:</p><pre class="expected">+---+\n|   |\n+---+</pre><p>Then call it <b>twice</b>.</p>`,
          starter: `def box():\n    pass\n`,
          hints: ["Replace <code>pass</code> with three print lines.", "The middle line is a bar, three spaces, and a bar: <code>\"|   |\"</code>", "Don't forget to call <code>box()</code> twice at the end, without indentation."],
          solution: `def box():\n    print("+---+")\n    print("|   |")\n    print("+---+")\n\nbox()\nbox()`,
          explain: `<p>The function bundles three prints together. Calling it twice prints the whole box twice, so 6 lines in total.</p>`,
          tests: `
assert callable(box), "box should be a function."
r, printed = _capture(box)
assert printed.rstrip("\\n").split("\\n") == ["+---+", "|   |", "+---+"], "One call of box() should print:\\n+---+\\n|   |\\n+---+\\nIt printed:\\n" + printed
assert _output.rstrip("\\n").split("\\n") == ["+---+", "|   |", "+---+"] * 2, "Your whole program should print the box twice (6 lines). It printed:\\n" + _output
`,
        },
      ],
      recap: ["<code>def name():</code> creates a function; the indented lines are its body.", "Nothing runs until you call it: <code>name()</code>.", "Functions remove repetition and make code readable."],
    },

    {
      id: "m08-l2",
      title: "Parameters and return",
      minutes: 15,
      intro: "Send values in, get a result back. And the all-important difference between print and return.",
      body: [
        { t: "text", html: `<p>A function becomes much more useful when you can give it information. The names inside the brackets are called <b>parameters</b>. The values you pass in when calling are called <b>arguments</b>.</p>` },
        { t: "code", code: `def greet(name):
    print("Hello,", name)

greet("Ananya")
greet("Sam")`, run: true },
        { t: "text", html: `<p>When you call <code>greet("Ananya")</code>, Python sets <code>name = "Ananya"</code> just for that call, then runs the body. Next call, <code>name</code> is <code>"Sam"</code>. You can have several parameters, separated by commas:</p>` },
        { t: "code", code: `def describe(pet, age):
    print("My", pet, "is", age, "years old")

describe("cat", 3)
describe("dog", 7)`, run: true },
        { t: "text", html: `<h3>return: handing a value back</h3><p>So far our functions just <i>print</i>. But usually you want a function to <b>calculate something and give the answer back</b> so you can use it. That's what <code>return</code> does.</p>` },
        { t: "code", code: `def square(n):
    return n * n

result = square(4)
print(result)
print(square(3) + square(5))`, run: true },
        { t: "text", html: `<p><code>square(4)</code> <i>becomes</i> the value 16, exactly as if you'd typed 16 there. That's why you can store it, add it, or pass it to another function.</p>` },
        { t: "analogy", html: `<b>print</b> is like a calculator showing the answer on its screen: you can see it, but you can't do anything with it. <b>return</b> is like the calculator handing you a piece of paper with the answer written on it: you can keep it, use it in another sum, or give it to someone else.` },
        { t: "code", code: `def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)
y = add_return(2, 3)
print("x is", x)
print("y is", y)`, run: true },
        { t: "text", html: `<p>Look carefully! <code>add_print</code> showed 5 on the screen but gave back nothing, so <code>x</code> is <code>None</code> (Python's word for "no value"). <code>add_return</code> showed nothing, but handed back 5, so <code>y</code> is 5.</p>` },
        { t: "table", head: ["", "print(...)", "return ..."], rows: [
          ["What it does", "Shows a value on the screen", "Hands a value back to the caller"],
          ["Can you use the result later?", "No", "Yes"],
          ["Does the function stop?", "No, it keeps going", "Yes, immediately"],
          ["Who is it for?", "The human reading the screen", "The rest of your program"],
        ]},
        { t: "warn", html: `<code>return</code> ends the function immediately. Any lines after it in the function never run.` },
        { t: "predict", code: `def double(n):
    return n * 2
    print("this never runs")

a = double(5)
print(a + 1)`, answer: "11", explain: "double(5) returns 10 and stops right there, so the print inside never happens. a is 10, and a + 1 is 11." },
        { t: "text", html: `<p>A function can contain <code>if</code> statements with different returns. Whichever <code>return</code> is reached first wins:</p>` },
        { t: "code", code: `def sign(n):
    if n > 0:
        return "positive"
    elif n < 0:
        return "negative"
    return "zero"

print(sign(5), sign(-2), sign(0))`, run: true },
        { t: "quiz", q: "<pre>def f(x):\n    print(x * 2)\n\nresult = f(4)</pre>What is stored in <code>result</code>?", options: ["8", "\"8\"", "None", "4"], answer: 2, explain: "f prints 8 but has no return, so it returns None. Printing is not returning!" },
      ],
      simpler: `<p>Think of a juice machine. You put fruit <b>in</b> (the parameters), it does its work, and juice comes <b>out</b> (the return value) into your glass, so you can drink it, share it, or mix it with something else.</p>
<p>If instead the machine just <i>showed you a picture of juice</i> on a screen, that's <code>print</code>. Nice to look at, but there's nothing in your glass. When a task says "return", it wants juice in the glass.</p>`,
      exercises: [
        {
          id: "m08-l2-e1",
          title: "Return the area",
          prompt: `<p>Write a function <code>rectangle_area(width, height)</code> that <b>returns</b> (not prints!) the area of a rectangle.</p><p>For example, <code>rectangle_area(3, 4)</code> should return <code>12</code>.</p>`,
          starter: `def rectangle_area(width, height):\n    pass\n\nprint(rectangle_area(3, 4))\n`,
          hints: ["Area is width times height: <code>width * height</code>", "Use <code>return</code> to hand the answer back: <code>return width * height</code>"],
          solution: `def rectangle_area(width, height):\n    return width * height\n\nprint(rectangle_area(3, 4))`,
          explain: `<p>The function multiplies its two parameters and returns the result. Because it <i>returns</i>, the caller can print it, store it, or use it in more maths.</p>`,
          tests: `
for w, h, want in [(3, 4, 12), (5, 5, 25), (10, 0, 0), (7, 2, 14), (2.5, 2, 5.0)]:
    got, printed = _capture(rectangle_area, w, h)
    if got is None and printed.strip():
        raise AssertionError("rectangle_area printed the answer but returned None. Use return instead of print inside the function.")
    assert got == want, "rectangle_area(" + str(w) + ", " + str(h) + ") should return " + str(want) + " but returned " + repr(got)
`,
        },
        {
          id: "m08-l2-e2",
          title: "Grade calculator",
          prompt: `<p>Write <code>grade(score)</code> that <b>returns</b> a letter:</p><ul><li>90 or more: <code>"A"</code></li><li>75 to 89: <code>"B"</code></li><li>50 to 74: <code>"C"</code></li><li>below 50: <code>"F"</code></li></ul>`,
          starter: `def grade(score):\n    pass\n`,
          hints: ["Check the highest grade first: <code>if score >= 90: return \"A\"</code>", "Then <code>elif score >= 75:</code> ... and so on.", "The last case can just be <code>return \"F\"</code>, because if nothing above returned, the score must be below 50."],
          solution: `def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 75:\n        return "B"\n    elif score >= 50:\n        return "C"\n    return "F"`,
          explain: `<p>Checking from the top down means each <code>elif</code> only runs when the scores above it have already been ruled out. As soon as one <code>return</code> runs, the function stops, so a score of 95 never reaches the other checks.</p>`,
          tests: `
cases = [(100, "A"), (90, "A"), (89, "B"), (75, "B"), (74, "C"), (50, "C"), (49, "F"), (0, "F")]
for s, want in cases:
    got, printed = _capture(grade, s)
    if got is None and printed.strip():
        raise AssertionError("grade() printed instead of returning. Use return.")
    assert got == want, "grade(" + str(s) + ") should return " + repr(want) + " but returned " + repr(got) + ". Check the boundary values like 90, 75 and 50."
`,
        },
        {
          id: "m08-l2-e3",
          title: "Functions working together",
          prompt: `<p>Write two functions:</p><ul><li><code>celsius_to_fahrenheit(c)</code> returns <code>c * 9 / 5 + 32</code></li><li><code>describe_temp(c)</code> uses the first function and returns a string like <code>"25C is 77.0F"</code></li></ul><p>For example, <code>describe_temp(100)</code> returns <code>"100C is 212.0F"</code>.</p>`,
          starter: `def celsius_to_fahrenheit(c):\n    pass\n\ndef describe_temp(c):\n    pass\n`,
          hints: ["The first function is one line: <code>return c * 9 / 5 + 32</code>", "In <code>describe_temp</code>, call the first one: <code>f = celsius_to_fahrenheit(c)</code>", "Build the text with an f-string: <code>return f\"{c}C is {f}F\"</code>"],
          solution: `def celsius_to_fahrenheit(c):\n    return c * 9 / 5 + 32\n\ndef describe_temp(c):\n    f = celsius_to_fahrenheit(c)\n    return f"{c}C is {f}F"`,
          explain: `<p>This is the real power of <code>return</code>: one function's answer becomes another function's ingredient. <code>describe_temp</code> doesn't need to know the formula; it just asks <code>celsius_to_fahrenheit</code>.</p>`,
          tests: `
for c, want in [(0, 32.0), (100, 212.0), (-40, -40.0), (37, 98.6)]:
    got = celsius_to_fahrenheit(c)
    assert got is not None, "celsius_to_fahrenheit should return a number, but returned None."
    assert abs(got - want) < 1e-9, "celsius_to_fahrenheit(" + str(c) + ") should be " + str(want) + " but was " + repr(got)
for c, want in [(25, "25C is 77.0F"), (100, "100C is 212.0F"), (0, "0C is 32.0F")]:
    got = describe_temp(c)
    assert got == want, "describe_temp(" + str(c) + ") should return " + repr(want) + " but returned " + repr(got)
`,
        },
      ],
      recap: ["Parameters are the names in the brackets; arguments are the values you pass in.", "<code>return</code> hands a value back and ends the function.", "A function without return gives back <code>None</code>.", "print shows; return gives."],
    },

    {
      id: "m08-l3",
      title: "Default and keyword arguments",
      minutes: 11,
      intro: "Make functions flexible with sensible defaults and clearly named arguments.",
      body: [
        { t: "text", html: `<p>Sometimes a parameter <i>usually</i> has the same value. You can give it a <b>default</b>, which is used when the caller doesn't pass anything:</p>` },
        { t: "code", code: `def greet(name, greeting="Hello"):
    return greeting + ", " + name + "!"

print(greet("Mia"))
print(greet("Mia", "Good evening"))`, run: true },
        { t: "text", html: `<p>You've actually seen this already: <code>print</code> has a hidden parameter <code>sep=" "</code> and another <code>end="\\n"</code>. That's why it puts spaces between items and a new line at the end, unless you say otherwise.</p>` },
        { t: "code", code: `print("a", "b", "c", sep="-")
print("no new line", end="... ")
print("see?")`, run: true },
        { t: "text", html: `<h3>Keyword arguments</h3><p>Normally arguments are matched by <b>position</b>: first value to first parameter, and so on. You can also pass them <b>by name</b>, which makes calls easier to read and lets you use any order:</p>` },
        { t: "code", code: `def make_tea(sugar, milk, size="medium"):
    return f"{size} tea, {sugar} sugar, milk: {milk}"

print(make_tea(2, True))
print(make_tea(milk=False, sugar=0))
print(make_tea(1, True, size="large"))`, run: true },
        { t: "analogy", html: `Ordering coffee: positional arguments are like saying "large, oat, two" and hoping the barista knows which is which. Keyword arguments are saying "size large, milk oat, sugar two". Clearer, and the order doesn't matter. A default is the café's standard: if you don't mention milk, you get regular milk.` },
        { t: "warn", html: `Parameters with defaults must come <b>after</b> the ones without. <code>def f(a=1, b):</code> is a SyntaxError, because Python wouldn't know which value goes where.` },
        { t: "predict", code: `def power(base, exp=2):
    return base ** exp

print(power(3))
print(power(2, 5))
print(power(exp=3, base=2))`, answer: "9\n32\n8", explain: "power(3) uses the default exp=2, so 3**2 = 9. power(2, 5) is 2**5 = 32. The last call names both, so base=2 and exp=3, giving 8." },
        { t: "tip", html: `Never use a list or dict as a default value (like <code>def f(items=[])</code>). The same list gets shared between calls, which causes very confusing bugs. Use <code>None</code> and create the list inside the function instead.` },
        { t: "quiz", q: "<pre>def f(a, b=10):\n    return a + b</pre>What is <code>f(5)</code>?", options: ["5", "10", "15", "Error: b is missing"], answer: 2, explain: "b wasn't passed, so it takes its default of 10. 5 + 10 = 15." },
      ],
      simpler: `<p>A default is a "usual choice" that's already filled in, like a form where the country box already says your country. You only change it if you need something different.</p>
<p>A keyword argument is just labelling what you're giving: <code>size="large"</code> instead of hoping Python guesses that "large" was the size.</p>`,
      exercises: [
        {
          id: "m08-l3-e1",
          title: "Price with tax",
          prompt: `<p>Write <code>with_tax(price, rate=0.2)</code> that returns the price plus tax, rounded to 2 decimal places.</p><ul><li><code>with_tax(100)</code> returns <code>120.0</code></li><li><code>with_tax(50, 0.1)</code> returns <code>55.0</code></li><li><code>with_tax(rate=0.05, price=20)</code> returns <code>21.0</code></li></ul>`,
          starter: `def with_tax(price, rate):\n    pass\n`,
          hints: ["Give rate a default in the def line: <code>rate=0.2</code>", "Price plus tax is <code>price + price * rate</code>, or <code>price * (1 + rate)</code>.", "Round with <code>round(value, 2)</code>."],
          solution: `def with_tax(price, rate=0.2):\n    return round(price * (1 + rate), 2)`,
          explain: `<p><code>rate=0.2</code> makes the rate optional. Multiplying by <code>1 + rate</code> adds the tax in one step, and <code>round(..., 2)</code> keeps it to pennies.</p>`,
          tests: `
import inspect
try:
    got = with_tax(100)
except TypeError:
    raise AssertionError("with_tax(100) failed. Give rate a default value: rate=0.2")
assert got == 120.0, "with_tax(100) should be 120.0 but was " + repr(got)
assert with_tax(50, 0.1) == 55.0, "with_tax(50, 0.1) should be 55.0 but was " + repr(with_tax(50, 0.1))
assert with_tax(rate=0.05, price=20) == 21.0, "with_tax(rate=0.05, price=20) should be 21.0"
assert with_tax(19.99) == 23.99, "with_tax(19.99) should be 23.99 (rounded to 2 places), got " + repr(with_tax(19.99))
assert with_tax(0) == 0, "with_tax(0) should be 0"
`,
        },
        {
          id: "m08-l3-e2",
          title: "Flexible repeater",
          prompt: `<p>Write <code>repeat(word, times=2, sep=" ")</code> that returns the word repeated, joined by the separator.</p><ul><li><code>repeat("hi")</code> returns <code>"hi hi"</code></li><li><code>repeat("ha", 3)</code> returns <code>"ha ha ha"</code></li><li><code>repeat("go", sep="!")</code> returns <code>"go!go"</code></li><li><code>repeat("x", 1)</code> returns <code>"x"</code></li></ul>`,
          starter: `def repeat(word, times=2, sep=" "):\n    pass\n`,
          hints: ["Make a list containing the word <code>times</code> times: <code>[word] * times</code>", "Join a list of strings with a separator: <code>sep.join(the_list)</code>"],
          solution: `def repeat(word, times=2, sep=" "):\n    return sep.join([word] * times)`,
          explain: `<p><code>[word] * times</code> makes a list like <code>["ha", "ha", "ha"]</code>, and <code>sep.join(...)</code> glues them together with the separator between each one, never at the end.</p>`,
          tests: `
cases = [(("hi",), {}, "hi hi"), (("ha", 3), {}, "ha ha ha"), (("go",), {"sep": "!"}, "go!go"), (("x", 1), {}, "x"), (("ab", 3), {"sep": ""}, "ababab"), (("no", 0), {}, "")]
for a, k, want in cases:
    got = repeat(*a, **k)
    call = "repeat(" + ", ".join([repr(x) for x in a] + [n + "=" + repr(v) for n, v in k.items()]) + ")"
    assert got == want, call + " should return " + repr(want) + " but returned " + repr(got)
`,
        },
      ],
      recap: ["<code>def f(x, y=5)</code>: y is optional with a default of 5.", "Keyword arguments like <code>f(y=1, x=2)</code> match by name, in any order.", "Defaults come after non-defaults; don't use lists as defaults."],
    },

    {
      id: "m08-l4",
      title: "Scope: where variables live",
      minutes: 12,
      intro: "Variables created inside a function stay inside it. Here's why that's a good thing.",
      body: [
        { t: "text", html: `<p>A variable created <b>inside</b> a function is <b>local</b>: it only exists while the function runs, and the rest of the program can't see it.</p>` },
        { t: "code", code: `def make_secret():
    secret = "I like pineapple pizza"
    print("Inside:", secret)

make_secret()
print("Outside:", secret)`, run: true, error: true },
        { t: "text", html: `<p>NameError! Outside the function, <code>secret</code> doesn't exist. It was created when the function started and thrown away when it finished.</p>
<p>Variables created at the top level of your program (not inside any function) are <b>global</b>. Functions can <i>read</i> them:</p>` },
        { t: "code", code: `site = "Pyhearts"

def welcome():
    print("Welcome to", site)

welcome()`, run: true },
        { t: "analogy", html: `Think of each function call as a hotel room. Whatever you unpack in your room (local variables) stays there, and is cleared out when you check out. You can still see the lobby (global variables) from your room, but other guests can't see into your room.` },
        { t: "text", html: `<p>Here's the tricky bit. If a function <i>assigns</i> to a name, Python makes a <b>new local variable</b> with that name. It doesn't change the global one:</p>` },
        { t: "code", code: `count = 10

def change():
    count = 99
    print("inside:", count)

change()
print("outside:", count)`, run: true },
        { t: "table", head: ["Step", "Global count", "Local count (inside change)"], rows: [
          ["count = 10", "10", "doesn't exist"],
          ["change() starts, count = 99", "10", "99"],
          ["print inside", "10", "99"],
          ["change() ends", "10", "gone"],
          ["print outside", "10", "doesn't exist"],
        ], caption: "Two different variables that happen to share a name." },
        { t: "text", html: `<p>There is a <code>global</code> keyword that lets a function change a global variable, but professionals avoid it. The clean way is: <b>pass values in as parameters, and send results out with return.</b></p>` },
        { t: "code", code: `def add_bonus(score):
    return score + 10

score = 50
score = add_bonus(score)
print(score)`, run: true },
        { t: "tip", html: `Functions that only use their parameters and return a result are easy to test and easy to trust: same input, same output, every time. Aim to write functions like this.` },
        { t: "predict", code: `x = 1

def f():
    x = 2
    return x

y = f()
print(x, y)`, answer: "1 2", explain: "Inside f, x = 2 creates a new local x. It returns 2, so y is 2. The global x was never touched and is still 1." },
        { t: "quiz", q: "A variable created inside a function is…", options: ["Available everywhere in the program", "Only available inside that function, while it runs", "Saved forever", "Automatically returned"], answer: 1, explain: "Local variables live only inside the function call. To get a value out, return it." },
      ],
      simpler: `<p>What happens in the function stays in the function. If you want something to come out, <code>return</code> it. If you want something to go in, pass it as a parameter. That's the whole rule, and following it keeps your programs tidy.</p>`,
      exercises: [
        {
          id: "m08-l4-e1",
          title: "Fix the scope bug",
          prompt: `<p>This program tries to use a variable that only exists inside a function, so it crashes. Fix it so <code>total_price</code> <b>returns</b> the total and the program prints:</p><pre class="expected">Total: 35</pre>`,
          starter: `def total_price(prices):\n    total = 0\n    for p in prices:\n        total = total + p\n\ntotal_price([10, 20, 5])\nprint("Total:", total)\n`,
          hints: ["The function needs to hand the total back: add <code>return total</code> at the end of the function (indented, but not inside the for loop).", "Store the returned value: <code>total = total_price([10, 20, 5])</code>"],
          solution: `def total_price(prices):\n    total = 0\n    for p in prices:\n        total = total + p\n    return total\n\ntotal = total_price([10, 20, 5])\nprint("Total:", total)`,
          explain: `<p>The local <code>total</code> disappears when the function ends. Returning it and catching the result in a variable outside is the clean way to get the value out.</p>`,
          tests: `
assert _output.strip() == "Total: 35", "Expected 'Total: 35' but got " + repr(_output.strip())
assert total_price([1, 2, 3]) == 6, "total_price([1, 2, 3]) should return 6 but returned " + repr(total_price([1, 2, 3]))
assert total_price([]) == 0, "total_price([]) should return 0"
assert "global" not in _src, "Try solving it with return instead of the global keyword."
`,
        },
        {
          id: "m08-l4-e2",
          title: "No globals allowed",
          prompt: `<p>This counter uses a global variable. Rewrite <code>add_point</code> so it takes the current score as a parameter and <b>returns</b> the new score (score + 1). Don't use <code>global</code>.</p><p>The program should still print <code>3</code>.</p>`,
          starter: `score = 0\n\ndef add_point():\n    global score\n    score = score + 1\n\nadd_point()\nadd_point()\nadd_point()\nprint(score)\n`,
          hints: ["Change the def line to <code>def add_point(score):</code>", "Inside: <code>return score + 1</code>", "Each call becomes <code>score = add_point(score)</code>"],
          solution: `score = 0\n\ndef add_point(score):\n    return score + 1\n\nscore = add_point(score)\nscore = add_point(score)\nscore = add_point(score)\nprint(score)`,
          explain: `<p>Now the function doesn't depend on anything outside itself: value in, value out. You can test it on its own: <code>add_point(41)</code> is always 42.</p>`,
          tests: `
assert "global" not in _src, "Remove the global keyword. Pass score in and return the new value."
assert _output.strip() == "3", "Your program should print 3, but printed " + repr(_output.strip())
assert add_point(0) == 1 and add_point(41) == 42, "add_point(41) should return 42."
`,
        },
      ],
      recap: ["Variables made inside a function are local and vanish when it ends.", "Assigning inside a function creates a new local variable.", "Get data in with parameters and out with return; avoid <code>global</code>."],
    },

    {
      id: "m08-l5",
      title: "Breaking problems into functions",
      minutes: 14,
      intro: "How professionals tackle big problems: lots of small, well-named functions. Plus docstrings.",
      body: [
        { t: "text", html: `<p>Real programs are solved in pieces. This is called <b>decomposition</b>: breaking a big problem into small problems, each solved by one small function that does <b>one job</b> well.</p>
<p>Say we want to analyse a list of exam scores and print a report. Instead of one big blob of code, we ask: what are the small jobs?</p>` },
        { t: "steps", title: "Decomposing \"score report\"", items: [
          "Work out the average: <code>average(scores)</code>",
          "Count how many passed: <code>count_passed(scores, pass_mark)</code>",
          "Build a sentence: <code>report(scores)</code>, which uses the two above.",
        ]},
        { t: "code", code: `def average(scores):
    """Return the mean of a list of numbers."""
    return sum(scores) / len(scores)

def count_passed(scores, pass_mark=50):
    """Return how many scores are at or above pass_mark."""
    count = 0
    for s in scores:
        if s >= pass_mark:
            count += 1
    return count

def report(scores):
    """Return a one-line summary of the scores."""
    avg = round(average(scores), 1)
    passed = count_passed(scores)
    return f"Average {avg}, {passed} of {len(scores)} passed"

print(report([72, 45, 90, 38, 66]))`, run: true },
        { t: "text", html: `<p>Each function is short enough to understand at a glance, and you can check each one separately. If the average is wrong, you know exactly where to look.</p>
<h3>Docstrings</h3><p>The text in triple quotes right under the <code>def</code> line is a <b>docstring</b>: a description of what the function does. It's not just a comment; Python stores it, and tools show it when you use the function.</p>` },
        { t: "code", code: `def average(scores):
    """Return the mean of a list of numbers."""
    return sum(scores) / len(scores)

help(average)`, run: true },
        { t: "analogy", html: `A restaurant kitchen doesn't have one person doing everything. There's someone chopping, someone on the grill, someone plating. Each has one job. The head chef just coordinates: "chop, grill, plate". Your top-level function is the head chef; the small functions are the team.` },
        { t: "tip", html: `Good function names are verbs that say what the function does: <code>calculate_total</code>, <code>is_valid_email</code>, <code>find_longest_word</code>. Functions that answer yes/no often start with <code>is_</code> or <code>has_</code> and return True or False.` },
        { t: "predict", code: `def is_even(n):
    return n % 2 == 0

def count_evens(nums):
    total = 0
    for n in nums:
        if is_even(n):
            total += 1
    return total

print(count_evens([1, 2, 3, 4, 6]))`, answer: "3", explain: "is_even returns True for 2, 4 and 6. count_evens adds 1 for each, giving 3." },
        { t: "quiz", q: "Which is the best sign that a function should be split into smaller ones?", options: ["It has a docstring", "It's hard to describe what it does in one short sentence", "It uses return", "It has parameters"], answer: 1, explain: "If you need \"and\" several times to describe it (\"it reads the data AND cleans it AND calculates AND prints\"), it's doing too many jobs." },
      ],
      simpler: `<p>When a task feels big, write the list of small steps first, in plain English. Then turn each step into a tiny function with a name that says what it does. Finally, write one function that calls them in order. Big problems become a few small, easy ones.</p>`,
      exercises: [
        {
          id: "m08-l5-e1",
          title: "Is it a vowel?",
          prompt: `<p>Write two functions:</p><ul><li><code>is_vowel(ch)</code> returns <code>True</code> if the single letter <code>ch</code> is a vowel (a, e, i, o, u; upper or lower case), otherwise <code>False</code>.</li><li><code>count_vowels(text)</code> returns how many vowels are in <code>text</code>. It must <b>use</b> <code>is_vowel</code>.</li></ul><p>Give both functions a docstring.</p>`,
          starter: `def is_vowel(ch):\n    pass\n\ndef count_vowels(text):\n    pass\n`,
          hints: ["Lower-case the letter first, then check: <code>return ch.lower() in \"aeiou\"</code>", "In count_vowels, loop over each character and add 1 when <code>is_vowel(c)</code> is True.", "A docstring is a line in triple quotes right under the def: <code>\"\"\"Return True if ch is a vowel.\"\"\"</code>"],
          solution: `def is_vowel(ch):\n    """Return True if ch is a vowel."""\n    return ch.lower() in "aeiou"\n\ndef count_vowels(text):\n    """Return the number of vowels in text."""\n    count = 0\n    for c in text:\n        if is_vowel(c):\n            count += 1\n    return count`,
          explain: `<p><code>is_vowel</code> answers one yes/no question. <code>count_vowels</code> reuses it inside a counting loop. Each function is tiny and obviously correct.</p>`,
          tests: `
for ch, want in [("a", True), ("E", True), ("u", True), ("b", False), ("Z", False), (" ", False)]:
    got = is_vowel(ch)
    assert got is want, "is_vowel(" + repr(ch) + ") should return " + str(want) + " but returned " + repr(got)
for t, want in [("hello", 2), ("AEIOU", 5), ("rhythm", 0), ("", 0), ("Programming is fun", 5)]:
    got = count_vowels(t)
    assert got == want, "count_vowels(" + repr(t) + ") should return " + str(want) + " but returned " + repr(got)
assert "is_vowel(" in _src.split("def count_vowels")[-1], "count_vowels should use is_vowel(...) inside it."
assert is_vowel.__doc__ and count_vowels.__doc__, "Add a docstring (a line in triple quotes) to both functions."
`,
        },
        {
          id: "m08-l5-e2",
          title: "Password checker",
          prompt: `<p>Build a password checker from small functions. Write:</p><ul><li><code>long_enough(pw)</code>: True if at least 8 characters</li><li><code>has_digit(pw)</code>: True if it contains at least one digit</li><li><code>has_upper(pw)</code>: True if it contains at least one capital letter</li><li><code>is_strong(pw)</code>: True only if all three are True</li></ul><p><code>is_strong("Sunshine7")</code> is True; <code>is_strong("sunshine7")</code> is False (no capital).</p>`,
          starter: `def long_enough(pw):\n    pass\n\ndef has_digit(pw):\n    pass\n\ndef has_upper(pw):\n    pass\n\ndef is_strong(pw):\n    pass\n`,
          hints: ["<code>return len(pw) >= 8</code>", "For has_digit, loop over the characters and <code>return True</code> as soon as <code>c.isdigit()</code>; after the loop, <code>return False</code>.", "has_upper works the same way with <code>c.isupper()</code>.", "<code>return long_enough(pw) and has_digit(pw) and has_upper(pw)</code>"],
          solution: `def long_enough(pw):\n    return len(pw) >= 8\n\ndef has_digit(pw):\n    for c in pw:\n        if c.isdigit():\n            return True\n    return False\n\ndef has_upper(pw):\n    for c in pw:\n        if c.isupper():\n            return True\n    return False\n\ndef is_strong(pw):\n    return long_enough(pw) and has_digit(pw) and has_upper(pw)`,
          explain: `<p>Notice the "return early" pattern in <code>has_digit</code>: the moment we find a digit, we know the answer is True and stop looking. If the loop finishes without finding one, the answer is False. <code>is_strong</code> reads almost like English because the small functions have good names.</p>`,
          tests: `
checks = [("long_enough", long_enough, [("abcdefgh", True), ("abcdefg", False), ("", False)]),
          ("has_digit", has_digit, [("abc1", True), ("abc", False), ("", False), ("9", True)]),
          ("has_upper", has_upper, [("aBc", True), ("abc", False), ("123", False), ("Z", True)])]
for name, fn, cases in checks:
    for pw, want in cases:
        got = fn(pw)
        assert got is want, name + "(" + repr(pw) + ") should return " + str(want) + " but returned " + repr(got)
for pw, want in [("Sunshine7", True), ("sunshine7", False), ("Sunshine", False), ("Sun7", False), ("PASSWORD1", True)]:
    got = is_strong(pw)
    assert bool(got) == want and got is not None, "is_strong(" + repr(pw) + ") should be " + str(want) + " but was " + repr(got)
`,
        },
      ],
      recap: ["Decomposition: split big problems into small functions that each do one job.", "Name functions with verbs; yes/no functions often start with <code>is_</code>.", "Docstrings (triple quotes under def) describe what a function does."],
    },

    {
      id: "m08-l6",
      title: "Lambda and sorting with key",
      minutes: 12,
      intro: "Tiny one-line functions, and how to sort things by any rule you like.",
      body: [
        { t: "text", html: `<p>In Python, functions are values, just like numbers and strings. You can store them in variables and pass them to other functions:</p>` },
        { t: "code", code: `def shout(text):
    return text.upper() + "!"

f = shout          # no brackets: we're not calling it, just naming it
print(f("hello"))`, run: true },
        { t: "text", html: `<p>A <b>lambda</b> is a quick way to write a tiny, one-line function without giving it a full <code>def</code>:</p>` },
        { t: "code", code: `square = lambda n: n * n
print(square(6))

# exactly the same as:
def square2(n):
    return n * n
print(square2(6))`, run: true },
        { t: "text", html: `<p><code>lambda n: n * n</code> means "a function that takes n and returns n * n". The return is automatic. Lambdas are limited to a single expression, so they're only for tiny jobs.</p>
<h3>Where lambdas shine: sorting</h3><p><code>sorted()</code> gives you a new sorted list. Its <code>key</code> parameter takes a function that says <i>what to sort by</i>:</p>` },
        { t: "code", code: `words = ["banana", "kiwi", "apple", "fig"]
print(sorted(words))                 # alphabetical
print(sorted(words, key=len))        # by length
print(sorted(words, key=len, reverse=True))`, run: true },
        { t: "text", html: `<p>Python calls the key function on every item and sorts by the results. For <code>key=len</code>, it compares 6, 4, 5, 3 instead of the words themselves. With lambdas you can sort by anything:</p>` },
        { t: "code", code: `people = [("Ana", 31), ("Ben", 25), ("Cara", 28)]
by_age = sorted(people, key=lambda p: p[1])
print(by_age)

scores = {"Ana": 88, "Ben": 95, "Cara": 72}
best_first = sorted(scores, key=lambda name: scores[name], reverse=True)
print(best_first)`, run: true },
        { t: "analogy", html: `Sorting with a key is like lining people up "by height" or "by birthday". The people are the same; the <i>key</i> is the rule you use to compare them. A lambda is just writing that rule on a sticky note instead of a whole page.` },
        { t: "tip", html: `<code>max</code> and <code>min</code> take a key too: <code>max(words, key=len)</code> gives the longest word. Very handy!` },
        { t: "predict", code: `nums = [-5, 3, -1, 4]
print(sorted(nums))
print(sorted(nums, key=abs))
print(max(nums, key=abs))`, answer: "[-5, -1, 3, 4]\n[-1, 3, 4, -5]\n-5", explain: "Normal sorting puts negatives first. With key=abs, Python compares 5, 3, 1, 4, so the order is -1, 3, 4, -5. The one with the biggest absolute value is -5." },
        { t: "quiz", q: "What does <code>(lambda x: x + 1)(4)</code> give?", options: ["4", "5", "x + 1", "An error"], answer: 1, explain: "The lambda is a function that adds 1, and (4) calls it immediately with x = 4, so it returns 5." },
      ],
      simpler: `<p>A lambda is a "mini function" you write in one breath: <code>lambda x: x * 2</code> = "give me x, I'll give you back x times 2".</p>
<p>When sorting, <code>key=</code> answers the question "sort by <i>what</i>?". <code>key=len</code> means "sort by length". <code>key=lambda p: p[1]</code> means "sort by the second thing in each item".</p>`,
      exercises: [
        {
          id: "m08-l6-e1",
          title: "Sort by last letter",
          prompt: `<p>Write <code>by_last_letter(words)</code> that returns a new list of the words sorted by their <b>last letter</b>.</p><p><code>by_last_letter(["cat", "dog", "bee"])</code> returns <code>["bee", "dog", "cat"]</code> (e, g, t).</p>`,
          starter: `def by_last_letter(words):\n    pass\n`,
          hints: ["Use <code>sorted(words, key=...)</code>", "The last letter of a word w is <code>w[-1]</code>", "<code>return sorted(words, key=lambda w: w[-1])</code>"],
          solution: `def by_last_letter(words):\n    return sorted(words, key=lambda w: w[-1])`,
          explain: `<p>The lambda turns each word into its last letter, and <code>sorted</code> orders the words by those letters. The original list isn't changed.</p>`,
          tests: `
assert by_last_letter(["cat", "dog", "bee"]) == ["bee", "dog", "cat"], "Expected ['bee', 'dog', 'cat'] but got " + repr(by_last_letter(["cat", "dog", "bee"]))
assert by_last_letter(["zebra", "apple", "kiwi"]) == ["zebra", "apple", "kiwi"], "by_last_letter(['zebra','apple','kiwi']) should be ['zebra', 'apple', 'kiwi'] (a, e, i)"
assert by_last_letter([]) == [], "An empty list should give an empty list."
w = ["b", "a"]
by_last_letter(w)
assert w == ["b", "a"], "Don't change the original list; return a new sorted one with sorted()."
`,
        },
        {
          id: "m08-l6-e2",
          title: "Leaderboard",
          prompt: `<p>Write <code>leaderboard(scores)</code>. <code>scores</code> is a dict of name to points. Return a list of names from <b>highest score to lowest</b>. If two people have the same score, put them in <b>alphabetical order</b>.</p><p><code>leaderboard({"Ana": 50, "Ben": 80, "Cy": 50})</code> returns <code>["Ben", "Ana", "Cy"]</code>.</p>`,
          starter: `def leaderboard(scores):\n    pass\n`,
          hints: ["Sorting a dict gives you its keys (the names).", "A key can return a tuple, and Python compares tuples item by item: first item, then the second if there's a tie.", "To sort scores high-to-low but names A-to-Z, use the negative score: <code>key=lambda n: (-scores[n], n)</code>"],
          solution: `def leaderboard(scores):\n    return sorted(scores, key=lambda name: (-scores[name], name))`,
          explain: `<p>The key turns each name into a pair like <code>(-80, "Ben")</code>. Sorting pairs compares the first item first, so the most negative (= highest score) comes first. When the scores tie, the names break the tie alphabetically. Negating a number is a neat trick to flip just one part of the order.</p>`,
          tests: `
got = leaderboard({"Ana": 50, "Ben": 80, "Cy": 50})
assert got == ["Ben", "Ana", "Cy"], "Expected ['Ben', 'Ana', 'Cy'] but got " + repr(got)
got = leaderboard({"Zed": 10, "Amy": 10, "Max": 99, "Bob": 5})
assert got == ["Max", "Amy", "Zed", "Bob"], "For {'Zed':10,'Amy':10,'Max':99,'Bob':5} expected ['Max', 'Amy', 'Zed', 'Bob'] but got " + repr(got)
assert leaderboard({}) == [], "An empty dict should give []"
`,
        },
      ],
      recap: ["Functions are values: you can pass them around.", "<code>lambda x: expr</code> is a tiny one-line function.", "<code>sorted(items, key=fn)</code> sorts by fn(item); also works with max and min.", "Return a tuple from the key to sort by several things."],
    },

    {
      id: "m08-l7",
      title: "Recursion: functions that call themselves",
      minutes: 15,
      intro: "A mind-bending but beautiful idea: solving a problem using a smaller version of itself.",
      body: [
        { t: "text", html: `<p>A function can call <b>itself</b>. This is called <b>recursion</b>. It sounds like it would go on forever, and it would, unless there's a stopping point called the <b>base case</b>.</p>` },
        { t: "code", code: `def countdown(n):
    if n == 0:              # base case: stop here
        print("Liftoff!")
        return
    print(n)
    countdown(n - 1)        # recursive case: a smaller problem

countdown(3)`, run: true },
        { t: "steps", title: "Every recursive function needs", items: [
          "<b>A base case</b>: the simplest version of the problem, answered directly without recursion. (Here: n == 0.)",
          "<b>A recursive case</b>: the function calls itself on a <i>smaller</i> problem. (Here: n - 1.)",
          "<b>Progress</b>: each call must get closer to the base case, or it will never stop.",
        ]},
        { t: "analogy", html: `You're in a long queue and want to know your position. You ask the person in front: "what's your position?" They ask the person in front of them, and so on, until the first person says "I'm 1" (the base case). Then the answers come back down the line: 2, 3, 4... until it reaches you.` },
        { t: "text", html: `<h3>Factorial</h3><p>The factorial of n (written n!) is 1 × 2 × 3 × ... × n. So 4! = 24. Notice that 4! = 4 × 3!, and 3! = 3 × 2!, and so on. A problem defined in terms of a smaller version of itself is perfect for recursion:</p>` },
        { t: "code", code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(4))
print(factorial(10))`, run: true },
        { t: "text", html: `<h3>The call stack</h3><p>How does Python keep track? Each call waits for the one it made to finish. Python stacks the waiting calls up like plates, then unstacks them as answers come back:</p>` },
        { t: "table", head: ["Call", "Waiting for", "Returns"], rows: [
          ["factorial(4)", "4 * factorial(3)", "4 * 6 = 24"],
          ["factorial(3)", "3 * factorial(2)", "3 * 2 = 6"],
          ["factorial(2)", "2 * factorial(1)", "2 * 1 = 2"],
          ["factorial(1)", "nothing: base case", "1"],
        ], caption: "Read down to see the calls pile up; read up to see the answers come back." },
        { t: "warn", html: `Forget the base case and the calls never stop. Python gives up after about 1000 levels with a <code>RecursionError</code>.` },
        { t: "code", code: `def forever(n):
    return forever(n - 1)   # no base case!

forever(5)`, run: true, error: true },
        { t: "text", html: `<p>Recursion also works on lists. The sum of a list is "the first item + the sum of the rest":</p>` },
        { t: "code", code: `def total(nums):
    if not nums:            # empty list: sum is 0
        return 0
    return nums[0] + total(nums[1:])

print(total([3, 5, 2]))`, run: true },
        { t: "predict", code: `def mystery(n):
    if n == 0:
        return 0
    return n + mystery(n - 1)

print(mystery(4))`, answer: "10", explain: "mystery(4) = 4 + mystery(3) = 4 + 3 + mystery(2) = 4 + 3 + 2 + 1 + mystery(0) = 4 + 3 + 2 + 1 + 0 = 10." },
        { t: "tip", html: `Anything recursive can also be done with a loop, and for simple counting a loop is usually clearer. Recursion shines for things that are naturally nested: folders inside folders, family trees, mazes and puzzles. You'll meet those later.` },
        { t: "quiz", q: "What's the job of the base case?", options: ["To make the function faster", "To stop the recursion by answering the simplest case directly", "To call the function again", "To print the result"], answer: 1, explain: "Without a base case, the function would call itself forever. The base case is where the chain stops and answers start coming back." },
      ],
      simpler: `<p>Russian dolls! To find the tiniest doll, you open a doll and find... a smaller doll. So you do the same thing again: open it. You keep doing the <i>same step</i> on a <i>smaller doll</i> until you reach one that doesn't open. That last doll is the <b>base case</b>.</p>
<p>A recursive function does one small step, then hands the smaller leftover problem to itself.</p>`,
      exercises: [
        {
          id: "m08-l7-e1",
          title: "Recursive sum to n",
          prompt: `<p>Write a <b>recursive</b> function <code>sum_to(n)</code> that returns 1 + 2 + ... + n. For <code>n</code> of 0 it returns 0.</p><p><code>sum_to(5)</code> returns <code>15</code>. Don't use a loop!</p>`,
          starter: `def sum_to(n):\n    pass\n`,
          hints: ["Base case: if n is 0, return 0.", "The sum up to n is n plus the sum up to n - 1.", "<code>return n + sum_to(n - 1)</code>"],
          solution: `def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)`,
          explain: `<p>sum_to(3) = 3 + sum_to(2) = 3 + 2 + sum_to(1) = 3 + 2 + 1 + sum_to(0) = 3 + 2 + 1 + 0 = 6. The base case stops the chain at 0.</p>`,
          tests: `
for n, want in [(0, 0), (1, 1), (5, 15), (10, 55), (100, 5050)]:
    got = sum_to(n)
    assert got == want, "sum_to(" + str(n) + ") should return " + str(want) + " but returned " + repr(got)
assert "for " not in _src and "while " not in _src, "Solve this one with recursion, not a loop."
assert _src.count("sum_to(") >= 2, "sum_to should call itself."
`,
        },
        {
          id: "m08-l7-e2",
          title: "Reverse a string recursively",
          prompt: `<p>Write a recursive <code>reverse(s)</code> that returns the string backwards. <code>reverse("hello")</code> returns <code>"olleh"</code>. No loops and no <code>[::-1]</code>!</p>`,
          starter: `def reverse(s):\n    pass\n`,
          hints: ["Base case: an empty string (or one letter) reversed is itself.", "The reverse of \"hello\" is the reverse of \"ello\", followed by \"h\".", "<code>return reverse(s[1:]) + s[0]</code>"],
          solution: `def reverse(s):\n    if len(s) <= 1:\n        return s\n    return reverse(s[1:]) + s[0]`,
          explain: `<p>Take off the first letter, reverse the rest, and stick the first letter on the end. reverse("abc") = reverse("bc") + "a" = (reverse("c") + "b") + "a" = "cba".</p>`,
          tests: `
for s in ["hello", "a", "", "racecar", "Python!", "ab"]:
    got = reverse(s)
    assert got == s[::-1], "reverse(" + repr(s) + ") should return " + repr(s[::-1]) + " but returned " + repr(got)
assert "[::-1]" not in _src and "reversed" not in _src, "Use recursion instead of [::-1] or reversed()."
assert "for " not in _src and "while " not in _src, "No loops for this one: use recursion."
`,
        },
        {
          id: "m08-l7-e3",
          title: "Power, recursively",
          prompt: `<p>Write a recursive <code>power(base, exp)</code> that returns base raised to exp (exp is a whole number, 0 or more). Don't use <code>**</code> or <code>pow</code>.</p><p><code>power(2, 10)</code> returns <code>1024</code>; anything to the power 0 is 1.</p>`,
          starter: `def power(base, exp):\n    pass\n`,
          hints: ["Base case: if exp is 0, return 1.", "base to the exp is base times (base to the exp - 1).", "<code>return base * power(base, exp - 1)</code>"],
          solution: `def power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)`,
          explain: `<p>power(2, 3) = 2 * power(2, 2) = 2 * 2 * power(2, 1) = 2 * 2 * 2 * power(2, 0) = 2 * 2 * 2 * 1 = 8.</p>`,
          tests: `
for b, e in [(2, 10), (5, 0), (3, 3), (7, 1), (10, 4), (-2, 3)]:
    got = power(b, e)
    assert got == b ** e, "power(" + str(b) + ", " + str(e) + ") should be " + str(b ** e) + " but was " + repr(got)
assert "**" not in _src and "pow(" not in _src, "Don't use ** or pow; multiply recursively."
`,
        },
      ],
      recap: ["Recursion: a function solving a problem by calling itself on a smaller version.", "Always have a base case, and always move towards it.", "Python keeps waiting calls on the call stack; answers come back in reverse order."],
    },
  ],
});

// ── Enrichment: deeper explanations, real-life uses, common mistakes, walkthroughs ──
(function () {
  const mod = COURSE.modules.find(m => m.id === "m08");
  const L = (id) => mod.lessons.find(l => l.id === id);
  const E = (id) => mod.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const before = (id, blocks) => { const b = L(id).body; const i = b.findIndex(x => x.t === "predict" || x.t === "quiz"); b.splice(i < 0 ? b.length : i, 0, ...blocks); };
  const end = (id, blocks) => { const b = L(id).body; const i = b.map(x => x.t).lastIndexOf("quiz"); b.splice(i < 0 ? b.length : i, 0, ...blocks); };
  const walk = (id, html) => { E(id).explain = html; };
  const hint = (id, h) => { E(id).hints.push(h); };

  // l1 defining and calling
  before("m08-l1", [
    { t: "text", html: `<h3>Defining is not running</h3><p>This is the idea that confuses almost everyone at first, so let's be very clear: writing <code>def greet():</code> and the lines under it does <b>not</b> run them. It only teaches Python a new word. Python reads the definition, remembers it, and moves on. Nothing is printed.</p><p>The code inside only runs when you <b>call</b> the function by writing its name with brackets: <code>greet()</code>. Each call runs the whole body again, from the top.</p><p>Follow the order Python actually takes in the example below: it reads the <code>def</code> (remembers it), prints "Start", then at <code>greet()</code> it <b>jumps into</b> the function, runs its lines, and <b>jumps back</b> to just after the call. Then the second call does the same. Finally "End" is printed.</p>` },
    { t: "code", code: `def greet():\n    print("  (inside greet) Hello!")\n\nprint("Start")\ngreet()\ngreet()\nprint("End")`, run: true },
    { t: "mistake", html: `<p>Calling a function before it's defined:</p><pre class="code">greet()\n\ndef greet():\n    print("Hello")\n# NameError: name 'greet' is not defined</pre><p>Python reads top to bottom, so at the first line it hasn't learned the word <code>greet</code> yet. Put your <code>def</code>s at the top and the calls underneath. The other classic: writing <code>greet</code> without brackets, which doesn't call it at all.</p>` },
  ]);
  end("m08-l1", [
    { t: "fun", html: `Every button in every app runs a function. Tapping the heart on Instagram calls something like <code>like_post()</code>. Pressing play on Spotify calls <code>play()</code>. The function was defined once by a developer, and it's called millions of times a day by everyone tapping.` },
    { t: "predict", code: `def hello():\n    print("Hi")\nprint("Start")\nhello()\nhello()\nprint("End")`, answer: "Start\nHi\nHi\nEnd", explain: "The def only defines hello, it prints nothing. Then Start, then two calls each print Hi, then End." },
  ]);
  walk("m08-l1-e1", `<ol><li><code>def greet():</code>: teaches Python a new command called greet. The brackets are empty because it needs no inputs.</li><li><code>print("Good morning!")</code> is indented, so it belongs to the function.</li><li>The three <code>greet()</code> lines are <b>not</b> indented: they're outside the function, and each one runs the function body once.</li></ol><p>Define once, call as many times as you like.</p>`);
  walk("m08-l1-e2", `<ol><li><code>def box():</code> starts the definition.</li><li>The three indented <code>print</code> lines are the body: the top edge, the middle and the bottom edge.</li><li>An empty line, then <code>box()</code> twice with no indent. Each call prints all three lines, so you see two boxes.</li></ol><p>If you see nothing at all, you probably forgot to call it, or indented the calls so they became part of the function.</p>`);

  // l2 parameters and return
  before("m08-l2", [
    { t: "text", html: `<h3>Following a call step by step</h3><p>Let's trace <code>x = rectangle_area(3, 4)</code> like Python does:</p><ol><li>Python sees the call and jumps into the function. The <b>arguments</b> are copied into the <b>parameters</b> in order: <code>width = 3</code>, <code>height = 4</code>.</li><li>It runs the body: <code>return width * height</code> works out 12.</li><li><code>return</code> does two things: it <b>ends</b> the function immediately, and it sends 12 back to where the call was.</li><li>Back outside, the call <code>rectangle_area(3, 4)</code> is replaced by its answer, so the line becomes <code>x = 12</code>.</li></ol><p>That last step is why return is so powerful: the result can be stored, printed, added, or passed into another function, like Lego bricks clicking together.</p>` },
    { t: "mistake", html: `<p>Printing instead of returning:</p><pre class="code">def double(x):\n    print(x * 2)\n\nresult = double(5)   # shows 10\nprint(result + 1)    # TypeError: None + 1</pre><p>The function shows 10 on screen but gives nothing back, so <code>result</code> is <code>None</code>. If other code needs to <i>use</i> the answer, write <code>return x * 2</code>. Use print only when the job is "show something to a person".</p>` },
  ]);
  end("m08-l2", [
    { t: "fun", html: `Google Maps has functions like <code>eta(route)</code> that <b>return</b> minutes. The app then uses that number in many places: the big ETA text, the "arrive by" time, and choosing the fastest route. If it only printed the number, nothing else could use it.` },
    { t: "predict", code: `def add(a, b):\n    return a + b\n    print("never")\n\nx = add(2, 3)\nprint(x * 2)`, answer: "10", explain: "add returns 5, so the print after return never runs (return ends the function). x is 5, and 5 * 2 is 10." },
  ]);
  walk("m08-l2-e1", `<ol><li><code>def rectangle_area(width, height):</code>: two parameters, filled in by whoever calls the function.</li><li><code>return width * height</code>: calculate the area and hand it back. No print inside, so the caller decides what to do with it.</li><li><code>print(rectangle_area(3, 4))</code>: the call becomes 12, and that's what gets printed.</li></ol><p>The checker calls your function with other sizes too, which is why returning (not printing) matters.</p>`);
  hint("m08-l2-e1", `The shape: <code>def rectangle_area(width, height):</code> then indented <code>return width * height</code>`);
  walk("m08-l2-e2", `<ol><li><code>if score &gt;= 90: return "A"</code>: check the highest band first.</li><li><code>elif score &gt;= 75: return "B"</code>: we only get here if the score is below 90, so this really means 75 to 89.</li><li><code>elif score &gt;= 50: return "C"</code>: the same idea for 50 to 74.</li><li><code>return "F"</code>: if none of the returns ran, the score must be below 50.</li></ol><p>Each return ends the function, so only one letter is ever returned. Order matters: checking 50 first would give a C to everyone above 50.</p>`);
  walk("m08-l2-e3", `<ol><li><code>celsius_to_fahrenheit(c)</code> just returns the formula's result.</li><li>Inside <code>describe_temp(c)</code>, we <b>call</b> the first function: <code>f = celsius_to_fahrenheit(c)</code>. For 100 that's 212.0.</li><li><code>return f"{c}C is {f}F"</code> builds the sentence from both numbers.</li></ol><p>This is the whole point of return: one function's answer becomes another function's ingredient.</p>`);

  // l3 defaults and keywords
  before("m08-l3", [
    { t: "text", html: `<h3>Three calls, three behaviours</h3><p>With <code>def with_tax(price, rate=0.2):</code>, watch how Python fills the parameters:</p><ul><li><code>with_tax(100)</code>: price = 100, and rate isn't given, so it uses its default 0.2.</li><li><code>with_tax(50, 0.1)</code>: values fill the parameters in order: price = 50, rate = 0.1.</li><li><code>with_tax(rate=0.05, price=20)</code>: <b>keyword arguments</b> name the parameter, so the order doesn't matter.</li></ul><p>Two rules keep it all working: in the <code>def</code>, parameters with defaults go <b>after</b> the ones without; and in a call, plain (positional) values come <b>before</b> named ones. Defaults are perfect for "usually this, but sometimes that" settings.</p>` },
    { t: "code", code: `def with_tax(price, rate=0.2):\n    return round(price * (1 + rate), 2)\n\nprint(with_tax(100))\nprint(with_tax(50, 0.1))\nprint(with_tax(rate=0.05, price=20))`, run: true },
    { t: "mistake", html: `<p>Putting a default before a required parameter:</p><pre class="code">def greet(greeting="Hello", name):\n    ...\n# SyntaxError: non-default argument follows default argument</pre><p>If the first parameter were optional, Python couldn't tell whether <code>greet("Hari")</code> means the greeting or the name. Put the required ones first: <code>def greet(name, greeting="Hello"):</code>.</p>` },
  ]);
  end("m08-l3", [
    { t: "fun", html: `You've used defaults since your very first lesson! <code>print</code> has <code>sep=" "</code> and <code>end="\\n"</code> as defaults, which is why it puts spaces between values and moves to a new line. <code>print("a", "b", sep="-")</code> just overrides one of them.` },
    { t: "predict", code: `def greet(name, greeting="Hello"):\n    return greeting + ", " + name\n\nprint(greet("Hari"))\nprint(greet("Hari", "Hi"))\nprint(greet(greeting="Hey", name="Sam"))`, answer: "Hello, Hari\nHi, Hari\nHey, Sam", explain: "The first call uses the default greeting. The second gives it by position. The third names both, so order doesn't matter." },
  ]);
  walk("m08-l3-e1", `<ol><li><code>def with_tax(price, rate=0.2):</code>: price is required; rate is optional and defaults to 20%.</li><li><code>price * (1 + rate)</code>: adding 20% tax is the same as multiplying by 1.2.</li><li><code>round(..., 2)</code>: money to 2 decimal places.</li><li><code>return</code> the result, so it works with every kind of call: positional, default, or keywords in any order.</li></ol>`);
  walk("m08-l3-e2", `<ol><li><code>def repeat(word, times=2, sep=" "):</code>: one required parameter, two optional ones with sensible defaults.</li><li><code>[word] * times</code>: a list holding the word <code>times</code> times, e.g. <code>["ha", "ha", "ha"]</code>.</li><li><code>sep.join(...)</code>: glue the list together with the separator between items.</li><li>Return that string. Because of the defaults, <code>repeat("hi")</code> gives "hi hi".</li></ol>`);
  hint("m08-l3-e2", `The shape: <code>def repeat(word, times=2, sep=" "):</code> then <code>return sep.join([word] * times)</code>`);

  // l4 scope
  before("m08-l4", [
    { t: "text", html: `<h3>Every call gets a fresh, private notebook</h3><p>When a function runs, Python gives it a brand-new private space for its variables. Variables created inside (including the parameters) are <b>local</b>: they exist only while the function runs, and they vanish when it returns. Calling the function again gives a fresh, empty notebook.</p><p>That's why you can't reach a function's <code>total</code> from outside: by the time your outside code runs, that notebook has been thrown away. The clean way to get a value out is <code>return</code>; the clean way to get a value in is a parameter.</p><p>Inside a function you can <i>read</i> variables from outside (global ones), but as soon as you <i>assign</i> to a name inside, Python treats it as a new local variable. Keeping data flowing through "parameters in, return out" makes functions predictable and easy to test.</p>` },
    { t: "mistake", html: `<p>Changing a global variable inside a function:</p><pre class="code">count = 0\ndef inc():\n    count = count + 1\ninc()\n# UnboundLocalError: cannot access local variable 'count'</pre><p>Because <code>count</code> is assigned inside, Python decides it's local, and then the right side tries to read a local that doesn't exist yet. Pass it in and return it: <code>def inc(count): return count + 1</code>, then <code>count = inc(count)</code>.</p>` },
  ]);
  end("m08-l4", [
    { t: "fun", html: `Scope is why huge teams can share one codebase. Google's code has billions of lines, and thousands of developers each write functions with a variable called <code>total</code> or <code>result</code>. Because those are local, they never clash.` },
    { t: "predict", code: `x = 5\ndef change():\n    x = 99\n    return x\n\nprint(change(), x)`, answer: "99 5", explain: "The x = 99 inside the function creates a new LOCAL x. The function returns 99, but the global x outside is untouched and still 5." },
  ]);
  L("m08-l4").simpler += `<p>So the golden rule is simple: <b>inputs go in through the brackets, results come out through return.</b> If you catch yourself wanting to reach inside a function or change something outside it, use a parameter or a return value instead.</p>`;
  walk("m08-l4-e1", `<ol><li>Inside <code>total_price</code>, <code>total</code> is local: it's built up by the loop and then <code>return total</code> hands the value out.</li><li>Outside, <code>total = total_price([10, 20, 5])</code> catches the returned 35 in a new variable. It happens to have the same name, but it's a different box.</li><li><code>print("Total:", total)</code> now works because the outside <code>total</code> exists.</li></ol>`);
  hint("m08-l4-e1", `The shape: <code>total = total_price([10, 20, 5])</code> then <code>print("Total:", total)</code>`);
  walk("m08-l4-e2", `<ol><li><code>def add_point(score):</code>: the current score comes <b>in</b> as a parameter, so no global is needed.</li><li><code>return score + 1</code>: the new score goes <b>out</b>.</li><li><code>score = add_point(score)</code>: call it with the current value and save the answer back, three times: 0 → 1 → 2 → 3.</li></ol><p>"Parameters in, return out" makes the function easy to test: <code>add_point(41)</code> is always 42.</p>`);

  // l5 decomposition
  before("m08-l5", [
    { t: "text", html: `<h3>How to break a problem down</h3><p>When a task feels too big to write, don't start typing. Start by describing the answer in plain English using steps you <i>wish</i> already existed. For a password checker: "a password is strong if it's long enough, has a digit, and has a capital letter". Each of those phrases becomes a small function:</p><ol><li>Write the "top" function first, as if the helpers already exist: <code>return long_enough(pw) and has_digit(pw) and has_upper(pw)</code>.</li><li>Then write each helper. Each is tiny, so each is easy: <code>long_enough</code> is one line.</li><li>Test each helper on its own before trusting the whole thing.</li></ol><p>This is exactly how professionals cope with big programs. Nobody writes a 500-line function; they write 50 functions of 10 lines, each with a clear name and a docstring explaining what it returns.</p>` },
    { t: "mistake", html: `<p>A helper that prints instead of returning:</p><pre class="code">def has_digit(pw):\n    for c in pw:\n        if c.isdigit():\n            print(True)</pre><p>You can't combine it with <code>and</code> because it gives nothing back (it returns <code>None</code>). Helpers should <b>return</b> True or False, ending with <code>return False</code> after the loop for the "not found" case.</p>` },
  ]);
  end("m08-l5", [
    { t: "fun", html: `Posting a photo on Instagram calls a chain of small functions, something like <code>resize_photo()</code>, <code>apply_filter()</code>, <code>save_to_server()</code> and <code>notify_followers()</code>. Each one is written and tested separately, by different people.` },
    { t: "predict", code: `def double(n):\n    return n * 2\n\ndef add_one(n):\n    return n + 1\n\nprint(add_one(double(3)), double(add_one(3)))`, answer: "7 8", explain: "Inner calls go first. double(3) is 6, then add_one(6) is 7. add_one(3) is 4, then double(4) is 8. Same functions, different order, different answer." },
  ]);
  walk("m08-l5-e1", `<ol><li><code>is_vowel(ch)</code>: <code>ch.lower()</code> makes capitals work too, and <code>in "aeiou"</code> is already True or False, so we can return it directly.</li><li><code>count_vowels(text)</code> uses the counting pattern: <code>count = 0</code>, loop over each character, and add 1 when <code>is_vowel(c)</code> is True.</li><li>Return the count at the end, after the loop.</li><li>The triple-quoted lines are docstrings: short notes saying what each function returns.</li></ol>`);

  // l6 lambda
  before("m08-l6", [
    { t: "text", html: `<h3>How key= works behind the scenes</h3><p>When you write <code>sorted(words, key=len)</code>, Python does this:</p><ol><li>For every item, it calls the key function and notes the answer: "kiwi" → 4, "fig" → 3, "banana" → 6.</li><li>It sorts the items by those answers instead of by the items themselves: 3, 4, 6.</li><li>It gives back the original items in that order: fig, kiwi, banana.</li></ol><p>A <b>lambda</b> is just a tiny function written in one line, without a name, for exactly these moments. <code>lambda w: w[-1]</code> means the same as:</p><pre class="code">def last_letter(w):\n    return w[-1]</pre><p>Read it as "given w, give back w[-1]". Use lambda for short throwaway functions, and a normal <code>def</code> for anything longer.</p>` },
    { t: "mistake", html: `<p>Calling the function instead of passing it:</p><pre class="code">sorted(words, key=len())   # TypeError</pre><p><code>key</code> wants the function <b>itself</b>, so that sorted can call it on each item. Write <code>key=len</code> with no brackets, or <code>key=lambda w: len(w)</code>.</p>` },
  ]);
  end("m08-l6", [
    { t: "fun", html: `Every "Sort by" menu you've ever used, like price, rating, distance or newest, is <code>sorted</code> with a different key function. Uber sorts nearby drivers with a key that combines distance and rating.` },
    { t: "predict", code: `words = ["kiwi", "fig", "banana"]\nprint(sorted(words, key=len))\nprint(sorted(words, key=lambda w: w[-1]))`, answer: "['fig', 'kiwi', 'banana']\n['banana', 'fig', 'kiwi']", explain: "By length: 3, 4, 6. By last letter: banana ends in a, fig in g, kiwi in i, and a < g < i." },
  ]);
  walk("m08-l6-e1", `<ol><li><code>sorted(words, ...)</code> returns a <b>new</b> list and leaves the original unchanged.</li><li><code>key=lambda w: w[-1]</code>: for each word, compare its last character instead of the whole word. "cat" → t, "dog" → g, "bee" → e.</li><li>Sorted by those letters: e, g, t, so the result is bee, dog, cat.</li><li><code>return</code> that list.</li></ol>`);

  // l7 recursion
  before("m08-l7", [
    { t: "text", html: `<h3>Three questions that write any recursive function</h3><p>Recursion feels like magic until you use this recipe. Ask:</p><ol><li><b>What's the smallest case I can answer straight away?</b> That's the base case. For <code>sum_to(n)</code>: if n is 0, the answer is 0.</li><li><b>How do I make the problem one step smaller?</b> <code>sum_to(n - 1)</code> is the same question with a smaller number.</li><li><b>If someone handed me the smaller answer, how do I finish?</b> Add n to it: <code>n + sum_to(n - 1)</code>.</li></ol><p>Then <i>trust</i> the smaller call to work. Trace <code>sum_to(3)</code>: it waits for <code>3 + sum_to(2)</code>, which waits for <code>2 + sum_to(1)</code>, which waits for <code>1 + sum_to(0)</code>. sum_to(0) returns 0, and the waiting calls finish in reverse: 1, then 3, then 6.</p>` },
    { t: "mistake", html: `<p>Forgetting the base case:</p><pre class="code">def sum_to(n):\n    return n + sum_to(n - 1)\n# RecursionError: maximum recursion depth exceeded</pre><p>Without a stopping point it calls itself forever (n goes 3, 2, 1, 0, -1, -2...) until Python gives up. Always write the base case <b>first</b>, and check that every call moves closer to it.</p>` },
  ]);
  end("m08-l7", [
    { t: "fun", html: `Folders inside folders on your laptop are recursive: "the size of a folder = the size of its files + the size of each sub-folder". That's how your computer works out how big a folder is. Fractal art in games and films, like snowflakes and mountain ranges, is drawn with recursion too.` },
    { t: "predict", code: `def countdown(n):\n    if n == 0:\n        print("Go!")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)`, answer: "3\n2\n1\nGo!", explain: "Each call prints its number and then calls itself with one less. When n reaches 0, the base case prints Go! and returns." },
  ]);
  walk("m08-l7-e1", `<ol><li><code>if n == 0: return 0</code>: the base case. Adding up "nothing" gives 0, and this is where the calls stop.</li><li><code>return n + sum_to(n - 1)</code>: the sum up to n is n plus the sum up to n - 1.</li><li>For 5: 5 + (4 + (3 + (2 + (1 + 0)))) = 15. Each call waits for the smaller one, then adds its own n.</li></ol>`);
  walk("m08-l7-e2", `<ol><li><code>if len(s) &lt;= 1: return s</code>: an empty string or a single letter is already its own reverse. That's the base case.</li><li><code>reverse(s[1:])</code>: reverse everything except the first letter (a smaller problem).</li><li><code>+ s[0]</code>: then put the first letter at the <b>end</b>.</li><li>For "abc": reverse("bc") + "a" = (reverse("c") + "b") + "a" = "cba".</li></ol>`);
  walk("m08-l7-e3", `<ol><li><code>if exp == 0: return 1</code>: anything to the power 0 is 1. Base case.</li><li><code>return base * power(base, exp - 1)</code>: base to the power exp is base times base to the power exp - 1.</li><li>For power(2, 3): 2 * power(2, 2) = 2 * (2 * power(2, 1)) = 2 * 2 * 2 * 1 = 8.</li><li>Each call reduces exp by 1, so it always reaches the base case.</li></ol>`);
})();

(function () {
  const L = (id) => COURSE.modules.find(m => m.id === "m08").lessons.find(l => l.id === id);
  const more = {
    "m08-l1": `<p>Define it once at the top, then call it as often as you like.</p>`,
    "m08-l3": `<p>Defaults are the "usual" choice, and you only mention a setting when you want something different.</p>`,
    "m08-l5": `<p>Big problem, small functions: that's the whole secret of writing large programs calmly.</p>`,
    "m08-l6": `<p>Without a key, Python compares the items themselves; with a key, it compares whatever your function returns.</p>`,
  };
  for (const [id, h] of Object.entries(more)) L(id).simpler += h;
})();
