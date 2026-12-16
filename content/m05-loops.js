COURSE.add({
  id: "m05",
  title: "Loops",
  tagline: "Make the computer repeat things, which is where coding gets its superpower.",
  lessons: [
    {
      id: "m05-l1",
      title: "while loops",
      minutes: 12,
      intro: "Repeat something for as long as a condition stays True.",
      body: [
        { t: "text", html: `<p>So far every line of your programs ran <b>once</b>. But computers are brilliant at repeating things millions of times without getting bored. A <b>loop</b> is code that runs again and again.</p>
<p>The simplest loop is <code>while</code>. It looks just like an <code>if</code>, but instead of running its block once, it keeps running it <b>while</b> the condition is True.</p>` },
        { t: "code", code: `count = 1\nwhile count <= 5:\n    print("Count is", count)\n    count = count + 1\nprint("Done!")`, run: true },
        { t: "steps", title: "What Python does, step by step", items: [
          "Sets <code>count</code> to 1.",
          "Checks the condition <code>count <= 5</code>. It's True, so it runs the indented block: prints, then adds 1.",
          "Goes back up to the <code>while</code> line and checks the condition again.",
          "Repeats until <code>count</code> becomes 6. Now <code>6 <= 5</code> is False, so it skips the block and continues with the line after the loop.",
        ]},
        { t: "table", caption: "Tracing the loop: each row is one check of the condition", head: ["count", "count <= 5?", "What happens"], rows: [
          ["1", "True", "prints 'Count is 1', count becomes 2"],
          ["2", "True", "prints 'Count is 2', count becomes 3"],
          ["3", "True", "prints 'Count is 3', count becomes 4"],
          ["4", "True", "prints 'Count is 4', count becomes 5"],
          ["5", "True", "prints 'Count is 5', count becomes 6"],
          ["6", "False", "loop ends, prints 'Done!'"],
        ]},
        { t: "analogy", html: `Think of stirring soup: <i>while the soup isn't hot yet, keep stirring.</i> You check, stir, check again, stir again... and the moment it's hot, you stop. The check happens <b>before</b> each stir.` },
        { t: "tip", html: `<code>count = count + 1</code> is so common that Python has a shortcut: <code>count += 1</code>. They mean exactly the same thing. There's also <code>-=</code>, <code>*=</code> and <code>/=</code>.` },
        { t: "warn", html: `<b>Infinite loops.</b> If nothing inside the loop ever makes the condition False, the loop runs forever. Forgetting <code>count += 1</code> is the classic mistake. On this site, code that runs longer than 10 seconds is stopped automatically, so don't worry: you can't break anything.` },
        { t: "text", html: `<p>A <code>while</code> loop is perfect when you <b>don't know in advance</b> how many times you'll repeat, for example asking for a password until it's right:</p>` },
        { t: "code", code: `password = input("Password: ")\nwhile password != "python123":\n    print("Wrong, try again.")\n    password = input("Password: ")\nprint("Welcome in!")`, run: true, inputs: ["hello", "letmein", "python123"] },
        { t: "predict", code: `n = 10\nwhile n > 0:\n    print(n)\n    n -= 3`, answer: "10\n7\n4\n1", explain: "n goes 10, 7, 4, 1, then -2. When n is -2 the condition n > 0 is False, so -2 is never printed." },
        { t: "quiz", q: "What's wrong with this loop?<pre>x = 1\nwhile x < 10:\n    print(x)</pre>", options: ["Nothing, it prints 1 to 9", "x never changes, so it runs forever", "while needs brackets", "It prints nothing"], answer: 1, explain: "x is always 1, so x < 10 is always True. Nothing inside the loop moves x towards 10, so the loop never ends. Adding x += 1 inside fixes it." },
      ],
      simpler: `<p>A <code>while</code> loop is a question Python keeps asking: "Is this still true?" If yes, it does the indented lines and asks again. If no, it moves on.</p>
<p>Like a kid on a road trip: "Are we there yet?" No, keep driving. "Are we there yet?" No, keep driving. "Are we there yet?" Yes! Get out of the car.</p>
<p>The one rule: something inside the loop must change, otherwise the answer is always "no" and you drive forever.</p>`,
      exercises: [
        {
          id: "m05-l1-e1",
          title: "Count to ten",
          prompt: `<p>Use a <code>while</code> loop to print the numbers 1 to 10, each on its own line.</p><pre class="expected">1\n2\n3\n...\n10</pre>`,
          starter: `n = 1\n# write your while loop here\n`,
          hints: ["Start with <code>while n <= 10:</code>", "Inside the loop (indented), print n.", "Don't forget to add 1 to n inside the loop: <code>n += 1</code>, otherwise it runs forever."],
          solution: `n = 1\nwhile n <= 10:\n    print(n)\n    n += 1`,
          explain: `<p>The condition <code>n <= 10</code> is checked before each round. Each round prints n and then increases it, so n eventually reaches 11 and the loop stops.</p>`,
          tests: `
lines = _output.strip().split("\\n")
want = [str(i) for i in range(1, 11)]
assert lines == want, "Expected the numbers 1 to 10 on separate lines. You printed:\\n" + _output
assert "while" in _src, "Use a while loop for this one."
`,
        },
        {
          id: "m05-l1-e2",
          title: "Countdown to launch",
          prompt: `<p>Ask the user for a starting number with <code>input()</code>, then count down to 1 and print <code>Liftoff!</code>. For input <code>5</code>:</p><pre class="expected">5\n4\n3\n2\n1\nLiftoff!</pre><p>Use <code>input()</code> with no prompt text, so only the numbers are printed.</p>`,
          starter: `start = int(input())\n`,
          inputs: ["5"],
          hints: ["Loop <code>while start > 0:</code>", "Inside: print start, then subtract 1 with <code>start -= 1</code>.", "After the loop (not indented), print Liftoff!"],
          solution: `start = int(input())\nwhile start > 0:\n    print(start)\n    start -= 1\nprint("Liftoff!")`,
          explain: `<p>We go down instead of up: the condition is <code>start > 0</code> and each round subtracts 1. Once start is 0 the loop ends and the line after it prints Liftoff!</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
for n in [5, 3, 1]:
    got = _run_with([str(n)])
    want = "\\n".join([str(n)] + [str(i) for i in range(n - 1, 0, -1)] + ["Liftoff!"])
    got_lines = got.strip().split("\\n")
    want_lines = want.split("\\n")
    got_lines[0] = got_lines[0].strip()
    assert got_lines == want_lines, "With input " + str(n) + " I expected:\\n" + want + "\\nbut got:\\n" + got.strip()
`,
        },
        {
          id: "m05-l1-e3",
          title: "Doubling money",
          prompt: `<p>You have 1 pound. Each day it doubles. Using a <code>while</code> loop, find out on which day you first have <b>more than 1000</b> pounds. Store the day in a variable called <code>day</code> and print:</p><pre class="expected">Day 10: 1024 pounds</pre><p>(Day 0 is when you have 1 pound, day 1 you have 2, day 2 you have 4...)</p>`,
          starter: `money = 1\nday = 0\n`,
          hints: ["Loop while <code>money <= 1000</code>.", "Inside the loop, double the money (<code>money *= 2</code>) and add 1 to day.", "After the loop, print using commas or an f-string: <code>print(\"Day\", str(day) + \":\", money, \"pounds\")</code>"],
          solution: `money = 1\nday = 0\nwhile money <= 1000:\n    money *= 2\n    day += 1\nprint(f"Day {day}: {money} pounds")`,
          explain: `<p>This is a classic "don't know how many times" loop. We keep doubling while we're still at or below 1000. The first time money goes over 1000 (1024 on day 10), the condition becomes False and we print the result.</p>`,
          tests: `
assert day == 10, "day should be 10 at the end, but it is " + repr(day)
assert money == 1024, "money should be 1024 at the end, but it is " + repr(money)
assert _output.strip() == "Day 10: 1024 pounds", "Expected 'Day 10: 1024 pounds' but you printed " + repr(_output.strip())
assert "while" in _src, "Use a while loop for this one."
`,
        },
      ],
      recap: ["<code>while condition:</code> repeats its block as long as the condition is True.", "Something inside must change the condition, or it loops forever.", "<code>x += 1</code> is short for <code>x = x + 1</code>.", "Use while when you don't know in advance how many repeats you need."],
    },

    {
      id: "m05-l2",
      title: "for loops and range",
      minutes: 13,
      intro: "The loop you'll use most: repeat a fixed number of times, or once for each item.",
      body: [
        { t: "text", html: `<p>Most of the time you know how many times you want to repeat. For that, Python has the <code>for</code> loop, which is shorter and safer than <code>while</code> because you can't forget to update the counter.</p>` },
        { t: "code", code: `for i in range(5):\n    print("Hello number", i)`, run: true },
        { t: "text", html: `<p>Read it as: "for each number <code>i</code> in the range 0 to 4, do this". <code>range(5)</code> gives the numbers <b>0, 1, 2, 3, 4</b>: five numbers, starting at 0 and stopping <b>before</b> 5.</p>
<p>The variable <code>i</code> takes each value in turn. You can call it anything; <code>i</code> is just tradition (short for "index").</p>` },
        { t: "analogy", html: `A <code>for</code> loop is like dealing cards: "for each player at the table, give them a card." You don't count anything yourself; you just go round once per player.` },
        { t: "text", html: `<h3>Three ways to use range</h3>` },
        { t: "table", head: ["Code", "Numbers you get", "Meaning"], rows: [
          ["<code>range(5)</code>", "0 1 2 3 4", "start at 0, stop before 5"],
          ["<code>range(2, 6)</code>", "2 3 4 5", "start at 2, stop before 6"],
          ["<code>range(0, 10, 2)</code>", "0 2 4 6 8", "start 0, stop before 10, step 2"],
          ["<code>range(5, 0, -1)</code>", "5 4 3 2 1", "count down with a negative step"],
        ]},
        { t: "code", code: `for n in range(1, 11, 3):\n    print(n)`, run: true },
        { t: "warn", html: `The stop number is <b>never included</b>. To get 1 to 10 you need <code>range(1, 11)</code>. This "off by one" mistake is so common it has a name: an <b>off-by-one error</b>.` },
        { t: "text", html: `<h3>Looping over text</h3><p>A <code>for</code> loop can go through anything that has parts in order. A string has letters in order, so you can loop through it:</p>` },
        { t: "code", code: `for letter in "love":\n    print(letter.upper())`, run: true },
        { t: "predict", code: `for x in range(3, 0, -1):\n    print(x * 2)`, answer: "6\n4\n2", explain: "range(3, 0, -1) gives 3, 2, 1 (it stops before 0). Each is doubled: 6, 4, 2." },
        { t: "quiz", q: "Which range gives exactly 10, 20, 30, 40?", options: ["range(10, 40, 10)", "range(10, 41, 10)", "range(1, 5)", "range(10, 40)"], answer: 1, explain: "Stop is never included, so it must be past 40. range(10, 41, 10) gives 10, 20, 30, 40. (range(10, 50, 10) would also work.)" },
      ],
      simpler: `<p><code>for i in range(5):</code> means "do this 5 times, and keep a counter called i that goes 0, 1, 2, 3, 4".</p>
<p>The weird part is that it starts at 0 and stops one early. Just remember: <b>range(start, stop)</b> is like a fence where you walk up to the stop sign but never step on it.</p>
<p>And <code>for letter in "cat":</code> means "do this once for c, once for a, once for t".</p>`,
      exercises: [
        {
          id: "m05-l2-e1",
          title: "Even numbers",
          prompt: `<p>Using a <code>for</code> loop and <code>range</code> with a step, print all even numbers from 2 to 20 (including 20), one per line.</p>`,
          starter: `# use for and range here\n`,
          hints: ["range can take three values: start, stop, step.", "Start at 2, step by 2.", "Stop must be past 20, so use 21 (or 22)."],
          solution: `for n in range(2, 21, 2):\n    print(n)`,
          explain: `<p><code>range(2, 21, 2)</code> starts at 2, jumps by 2 each time, and stops before 21, so the last number is 20.</p>`,
          tests: `
want = [str(i) for i in range(2, 21, 2)]
got = _output.strip().split("\\n")
assert got == want, "Expected 2, 4, 6 ... 20 on separate lines. You printed:\\n" + _output
assert "for" in _src and "range" in _src, "Use a for loop with range."
`,
        },
        {
          id: "m05-l2-e2",
          title: "Times table",
          prompt: `<p>Ask for a number with <code>input()</code> (no prompt text) and print its times table from 1 to 10. For input <code>7</code>:</p><pre class="expected">7 x 1 = 7\n7 x 2 = 14\n...\n7 x 10 = 70</pre>`,
          starter: `n = int(input())\n`,
          inputs: ["7"],
          hints: ["Loop <code>for i in range(1, 11):</code>", "Inside, print n, \"x\", i, \"=\", and n * i.", "An f-string makes it neat: <code>print(f\"{n} x {i} = {n * i}\")</code>"],
          solution: `n = int(input())\nfor i in range(1, 11):\n    print(f"{n} x {i} = {n * i}")`,
          explain: `<p>The loop variable <code>i</code> goes 1 to 10. Each round we print one line of the table, using <code>n * i</code> for the answer.</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
for n in [7, 3, 12]:
    got = _run_with([str(n)]).strip().split("\\n")
    want = [f"{n} x {i} = {n*i}" for i in range(1, 11)]
    got = [l.strip() for l in got]
    assert got == want, "With input " + str(n) + " the first lines should be:\\n" + "\\n".join(want[:3]) + "\\n...but you printed:\\n" + "\\n".join(got[:3])
`,
        },
        {
          id: "m05-l2-e3",
          title: "Spell it out",
          prompt: `<p>The variable <code>word</code> holds some text. Print each letter on its own line, numbered, starting from 1. For <code>word = "code"</code>:</p><pre class="expected">1 c\n2 o\n3 d\n4 e</pre><p>Your code must work for any word, not just "code".</p>`,
          starter: `word = "code"\n`,
          hints: ["Keep a separate counter variable, starting at 1.", "Loop over the letters: <code>for letter in word:</code>", "Inside: print the counter and the letter, then add 1 to the counter."],
          solution: `word = "code"\nnum = 1\nfor letter in word:\n    print(num, letter)\n    num += 1`,
          explain: `<p>The for loop hands you each letter. A separate counter keeps track of the position. (In the lists module you'll learn <code>enumerate</code>, which does this for you.)</p>`,
          tests: `
got = _output.strip().split("\\n")
assert got == ["1 c", "2 o", "3 d", "4 e"], "For 'code' expected:\\n1 c\\n2 o\\n3 d\\n4 e\\nYou printed:\\n" + _output
src2 = _src.replace('"code"', '"heart"').replace("'code'", "'heart'")
if src2 != _src:
    g2 = {}
    _o, _p = _capture(exec, src2, g2)
    assert _p.strip().split("\\n") == ["1 h", "2 e", "3 a", "4 r", "5 t"], "Your code should work for any word. With word = 'heart' it printed:\\n" + _p
`,
        },
      ],
      recap: ["<code>for i in range(n):</code> repeats n times with i = 0 ... n-1.", "<code>range(start, stop, step)</code>; stop is never included.", "<code>for ch in text:</code> loops over each letter.", "Prefer for when you know how many repeats; while when you don't."],
    },

    {
      id: "m05-l3",
      title: "Accumulators: sum, count, max",
      minutes: 14,
      intro: "The most useful loop pattern of all: building up an answer as you go.",
      body: [
        { t: "text", html: `<p>Here's a pattern you'll use in nearly every program you ever write. You have a variable that <b>starts empty</b> (often 0), and each time round the loop you <b>add a bit more</b> to it. That variable is called an <b>accumulator</b>.</p>` },
        { t: "code", code: `total = 0\nfor n in range(1, 6):\n    total += n\nprint("1 + 2 + 3 + 4 + 5 =", total)`, run: true },
        { t: "table", caption: "Trace of the loop", head: ["n", "total before", "total after"], rows: [
          ["1", "0", "1"], ["2", "1", "3"], ["3", "3", "6"], ["4", "6", "10"], ["5", "10", "15"],
        ]},
        { t: "analogy", html: `It's like a piggy bank. It starts empty (<code>total = 0</code>). Every day you drop in a coin (<code>total += n</code>). At the end you open it and count (<code>print(total)</code>). The important part: you set up the piggy bank <b>once, before</b> the days start, not every day.` },
        { t: "warn", html: `If you put <code>total = 0</code> <b>inside</b> the loop, you empty the piggy bank every round and end up with only the last number. Always create the accumulator <b>before</b> the loop.` },
        { t: "text", html: `<h3>Counting</h3><p>Counting is the same idea, but you add 1 only when something is true:</p>` },
        { t: "code", code: `sentence = "programming is a lovely puzzle"\nvowels = 0\nfor ch in sentence:\n    if ch in "aeiou":\n        vowels += 1\nprint("Vowels:", vowels)`, run: true },
        { t: "text", html: `<h3>Finding the biggest</h3><p>To find the largest value, keep a "best so far". Each new value is compared with it, and if it's bigger, it becomes the new best:</p>` },
        { t: "code", code: `best = 0\nfor x in [4, 17, 9, 23, 11]:\n    if x > best:\n        best = x\nprint("Largest:", best)`, run: true },
        { t: "tip", html: `Starting <code>best</code> at 0 fails if all numbers are negative. A safer start is the first value itself. You'll see how in the lists module.` },
        { t: "predict", code: `product = 1\nfor i in range(1, 5):\n    product *= i\nprint(product)`, answer: "24", explain: "For multiplying, start at 1 (starting at 0 would make everything 0). 1*1=1, *2=2, *3=6, *4=24. This is 4 factorial." },
        { t: "quiz", q: "You want the sum of 1 to 100. Where should <code>total = 0</code> go?", options: ["Inside the loop", "Before the loop", "After the loop", "It doesn't matter"], answer: 1, explain: "Before the loop, so it's set to 0 once. Inside the loop it would reset every round." },
      ],
      simpler: `<p>Imagine walking through a shop with a basket. Before you start, the basket is empty. At each shelf, you put something in. At the checkout, you look at what's in the basket.</p>
<p>In code: empty basket = <code>total = 0</code> before the loop. Putting things in = <code>total += something</code> inside the loop. Checkout = <code>print(total)</code> after the loop.</p>`,
      exercises: [
        {
          id: "m05-l3-e1",
          title: "Sum to N",
          prompt: `<p>Ask for a number <code>n</code> with <code>input()</code> (no prompt text) and print the sum of all whole numbers from 1 to n. For input <code>10</code> print <code>55</code>.</p>`,
          starter: `n = int(input())\n`,
          inputs: ["10"],
          hints: ["Make <code>total = 0</code> before the loop.", "Loop with <code>for i in range(1, n + 1):</code> (why + 1?).", "Inside: <code>total += i</code>. After the loop: print total."],
          solution: `n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)`,
          explain: `<p>The accumulator starts at 0, and each round adds the next number. <code>range(1, n + 1)</code> includes n itself because stop is never included.</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
for n in [10, 1, 100, 7]:
    got = _run_with([str(n)]).strip()
    assert got == str(n * (n + 1) // 2), "With input " + str(n) + " expected " + str(n*(n+1)//2) + " but got " + repr(got)
`,
        },
        {
          id: "m05-l3-e2",
          title: "Count the a's",
          prompt: `<p>Count how many times the letter <code>a</code> (lowercase) appears in the variable <code>text</code>, using a loop. Store it in a variable called <code>count</code> and print it.</p>`,
          starter: `text = "banana bread and a pizza"\n`,
          hints: ["Start with <code>count = 0</code>.", "Loop over each character: <code>for ch in text:</code>", "If <code>ch == \"a\"</code>, add 1 to count."],
          solution: `text = "banana bread and a pizza"\ncount = 0\nfor ch in text:\n    if ch == "a":\n        count += 1\nprint(count)`,
          explain: `<p>A counting accumulator: we only add 1 when the condition is true. (Python also has <code>text.count("a")</code>, but building it yourself is how you learn the pattern.)</p>`,
          tests: `
assert count == 7, "There are 7 a's in the text, but your count is " + repr(count)
assert _output.strip() == "7", "Print the count. You printed " + repr(_output.strip())
assert "for" in _src or "while" in _src, "Use a loop to count (not text.count)."
`,
        },
        {
          id: "m05-l3-e3",
          title: "Highest score",
          prompt: `<p>Ask for <b>5 scores</b>, one at a time, with <code>input()</code> (no prompt text). Print the highest score and the average, like this for 4, 9, 2, 7, 3:</p><pre class="expected">Highest: 9\nAverage: 5.0</pre>`,
          starter: ``,
          inputs: ["4", "9", "2", "7", "3"],
          hints: ["Use <code>for i in range(5):</code> and read a score inside the loop with <code>int(input())</code>.", "Keep two accumulators: <code>total</code> and <code>highest</code>.", "To be safe with any numbers, you can start highest as the first score: one trick is to check <code>if i == 0 or score > highest:</code>", "Average is total / 5."],
          solution: `total = 0\nhighest = 0\nfor i in range(5):\n    score = int(input())\n    total += score\n    if i == 0 or score > highest:\n        highest = score\nprint("Highest:", highest)\nprint("Average:", total / 5)`,
          explain: `<p>Two accumulators in one loop: <code>total</code> collects the sum, and <code>highest</code> remembers the best so far. The <code>i == 0</code> check makes the first score the starting best, so it even works with negative scores.</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
def chk(vals):
    got = [l.strip() for l in _run_with([str(v) for v in vals]).strip().split("\\n")]
    want = ["Highest: " + str(max(vals)), "Average: " + str(sum(vals) / 5)]
    assert got[-2:] == want, "With scores " + str(vals) + " expected:\\n" + "\\n".join(want) + "\\nbut got:\\n" + "\\n".join(got)
chk([4, 9, 2, 7, 3])
chk([10, 20, 30, 40, 50])
chk([-5, -2, -9, -1, -4])
`,
        },
      ],
      recap: ["An accumulator starts before the loop and grows inside it.", "Sum: start at 0, <code>+=</code>. Product: start at 1, <code>*=</code>.", "Count: add 1 only when a condition is True.", "Max: keep a 'best so far' and replace it when you find something bigger."],
    },

    {
      id: "m05-l4",
      title: "break and continue",
      minutes: 11,
      intro: "Leave a loop early, or skip one round.",
      body: [
        { t: "text", html: `<p>Sometimes you want to stop a loop early, the moment you've found what you were looking for. <code>break</code> jumps <b>out</b> of the loop immediately.</p>` },
        { t: "code", code: `for n in range(1, 100):\n    if n * n > 50:\n        print("First square over 50 is", n * n, "from", n)\n        break\n    print(n, "squared is", n * n)`, run: true },
        { t: "text", html: `<p><code>continue</code> is different: it skips the <b>rest of this round</b> and goes straight to the next one. The loop keeps going.</p>` },
        { t: "code", code: `for n in range(1, 11):\n    if n % 3 == 0:\n        continue\n    print(n)`, run: true },
        { t: "tip", html: `Remember <code>%</code> gives the remainder. <code>n % 3 == 0</code> means "n divides evenly by 3". So that loop skips 3, 6 and 9.` },
        { t: "analogy", html: `Reading a book looking for a recipe: <b>break</b> is closing the book when you've found it. <b>continue</b> is skipping a boring page and turning to the next one.` },
        { t: "text", html: `<h3>while True + break</h3><p>A common pattern is a loop that runs "forever" and uses <code>break</code> to stop when the user is done:</p>` },
        { t: "code", code: `total = 0\nwhile True:\n    entry = input("Number (or 'done'): ")\n    if entry == "done":\n        break\n    total += int(entry)\nprint("Total:", total)`, run: true, inputs: ["5", "10", "2", "done"] },
        { t: "warn", html: `<code>while True:</code> without a reachable <code>break</code> really is an infinite loop. Always make sure there's a way out.` },
        { t: "predict", code: `for ch in "python":\n    if ch == "h":\n        break\n    if ch == "y":\n        continue\n    print(ch)`, answer: "p\nt", explain: "p is printed. y hits continue, so it's skipped. t is printed. h hits break, so the loop ends before o and n." },
        { t: "quiz", q: "What does <code>continue</code> do?", options: ["Ends the whole program", "Leaves the loop completely", "Skips to the next round of the loop", "Repeats the current round"], answer: 2, explain: "continue skips the rest of the current round and moves to the next one. break is the one that leaves the loop." },
      ],
      simpler: `<p>Picture a queue of people you're greeting.</p><p><b>break</b> = "I'm done, I'm going home." Nobody else gets greeted.</p><p><b>continue</b> = "I'll skip this person and go to the next one." The greeting carries on with everyone else.</p>`,
      exercises: [
        {
          id: "m05-l4-e1",
          title: "Skip the odd ones",
          prompt: `<p>Loop through the numbers 1 to 15. Use <code>continue</code> to skip odd numbers and print only the even ones.</p>`,
          starter: `for n in range(1, 16):\n    # your code here\n    pass\n`,
          hints: ["An odd number has remainder 1 when divided by 2: <code>n % 2 == 1</code>.", "If it's odd, <code>continue</code>.", "After the if (still inside the loop), print n."],
          solution: `for n in range(1, 16):\n    if n % 2 == 1:\n        continue\n    print(n)`,
          explain: `<p>For odd numbers, <code>continue</code> jumps to the next number before reaching the print. Even numbers fall through to the print.</p>`,
          tests: `
assert _output.strip().split("\\n") == [str(i) for i in range(2, 16, 2)], "Expected 2, 4, ... 14. You printed:\\n" + _output
assert "continue" in _src, "Use continue in this exercise."
`,
        },
        {
          id: "m05-l4-e2",
          title: "Guess the number",
          prompt: `<p>The secret number is <code>7</code>. Keep asking for guesses with <code>input()</code> (no prompt text). Print <code>Too low</code> or <code>Too high</code> for wrong guesses. When the guess is right, print <code>Correct! You took N guesses</code> and stop.</p><p>For guesses 3, 9, 7:</p><pre class="expected">Too low\nToo high\nCorrect! You took 3 guesses</pre>`,
          starter: `secret = 7\nguesses = 0\n`,
          inputs: ["3", "9", "7"],
          hints: ["Use <code>while True:</code> and read a guess inside it.", "Add 1 to guesses every round.", "If the guess equals secret: print the message and <code>break</code>. Use elif/else for too low/too high."],
          solution: `secret = 7\nguesses = 0\nwhile True:\n    guess = int(input())\n    guesses += 1\n    if guess == secret:\n        print(f"Correct! You took {guesses} guesses")\n        break\n    elif guess < secret:\n        print("Too low")\n    else:\n        print("Too high")`,
          explain: `<p>We don't know how many guesses it will take, so <code>while True</code> with a <code>break</code> is perfect. The counter is an accumulator that grows every round.</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
def chk(gs, want):
    got = [l.strip() for l in _run_with(gs).strip().split("\\n")]
    assert got == want, "With guesses " + str(gs) + " expected:\\n" + "\\n".join(want) + "\\nbut got:\\n" + "\\n".join(got)
chk(["3", "9", "7"], ["Too low", "Too high", "Correct! You took 3 guesses"])
chk(["7"], ["Correct! You took 1 guesses"])
chk(["1", "2", "10", "8", "7", "5"], ["Too low", "Too low", "Too high", "Too high", "Correct! You took 5 guesses"])
`,
        },
        {
          id: "m05-l4-e3",
          title: "First multiple",
          prompt: `<p>Using a loop and <code>break</code>, find the <b>first</b> number bigger than 100 that is divisible by both 7 and 11. Store it in <code>answer</code> and print it.</p>`,
          starter: `n = 101\n`,
          hints: ["Loop upwards from 101, e.g. <code>while True:</code> with <code>n += 1</code>, or <code>for n in range(101, 1000):</code>.", "Divisible by both means <code>n % 7 == 0 and n % 11 == 0</code>.", "When you find it, set answer = n and break."],
          solution: `for n in range(101, 1000):\n    if n % 7 == 0 and n % 11 == 0:\n        answer = n\n        break\nprint(answer)`,
          explain: `<p>We check numbers one by one and stop at the first match: 154 (7 x 22 = 154 and 11 x 14 = 154). Without <code>break</code> the loop would keep going and find 231, 308... too.</p>`,
          tests: `
assert answer == 154, "answer should be 154, but it is " + repr(answer)
assert _output.strip() == "154", "Print the answer. You printed " + repr(_output.strip())
assert "break" in _src, "Use break to stop at the first match."
assert "154" not in _src, "Let the loop find it; don't type 154."
`,
        },
      ],
      recap: ["<code>break</code> leaves the loop immediately.", "<code>continue</code> skips to the next round.", "<code>while True:</code> + <code>break</code> is great when you don't know when you'll stop."],
    },

    {
      id: "m05-l5",
      title: "Nested loops and patterns",
      minutes: 15,
      intro: "A loop inside a loop: grids, tables and star patterns.",
      body: [
        { t: "text", html: `<p>You can put a loop <b>inside</b> another loop. For every single round of the outer loop, the inner loop runs <b>completely</b>.</p>` },
        { t: "code", code: `for row in range(1, 4):\n    for col in range(1, 4):\n        print(f"({row},{col})", end=" ")\n    print()`, run: true },
        { t: "text", html: `<p>Two new things here. <code>end=" "</code> tells print to finish with a space instead of a new line, so things stay on the same line. The empty <code>print()</code> after the inner loop then moves to the next line.</p>` },
        { t: "analogy", html: `A clock: for every hour (outer loop), the minute hand goes all the way round 60 times (inner loop). The hour only moves on once the minutes are done.` },
        { t: "table", caption: "Order of what runs", head: ["row", "col values", "then"], rows: [
          ["1", "1, 2, 3", "new line"], ["2", "1, 2, 3", "new line"], ["3", "1, 2, 3", "new line"],
        ]},
        { t: "text", html: `<h3>Star patterns</h3><p>Patterns are fantastic logic training. The trick is to describe each row with a number. Here, row <code>r</code> has <code>r</code> stars:</p>` },
        { t: "code", code: `for r in range(1, 6):\n    for s in range(r):\n        print("*", end="")\n    print()`, run: true },
        { t: "tip", html: `Python lets you multiply text: <code>"*" * 4</code> is <code>"****"</code>. So the triangle can also be written as <code>print("*" * r)</code> with a single loop. Use whichever you understand best.` },
        { t: "code", code: `for r in range(1, 5):\n    print(" " * (4 - r) + "*" * (2 * r - 1))`, run: true },
        { t: "text", html: `<p>For that pyramid, row r has <code>4 - r</code> spaces and <code>2r - 1</code> stars. Working out "what does row r need?" is the whole skill. Grab paper, draw the pattern, and write the numbers next to each row.</p>` },
        { t: "predict", code: `for i in range(1, 4):\n    for j in range(i):\n        print(i, end="")\n    print()`, answer: "1\n22\n333", explain: "Row i prints the number i, i times. Row 1: 1. Row 2: 22. Row 3: 333." },
        { t: "quiz", q: "How many times does <code>print(\"x\")</code> run here?<pre>for a in range(3):\n    for b in range(4):\n        print(\"x\")</pre>", options: ["3", "4", "7", "12"], answer: 3, explain: "The inner loop runs 4 times for each of the 3 outer rounds: 3 x 4 = 12." },
      ],
      simpler: `<p>Think of a block of flats with 3 floors and 4 flats per floor. To knock on every door, you go to floor 1 and knock on flats 1, 2, 3, 4. Then floor 2, flats 1 to 4. Then floor 3.</p>
<p>The outer loop is the floors, the inner loop is the flats. Inner finishes completely each time before the outer moves on.</p>`,
      exercises: [
        {
          id: "m05-l5-e1",
          title: "Square of stars",
          prompt: `<p>Ask for a size <code>n</code> with <code>input()</code> (no prompt text) and print an n by n square of stars. For 3:</p><pre class="expected">***\n***\n***</pre>`,
          starter: `n = int(input())\n`,
          inputs: ["3"],
          hints: ["You need n rows.", "Each row is n stars: <code>\"*\" * n</code>, or an inner loop with <code>end=\"\"</code>."],
          solution: `n = int(input())\nfor r in range(n):\n    print("*" * n)`,
          explain: `<p>One loop for the rows, and each row prints n stars. Nested-loop version: an inner <code>for c in range(n): print("*", end="")</code> followed by <code>print()</code>.</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
for n in [3, 1, 5]:
    got = _run_with([str(n)]).strip().split("\\n")
    want = ["*" * n] * n
    assert [l.strip() for l in got] == want, "For n = " + str(n) + " expected:\\n" + "\\n".join(want) + "\\nbut got:\\n" + "\\n".join(got)
`,
        },
        {
          id: "m05-l5-e2",
          title: "Upside-down triangle",
          prompt: `<p>Ask for <code>n</code> with <code>input()</code> (no prompt text) and print a triangle that starts with n stars and shrinks. For 4:</p><pre class="expected">****\n***\n**\n*</pre>`,
          starter: `n = int(input())\n`,
          inputs: ["4"],
          hints: ["Row number goes from n down to 1.", "Count down with <code>range(n, 0, -1)</code>.", "Each row prints that many stars."],
          solution: `n = int(input())\nfor r in range(n, 0, -1):\n    print("*" * r)`,
          explain: `<p>Using a negative step, the loop variable counts down from n to 1, and each row prints that many stars.</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
for n in [4, 1, 6]:
    got = [l.rstrip() for l in _run_with([str(n)]).strip("\\n").split("\\n")]
    want = ["*" * r for r in range(n, 0, -1)]
    assert got == want, "For n = " + str(n) + " expected:\\n" + "\\n".join(want) + "\\nbut got:\\n" + "\\n".join(got)
`,
        },
        {
          id: "m05-l5-e3",
          title: "Multiplication grid",
          prompt: `<p>Ask for <code>n</code> with <code>input()</code> (no prompt text) and print an n by n multiplication grid. Numbers on each row are separated by a single space. For 3:</p><pre class="expected">1 2 3\n2 4 6\n3 6 9</pre>`,
          starter: `n = int(input())\n`,
          inputs: ["3"],
          hints: ["Outer loop: <code>for r in range(1, n + 1):</code>. Inner loop: <code>for c in range(1, n + 1):</code>", "The value at row r, column c is <code>r * c</code>.", "Build each row as text: start with <code>line = \"\"</code>, add <code>str(r * c) + \" \"</code> each time, then print <code>line.strip()</code>."],
          solution: `n = int(input())\nfor r in range(1, n + 1):\n    line = ""\n    for c in range(1, n + 1):\n        line += str(r * c) + " "\n    print(line.strip())`,
          explain: `<p>The outer loop makes rows and the inner loop makes columns. Building a string per row (another accumulator!) lets us control the spaces exactly, and <code>.strip()</code> removes the extra space at the end.</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
for n in [3, 4, 1]:
    got = [l.strip() for l in _run_with([str(n)]).strip().split("\\n")]
    want = [" ".join(str(r * c) for c in range(1, n + 1)) for r in range(1, n + 1)]
    assert got == want, "For n = " + str(n) + " expected:\\n" + "\\n".join(want) + "\\nbut got:\\n" + "\\n".join(got)
`,
        },
      ],
      recap: ["The inner loop runs completely for each round of the outer loop.", "<code>print(x, end=\"\")</code> stays on the same line; <code>print()</code> ends the line.", "<code>\"*\" * 3</code> is <code>\"***\"</code>.", "For patterns: work out what row r needs, on paper first."],
    },

    {
      id: "m05-l6",
      title: "Tracing loops like a detective",
      minutes: 12,
      intro: "The skill that makes loops click: following the variables by hand.",
      body: [
        { t: "text", html: `<p>When a loop does something unexpected, the best tool isn't a computer: it's a pen. <b>Tracing</b> means following the code by hand, writing down every variable after each step in a table. Professional programmers do this constantly, and it's the single best exercise for your logical brain.</p>` },
        { t: "code", code: `a = 0\nb = 1\nfor i in range(6):\n    print(a)\n    a, b = b, a + b`, run: true },
        { t: "text", html: `<p>What on earth is that? Let's trace it. (<code>a, b = b, a + b</code> updates both at the same time, using the <i>old</i> values.)</p>` },
        { t: "table", head: ["i", "prints a", "new a", "new b"], rows: [
          ["0", "0", "1", "1"], ["1", "1", "1", "2"], ["2", "1", "2", "3"], ["3", "2", "3", "5"], ["4", "3", "5", "8"], ["5", "5", "8", "13"],
        ]},
        { t: "text", html: `<p>Each number is the sum of the two before it: the famous <b>Fibonacci sequence</b>, which shows up in sunflowers and pinecones. The trace table made it obvious.</p>` },
        { t: "steps", title: "How to trace any loop", items: [
          "Make a column for each variable that changes, and one for the output.",
          "Write the starting values in the first row.",
          "Go through the loop body line by line. Every time a variable changes, write its new value.",
          "Check the loop condition before each round. When it's False, stop.",
          "Compare your output column with the real output. Any difference is exactly where your understanding (or the bug) is.",
        ]},
        { t: "analogy", html: `Tracing is like following a recipe with your finger on the line you're reading, and a notepad where you write how much of everything is in the bowl.` },
        { t: "tip", html: `The computer can trace for you too: put <code>print(i, total)</code> inside a loop to see every step. This is called <b>print debugging</b>, and even experts use it daily.` },
        { t: "predict", code: `x = 1\ncount = 0\nwhile x < 50:\n    x = x * 3\n    count += 1\nprint(x, count)`, answer: "81 4", explain: "x goes 1 -> 3 -> 9 -> 27 -> 81, and count goes 0 -> 1 -> 2 -> 3 -> 4. After x becomes 81, x < 50 is False." },
        { t: "predict", code: `s = ""\nfor ch in "abc":\n    s = ch + s\nprint(s)`, answer: "cba", explain: "Each letter is added to the FRONT: 'a', then 'ba', then 'cba'. This is a neat way to reverse text." },
        { t: "quiz", q: "After this code, what is <code>total</code>?<pre>total = 0\nfor i in range(1, 4):\n    total = total + i * i</pre>", options: ["6", "9", "14", "30"], answer: 2, explain: "1*1 + 2*2 + 3*3 = 1 + 4 + 9 = 14." },
      ],
      simpler: `<p>Pretend YOU are the computer. Get a piece of paper. Write each variable name at the top of a column. Then read the code one line at a time, and every time a value changes, cross out the old one and write the new one below it.</p>
<p>That's it. It feels slow, but after a few times you'll start doing it in your head, and loops will stop being mysterious.</p>`,
      exercises: [
        {
          id: "m05-l6-e1",
          title: "Be the computer",
          prompt: `<p>Trace this code by hand (don't run it in your head lazily, use paper!):</p><pre>x = 2\ny = 0\nfor i in range(3):\n    y = y + x\n    x = x * 2</pre><p>Then write code that sets <code>my_x</code> and <code>my_y</code> to the values you think x and y have at the end. Just plain numbers, like <code>my_x = 5</code>.</p>`,
          starter: `my_x = 0\nmy_y = 0\n`,
          hints: ["Round 0: y = 0 + 2 = 2, x = 4.", "Round 1: y = 2 + 4 = 6, x = 8.", "One more round to go."],
          solution: `my_x = 16\nmy_y = 14`,
          explain: `<p>Round 0: y = 2, x = 4. Round 1: y = 6, x = 8. Round 2: y = 14, x = 16. Note y uses the value of x <i>before</i> it doubles in that round, because <code>y = y + x</code> comes first.</p>`,
          tests: `
assert my_x == 16, "my_x isn't right yet. Trace x carefully: it doubles once per round, 3 rounds, starting at 2."
assert my_y == 14, "my_y isn't right yet. Remember y adds x BEFORE x doubles in each round."
`,
        },
        {
          id: "m05-l6-e2",
          title: "Reverse it",
          prompt: `<p>Using a loop (not slicing), build a variable <code>reversed_word</code> that contains <code>word</code> backwards, then print it. For <code>"python"</code> print <code>nohtyp</code>.</p>`,
          starter: `word = "python"\n`,
          hints: ["Start with an empty string: <code>reversed_word = \"\"</code>.", "Loop over each letter of word.", "Add each letter to the FRONT: <code>reversed_word = ch + reversed_word</code>."],
          solution: `word = "python"\nreversed_word = ""\nfor ch in word:\n    reversed_word = ch + reversed_word\nprint(reversed_word)`,
          explain: `<p>Each new letter goes in front of what we've built so far, so the first letter ends up last. You traced this exact idea in the predict block above.</p>`,
          tests: `
assert reversed_word == "nohtyp", "reversed_word should be 'nohtyp' but it is " + repr(reversed_word)
assert "[::-1]" not in _src, "Try it with a loop this time, not slicing."
src2 = _src.replace('"python"', '"stressed"').replace("'python'", "'stressed'")
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("reversed_word") == "desserts", "Your code should work for any word. With 'stressed' it gave " + repr(g2.get("reversed_word"))
`,
        },
        {
          id: "m05-l6-e3",
          title: "Collatz steps",
          prompt: `<p>Here's a famous puzzle. Start with a number n. If it's even, halve it. If it's odd, do <code>3n + 1</code>. Repeat until you reach 1. Nobody has ever proved this always reaches 1!</p><p>Ask for n with <code>input()</code> (no prompt text) and print how many steps it takes to reach 1. For 6 the path is 6, 3, 10, 5, 16, 8, 4, 2, 1, so print <code>8</code>.</p>`,
          starter: `n = int(input())\nsteps = 0\n`,
          inputs: ["6"],
          hints: ["Loop <code>while n != 1:</code>", "Inside: if <code>n % 2 == 0</code> then <code>n = n // 2</code>, else <code>n = 3 * n + 1</code>.", "Add 1 to steps each round, and print steps after the loop."],
          solution: `n = int(input())\nsteps = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = 3 * n + 1\n    steps += 1\nprint(steps)`,
          explain: `<p>A while loop (we don't know how many steps!), an if/else inside it, and a counting accumulator. Use <code>//</code> so n stays a whole number. Try 27: it takes 111 steps and climbs as high as 9232!</p>`,
          tests: `
__rw = _run_with
def _run_with(vals):
    # input() echoes each value on its own line; drop those echoes
    q = [str(v) for v in vals]
    res = []
    for l in __rw(vals).split("\\n"):
        if q and l.strip() == q[0]:
            q.pop(0)
            continue
        res.append(l)
    return "\\n".join(res)
def col(n):
    s = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        s += 1
    return s
for n in [6, 1, 27, 7]:
    got = _run_with([str(n)]).strip()
    assert got == str(col(n)), "For n = " + str(n) + " expected " + str(col(n)) + " steps but got " + repr(got)
`,
        },
      ],
      recap: ["Tracing = following every variable by hand in a table.", "<code>print()</code> inside a loop lets the computer trace for you.", "When output surprises you, trace until you find the first step that differs from what you expected."],
    },
  ],
});

