COURSE.add({
  id: "m12",
  title: "Pro Python",
  tagline: "The tools and habits that make Python code short, clear and professional.",
  lessons: [
    {
      id: "m12-l1",
      title: "Comprehensions, levelled up",
      minutes: 16,
      intro: "Build lists, dicts and sets in one clear line, with filters and nesting.",
      body: [
        { t: "text", html: `<p>You've seen list comprehensions: <code>[x * 2 for x in nums]</code>. Let's quickly rebuild the idea, then go further. A comprehension is a compact way to write "make a new collection from an old one".</p>` },
        { t: "code", code: `nums = [1, 2, 3, 4, 5, 6]\n\n# the long way\nsquares = []\nfor n in nums:\n    if n % 2 == 0:\n        squares.append(n * n)\nprint(squares)\n\n# the comprehension way: [what  for item in things  if condition]\nprint([n * n for n in nums if n % 2 == 0])`, run: true },
        { t: "analogy", html: `A comprehension is like an order at a juice bar: "One glass of <b>juice</b> for <b>every fruit</b> in the basket, <b>but only the ripe ones</b>." What, from where, and which: all in one sentence.` },
        { t: "text", html: `<h3>if-else inside: transform every item</h3><p>A filter <code>if</code> goes at the <b>end</b> and <i>drops</i> items. To <i>choose between two values</i> for every item, put <code>a if condition else b</code> at the <b>start</b>:</p>` },
        { t: "code", code: `scores = [45, 82, 67, 30, 91]\nprint(["pass" if s >= 50 else "fail" for s in scores])   # keeps all 5\nprint([s for s in scores if s >= 50])                    # keeps only 3`, run: true },
        { t: "text", html: `<h3>Dict and set comprehensions</h3><p>Use curly braces. A dict comprehension has <code>key: value</code>; a set comprehension just a value (and removes duplicates):</p>` },
        { t: "code", code: `names = ["asha", "ben", "chen", "ben"]\nlengths = {name: len(name) for name in names}\nprint(lengths)\n\nfirst_letters = {name[0] for name in names}\nprint(sorted(first_letters))\n\nprices = {"tea": 3, "cake": 5, "water": 1}\ncheap = {item: p for item, p in prices.items() if p < 4}\nprint(cheap)`, run: true },
        { t: "text", html: `<h3>Nested comprehensions</h3><p>Two <code>for</code>s read in the same order as nested loops: outer first, then inner.</p>` },
        { t: "code", code: `grid = [[1, 2, 3], [4, 5, 6]]\nflat = [x for row in grid for x in row]\nprint(flat)\n\n# same as:\n# for row in grid:\n#     for x in row:\n#         flat.append(x)\n\ntable = [[r * c for c in range(1, 4)] for r in range(1, 4)]\nprint(table)`, run: true },
        { t: "warn", html: `Comprehensions are for building collections. If it no longer fits comfortably on one line, or you need several steps, a normal loop is clearer. Readable beats clever.` },
        { t: "predict", code: `words = ["hi", "hello", "hey", "yo"]\nprint({w[0]: len(w) for w in words})`, answer: "{'h': 3, 'y': 2}", explain: "Each word sets the value for its first letter, and later words overwrite earlier ones: 'h' ends as len('hey') = 3, 'y' as len('yo') = 2." },
        { t: "quiz", q: "Which keeps every item but changes some of them?", options: ["<code>[x for x in a if x > 0]</code>", "<code>[x if x > 0 else 0 for x in a]</code>", "<code>{x for x in a}</code>", "<code>[x for x in a for y in a]</code>"], answer: 1, explain: "The if-else at the front picks a value for every item. The if at the end removes items." },
      ],
      simpler: `<p>Read a comprehension right to left in your head: "<b>for each</b> x in the list, <b>if</b> it passes the test, <b>give me</b> this." Square brackets give a list, curly brackets give a set, and curly brackets with a colon give a dict.</p>`,
      exercises: [
        {
          id: "m12-l1-e1",
          title: "Clean the names",
          prompt: `<p>Write a function <code>clean(names)</code> that uses a <b>list comprehension</b> to return the names stripped of spaces and in Title Case, leaving out any that are empty after stripping.</p><p><code>clean(["  asha ", "", "BEN", "   "])</code> → <code>["Asha", "Ben"]</code></p>`,
          starter: `def clean(names):\n    pass\n`,
          hints: ["Transform with <code>n.strip().title()</code>.", "Filter with <code>if n.strip()</code> (an empty string counts as False).", "<code>return [n.strip().title() for n in names if n.strip()]</code>"],
          solution: `def clean(names):\n    return [n.strip().title() for n in names if n.strip()]`,
          explain: `<p>The expression at the front transforms each name; the <code>if</code> at the end skips blanks. Empty strings are "falsy", so <code>if n.strip()</code> means "if anything is left".</p>`,
          tests: `
assert clean(["  asha ", "", "BEN", "   "]) == ["Asha", "Ben"], "clean(['  asha ', '', 'BEN', '   ']) should be ['Asha', 'Ben'], got " + repr(clean(["  asha ", "", "BEN", "   "]))
assert clean([]) == [], "clean([]) should be []."
assert clean(["mary jane"]) == ["Mary Jane"], "clean(['mary jane']) should be ['Mary Jane']."
assert "[" in _src and " for " in _src, "Use a list comprehension."
`,
        },
        {
          id: "m12-l1-e2",
          title: "Invert a dictionary",
          prompt: `<p>Write <code>invert(d)</code> that uses a <b>dict comprehension</b> to swap keys and values.</p><p><code>invert({"a": 1, "b": 2})</code> → <code>{1: "a", 2: "b"}</code></p>`,
          starter: `def invert(d):\n    pass\n`,
          hints: ["Loop over pairs with <code>d.items()</code>.", "<code>{v: k for k, v in d.items()}</code>"],
          solution: `def invert(d):\n    return {v: k for k, v in d.items()}`,
          explain: `<p><code>.items()</code> gives (key, value) pairs; unpacking them into <code>k, v</code> lets you write <code>v: k</code> to swap.</p>`,
          tests: `
assert invert({"a": 1, "b": 2}) == {1: "a", 2: "b"}, "invert({'a': 1, 'b': 2}) should be {1: 'a', 2: 'b'}, got " + repr(invert({"a": 1, "b": 2}))
assert invert({}) == {}, "invert({}) should be {}."
assert invert({"x": "y"}) == {"y": "x"}, "invert({'x': 'y'}) should be {'y': 'x'}."
`,
        },
        {
          id: "m12-l1-e3",
          title: "Unique vowels and a grid",
          prompt: `<p>Write two functions, each a single comprehension:</p><ul><li><code>vowels_in(text)</code> returns the <b>set</b> of vowels (a, e, i, o, u) that appear in the text, ignoring case. <code>vowels_in("Banana Split")</code> → <code>{"a", "i"}</code></li><li><code>grid(n)</code> returns an n × n list of lists where each cell is <code>row + col</code>. <code>grid(3)</code> → <code>[[0, 1, 2], [1, 2, 3], [2, 3, 4]]</code></li></ul>`,
          starter: `def vowels_in(text):\n    pass\n\ndef grid(n):\n    pass\n`,
          hints: ["Set comprehension: <code>{ch for ch in text.lower() if ch in \"aeiou\"}</code>", "Grid: an inner list per row: <code>[[r + c for c in range(n)] for r in range(n)]</code>"],
          solution: `def vowels_in(text):\n    return {ch for ch in text.lower() if ch in "aeiou"}\n\ndef grid(n):\n    return [[r + c for c in range(n)] for r in range(n)]`,
          explain: `<p>The set comprehension removes duplicates for free. For the grid, the inner comprehension builds one row, and the outer one repeats it for each row number.</p>`,
          tests: `
assert vowels_in("Banana Split") == {"a", "i"}, "vowels_in('Banana Split') should be {'a', 'i'}, got " + repr(vowels_in("Banana Split"))
assert vowels_in("xyz") == set(), "vowels_in('xyz') should be an empty set."
assert vowels_in("AEIOU") == set("aeiou"), "Capital vowels count too."
assert grid(3) == [[0, 1, 2], [1, 2, 3], [2, 3, 4]], "grid(3) should be [[0,1,2],[1,2,3],[2,3,4]], got " + repr(grid(3))
assert grid(0) == [] and grid(1) == [[0]], "grid(0) should be [] and grid(1) [[0]]."
g = grid(2); g[0][0] = 99
assert g[1][0] == 1, "Each row must be its own list."
`,
        },
      ],
      recap: ["<code>[expr for x in items if cond]</code>: filter at the end.", "<code>[a if cond else b for x in items]</code>: choose a value for every item.", "<code>{k: v for ...}</code> builds a dict; <code>{x for ...}</code> builds a set.", "Nested <code>for</code>s read like nested loops, outer first."],
    },

    {
      id: "m12-l2",
      title: "*args, **kwargs and unpacking",
      minutes: 15,
      intro: "Write functions that accept any number of arguments, and unpack collections neatly.",
      body: [
        { t: "text", html: `<p><b>Unpacking</b> lets you pull a collection apart into separate variables. You've done it with <code>a, b = 1, 2</code>. A star collects "the rest":</p>` },
        { t: "code", code: `first, *rest = [10, 20, 30, 40]\nprint(first, rest)\n\n*start, last = "hello"\nprint(start, last)\n\na, b = 1, 2\na, b = b, a        # swap in one line\nprint(a, b)`, run: true },
        { t: "text", html: `<h3>*args: any number of positional arguments</h3><p>In a function definition, <code>*args</code> collects all extra positional arguments into a <b>tuple</b>. The name <code>args</code> is just a convention; the star is what matters.</p>` },
        { t: "code", code: `def total(*numbers):\n    print("got:", numbers)\n    return sum(numbers)\n\nprint(total(1, 2))\nprint(total(5, 10, 15, 20))\nprint(total())`, run: true },
        { t: "text", html: `<h3>**kwargs: any number of keyword arguments</h3><p><code>**kwargs</code> collects extra <code>name=value</code> arguments into a <b>dict</b>:</p>` },
        { t: "code", code: `def profile(name, **details):\n    print(name)\n    for key, value in details.items():\n        print(" ", key, "=", value)\n\nprofile("Asha", city="Edinburgh", age=22, hobby="climbing")`, run: true },
        { t: "analogy", html: `<code>*args</code> is a shopping bag: whatever loose items you hand over all go in, in order. <code>**kwargs</code> is a box of labelled jars: each item comes with a label (its keyword).` },
        { t: "text", html: `<h3>Stars when calling</h3><p>The stars also work the other way, when <b>calling</b> a function: <code>*</code> spreads a list into separate arguments, and <code>**</code> spreads a dict into keyword arguments.</p>` },
        { t: "code", code: `def greet(greeting, name):\n    return f"{greeting}, {name}!"\n\nparts = ["Hello", "Asha"]\nprint(greet(*parts))\n\nopts = {"name": "Ben", "greeting": "Hi"}\nprint(greet(**opts))\n\n# merging with stars\nprint([*[1, 2], *[3, 4]])\nprint({**{"a": 1}, **{"b": 2, "a": 9}})`, run: true },
        { t: "tip", html: `Order in a definition is always: normal parameters, then <code>*args</code>, then keyword parameters with defaults, then <code>**kwargs</code>. For example <code>def f(a, *args, sep=" ", **kwargs)</code>.` },
        { t: "predict", code: `def f(a, *b, **c):\n    print(a, b, c)\n\nf(1, 2, 3, x=4)`, answer: "1 (2, 3) {'x': 4}", explain: "1 goes into a. The extra positional values 2 and 3 are collected into the tuple b. The keyword x=4 goes into the dict c." },
        { t: "quiz", q: "Inside <code>def f(*args)</code>, what type is <code>args</code>?", options: ["list", "tuple", "dict", "set"], answer: 1, explain: "*args is always a tuple; **kwargs is always a dict." },
      ],
      simpler: `<p>One star = "lots of plain things"; two stars = "lots of named things".</p><p>In a <code>def</code> line, the stars <b>gather</b> things up. In a function call, the stars <b>spread</b> things out. Same symbol, opposite directions.</p>`,
      exercises: [
        {
          id: "m12-l2-e1",
          title: "Average of anything",
          prompt: `<p>Write <code>average(*nums)</code> that returns the average of any number of arguments, or <code>0</code> if none are given.</p><p><code>average(2, 4, 9)</code> → <code>5.0</code>, <code>average()</code> → <code>0</code></p>`,
          starter: `def average(nums):\n    return sum(nums) / len(nums)\n`,
          hints: ["Add a star to the parameter: <code>*nums</code>.", "Handle the empty case first: <code>if not nums: return 0</code>"],
          solution: `def average(*nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)`,
          explain: `<p><code>*nums</code> gathers all arguments into a tuple. Checking for empty first avoids a ZeroDivisionError.</p>`,
          tests: `
assert average(2, 4, 9) == 5.0, "average(2, 4, 9) should be 5.0, got " + repr(average(2, 4, 9))
assert average(7) == 7, "average(7) should be 7."
assert average() == 0, "average() with no arguments should return 0."
`,
        },
        {
          id: "m12-l2-e2",
          title: "Build a tag",
          prompt: `<p>Write <code>tag(name, text, **attrs)</code> that returns an HTML-style string. Attributes appear in the order given, each as <code>key="value"</code> with a space before it.</p><p><code>tag("a", "Home", href="/", id="nav")</code> → <code>&lt;a href="/" id="nav"&gt;Home&lt;/a&gt;</code><br><code>tag("p", "Hi")</code> → <code>&lt;p&gt;Hi&lt;/p&gt;</code></p>`,
          starter: `def tag(name, text):\n    pass\n`,
          hints: ["Add <code>**attrs</code> to collect the keyword arguments as a dict.", "Build the attribute text: <code>\"\".join(f' {k}=\"{v}\"' for k, v in attrs.items())</code>", "Then <code>return f\"<{name}{extra}>{text}</{name}>\"</code>"],
          solution: `def tag(name, text, **attrs):\n    extra = "".join(f' {k}="{v}"' for k, v in attrs.items())\n    return f"<{name}{extra}>{text}</{name}>"`,
          explain: `<p><code>**attrs</code> lets the caller pass any attributes they like. Dicts keep insertion order, so attributes come out in the order they were written.</p>`,
          tests: `
got = tag("a", "Home", href="/", id="nav")
assert got == '<a href="/" id="nav">Home</a>', "tag('a', 'Home', href='/', id='nav') gave " + repr(got)
assert tag("p", "Hi") == "<p>Hi</p>", "tag('p', 'Hi') should be '<p>Hi</p>', got " + repr(tag("p", "Hi"))
assert tag("img", "", src="x.png") == '<img src="x.png"></img>', "Check single-attribute tags."
`,
        },
        {
          id: "m12-l2-e3",
          title: "Head, middle, tail",
          prompt: `<p>Write <code>ends(items)</code> that uses star-unpacking to return a tuple <code>(first, last, middle_count)</code>.</p><p><code>ends([3, 8, 1, 9, 4])</code> → <code>(3, 4, 3)</code>. If the list has exactly one item, return <code>(x, x, 0)</code>. If it's empty, return <code>None</code>.</p>`,
          starter: `def ends(items):\n    pass\n`,
          hints: ["Handle empty and length-1 lists first with if-statements.", "Then <code>first, *middle, last = items</code>.", "<code>return first, last, len(middle)</code>"],
          solution: `def ends(items):\n    if not items:\n        return None\n    if len(items) == 1:\n        return items[0], items[0], 0\n    first, *middle, last = items\n    return first, last, len(middle)`,
          explain: `<p>The starred name takes however many items are left over, even zero. Edge cases first, then the main logic: a pattern you'll use all the time.</p>`,
          tests: `
assert ends([3, 8, 1, 9, 4]) == (3, 4, 3), "ends([3, 8, 1, 9, 4]) should be (3, 4, 3), got " + repr(ends([3, 8, 1, 9, 4]))
assert ends([1, 2]) == (1, 2, 0), "ends([1, 2]) should be (1, 2, 0)."
assert ends([7]) == (7, 7, 0), "ends([7]) should be (7, 7, 0)."
assert ends([]) is None, "ends([]) should return None."
assert "*" in _src, "Use star-unpacking like first, *middle, last = items."
`,
        },
      ],
      recap: ["<code>first, *rest = items</code> collects the leftovers into a list.", "<code>def f(*args)</code> gathers positional arguments into a tuple; <code>**kwargs</code> gathers keyword arguments into a dict.", "In calls, <code>*list</code> and <code>**dict</code> spread values out."],
    },

    {
      id: "m12-l3",
      title: "Iterators, generators and yield",
      minutes: 18,
      intro: "Produce values one at a time, which saves memory and handles endless sequences.",
      body: [
        { t: "text", html: `<p>A <code>for</code> loop works on lists, strings, dicts, files, ranges... because they're all <b>iterable</b>: they can hand out their items one by one. Under the hood, <code>for</code> asks for an <b>iterator</b> and calls <code>next()</code> on it until it runs out.</p>` },
        { t: "code", code: `it = iter(["a", "b", "c"])\nprint(next(it))\nprint(next(it))\nprint(next(it))\n# one more next(it) would raise StopIteration, which is how for knows to stop`, run: true },
        { t: "text", html: `<h3>Generators</h3><p>A <b>generator function</b> looks like a normal function but uses <code>yield</code> instead of <code>return</code>. Each <code>yield</code> hands out one value and <b>pauses</b> the function right there. The next time a value is needed, it carries on from where it paused.</p>` },
        { t: "code", code: `def countdown(n):\n    print("starting")\n    while n > 0:\n        yield n\n        n -= 1\n    print("liftoff!")\n\nfor x in countdown(3):\n    print(x)`, run: true },
        { t: "steps", title: "What happens, step by step", items: [
          "<code>countdown(3)</code> doesn't run any code yet. It returns a generator object.",
          "The loop asks for the first value: the function runs, prints \"starting\", reaches <code>yield 3</code> and pauses, handing out 3.",
          "The loop asks again: it resumes after the yield, does <code>n -= 1</code>, loops, and pauses at <code>yield 2</code>.",
          "...until the while loop ends, \"liftoff!\" prints, and the function finishes, which tells the for loop to stop.",
        ]},
        { t: "analogy", html: `A list is a baker who bakes all 1,000 loaves before opening the shop: you wait, and you need a huge shelf. A generator bakes <b>one loaf each time a customer asks</b>: no waiting, tiny shelf.` },
        { t: "text", html: `<p>Because values are made only when needed, generators can even be <b>infinite</b>, as long as the consumer stops at some point:</p>` },
        { t: "code", code: `def evens():\n    n = 0\n    while True:\n        yield n\n        n += 2\n\nfor e in evens():\n    if e > 10:\n        break\n    print(e, end=" ")`, run: true },
        { t: "text", html: `<h3>Generator expressions</h3><p>Like a list comprehension but with round brackets. It produces values lazily, which is perfect for feeding straight into <code>sum</code>, <code>max</code>, <code>any</code> and so on:</p>` },
        { t: "code", code: `print(sum(x * x for x in range(1_000_000)))   # never builds a million-item list`, run: true },
        { t: "warn", html: `A generator can be used <b>only once</b>. After it's exhausted, looping again gives nothing. Call the generator function again to get a fresh one.` },
        { t: "predict", code: `def gen():\n    yield 1\n    yield 2\n\ng = gen()\nprint(list(g))\nprint(list(g))`, answer: "[1, 2]\n[]", explain: "The first list() uses up the generator. The second finds it already finished, so it's empty." },
        { t: "quiz", q: "What does <code>yield</code> do?", options: ["Ends the function forever, like return", "Hands out a value and pauses the function until the next value is requested", "Prints a value", "Makes a list"], answer: 1, explain: "yield pauses; return finishes." },
      ],
      simpler: `<p>A normal function is a vending machine that drops <b>everything</b> out at once. A generator is a PEZ dispenser: each time you ask, you get <b>one</b>, and it remembers where it was for next time.</p><p><code>yield</code> = "here's one, I'll wait here for you to ask again".</p>`,
      exercises: [
        {
          id: "m12-l3-e1",
          title: "Squares generator",
          prompt: `<p>Write a generator function <code>squares(n)</code> that yields <code>1, 4, 9, ...</code> up to <code>n * n</code>.</p><p><code>list(squares(4))</code> → <code>[1, 4, 9, 16]</code></p>`,
          starter: `def squares(n):\n    result = []\n    for i in range(1, n + 1):\n        result.append(i * i)\n    return result\n`,
          hints: ["Replace building a list with <code>yield</code>.", "<code>for i in range(1, n + 1): yield i * i</code>"],
          solution: `def squares(n):\n    for i in range(1, n + 1):\n        yield i * i`,
          explain: `<p>No list needed: each <code>yield</code> hands out one square as it's requested. The calling code can still turn it into a list with <code>list()</code> if it wants.</p>`,
          tests: `
import types
g = squares(4)
assert isinstance(g, types.GeneratorType), "squares(4) should return a generator. Use yield instead of building and returning a list."
assert list(g) == [1, 4, 9, 16], "list(squares(4)) should be [1, 4, 9, 16]."
assert list(squares(0)) == [], "squares(0) should yield nothing."
`,
        },
        {
          id: "m12-l3-e2",
          title: "Fibonacci forever",
          prompt: `<p>Write an <b>infinite</b> generator <code>fib()</code> that yields the Fibonacci numbers 0, 1, 1, 2, 3, 5, 8, ... (each is the sum of the two before).</p><p>Then write <code>first_n(gen, n)</code> that returns a list of the first n values from any generator.</p>`,
          starter: `def fib():\n    pass\n\ndef first_n(gen, n):\n    pass\n`,
          hints: ["Keep two variables: <code>a, b = 0, 1</code>.", "In <code>while True:</code>, <code>yield a</code>, then <code>a, b = b, a + b</code>.", "first_n: <code>return [next(gen) for _ in range(n)]</code>"],
          solution: `def fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\ndef first_n(gen, n):\n    return [next(gen) for _ in range(n)]`,
          explain: `<p>The generator never ends on its own; that's fine because <code>first_n</code> only asks for n values. <code>a, b = b, a + b</code> updates both at once, using the old values.</p>`,
          tests: `
assert first_n(fib(), 10) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34], "The first 10 Fibonacci numbers should be [0, 1, 1, 2, 3, 5, 8, 13, 21, 34], got " + repr(first_n(fib(), 10))
assert first_n(fib(), 0) == [], "first_n(fib(), 0) should be []."
g = fib(); first_n(g, 3)
assert first_n(g, 2) == [2, 3], "first_n should continue from where the generator paused."
assert first_n(iter([5, 6, 7]), 2) == [5, 6], "first_n should work with any iterator."
`,
        },
        {
          id: "m12-l3-e3",
          title: "Read in chunks",
          prompt: `<p>Write a generator <code>chunks(items, size)</code> that yields consecutive lists of length <code>size</code> (the last one may be shorter).</p><p><code>list(chunks([1, 2, 3, 4, 5], 2))</code> → <code>[[1, 2], [3, 4], [5]]</code></p><p>This is how real programs process huge data in batches.</p>`,
          starter: `def chunks(items, size):\n    pass\n`,
          hints: ["Loop over start positions: <code>range(0, len(items), size)</code>.", "Slice: <code>items[i:i + size]</code>.", "<code>yield</code> each slice."],
          solution: `def chunks(items, size):\n    for i in range(0, len(items), size):\n        yield items[i:i + size]`,
          explain: `<p><code>range(0, len, size)</code> jumps in steps of <code>size</code>. Slicing past the end is safe in Python, so the last chunk is simply shorter.</p>`,
          tests: `
assert list(chunks([1, 2, 3, 4, 5], 2)) == [[1, 2], [3, 4], [5]], "chunks([1,2,3,4,5], 2) should give [[1,2],[3,4],[5]], got " + repr(list(chunks([1, 2, 3, 4, 5], 2)))
assert list(chunks([1, 2, 3], 3)) == [[1, 2, 3]], "chunks([1,2,3], 3) should give [[1,2,3]]."
assert list(chunks([], 4)) == [], "chunks([], 4) should give nothing."
assert list(chunks("abcde", 2)) == ["ab", "cd", "e"], "chunks should also work on strings."
import types
assert isinstance(chunks([1], 1), types.GeneratorType), "Use yield to make chunks a generator."
`,
        },
      ],
      recap: ["Anything you can loop over is <b>iterable</b>; <code>next()</code> gets the next value.", "<code>yield</code> makes a generator: values are produced one at a time, on demand.", "Generator expressions <code>(x for x in ...)</code> are lazy comprehensions.", "Generators save memory, can be infinite, and can be used only once."],
    },

    {
      id: "m12-l4",
      title: "Decorators",
      minutes: 20,
      intro: "Wrap extra behaviour around any function: the @ magic, explained from the ground up.",
      body: [
        { t: "text", html: `<p>Decorators look like magic, so let's build them from three facts you already know.</p><p><b>Fact 1: functions are values.</b> You can store a function in a variable or pass it to another function, just like a number.</p>` },
        { t: "code", code: `def shout(text):\n    return text.upper() + "!"\n\nloud = shout            # no brackets: the function itself, not a call\nprint(loud("hello"))\n\ndef apply_twice(f, x):\n    return f(f(x))\n\nprint(apply_twice(shout, "hi"))`, run: true },
        { t: "text", html: `<p><b>Fact 2: functions can be defined inside functions.</b> <b>Fact 3: a function can return a function.</b> And the inner function remembers the variables around it:</p>` },
        { t: "code", code: `def make_multiplier(n):\n    def multiply(x):\n        return x * n      # remembers n\n    return multiply\n\ndouble = make_multiplier(2)\ntriple = make_multiplier(3)\nprint(double(10), triple(10))`, run: true },
        { t: "text", html: `<h3>Putting it together</h3><p>A <b>decorator</b> is a function that takes a function and returns a new, improved version of it, usually one that does something before and/or after calling the original.</p>` },
        { t: "code", code: `def announce(func):\n    def wrapper(*args, **kwargs):\n        print("Calling", func.__name__)\n        result = func(*args, **kwargs)\n        print("Done")\n        return result\n    return wrapper\n\ndef add(a, b):\n    return a + b\n\nadd = announce(add)       # replace add with the wrapped version\nprint(add(2, 3))`, run: true },
        { t: "text", html: `<p>That line <code>add = announce(add)</code> is so common that Python gives it a shortcut: put <code>@announce</code> above the function. These two are <b>exactly</b> the same:</p>` },
        { t: "code", code: `def announce(func):\n    def wrapper(*args, **kwargs):\n        print("Calling", func.__name__)\n        return func(*args, **kwargs)\n    return wrapper\n\n@announce\ndef greet(name):\n    return "Hi " + name\n\nprint(greet("Asha"))`, run: true },
        { t: "analogy", html: `A decorator is gift wrapping. The present (your function) is unchanged inside, but now it comes with a bow and a card (extra behaviour) every time someone opens it.` },
        { t: "tip", html: `The wrapper uses <code>*args, **kwargs</code> (from the last-but-one lesson) so it can wrap any function, whatever arguments it takes. In real code, add <code>@functools.wraps(func)</code> above <code>def wrapper</code> so the wrapped function keeps its name and docstring.` },
        { t: "text", html: `<p>Real decorators you'll meet: <code>@property</code> (Module 11), <code>@functools.lru_cache</code> (remembers results), <code>@app.route("/")</code> in web frameworks, <code>@pytest.fixture</code> in testing.</p>` },
        { t: "code", code: `from functools import lru_cache\n\n@lru_cache\ndef slow_fib(n):\n    return n if n < 2 else slow_fib(n - 1) + slow_fib(n - 2)\n\nprint(slow_fib(80))   # instant, thanks to the cache`, run: true },
        { t: "predict", code: `def twice(f):\n    def w():\n        f()\n        f()\n    return w\n\n@twice\ndef hi():\n    print("hi")\n\nhi()`, answer: "hi\nhi", explain: "@twice replaces hi with w, which calls the original hi two times." },
        { t: "quiz", q: "<code>@deco</code> above <code>def f(): ...</code> means the same as:", options: ["<code>deco(f())</code>", "<code>f = deco(f)</code>", "<code>f = f(deco)</code>", "<code>deco = f</code>"], answer: 1, explain: "The decorator receives the function and its result replaces the name f." },
      ],
      simpler: `<p>Imagine you want every function to say "Starting..." before it runs. Instead of editing each one, you write a helper that takes a function and gives back a new one: "say Starting..., then do the original thing". <code>@helper</code> above a function means "swap this function for the helped version".</p>`,
      exercises: [
        {
          id: "m12-l4-e1",
          title: "Function factory",
          prompt: `<p>Warm-up with Fact 3. Write <code>make_greeter(greeting)</code> that returns a <b>function</b>. The returned function takes a <code>name</code> and returns <code>"{greeting}, {name}!"</code>.</p><p><code>hello = make_greeter("Hello")</code> then <code>hello("Asha")</code> → <code>"Hello, Asha!"</code></p>`,
          starter: `def make_greeter(greeting):\n    return greeting\n`,
          hints: ["Define a function inside: <code>def greet(name):</code>", "It returns <code>f\"{greeting}, {name}!\"</code>.", "make_greeter returns <code>greet</code>, without brackets."],
          solution: `def make_greeter(greeting):\n    def greet(name):\n        return f"{greeting}, {name}!"\n    return greet`,
          explain: `<p>The inner function remembers <code>greeting</code> even after <code>make_greeter</code> has finished. This is called a <b>closure</b>, and it's exactly what makes decorators possible.</p>`,
          tests: `
hello = make_greeter("Hello")
assert callable(hello), "make_greeter should return a function (return the inner function without brackets)."
assert hello("Asha") == "Hello, Asha!", "hello('Asha') should be 'Hello, Asha!', got " + repr(hello("Asha"))
hey = make_greeter("Hey")
assert hey("Ben") == "Hey, Ben!" and hello("Ben") == "Hello, Ben!", "Each greeter should remember its own greeting."
`,
        },
        {
          id: "m12-l4-e2",
          title: "A call counter",
          prompt: `<p>Write a decorator <code>count_calls</code>. The wrapped function should work exactly as before, and the wrapper should have an attribute <code>calls</code> counting how many times it has been called.</p><pre>@count_calls\ndef add(a, b):\n    return a + b\n\nadd(1, 2); add(3, 4)\nprint(add.calls)   # 2</pre>`,
          starter: `def count_calls(func):\n    return func\n`,
          hints: ["Inside, define <code>def wrapper(*args, **kwargs):</code>", "In the wrapper: <code>wrapper.calls += 1</code>, then <code>return func(*args, **kwargs)</code>.", "After defining wrapper, set <code>wrapper.calls = 0</code>, then <code>return wrapper</code>."],
          solution: `def count_calls(func):\n    def wrapper(*args, **kwargs):\n        wrapper.calls += 1\n        return func(*args, **kwargs)\n    wrapper.calls = 0\n    return wrapper`,
          explain: `<p>Functions are objects, so they can carry attributes. Each decorated function gets its own wrapper, so each has its own counter. Returning <code>func(...)</code>'s result keeps the original behaviour intact.</p>`,
          tests: `
@count_calls
def _add(a, b):
    return a + b
@count_calls
def _hi(name="x"):
    return "hi " + name
assert _add.calls == 0, "Before any calls, .calls should be 0."
assert _add(1, 2) == 3 and _add(b=5, a=1) == 6, "The decorated function must still return the right result (and accept keyword arguments)."
assert _add.calls == 2, "After 2 calls, .calls should be 2, got " + repr(_add.calls)
_hi()
assert _hi.calls == 1 and _add.calls == 2, "Each decorated function needs its own counter."
`,
        },
        {
          id: "m12-l4-e3",
          title: "Retry until it works",
          prompt: `<p>Write a decorator <b>factory</b> <code>retry(times)</code>: <code>@retry(3)</code> means "if the function raises an exception, try again, up to 3 attempts in total". If every attempt fails, raise the last exception.</p><p>This needs three layers: <code>retry(times)</code> returns a decorator, which returns a wrapper.</p>`,
          starter: `def retry(times):\n    pass\n`,
          hints: ["Layout: <code>def retry(times):</code> → <code>def decorator(func):</code> → <code>def wrapper(*args, **kwargs):</code>; each returns the next one in.", "In the wrapper: <code>for attempt in range(times):</code> then <code>try: return func(*args, **kwargs)</code>", "<code>except Exception as e: last = e</code>, and after the loop <code>raise last</code>."],
          solution: `def retry(times):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            last = None\n            for attempt in range(times):\n                try:\n                    return func(*args, **kwargs)\n                except Exception as e:\n                    last = e\n            raise last\n        return wrapper\n    return decorator`,
          explain: `<p><code>@retry(3)</code> first <i>calls</i> retry(3), which gives back the real decorator; that then wraps the function. The <code>return</code> inside <code>try</code> exits as soon as one attempt succeeds. This pattern is used for flaky things like network requests.</p>`,
          tests: `
state = {"n": 0}
@retry(3)
def flaky():
    state["n"] += 1
    if state["n"] < 3:
        raise ValueError("not yet")
    return "ok"
assert flaky() == "ok", "flaky() fails twice then works; with @retry(3) it should return 'ok'."
assert state["n"] == 3, "It should have been attempted exactly 3 times, was " + str(state["n"])
count = {"n": 0}
@retry(2)
def always_bad():
    count["n"] += 1
    raise KeyError("nope")
try:
    always_bad()
except KeyError:
    pass
else:
    raise AssertionError("If all attempts fail, the last exception should be raised.")
assert count["n"] == 2, "@retry(2) should try exactly 2 times, tried " + str(count["n"])
@retry(5)
def fine(x):
    count["n"] += 1
    return x * 2
count["n"] = 0
assert fine(4) == 8 and count["n"] == 1, "A function that works should run only once."
`,
        },
      ],
      recap: ["Functions are values: pass them, return them, define them inside other functions.", "A decorator takes a function and returns a wrapped version.", "<code>@deco</code> above <code>def f</code> means <code>f = deco(f)</code>.", "<code>@deco(arg)</code> needs a decorator factory: one more layer."],
    },

    {
      id: "m12-l5",
      title: "Type hints and dataclasses",
      minutes: 15,
      intro: "Label what your code expects, and get tidy data classes almost for free.",
      body: [
        { t: "text", html: `<p><b>Type hints</b> are labels saying what type a variable, parameter or return value should be. Python itself doesn't enforce them; they're for <b>humans and tools</b> (editors underline mistakes, and checkers like <code>mypy</code> catch bugs before you run anything).</p>` },
        { t: "code", code: `def greet(name: str, times: int = 1) -> str:\n    return ("Hi " + name + "! ") * times\n\nage: int = 22\nscores: list[int] = [80, 92]\nprices: dict[str, float] = {"tea": 2.5}\n\nprint(greet("Asha", 2))\nprint(greet.__annotations__)`, run: true },
        { t: "table", head: ["Hint", "Meaning"], rows: [
          ["<code>x: int</code>", "x is a whole number"],
          ["<code>-> str</code>", "the function returns a string"],
          ["<code>list[int]</code>", "a list of ints"],
          ["<code>dict[str, float]</code>", "a dict with string keys and float values"],
          ["<code>int | None</code>", "an int, or None"],
          ["<code>tuple[int, str]</code>", "a pair: int then str"],
        ]},
        { t: "analogy", html: `Type hints are like labels on kitchen jars: "SUGAR". Nothing physically stops you putting salt in, but the label prevents a lot of horrible cups of tea.` },
        { t: "text", html: `<h3>Dataclasses</h3><p>Many classes are mostly data. Writing <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> for them gets repetitive. <code>@dataclass</code> (a decorator!) writes them for you, based on type-hinted fields:</p>` },
        { t: "code", code: `from dataclasses import dataclass, field\n\n@dataclass\nclass Book:\n    title: str\n    author: str\n    pages: int = 0\n    tags: list[str] = field(default_factory=list)\n\nb = Book("Matilda", "Roald Dahl", 240)\nprint(b)                                    # free __repr__\nprint(b == Book("Matilda", "Roald Dahl", 240))   # free __eq__\nb.tags.append("classic")\nprint(b.tags)`, run: true },
        { t: "warn", html: `For a mutable default like a list, use <code>field(default_factory=list)</code>, not <code>= []</code>. Otherwise every object would share one list (dataclass actually refuses <code>= []</code> to protect you).` },
        { t: "text", html: `<p>Dataclasses are still normal classes, so you can add methods and properties. <code>@dataclass(frozen=True)</code> makes objects that can't be changed after creation, which is great for values like coordinates.</p>` },
        { t: "code", code: `from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Point:\n    x: float\n    y: float\n\n    def dist_to_origin(self) -> float:\n        return (self.x ** 2 + self.y ** 2) ** 0.5\n\np = Point(3, 4)\nprint(p.dist_to_origin())\np.x = 10`, run: true, error: true },
        { t: "predict", code: `from dataclasses import dataclass\n\n@dataclass\nclass Pet:\n    name: str\n    age: int = 1\n\nprint(Pet("Milo"))`, answer: "Pet(name='Milo', age=1)", explain: "The dataclass's automatic __repr__ shows the class name and every field, using the default age of 1." },
        { t: "quiz", q: "What happens when you call <code>greet(5)</code> where <code>def greet(name: str)</code>?", options: ["Python refuses to run it", "It runs anyway; hints are not enforced at runtime (but tools would warn you)", "5 is converted to a string", "The hint is deleted"], answer: 1, explain: "Type hints are documentation plus tooling. Python itself ignores them when running." },
      ],
      simpler: `<p>Type hints are notes: "this should be a number", "this gives back text". They help you and your editor spot mistakes.</p><p><code>@dataclass</code> is a shortcut: list the fields, and Python writes the boring <code>__init__</code>, printing and comparing code for you.</p>`,
      exercises: [
        {
          id: "m12-l5-e1",
          title: "Add type hints",
          prompt: `<p>Add type hints to this function: <code>prices</code> is a list of floats, <code>discount</code> is a float defaulting to <code>0.0</code>, and it returns a float. It should return the total after applying the discount fraction (0.1 = 10% off).</p><p><code>total([10.0, 5.0], 0.1)</code> → <code>13.5</code></p>`,
          starter: `def total(prices, discount=0.0):\n    return sum(prices)\n`,
          hints: ["Hint syntax: <code>def total(prices: list[float], discount: float = 0.0) -> float:</code>", "Apply the discount: <code>return sum(prices) * (1 - discount)</code>"],
          solution: `def total(prices: list[float], discount: float = 0.0) -> float:\n    return sum(prices) * (1 - discount)`,
          explain: `<p>Now anyone reading the first line knows exactly what goes in and what comes out, without reading the body. Note the spaces: <code>discount: float = 0.0</code>.</p>`,
          tests: `
assert abs(total([10.0, 5.0], 0.1) - 13.5) < 1e-9, "total([10.0, 5.0], 0.1) should be 13.5, got " + repr(total([10.0, 5.0], 0.1))
assert total([2.0, 3.0]) == 5.0, "total([2.0, 3.0]) should be 5.0 with no discount."
ann = total.__annotations__
assert ann.get("return") is float, "Add '-> float' for the return type."
assert ann.get("discount") is float, "Hint discount as float."
assert "prices" in ann and "list" in str(ann["prices"]), "Hint prices as list[float]."
`,
        },
        {
          id: "m12-l5-e2",
          title: "A Product dataclass",
          prompt: `<p>Write a <code>@dataclass</code> called <code>Product</code> with fields <code>name: str</code>, <code>price: float</code> and <code>quantity: int = 0</code>. Add a method <code>value()</code> returning price × quantity.</p><p>Then write <code>most_valuable(products)</code> that returns the product with the highest value (use <code>max</code> with a <code>key</code>).</p>`,
          starter: `from dataclasses import dataclass\n\nclass Product:\n    pass\n\ndef most_valuable(products):\n    pass\n`,
          hints: ["Put <code>@dataclass</code> on the line above <code>class Product:</code> and list the three fields with hints.", "<code>def value(self) -> float: return self.price * self.quantity</code>", "<code>return max(products, key=lambda p: p.value())</code>"],
          solution: `from dataclasses import dataclass\n\n@dataclass\nclass Product:\n    name: str\n    price: float\n    quantity: int = 0\n\n    def value(self) -> float:\n        return self.price * self.quantity\n\ndef most_valuable(products):\n    return max(products, key=lambda p: p.value())`,
          explain: `<p>The dataclass gives you __init__, __repr__ and __eq__ for free; you only add the logic that's special. <code>max(..., key=...)</code> compares items by whatever the key function returns.</p>`,
          tests: `
p = Product("pen", 1.5, 4)
assert (p.name, p.price, p.quantity) == ("pen", 1.5, 4), "Product('pen', 1.5, 4) should store name, price, quantity."
assert Product("x", 2.0).quantity == 0, "quantity should default to 0."
assert p == Product("pen", 1.5, 4), "Two equal Products should be ==. Did you use @dataclass?"
assert "Product(" in repr(p), "repr should look like Product(name='pen', ...). Did you use @dataclass?"
assert p.value() == 6.0, "Product('pen', 1.5, 4).value() should be 6.0."
items = [Product("a", 1.0, 10), Product("b", 5.0, 3), Product("c", 2.0, 1)]
assert most_valuable(items).name == "b", "most_valuable should return product b (value 15.0)."
`,
        },
      ],
      recap: ["Type hints: <code>name: type</code> and <code>-> return_type</code>. Documentation that tools can check.", "<code>@dataclass</code> writes <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> from your fields.", "Use <code>field(default_factory=list)</code> for list defaults; <code>frozen=True</code> for unchangeable objects."],
    },

    {
      id: "m12-l6",
      title: "Pythonic idioms, style and testing",
      minutes: 20,
      intro: "zip, enumerate, any, all, map, filter, sorted with key, PEP 8 style, and testing your own code.",
      body: [
        { t: "text", html: `<p>"Pythonic" code uses the language's built-in tools instead of reinventing them. Here are the ones professionals use every day.</p><h3>enumerate and zip</h3>` },
        { t: "code", code: `names = ["Asha", "Ben", "Chen"]\nscores = [82, 67, 91]\n\n# instead of: for i in range(len(names)):\nfor i, name in enumerate(names, start=1):\n    print(i, name)\n\n# walk two lists side by side\nfor name, score in zip(names, scores):\n    print(name, score)\n\nprint(dict(zip(names, scores)))`, run: true },
        { t: "text", html: `<h3>any and all</h3><p><code>any</code> asks "is at least one True?"; <code>all</code> asks "are they all True?". Feed them a generator expression:</p>` },
        { t: "code", code: `scores = [82, 67, 91]\nprint(any(s > 90 for s in scores))   # someone got over 90?\nprint(all(s >= 70 for s in scores))  # everyone passed?\npassword = "abc123"\nprint(any(ch.isdigit() for ch in password))`, run: true },
        { t: "text", html: `<h3>sorted with key, map, filter</h3><p><code>key</code> tells <code>sorted</code>, <code>min</code> and <code>max</code> <i>what to compare</i>. It's a function applied to each item:</p>` },
        { t: "code", code: `people = [("Asha", 22), ("Ben", 19), ("Chen", 25)]\nprint(sorted(people, key=lambda p: p[1]))               # by age\nprint(sorted(people, key=lambda p: p[1], reverse=True))  # oldest first\nwords = ["banana", "Kiwi", "apple"]\nprint(sorted(words, key=str.lower))                     # case-insensitive\nprint(sorted(words, key=len))\n\nprint(list(map(str.upper, words)))           # apply to each\nprint(list(filter(lambda w: len(w) > 4, words)))   # keep matching\n# comprehensions usually read better:\nprint([w.upper() for w in words])`, run: true },
        { t: "tip", html: `To sort by two things, return a tuple from the key: <code>key=lambda p: (-p.score, p.name)</code> sorts by score high-to-low, then by name A-Z for ties.` },
        { t: "text", html: `<h3>PEP 8: Python's style guide</h3><p>Code is read far more often than it's written. PEP 8 is the agreed style, so all Python looks familiar:</p>` },
        { t: "table", head: ["Rule", "Good", "Avoid"], rows: [
          ["snake_case for variables and functions", "<code>total_price</code>", "<code>TotalPrice</code>, <code>tp</code>"],
          ["CapWords for classes", "<code>ShoppingCart</code>", "<code>shopping_cart</code>"],
          ["UPPER_CASE for constants", "<code>MAX_SIZE = 10</code>", "<code>maxsize = 10</code>"],
          ["4 spaces per indent", "<code>&nbsp;&nbsp;&nbsp;&nbsp;return x</code>", "tabs, 2 spaces"],
          ["spaces around operators", "<code>x = a + b</code>", "<code>x=a+b</code>"],
          ["descriptive names", "<code>for student in students</code>", "<code>for s1 in l</code>"],
          ["<code>is None</code>, not <code>== None</code>", "<code>if x is None:</code>", "<code>if x == None:</code>"],
        ]},
        { t: "text", html: `<h3>Testing your own code</h3><p>Professionals don't just run their code once and hope. They write <b>tests</b>: small checks that prove the code works, and keep proving it after every change. The simplest tool is <code>assert</code>: it does nothing if a condition is True, and raises an error if it's False.</p>` },
        { t: "code", code: `def is_even(n):\n    return n % 2 == 0\n\ndef test_is_even():\n    assert is_even(4)\n    assert not is_even(7)\n    assert is_even(0)          # edge case!\n    assert is_even(-2)         # negatives too\n    print("all tests passed")\n\ntest_is_even()`, run: true },
        { t: "steps", title: "What to test", items: [
          "A <b>normal case</b>: the typical input.",
          "<b>Edge cases</b>: empty lists, zero, one item, negative numbers, empty strings.",
          "<b>Bad input</b>: does it raise the error you intended?",
          "Write the test <i>before</i> fixing a bug, watch it fail, then fix. That's how you know you fixed the right thing.",
        ]},
        { t: "analogy", html: `Tests are like smoke alarms. Fitting them takes five minutes; they stay quiet while everything is fine, and they shout the instant something goes wrong, long before you'd notice yourself.` },
        { t: "predict", code: `a = ["x", "y", "z"]\nb = [1, 2]\nprint(list(zip(a, b)))\nprint(all([]), any([]))`, answer: "[('x', 1), ('y', 2)]\nTrue False", explain: "zip stops at the shortest list, so 'z' is dropped. all([]) is True (nothing failed) and any([]) is False (nothing passed)." },
        { t: "quiz", q: "Which is the most Pythonic way to get both index and item in a loop?", options: ["<code>for i in range(len(items)):</code>", "<code>for i, item in enumerate(items):</code>", "<code>i = 0</code> then <code>i += 1</code> inside", "<code>while</code> loop"], answer: 1, explain: "enumerate gives you both, cleanly, with no off-by-one risk." },
      ],
      simpler: `<p>Python has ready-made tools for the jobs you do most: <code>enumerate</code> counts for you, <code>zip</code> pairs lists up, <code>any</code>/<code>all</code> ask yes-or-no questions about a whole list, and <code>key=</code> tells sorting what to look at. Use them and your code gets shorter and clearer.</p><p>Tests are you checking your own homework automatically: "<code>assert add(2, 2) == 4</code>".</p>`,
      exercises: [
        {
          id: "m12-l6-e1",
          title: "Leaderboard",
          prompt: `<p>Write <code>leaderboard(names, scores)</code> that returns a list of strings, ranked by score (highest first; ties in alphabetical order), like:</p><p><code>leaderboard(["Ben", "Asha", "Chen"], [67, 91, 91])</code> →<br><code>["1. Asha (91)", "2. Chen (91)", "3. Ben (67)"]</code></p><p>Use <code>zip</code>, <code>sorted</code> with a key, and <code>enumerate</code>.</p>`,
          starter: `def leaderboard(names, scores):\n    pass\n`,
          hints: ["Pair them: <code>pairs = zip(names, scores)</code>", "Sort: <code>sorted(pairs, key=lambda p: (-p[1], p[0]))</code>, which is score high-to-low, then name.", "Number them: <code>[f\"{i}. {n} ({s})\" for i, (n, s) in enumerate(ranked, start=1)]</code>"],
          solution: `def leaderboard(names, scores):\n    ranked = sorted(zip(names, scores), key=lambda p: (-p[1], p[0]))\n    return [f"{i}. {n} ({s})" for i, (n, s) in enumerate(ranked, start=1)]`,
          explain: `<p>Three tools, one line each: <code>zip</code> pairs, <code>sorted</code> with a tuple key orders by score then name (negating the score flips its direction), and <code>enumerate</code> numbers from 1.</p>`,
          tests: `
got = leaderboard(["Ben", "Asha", "Chen"], [67, 91, 91])
assert got == ["1. Asha (91)", "2. Chen (91)", "3. Ben (67)"], "Expected ['1. Asha (91)', '2. Chen (91)', '3. Ben (67)'], got " + repr(got)
assert leaderboard([], []) == [], "leaderboard([], []) should be []."
assert leaderboard(["Zed"], [5]) == ["1. Zed (5)"], "One player should be ranked 1."
`,
        },
        {
          id: "m12-l6-e2",
          title: "Validate a form",
          prompt: `<p>Write <code>valid_signup(username, age, interests)</code> returning True only if <b>all</b> of these hold:</p><ul><li>username is 3-15 characters and every character is a letter, digit or underscore</li><li>age is at least 13</li><li>at least one interest is a non-empty string after stripping (use <code>any</code>)</li></ul>`,
          starter: `def valid_signup(username, age, interests):\n    return True\n`,
          hints: ["Length: <code>3 <= len(username) <= 15</code>", "Characters: <code>all(ch.isalnum() or ch == \"_\" for ch in username)</code>", "Interests: <code>any(i.strip() for i in interests)</code>", "Combine all checks with <code>and</code>."],
          solution: `def valid_signup(username, age, interests):\n    good_name = 3 <= len(username) <= 15 and all(ch.isalnum() or ch == "_" for ch in username)\n    good_age = age >= 13\n    has_interest = any(i.strip() for i in interests)\n    return good_name and good_age and has_interest`,
          explain: `<p>Giving each rule its own well-named variable makes the final line read like the specification. <code>all</code> and <code>any</code> replace whole loops.</p>`,
          tests: `
assert valid_signup("asha_22", 20, ["music"]) is True, "asha_22, 20, ['music'] should be valid."
assert valid_signup("ab", 20, ["music"]) is False, "A 2-character username should be invalid."
assert valid_signup("a" * 16, 20, ["x"]) is False, "A 16-character username should be invalid."
assert valid_signup("bad name", 20, ["x"]) is False, "Spaces are not allowed in usernames."
assert valid_signup("hey!", 20, ["x"]) is False, "'!' is not allowed in usernames."
assert valid_signup("teen", 12, ["x"]) is False, "Age 12 is too young."
assert valid_signup("teen", 13, ["x"]) is True, "Age 13 is allowed."
assert valid_signup("asha", 20, ["", "  "]) is False, "Blank interests don't count."
assert valid_signup("asha", 20, []) is False, "No interests should be invalid."
`,
        },
        {
          id: "m12-l6-e3",
          title: "Write the tests yourself",
          prompt: `<p>Here's a function <code>median(nums)</code>. Your job is to write a function <code>test_median()</code> containing <b>at least 4</b> <code>assert</code> statements covering: an odd-length list, an even-length list, an unsorted list, and a single item. Call it at the end.</p><p>(The checker will also secretly run your tests against a <i>broken</i> median to see if they catch the bug!)</p>`,
          starter: `def median(nums):\n    s = sorted(nums)\n    mid = len(s) // 2\n    if len(s) % 2 == 1:\n        return s[mid]\n    return (s[mid - 1] + s[mid]) / 2\n\ndef test_median():\n    pass\n\ntest_median()\n`,
          hints: ["Odd: <code>assert median([1, 2, 3]) == 2</code>", "Even: <code>assert median([1, 2, 3, 4]) == 2.5</code>", "Unsorted: <code>assert median([9, 1, 5]) == 5</code>; single: <code>assert median([7]) == 7</code>"],
          solution: `def median(nums):\n    s = sorted(nums)\n    mid = len(s) // 2\n    if len(s) % 2 == 1:\n        return s[mid]\n    return (s[mid - 1] + s[mid]) / 2\n\ndef test_median():\n    assert median([1, 2, 3]) == 2\n    assert median([1, 2, 3, 4]) == 2.5\n    assert median([9, 1, 5]) == 5\n    assert median([7]) == 7\n    print("all median tests passed")\n\ntest_median()`,
          explain: `<p>Good tests cover different <i>kinds</i> of input, not just one example. Because yours include an unsorted list and an even-length list, they catch the common bugs: forgetting to sort, or getting the even case wrong.</p>`,
          tests: `
src = _src.split("def test_median", 1)[-1]
assert src.count("assert") >= 4, "test_median should contain at least 4 assert statements, found " + str(src.count("assert"))
test_median()
g = test_median.__globals__
real = g["median"]
def no_sort(nums):
    s = list(nums); mid = len(s) // 2
    return s[mid] if len(s) % 2 else (s[mid - 1] + s[mid]) / 2
def bad_even(nums):
    s = sorted(nums); return s[len(s) // 2]
caught = []
for broken in (no_sort, bad_even):
    g["median"] = broken
    try:
        test_median()
        caught.append(False)
    except AssertionError:
        caught.append(True)
g["median"] = real
assert caught[0], "Your tests didn't catch a median that forgets to sort. Add an unsorted list test."
assert caught[1], "Your tests didn't catch a median that gets even-length lists wrong. Add an even-length test."
`,
        },
      ],
      recap: ["<code>enumerate</code> for index + item, <code>zip</code> for parallel lists.", "<code>any</code>/<code>all</code> with a generator for yes/no questions about collections.", "<code>key=</code> controls sorting; return a tuple to sort by several things.", "Follow PEP 8 naming. Write asserts for normal cases, edge cases and bad input."],
    },
  ],
});