// ── Enrichment: deeper explanations, real-life uses, common mistakes, walkthroughs ──
(function () {
  const mod = COURSE.modules.find(m => m.id === "m05");
  const L = (id) => mod.lessons.find(l => l.id === id);
  const E = (id) => mod.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const before = (id, blocks) => { const b = L(id).body; const i = b.findIndex(x => x.t === "predict" || x.t === "quiz"); b.splice(i < 0 ? b.length : i, 0, ...blocks); };
  const end = (id, blocks) => { const b = L(id).body; const i = b.map(x => x.t).lastIndexOf("quiz"); b.splice(i < 0 ? b.length : i, 0, ...blocks); };
  const walk = (id, html) => { E(id).explain = html; };
  const hint = (id, h) => { E(id).hints.push(h); };

  // l1 while loops
  before("m05-l1", [
    { t: "text", html: `<h3>Slow motion: what Python really does</h3><p>Let's watch a tiny loop frame by frame, the way Python sees it:</p>` },
    { t: "code", code: `tries = 0\nwhile tries < 3:\n    print("Attempt", tries + 1)\n    tries += 1\nprint("Done")`, run: true },
    { t: "steps", title: "Frame by frame", items: [
      "<code>tries = 0</code>: the box <b>tries</b> holds 0.",
      "Python reaches <code>while tries &lt; 3:</code> and asks: is 0 less than 3? <b>Yes</b>, so it goes inside.",
      "It prints <code>Attempt 1</code>, then <code>tries += 1</code> makes tries 1.",
      "It jumps <b>back up</b> to the <code>while</code> line and asks again: is 1 less than 3? Yes. Prints Attempt 2, tries becomes 2.",
      "Again: 2 &lt; 3? Yes. Prints Attempt 3, tries becomes 3.",
      "Again: 3 &lt; 3? <b>No.</b> Python skips the indented block and carries on with <code>print(\"Done\")</code>.",
    ]},
    { t: "text", html: `<p>Notice the rhythm: <b>check, do, change, check, do, change...</b> A <code>while</code> loop always needs three ingredients:</p><ol><li>A variable that starts with a value (<code>tries = 0</code>).</li><li>A condition that uses it (<code>tries &lt; 3</code>).</li><li>A line inside the loop that <b>changes</b> it (<code>tries += 1</code>), so the condition can eventually become False.</li></ol><p>Forget the third ingredient and the condition stays True forever. That's an <b>infinite loop</b>, and this site will stop it after 10 seconds.</p><p>Use <code>while</code> when you <i>don't know in advance</i> how many rounds you need: "keep asking until they type the right password", "keep doubling until we pass 1000".</p>` },
    { t: "mistake", html: `<p>Forgetting to change the loop variable:</p><pre class="code">count = 1\nwhile count &lt;= 3:\n    print(count)</pre><p><code>count</code> stays 1 forever, so <code>1 &lt;= 3</code> is always True and it prints 1 endlessly. The fix is one line inside the loop: <code>count += 1</code>. Whenever a while loop "freezes", look for the missing update first.</p>` },
  ]);
  end("m05-l1", [
    { t: "fun", html: `Every video game is one giant <code>while</code> loop called the <b>game loop</b>: <i>while the game is running</i>, read the controller, move the characters, draw the screen. It runs about 60 times per second. When you press "Quit", the condition becomes False and the loop ends. Your phone's "retry until connected" when Wi-Fi drops is a while loop too.` },
    { t: "predict", code: `n = 10\nwhile n > 1:\n    n = n // 2\n    print(n)`, answer: "5\n2\n1", explain: "10 // 2 = 5 (print 5). 5 > 1, so 5 // 2 = 2 (print 2). 2 > 1, so 2 // 2 = 1 (print 1). Now 1 > 1 is False, so the loop stops. Notice the print comes AFTER the change, so 10 itself is never printed." },
  ]);

  // l2 for loops
  before("m05-l2", [
    { t: "text", html: `<h3>for vs while: which one?</h3><p>Both repeat code, but they shine in different situations:</p><ul><li><b>for</b>: you have a collection (a word, a list, a range of numbers) and want to visit each item once. Python handles the counting for you, so there's no update line to forget.</li><li><b>while</b>: you repeat until something happens, and you can't know how many rounds that takes.</li></ul><p>Let's slow down <code>for i in range(1, 4):</code>. Python first builds the sequence 1, 2, 3 (it stops <i>before</i> 4). Then it puts 1 into <code>i</code> and runs the block, puts 2 into <code>i</code> and runs the block, puts 3 into <code>i</code> and runs the block. Then it's done. You never write <code>i += 1</code>; the for loop moves to the next item automatically.</p>` },
    { t: "code", code: `for i in range(1, 4):\n    print("Round", i, "- i squared is", i * i)\nprint("The loop is over")`, run: true },
    { t: "mistake", html: `<p>The off-by-one surprise. You want 1 to 10, so you write:</p><pre class="code">for n in range(1, 10):\n    print(n)</pre><p>This prints 1 to <b>9</b>, because <code>range</code> stops <i>just before</i> the stop number. Fix: <code>range(1, 11)</code>. Quick memory trick: "range(start, stop) includes start, excludes stop". The number of values is <code>stop - start</code>.</p>` },
  ]);
  end("m05-l2", [
    { t: "fun", html: `When Spotify plays a playlist, it's essentially <code>for song in playlist: play(song)</code>. When Instagram builds your feed, it loops <code>for post in posts</code> and draws each one. Any time an app does "the same thing to every item", there's a for loop behind it.` },
    { t: "predict", code: `for i in range(10, 0, -3):\n    print(i)`, answer: "10\n7\n4\n1", explain: "Start at 10 and step by -3: 10, 7, 4, 1. The next would be -2, but the stop is 0 and we're counting down, so range stops before going past 0." },
  ]);

  // l3 accumulators
  before("m05-l3", [
    { t: "text", html: `<h3>The before / inside / after rule</h3><p>Every accumulator lives in three places, and once you see this you'll spot it everywhere:</p><ol><li><b>Before</b> the loop: create it with a starting value. <code>total = 0</code> for adding, <code>count = 0</code> for counting, the first item for a running maximum.</li><li><b>Inside</b> the loop: update it with each item. <code>total += n</code>.</li><li><b>After</b> the loop (not indented): use the final answer. <code>print(total)</code>.</li></ol><p>Walk through adding <code>[3, 5, 2]</code>: total starts at 0. Round 1: 0 + 3 = 3. Round 2: 3 + 5 = 8. Round 3: 8 + 2 = 10. After the loop we print 10. The variable "remembers" the running result between rounds, which is the whole trick.</p><p>When you're stuck on a problem that asks "how many...?", "what's the total...?" or "what's the biggest...?", your first thought should be: <i>I need an accumulator.</i></p>` },
    { t: "code", code: `prices = [3, 5, 2]\ntotal = 0                 # before\nfor p in prices:\n    total += p            # inside\n    print("running total:", total)\nprint("final:", total)    # after`, run: true },
    { t: "mistake", html: `<p>Resetting the accumulator inside the loop:</p><pre class="code">for n in [3, 5, 2]:\n    total = 0\n    total += n\nprint(total)   # prints 2!</pre><p>Every round wipes total back to 0, so only the last number survives. The starting value must go <b>before</b> the loop, not inside it.</p>` },
  ]);
  end("m05-l3", [
    { t: "fun", html: `Your banking app's "You spent 214 pounds this month" is an accumulator adding every transaction. A fitness watch counting steps, YouTube counting views, and Uber finding the highest-rated nearby driver are all the same three-step pattern you just learned.` },
    { t: "predict", code: `count = 0\nfor ch in "hello world":\n    if ch == "o":\n        count += 1\nprint(count)`, answer: "2", explain: "The loop visits every character. Only the 'o' in hello and the 'o' in world match, so count goes 0 → 1 → 2. The print is after the loop, so we see just the final 2." },
  ]);

  // l4 break and continue
  before("m05-l4", [
    { t: "text", html: `<h3>Two different exits</h3><p>Both words only make sense <i>inside</i> a loop, and they do very different things:</p><ul><li><b>break</b> leaves the loop completely. Python jumps to the first line <i>after</i> the loop.</li><li><b>continue</b> skips the rest of <i>this round</i> only. Python jumps back to the top of the loop and starts the next round.</li></ul><p>Picture eating a box of chocolates. <code>continue</code> is "this one's coconut, skip it and take the next". <code>break</code> is "I found the caramel one I wanted, close the box". Walk through this loop:</p>` },
    { t: "code", code: `for n in [4, -1, 7, 0, 9]:\n    if n < 0:\n        continue        # skip negatives\n    if n == 0:\n        break           # stop completely at 0\n    print("got", n)\nprint("after the loop")`, run: true },
    { t: "text", html: `<p>4 is printed. -1 hits <code>continue</code>, so its print is skipped. 7 is printed. 0 hits <code>break</code>, so the loop ends immediately and 9 is <b>never even looked at</b>. Then "after the loop" runs.</p><p><code>break</code> is perfect for searching: once you've found what you want, there's no point checking the rest. It's also how you escape a <code>while True:</code> loop.</p>` },
    { t: "mistake", html: `<p>Writing code after <code>break</code> in the same block:</p><pre class="code">for n in range(5):\n    if n == 2:\n        break\n        print("found 2")   # never runs</pre><p><code>break</code> leaves instantly, so anything below it in that block is dead code. Do the work first, then break: put the <code>print</code> <b>above</b> the <code>break</code>.</p>` },
  ]);
  end("m05-l4", [
    { t: "fun", html: `A music app's "play the first song by this artist" scans your library and <b>breaks</b> as soon as it finds one, which is why it's instant even with 10,000 songs. Email spam filters <b>continue</b> past messages they've already checked. Games use <code>while True</code> with a <code>break</code> when you press quit.` },
    { t: "predict", code: `for n in range(1, 8):\n    if n % 3 == 0:\n        continue\n    if n == 7:\n        break\n    print(n)`, answer: "1\n2\n4\n5", explain: "1 and 2 are printed. 3 is divisible by 3, so continue skips it. 4 and 5 are printed. 6 is skipped. At 7, break ends the loop before printing." },
  ]);
  L("m05-l4").simpler += `<p>Another way to remember: <b>continue</b> means "next please!" and <b>break</b> means "I'm done here". Both can only be used inside a loop. They usually sit inside an <code>if</code>, because you only want to skip or stop when something specific happens.</p>`;

  // l5 nested loops
  before("m05-l5", [
    { t: "text", html: `<h3>Counting the rounds</h3><p>The key fact about nested loops: <b>the inner loop runs completely, from start to finish, for every single round of the outer loop.</b> If the outer loop runs 2 times and the inner loop runs 3 times, the inner block runs 2 × 3 = 6 times.</p><p>Think of a clock: the minute hand (inner loop) goes all the way round 60 times for each single step of the hour hand (outer loop). Let's print every (row, column) pair so you can see the order:</p>` },
    { t: "code", code: `for row in range(2):\n    for col in range(3):\n        print("row", row, "col", col)\n    print("--- end of row", row)`, run: true },
    { t: "text", html: `<p>See how <code>col</code> goes 0, 1, 2 while <code>row</code> stays 0, then <code>col</code> starts again at 0 when <code>row</code> becomes 1? The "end of row" line is indented under the outer loop only, so it runs once per row. Indentation decides which loop a line belongs to, so read it carefully.</p>` },
    { t: "mistake", html: `<p>Forgetting the line break after a row printed with <code>end=""</code>:</p><pre class="code">for r in range(2):\n    for c in range(3):\n        print("*", end="")\n# everything ends up on one line: ******</pre><p><code>end=""</code> stops <code>print</code> from moving to a new line. After the inner loop finishes a row, add an empty <code>print()</code> indented under the <b>outer</b> loop to start the next line.</p>` },
  ]);
  end("m05-l5", [
    { t: "fun", html: `A photo is a grid of pixels. When Instagram applies a filter, it runs a nested loop: <i>for each row of pixels, for each pixel in that row</i>, change its colour. A 12-megapixel photo means the inner block runs 12 million times, in a fraction of a second. Chess and tic-tac-toe programs walk their boards the same way.` },
    { t: "predict", code: `for i in range(2):\n    for j in range(3):\n        print(i, j)`, answer: "0 0\n0 1\n0 2\n1 0\n1 1\n1 2", explain: "For i = 0 the inner loop runs fully: j = 0, 1, 2. Then i becomes 1 and the inner loop starts again from 0. That's 2 × 3 = 6 lines." },
  ]);

  // l6 tracing
  before("m05-l6", [
    { t: "text", html: `<h3>Let the computer trace for you</h3><p>Tracing on paper builds your brain. When a loop is long, there's a shortcut real developers use every day: put a <code>print</code> inside the loop that shows every variable on every round. It's like turning on the lights in a dark room.</p>` },
    { t: "code", code: `x = 2\ny = 0\nfor i in range(3):\n    y = y + x\n    x = x * 2\n    print("after round", i, "-> x =", x, "y =", y)`, run: true },
    { t: "text", html: `<p>Each printed line is one row of your trace table. Compare it with what you wrote on paper: the first row where they differ is exactly where your understanding (or the code) went wrong. When the bug is fixed, delete the debug prints.</p><p>Two golden rules of tracing: go <b>one line at a time</b>, and when a variable changes, <b>cross out the old value</b> so you only ever use the current one.</p>` },
    { t: "mistake", html: `<p>Using an old value after it changed. Trace this carefully:</p><pre class="code">x = 1\ny = 2\nx = y\ny = x\nprint(x, y)</pre><p>Many people expect <code>2 1</code> (a swap). But by the time <code>y = x</code> runs, x is <b>already 2</b>, so it prints <code>2 2</code>. Always use the value a variable has <i>right now</i>, not what it had at the start. (Python's real swap is <code>x, y = y, x</code>.)</p>` },
    { t: "fun", html: `In 1999 NASA lost the 125-million-dollar Mars Climate Orbiter because one piece of software used pounds and another used newtons. A careful trace of the values passing between them would have caught it. Tracing isn't just homework; it's how real bugs are found.` },
  ]);

  // Exercise walkthroughs and extra hints
  walk("m05-l1-e1", `<ol><li><code>n = 1</code>: start the counter at 1, because the first number to print is 1.</li><li><code>while n &lt;= 10:</code>: keep going as long as n hasn't passed 10. Using <code>&lt;=</code> (not <code>&lt;</code>) makes sure 10 itself is printed.</li><li><code>print(n)</code>: show the current number.</li><li><code>n += 1</code>: move to the next number. Without this, n would stay 1 and the loop would never end.</li></ol><p>After printing 10, n becomes 11, the condition is False, and the loop stops.</p>`);
  walk("m05-l1-e2", `<ol><li><code>start = int(input())</code>: read the number. <code>input()</code> gives text, so <code>int()</code> turns it into a number we can compare and subtract from.</li><li><code>while start &gt; 0:</code>: keep going while there's still something to count.</li><li><code>print(start)</code> then <code>start -= 1</code>: show the number, then count down by one.</li><li><code>print("Liftoff!")</code> is <b>not indented</b>, so it runs once, after the loop is finished.</li></ol>`);
  walk("m05-l2-e1", `<ol><li><code>range(2, 21, 2)</code> means: start at 2, go up in steps of 2, stop before 21. That gives 2, 4, 6, ... 20.</li><li><code>for n in ...</code> puts each of those numbers into <code>n</code> one by one.</li><li><code>print(n)</code> shows each one on its own line.</li></ol><p>The stop is 21 (not 20) because range stops <i>before</i> the stop value, and we want 20 included.</p>`);
  walk("m05-l2-e2", `<ol><li><code>n = int(input())</code>: read which table to print, as a number.</li><li><code>for i in range(1, 11):</code>: i goes 1, 2, ... 10 (11 is the stop, so it isn't included).</li><li><code>print(f"{n} x {i} = {n * i}")</code>: the f-string puts the current values into the text, and <code>n * i</code> is calculated fresh each round.</li></ol><p>The loop does the repeating; you only describe one line of the table.</p>`);
  walk("m05-l2-e3", `<ol><li><code>num = 1</code>: a counter for the line numbers, starting at 1.</li><li><code>for letter in word:</code>: a for loop over a string visits each character in order.</li><li><code>print(num, letter)</code>: the comma prints both with a space between.</li><li><code>num += 1</code>: get ready for the next line's number.</li></ol><p>(Later you'll meet <code>enumerate</code>, which does the counting for you.)</p>`);
  walk("m05-l3-e1", `<ol><li><code>n = int(input())</code>: how far to add up to.</li><li><code>total = 0</code>: the accumulator, created <b>before</b> the loop.</li><li><code>for i in range(1, n + 1):</code>: i goes 1, 2, ... n. We need <code>n + 1</code> as the stop so n itself is included.</li><li><code>total += i</code>: add each number to the running total.</li><li><code>print(total)</code> after the loop: for 10 that's 1+2+...+10 = 55.</li></ol>`);
  walk("m05-l3-e2", `<ol><li><code>count = 0</code>: before the loop, we've seen no a's yet.</li><li><code>for ch in text:</code>: visit every character, including spaces.</li><li><code>if ch == "a":</code>: only act on the letter a.</li><li><code>count += 1</code>: inside the if, so it only counts matches.</li><li><code>print(count)</code> after the loop shows the final count.</li></ol><p>This is the accumulator pattern with a condition: "count the items that match".</p>`);
  walk("m05-l3-e3", `<ol><li><code>total = 0</code> and <code>highest = 0</code>: two accumulators at once.</li><li><code>for i in range(5):</code> repeats 5 times, once per score.</li><li><code>score = int(input())</code>: read one score each round.</li><li><code>total += score</code>: build up the sum for the average.</li><li><code>if i == 0 or score &gt; highest:</code>: on the first round always take the score (so negative scores would work too); after that, replace highest only when we see something bigger.</li><li>After the loop, print highest and <code>total / 5</code>.</li></ol>`);
  walk("m05-l4-e1", `<ol><li><code>for n in range(1, 16):</code>: visit 1 to 15.</li><li><code>if n % 2 == 1:</code>: the remainder after dividing by 2 is 1 for odd numbers.</li><li><code>continue</code>: skip the rest of this round, so odd numbers never reach the print.</li><li><code>print(n)</code>: only even numbers get here.</li></ol><p>You could write it without continue (<code>if n % 2 == 0: print(n)</code>), but this exercise practises continue's "skip this one" idea.</p>`);
  walk("m05-l4-e2", `<ol><li><code>secret = 7</code> and <code>guesses = 0</code>: the answer, and a counter.</li><li><code>while True:</code>: we don't know how many guesses it'll take, so loop "forever" and leave with break.</li><li><code>guess = int(input())</code> then <code>guesses += 1</code>: read a guess and count it.</li><li><code>if guess == secret:</code> print the message and <code>break</code> out of the loop.</li><li><code>elif guess &lt; secret:</code> "Too low", <code>else:</code> "Too high". The loop then goes round for another guess.</li></ol>`);
  walk("m05-l4-e3", `<ol><li><code>for n in range(101, 1000):</code>: check numbers bigger than 100, in order.</li><li><code>if n % 7 == 0 and n % 11 == 0:</code>: divisible by both means both remainders are 0.</li><li><code>answer = n</code> then <code>break</code>: we want the <i>first</i> one, so save it and stop searching immediately.</li><li><code>print(answer)</code> after the loop. The answer is 154 (= 7 × 11 × 2).</li></ol>`);
  walk("m05-l5-e1", `<ol><li><code>n = int(input())</code>: the size of the square.</li><li><code>for r in range(n):</code>: one round per row, n rows.</li><li><code>print("*" * n)</code>: multiplying a string repeats it, so <code>"*" * 3</code> is <code>***</code>. Each row is n stars.</li></ol><p>That's a square: n rows, each n wide. The "inner loop" here is hidden inside <code>"*" * n</code>.</p>`);
  hint("m05-l5-e1", `The shape: <code>for r in range(n):</code> and inside it <code>print("*" * n)</code>`);
  walk("m05-l5-e2", `<ol><li><code>n = int(input())</code>: how tall the triangle is.</li><li><code>range(n, 0, -1)</code>: counts <b>down</b> from n to 1 (it stops before 0). For 4: 4, 3, 2, 1.</li><li><code>print("*" * r)</code>: each row has r stars, so the rows shrink: ****, ***, **, *.</li></ol><p>The trick is letting the loop variable itself be the row length.</p>`);
  hint("m05-l5-e2", `The shape: <code>for r in range(n, 0, -1):</code> then <code>print("*" * r)</code>`);
  walk("m05-l5-e3", `<ol><li>Outer loop <code>for r in range(1, n + 1):</code>: one round per row.</li><li><code>line = ""</code>: start each row as empty text.</li><li>Inner loop <code>for c in range(1, n + 1):</code>: one round per column, adding <code>str(r * c) + " "</code>. We need <code>str()</code> because you can't add a number to text.</li><li><code>print(line.strip())</code>: after the inner loop, print the row. <code>strip()</code> removes the extra space at the end.</li></ol>`);
  walk("m05-l6-e2", `<ol><li><code>reversed_word = ""</code>: start with empty text.</li><li><code>for ch in word:</code>: visit the letters in normal order: p, y, t...</li><li><code>reversed_word = ch + reversed_word</code>: put each new letter in <b>front</b>. Trace it: "p", then "yp", then "typ", then "htyp"... until "nohtyp".</li><li><code>print(reversed_word)</code> after the loop.</li></ol><p>Adding to the front instead of the back is what flips the order.</p>`);
  walk("m05-l6-e3", `<ol><li><code>n = int(input())</code> and <code>steps = 0</code>.</li><li><code>while n != 1:</code>: we don't know how many steps it takes, so while is the right loop.</li><li><code>if n % 2 == 0:</code> halve it with <code>n // 2</code> (whole-number division keeps it an int); <code>else:</code> set it to <code>3 * n + 1</code>.</li><li><code>steps += 1</code>: count every change, outside the if/else so both branches are counted.</li><li>Print steps after the loop. For 6: 6, 3, 10, 5, 16, 8, 4, 2, 1 is 8 steps.</li></ol>`);
})();

(function () {
  const L = (id) => COURSE.modules.find(m => m.id === "m05").lessons.find(l => l.id === id);
  L("m05-l3").simpler += `<p>Before, inside, after. That's the whole pattern, every time.</p>`;
})();