// ── Enrichment: deeper explanations, real-life notes, common mistakes, line-by-line walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m12");
  const L = (id) => m.lessons.find(l => l.id === id);
  const E = (id) => m.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  function enrich(id, { early = [], late = [], simpler = "" }) {
    const l = L(id);
    l.body.splice(1, 0, ...early);
    let qi = -1; l.body.forEach((b, i) => { if (b.t === "quiz") qi = i; });
    l.body.splice(qi < 0 ? l.body.length : qi, 0, ...late);
    l.simpler += simpler;
  }
  function walk(id, html, hint) { const e = E(id); e.explain += html; if (hint) e.hints.push(hint); }

  const yq = L("m12-l3").body.find(b => b.t === "quiz" && /yield/.test(b.q));
  if (yq) yq.explain = "<code>yield</code> hands one value back to whoever asked, then pauses the function right there, keeping all its variables. When the next value is requested, it carries on from the line after the yield. <code>return</code>, by contrast, ends the function for good.";

  enrich("m12-l1", {
    early: [{ t: "text", html: `<h3>Reading a comprehension out loud</h3><p>A comprehension is a loop squeezed into one line that <i>builds</i> something. The trick to reading one is to start in the middle. Take <code>[n.strip().title() for n in names if n.strip()]</code>:</p><ol><li><b>for n in names</b>: go through each name.</li><li><b>if n.strip()</b>: keep it only if it isn't blank after removing spaces.</li><li><b>n.strip().title()</b>: this is what goes into the new list.</li></ol><p>The brackets decide what you build: <code>[ ]</code> makes a list, <code>{k: v ...}</code> makes a dictionary, and <code>{x ...}</code> without a colon makes a set, which drops duplicates automatically.</p><p>Nested comprehensions read outer loop last-written-first: in <code>[[r + c for c in range(3)] for r in range(3)]</code> the outer loop picks a row <code>r</code>, and for each row the inner list builds three columns. The result is a 3×3 grid.</p>` }],
    late: [
      { t: "fun", html: `Data engineers at companies like Netflix use comprehensions constantly to clean data: dropping empty rows, fixing capitalisation, turning lists into lookup dictionaries. One readable line replaces five lines of loop.` },
      { t: "mistake", html: `<p>Cramming too much into one line. A comprehension with two loops, two conditions and a long expression is harder to read than a normal loop. Rule of thumb: if you can't read it aloud in one breath, write a regular <code>for</code> loop instead. Clear code beats clever code.</p>` },
    ],
    simpler: `<p>A comprehension is like a sentence: "give me the clean version of every name, but only the names that aren't blank". Python lets you write that sentence almost word for word, in one line.</p>`,
  });
  walk("m12-l1-e1", `<p><b>Line by line:</b> the comprehension loops over each <code>n</code>. The condition <code>if n.strip()</code> drops names that are only spaces, because empty text counts as False. For the rest, <code>.strip()</code> removes the spaces and <code>.title()</code> capitalises each word, and those results form the new list.</p>`);
  walk("m12-l1-e2", `<p><b>Line by line:</b> <code>d.items()</code> gives every (key, value) pair. The dictionary comprehension <code>{v: k for k, v in ...}</code> builds a new dictionary with the two swapped, so each old value becomes a key pointing back to its old key.</p>`, `The shape is: <code>return {value: key for key, value in d.items()}</code>`);
  walk("m12-l1-e3", `<p><b>Line by line:</b> <code>vowels_in</code> uses a <b>set</b> comprehension (curly brackets, no colon) so each vowel appears once, after lowercasing the text. <code>grid</code> nests two list comprehensions: for each row <code>r</code>, build a row of <code>r + c</code> for every column <code>c</code>.</p>`, `The shape is: <code>{ch for ch in text.lower() if ch in "aeiou"}</code> and <code>[[r + c for c in range(n)] for r in range(n)]</code>`);

  enrich("m12-l2", {
    early: [{ t: "text", html: `<h3>Functions that accept any number of things</h3><p>Python's own <code>print</code> accepts one value or ten. You can build functions like that too.</p><ul><li><code>*args</code> collects any extra <b>positional</b> arguments into a tuple. In <code>def average(*nums)</code>, calling <code>average(2, 4, 6)</code> makes <code>nums == (2, 4, 6)</code>.</li><li><code>**kwargs</code> collects any extra <b>keyword</b> arguments into a dictionary. In <code>def tag(name, text, **attrs)</code>, calling <code>tag("a", "hi", href="x")</code> makes <code>attrs == {"href": "x"}</code>.</li></ul><p>The star also works the other way, for <b>unpacking</b>. <code>first, *middle, last = [1, 2, 3, 4]</code> puts 1 in first, 4 in last, and [2, 3] in middle. And <code>print(*[1, 2, 3])</code> spreads a list out into separate arguments, so it prints <code>1 2 3</code>.</p><p>The names <code>args</code> and <code>kwargs</code> are just a convention. The stars are what matter.</p>` }],
    late: [
      { t: "fun", html: `Plotting libraries like matplotlib accept dozens of optional settings (colour, line width, label...) through <code>**kwargs</code>, so you only pass the ones you care about: <code>plt.plot(x, y, color="blue", linewidth=2)</code>.` },
      { t: "mistake", html: `<p>Forgetting the star when passing a list along: <code>average(my_list)</code> passes <i>one</i> argument (the whole list), so <code>nums</code> becomes <code>([1, 2, 3],)</code> and <code>sum</code> fails. To spread the list out, write <code>average(*my_list)</code>.</p>` },
    ],
    simpler: `<p>A star is like an open shopping bag. <code>*args</code> says "put whatever items you hand me into this bag". <code>**kwargs</code> is a bag of labelled items, like "colour: blue". Unpacking is tipping the bag back out onto the table.</p>`,
  });
  walk("m12-l2-e1", `<p><b>Line by line:</b> <code>*nums</code> gathers all the numbers into a tuple. If nothing was passed, the tuple is empty (False), so return 0 instead of dividing by zero. Otherwise <code>sum(nums) / len(nums)</code> gives the average, whether there were 2 numbers or 200.</p>`, `The shape is:<pre>def average(*nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)</pre>`);
  walk("m12-l2-e2", `<p><b>Line by line:</b> <code>**attrs</code> collects options like <code>href="x"</code> into a dictionary. The generator inside <code>join</code> turns each pair into text like <code> href="x"</code>, and <code>join</code> glues them together. The final f-string wraps the text in an opening and a closing tag.</p>`);
  walk("m12-l2-e3", `<p><b>Line by line:</b> an empty list has no ends, so return None. A one-item list is its own first and last, with 0 in the middle. Otherwise <code>first, *middle, last = items</code> unpacks the ends and collects everything between into <code>middle</code>, and we return the ends plus how many were in between.</p>`);

  enrich("m12-l3", {
    early: [{ t: "text", html: `<h3>Why generators exist</h3><p>Suppose you need the squares of the first 10 million numbers. Building a list stores all 10 million at once, which uses a lot of memory. A <b>generator</b> produces values <i>one at a time, only when asked</i>, so only one value exists in memory at any moment.</p><p>A function becomes a generator as soon as it contains <code>yield</code>. Walk through <code>squares(3)</code>: calling it doesn't run anything yet; it returns a generator object. The first time you ask for a value, the function runs until <code>yield 1</code>, hands out 1, and freezes. Ask again and it continues from where it stopped, loops once more, and yields 4. Then 9. Ask once more and the function ends, which tells the <code>for</code> loop to stop.</p><p>Generators can even be infinite, like Fibonacci with <code>while True</code>, because nothing is computed until someone asks. You take what you need with <code>next()</code> or a loop.</p>` }],
    late: [
      { t: "fun", html: `When YouTube streams a video it doesn't download the whole file first: it sends chunks as you watch. Python programs that process huge log files work the same way, reading and yielding one line at a time so a 50 GB file never has to fit in memory.` },
      { t: "mistake", html: `<p>Reusing a used-up generator:</p><pre>g = squares(3)\nprint(list(g))   # [1, 4, 9]\nprint(list(g))   # []</pre><p>A generator can be walked through only once. After it's finished it stays empty. If you need the values again, call <code>squares(3)</code> again to make a fresh one.</p>` },
    ],
    simpler: `<p>A list is a box of chocolates delivered all at once. A generator is a friend handing you one chocolate each time you hold out your hand, and they can keep going forever without needing a giant box.</p>`,
  });
  walk("m12-l3-e1", `<p><b>Line by line:</b> the loop runs i from 1 to n. Instead of collecting results, <code>yield i * i</code> hands each square out one at a time and pauses. <code>list(squares(4))</code> keeps asking until the loop ends, giving [1, 4, 9, 16].</p>`, `The shape is:<pre>def squares(n):\n    for i in range(1, n + 1):\n        yield i * i</pre>`);
  walk("m12-l3-e2", `<p><b>Line by line:</b> <code>a, b = 0, 1</code> are the first two Fibonacci numbers. Inside the endless loop we yield <code>a</code>, then shift forward: the new a is the old b, and the new b is their sum. <code>first_n</code> calls <code>next(gen)</code> n times, so we only take what we need from the infinite stream.</p>`);
  walk("m12-l3-e3", `<p><b>Line by line:</b> <code>range(0, len(items), size)</code> jumps in steps of <code>size</code>: 0, 3, 6... Each time, <code>items[i:i + size]</code> slices out one chunk and yields it. The last chunk can be shorter, because slicing past the end is allowed.</p>`);

  enrich("m12-l4", {
    early: [{ t: "text", html: `<h3>Functions are values too</h3><p>Decorators sound scary, but they're built from two simple facts. First, a function can be stored in a variable and passed around like any value. Second, a function can be defined <i>inside</i> another function and returned from it. The inner function remembers the variables around it; that memory is called a <b>closure</b>.</p><p>A <b>decorator</b> is a function that takes a function and returns a new, improved version of it. Walk through <code>@count_calls</code> above <code>def hello():</code>. Python runs <code>hello = count_calls(hello)</code>. Inside, <code>wrapper</code> is created; it adds 1 to a counter and then calls the original <code>hello</code>. From now on, the name <code>hello</code> points to the wrapper. So every call is counted, and the original code still runs.</p><p>The <code>*args, **kwargs</code> in the wrapper is what lets it work for <i>any</i> function, whatever arguments it takes.</p>` }],
    late: [
      { t: "fun", html: `The Flask web framework uses decorators to connect web addresses to code: <code>@app.route("/login")</code> above a function means "run this when someone visits /login". Millions of websites are wired up that way.` },
      { t: "mistake", html: `<p>Forgetting to <b>return</b> the original function's result inside the wrapper:</p><pre>def wrapper(*args, **kwargs):\n    func(*args, **kwargs)</pre><p>Now every decorated function returns None. Always write <code>return func(*args, **kwargs)</code>.</p>` },
    ],
    simpler: `<p>A decorator is gift wrapping. The present inside (your function) stays the same, but the wrapping adds something extra, like a counter or a retry, every time someone opens it.</p>`,
  });
  walk("m12-l4-e1", `<p><b>Line by line:</b> <code>make_greeter</code> defines <code>greet</code> inside itself. <code>greet</code> uses <code>greeting</code> from the outer function, and it remembers it even after <code>make_greeter</code> has finished: that's a closure. Returning <code>greet</code> (without brackets) hands back the function itself, ready to be called later.</p>`);
  walk("m12-l4-e2", `<p><b>Line by line:</b> <code>count_calls</code> receives the original function. <code>wrapper</code> adds 1 to <code>wrapper.calls</code> and then calls the original with whatever arguments arrived, returning its result. <code>wrapper.calls = 0</code> starts the counter, and returning <code>wrapper</code> replaces the original function.</p>`);
  walk("m12-l4-e3", `<p><b>Line by line:</b> <code>retry(times)</code> takes the setting and returns the real decorator. The wrapper tries the function up to <code>times</code> times. If a call works, <code>return</code> exits immediately with its result. If it raises, the error is saved in <code>last</code> and the loop tries again. If every attempt failed, <code>raise last</code> re-raises the final error.</p>`);

  enrich("m12-l5", {
    early: [{ t: "text", html: `<h3>Hints for humans and tools</h3><p>Type hints are labels that say what kind of value is expected: <code>def total(prices: list[float], discount: float = 0.0) -&gt; float:</code> reads as "prices is a list of decimals, discount is a decimal (default 0), and the function gives back a decimal".</p><p>Python itself does <b>not</b> enforce them at runtime: passing a string would still be attempted. So why use them? Because your editor and tools like mypy read them and warn you about mistakes <i>before</i> you run anything, and because they make code self-documenting. A teammate can understand a function without reading its body.</p><p><b>Dataclasses</b> use hints to write boring code for you. Put <code>@dataclass</code> above a class with typed fields, and Python automatically generates <code>__init__</code>, a readable <code>__repr__</code> and <code>__eq__</code>. Walk through <code>Product("pen", 1.5, 10)</code>: the generated <code>__init__</code> sets name, price and quantity in that order, exactly as if you'd written it yourself.</p>` }],
    late: [
      { t: "fun", html: `Instagram's huge Python codebase (millions of lines) added type hints so their tools could catch bugs automatically. Dropbox did the same and found thousands of hidden mistakes this way.` },
      { t: "mistake", html: `<p>Putting a field without a default after one with a default:</p><pre>@dataclass\nclass Product:\n    quantity: int = 0\n    name: str</pre><p>Python raises "non-default argument follows default argument", the same rule as for function parameters. Put fields with defaults last.</p>` },
    ],
    simpler: `<p>Type hints are like labels on kitchen jars: "sugar", "salt". The jar doesn't stop you putting salt in the sugar jar, but the labels help everyone avoid mistakes. A dataclass is a jar that comes already labelled and organised.</p>`,
  });
  walk("m12-l5-e1", `<p><b>Line by line:</b> <code>prices: list[float]</code> labels the first parameter as a list of decimals, <code>discount: float = 0.0</code> labels the second and keeps its default, and <code>-&gt; float</code> labels the return value. The body is unchanged: the total multiplied by (1 - discount).</p>`, `The shape is: <code>def total(prices: list[float], discount: float = 0.0) -&gt; float:</code>`);
  walk("m12-l5-e2", `<p><b>Line by line:</b> <code>@dataclass</code> reads the three typed fields and writes the <code>__init__</code> for us; <code>quantity</code> defaults to 0. <code>value</code> is a normal method: price × quantity. <code>most_valuable</code> uses <code>max</code> with <code>key=lambda p: p.value()</code>, so products are compared by their value.</p>`);

  enrich("m12-l6", {
    early: [{ t: "text", html: `<h3>Writing Python like a native speaker</h3><p>"Pythonic" code uses the language's built-in tools instead of doing everything by hand. Compare a manual counter loop with <code>for i, name in enumerate(names, start=1)</code>: same result, clearer intent. A few favourites:</p><ul><li><code>zip(a, b)</code> walks two lists side by side.</li><li><code>any(...)</code> and <code>all(...)</code> answer "is at least one / is every item true?".</li><li><code>sorted(items, key=...)</code> sorts by whatever you choose. A key returning a tuple like <code>(-score, name)</code> sorts by highest score first, then alphabetically to break ties.</li></ul><p><b>Testing</b> is how professionals make sure code keeps working. A test is just a function full of <code>assert</code> lines: <code>assert median([1, 2, 3]) == 2</code> does nothing if true and stops with an error if false. Good tests include normal cases <i>and</i> edge cases: one item, even-length lists, unsorted input.</p>` }],
    late: [
      { t: "fun", html: `At companies like Google, code can't be merged until its tests pass automatically. Engineers often write the tests first, describing what the code should do, then write code until every test is green.` },
      { t: "mistake", html: `<p>Tests that only check the easy case. <code>assert median([1, 2, 3]) == 2</code> passes even for a buggy median that forgets to sort or mishandles even-length lists. Always add the awkward ones too: <code>[3, 1, 2]</code>, <code>[1, 2, 3, 4]</code> and <code>[7]</code>.</p>` },
    ],
  });
  walk("m12-l6-e1", `<p><b>Line by line:</b> <code>zip(names, scores)</code> pairs each name with its score. <code>sorted</code> with key <code>(-p[1], p[0])</code> puts the highest scores first (the minus sign reverses the order), and alphabetical names break ties. <code>enumerate(..., start=1)</code> numbers the places from 1, and the f-string formats each line.</p>`);
  walk("m12-l6-e2", `<p><b>Line by line:</b> <code>good_name</code> checks the length with a chained comparison, and <code>all(...)</code> confirms every character is a letter, digit or underscore. <code>good_age</code> checks 13 or older. <code>any(i.strip() for i in interests)</code> is True if at least one interest isn't blank. The form is valid only if all three are True.</p>`);
  walk("m12-l6-e3", `<p><b>Line by line:</b> <code>median</code> sorts a copy, finds the middle index, and returns the middle item for odd lengths or the average of the two middle items for even lengths. <code>test_median</code> checks an odd list, an even list, an unsorted list and a single item, which are exactly the cases where buggy versions fail.</p>`);
})();
