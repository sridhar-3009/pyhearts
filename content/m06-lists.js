COURSE.add({
  id: "m06",
  title: "Lists & Tuples",
  tagline: "Store many values in one place and work with them all at once.",
  lessons: [
    {
      id: "m06-l1",
      title: "Making lists and reading from them",
      minutes: 12,
      intro: "One variable that holds a whole collection of things, in order.",
      body: [
        { t: "text", html: `<p>So far each variable held one value. But what if you want to store 30 exam marks, or every song in a playlist? Making 30 variables would be madness. Instead, Python has <b>lists</b>: one variable that holds many values, in order.</p>` },
        { t: "code", code: `fruits = ["apple", "banana", "cherry"]\nmarks = [72, 85, 91, 64]\nmixed = ["Ana", 21, True, 3.5]\nempty = []\nprint(fruits)\nprint(marks)\nprint(len(fruits), "fruits")`, run: true },
        { t: "text", html: `<p>A list uses <b>square brackets</b> <code>[ ]</code>, with items separated by commas. Items can be any type, even mixed. <code>len()</code> tells you how many items there are, just like it did for strings.</p>
<h3>Indexing: getting one item</h3><p>Each item has a position number called its <b>index</b>. Just like letters in a string, counting starts at <b>0</b>:</p>` },
        { t: "table", head: ["Index", "0", "1", "2", "3"], rows: [["Value", "72", "85", "91", "64"], ["Negative index", "-4", "-3", "-2", "-1"]] },
        { t: "code", code: `marks = [72, 85, 91, 64]\nprint(marks[0])    # first\nprint(marks[2])    # third\nprint(marks[-1])   # last\nprint(marks[-2])   # second to last`, run: true },
        { t: "analogy", html: `A list is like a row of numbered lockers in a school corridor. The first locker is number 0 (programmers are odd like that). <code>marks[2]</code> means "open locker number 2 and look inside".` },
        { t: "warn", html: `Asking for an index that doesn't exist gives an <code>IndexError</code>. A list of 4 items has indexes 0 to 3, so <code>marks[4]</code> fails. The last index is always <code>len(list) - 1</code>, or simply <code>-1</code>.` },
        { t: "code", code: `marks = [72, 85, 91, 64]\nprint(marks[4])`, run: true, error: true },
        { t: "text", html: `<h3>Is it in there?</h3><p>The <code>in</code> keyword checks whether a value is somewhere in the list. It gives <code>True</code> or <code>False</code>, perfect for an <code>if</code>:</p>` },
        { t: "code", code: `guests = ["Priya", "Tom", "Mei"]\nprint("Tom" in guests)\nprint("Bob" in guests)\nif "Mei" in guests:\n    print("Mei is coming!")`, run: true },
        { t: "predict", code: `colours = ["red", "green", "blue", "pink"]\nprint(colours[1])\nprint(colours[-1])\nprint(len(colours))`, answer: "green\npink\n4", explain: "Index 1 is the second item (green). -1 is always the last (pink). There are 4 items." },
        { t: "quiz", q: "<code>days = [\"Mon\", \"Tue\", \"Wed\"]</code>. What is <code>days[3]</code>?", options: ["Wed", "Tue", "Mon", "An IndexError"], answer: 3, explain: "There are only indexes 0, 1, 2. Index 3 doesn't exist, so Python raises IndexError." },
      ],
      simpler: `<p>A list is a shopping list in a single variable: <code>shopping = ["milk", "eggs", "bread"]</code>.</p>
<p>To get one thing, use its position in square brackets. The only weird rule: the first position is 0, not 1. So <code>shopping[0]</code> is milk, <code>shopping[1]</code> is eggs. And <code>shopping[-1]</code> is a shortcut for "the last one".</p>`,
      exercises: [
        {
          id: "m06-l1-e1",
          title: "First and last",
          prompt: `<p>Given the list <code>movies</code>, print the first movie, then the last movie, then how many movies there are:</p><pre class="expected">Up\nCoco\n5</pre><p>Use indexing and <code>len()</code>; don't type the names yourself.</p>`,
          starter: `movies = ["Up", "Frozen", "Moana", "Encanto", "Coco"]\n`,
          hints: ["The first item is at index 0.", "The last item is at index -1.", "<code>len(movies)</code> gives the count."],
          solution: `movies = ["Up", "Frozen", "Moana", "Encanto", "Coco"]\nprint(movies[0])\nprint(movies[-1])\nprint(len(movies))`,
          explain: `<p><code>[0]</code> is always the first item and <code>[-1]</code> always the last, however long the list is. That's why <code>-1</code> is so useful.</p>`,
          tests: `
assert _output.strip().split("\\n") == ["Up", "Coco", "5"], "Expected:\\nUp\\nCoco\\n5\\nYou printed:\\n" + _output
code_lines = _src.split("\\n")[1:]
assert not any('"Coco"' in l or "'Coco'" in l for l in code_lines), "Use movies[-1] instead of typing Coco."
`,
        },
        {
          id: "m06-l1-e2",
          title: "Guest list check",
          prompt: `<p>Ask for a name with <code>input()</code> (no prompt text). If the name is in the <code>guests</code> list, print <code>Welcome, NAME!</code>, otherwise print <code>Sorry, NAME is not on the list.</code></p>`,
          starter: `guests = ["Ana", "Ben", "Chloe", "Dev"]\nname = input()\n`,
          inputs: ["Chloe"],
          hints: ["Use <code>if name in guests:</code>", "Use an f-string to put the name in the message: <code>f\"Welcome, {name}!\"</code>"],
          solution: `guests = ["Ana", "Ben", "Chloe", "Dev"]\nname = input()\nif name in guests:\n    print(f"Welcome, {name}!")\nelse:\n    print(f"Sorry, {name} is not on the list.")`,
          explain: `<p><code>in</code> checks every item for you and gives True or False. That's much easier than comparing with each guest one by one.</p>`,
          tests: `
for nm, want in [("Chloe", "Welcome, Chloe!"), ("Dev", "Welcome, Dev!"), ("Zoe", "Sorry, Zoe is not on the list.")]:
    got = _run_with([nm]).strip().split("\\n")[-1].strip()
    assert got == want, "For name " + nm + " expected " + repr(want) + " but got " + repr(got)
`,
        },
      ],
      recap: ["Lists use square brackets: <code>[1, 2, 3]</code>.", "Indexes start at 0; <code>-1</code> is the last item.", "<code>len(lst)</code> counts items.", "<code>x in lst</code> checks if x is in the list."],
    },

    {
      id: "m06-l2",
      title: "Changing lists",
      minutes: 13,
      intro: "Lists can grow, shrink and change, unlike strings.",
      body: [
        { t: "text", html: `<p>Lists are <b>mutable</b>, which is a fancy word for "changeable". You can replace items, add new ones and remove old ones. Strings can't do this, which is one of the big differences between them.</p>
<h3>Replacing an item</h3>` },
        { t: "code", code: `pets = ["cat", "dog", "fish"]\npets[1] = "hamster"\nprint(pets)`, run: true },
        { t: "text", html: `<h3>Adding items</h3><p><code>append</code> adds to the <b>end</b>. <code>insert</code> puts an item at a specific position, shuffling the rest along.</p>` },
        { t: "code", code: `todo = ["shower"]\ntodo.append("breakfast")\ntodo.append("code!")\ntodo.insert(0, "wake up")\nprint(todo)`, run: true },
        { t: "text", html: `<h3>Removing items</h3>` },
        { t: "table", head: ["Code", "What it does"], rows: [
          ["<code>lst.remove(x)</code>", "removes the first item equal to x"],
          ["<code>lst.pop()</code>", "removes the last item and gives it back to you"],
          ["<code>lst.pop(i)</code>", "removes the item at index i and gives it back"],
          ["<code>del lst[i]</code>", "deletes the item at index i"],
          ["<code>lst.clear()</code>", "removes everything"],
        ]},
        { t: "code", code: `stack = ["a", "b", "c", "d"]\nstack.remove("b")\nprint(stack)\nlast = stack.pop()\nprint("popped", last, "->", stack)\nfirst = stack.pop(0)\nprint("popped", first, "->", stack)`, run: true },
        { t: "analogy", html: `<code>append</code> is joining the back of a queue. <code>insert(0, ...)</code> is cutting in at the front (rude!). <code>pop()</code> is taking the top plate off a stack of plates.` },
        { t: "warn", html: `Methods like <code>append</code> change the list <b>in place</b> and return <code>None</code>. So <code>todo = todo.append("x")</code> is a bug: it replaces your list with None! Just write <code>todo.append("x")</code>.` },
        { t: "text", html: `<h3>Building a list in a loop</h3><p>Combine <code>append</code> with a loop and you get one of the most common patterns in programming: start with an empty list, then fill it up.</p>` },
        { t: "code", code: `squares = []\nfor n in range(1, 6):\n    squares.append(n * n)\nprint(squares)`, run: true },
        { t: "predict", code: `nums = [5, 3, 8]\nnums.append(1)\nnums.insert(1, 9)\nnums.pop()\nprint(nums)`, answer: "[5, 9, 3, 8]", explain: "Start [5, 3, 8]. append(1) -> [5, 3, 8, 1]. insert(1, 9) puts 9 at index 1 -> [5, 9, 3, 8, 1]. pop() removes the last -> [5, 9, 3, 8]." },
        { t: "quiz", q: "Which line adds \"milk\" to the end of <code>shop</code>?", options: ["shop = shop.append(\"milk\")", "shop.append(\"milk\")", "shop.add(\"milk\")", "shop[len(shop)] = \"milk\""], answer: 1, explain: "append changes the list directly. Assigning its result (option 1) would replace your list with None. Lists don't have .add, and indexing past the end gives an IndexError." },
      ],
      simpler: `<p>Think of a list as a train of carriages.</p><ul><li><code>append</code> = hook a new carriage on the back.</li><li><code>insert(2, x)</code> = squeeze a carriage in at position 2.</li><li><code>pop()</code> = unhook the last carriage (and you get to keep it).</li><li><code>remove(x)</code> = find the carriage called x and take it off.</li><li><code>train[1] = x</code> = replace what's in carriage 1.</li></ul>`,
      exercises: [
        {
          id: "m06-l2-e1",
          title: "Edit the playlist",
          prompt: `<p>Change the <code>playlist</code> using list methods (don't rewrite the list by hand):</p><ol><li>Add <code>"Dancing Queen"</code> to the end.</li><li>Remove <code>"Boring Song"</code>.</li><li>Insert <code>"Intro"</code> at the very start.</li></ol><p>Then print the playlist. It should be:</p><pre class="expected">['Intro', 'Yellow', 'Hello', 'Dancing Queen']</pre>`,
          starter: `playlist = ["Yellow", "Boring Song", "Hello"]\n`,
          hints: ["<code>playlist.append(...)</code> adds to the end.", "<code>playlist.remove(...)</code> removes by value.", "<code>playlist.insert(0, ...)</code> adds at the start."],
          solution: `playlist = ["Yellow", "Boring Song", "Hello"]\nplaylist.append("Dancing Queen")\nplaylist.remove("Boring Song")\nplaylist.insert(0, "Intro")\nprint(playlist)`,
          explain: `<p>Each method changes the same list step by step. The order you do things in matters for <code>insert</code> positions, so it's worth tracing on paper.</p>`,
          tests: `
assert playlist == ["Intro", "Yellow", "Hello", "Dancing Queen"], "playlist should be ['Intro', 'Yellow', 'Hello', 'Dancing Queen'] but it is " + repr(playlist)
assert "append" in _src and "remove" in _src and "insert" in _src, "Use append, remove and insert."
assert _output.strip() == str(playlist), "Print the playlist at the end."
`,
        },
        {
          id: "m06-l2-e2",
          title: "Collect the evens",
          prompt: `<p>Loop through <code>numbers</code> and build a new list called <code>evens</code> containing only the even numbers, in the same order. Print it.</p><p>For the given numbers, print <code>[4, 10, 8, 2]</code>. Your code must work for any list.</p>`,
          starter: `numbers = [7, 4, 10, 3, 8, 2, 9]\n`,
          hints: ["Start with <code>evens = []</code>.", "Loop: <code>for n in numbers:</code>", "If <code>n % 2 == 0</code>, append it to evens."],
          solution: `numbers = [7, 4, 10, 3, 8, 2, 9]\nevens = []\nfor n in numbers:\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)`,
          explain: `<p>This is the <b>filter</b> pattern: empty list, loop, check, append. You'll use it constantly.</p>`,
          tests: `
assert evens == [4, 10, 8, 2], "evens should be [4, 10, 8, 2] but it is " + repr(evens)
src2 = _src.replace("[7, 4, 10, 3, 8, 2, 9]", "[1, 6, 6, 5, 12]")
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("evens") == [6, 6, 12], "Your code should work for any list. With [1, 6, 6, 5, 12] evens was " + repr(g2.get("evens"))
`,
        },
        {
          id: "m06-l2-e3",
          title: "Shopping list builder",
          prompt: `<p>Keep asking for items with <code>input()</code> (no prompt text) and add each to a list called <code>items</code>. Stop when the user types <code>done</code> (don't add "done"). Then print how many items there are and the list:</p><pre class="expected">3 items: ['milk', 'eggs', 'jam']</pre>`,
          starter: `items = []\n`,
          inputs: ["milk", "eggs", "jam", "done"],
          hints: ["Use <code>while True:</code> and read an item inside.", "If the item is \"done\", break before appending.", "Print with an f-string: <code>f\"{len(items)} items: {items}\"</code>"],
          solution: `items = []\nwhile True:\n    item = input()\n    if item == "done":\n        break\n    items.append(item)\nprint(f"{len(items)} items: {items}")`,
          explain: `<p>The loop grows the list one item at a time and <code>break</code> stops it when the user is finished. Checking for "done" <i>before</i> appending keeps it out of the list.</p>`,
          tests: `
def last_line(vals):
    return _run_with(vals).strip().split("\\n")[-1].strip()
for vals in [["milk", "eggs", "jam", "done"], ["tea", "done"], ["done"]]:
    lst = vals[:-1]
    want = str(len(lst)) + " items: " + str(lst)
    got = last_line(vals)
    assert got == want, "With inputs " + str(vals) + " expected " + repr(want) + " but got " + repr(got)
`,
        },
      ],
      recap: ["<code>lst[i] = x</code> replaces an item.", "<code>append</code> adds to the end; <code>insert(i, x)</code> adds at position i.", "<code>remove(x)</code> deletes by value; <code>pop()</code> removes and returns.", "Methods change the list in place; don't assign their result."],
    },

    {
      id: "m06-l3",
      title: "Looping over lists",
      minutes: 11,
      intro: "Do something with every item, and know where you are with enumerate.",
      body: [
        { t: "text", html: `<p>You already know <code>for</code> loops go through each letter of a string. They go through each item of a list in exactly the same way:</p>` },
        { t: "code", code: `friends = ["Asha", "Leo", "Mira"]\nfor f in friends:\n    print("Hi", f + "!")`, run: true },
        { t: "tip", html: `Name your loop variable after one item: <code>for friend in friends</code>, <code>for mark in marks</code>. Reading the code becomes almost like English.` },
        { t: "text", html: `<h3>When you need the position too</h3><p>Sometimes you need both the item and its index. You could loop over <code>range(len(friends))</code>:</p>` },
        { t: "code", code: `friends = ["Asha", "Leo", "Mira"]\nfor i in range(len(friends)):\n    print(i, friends[i])`, run: true },
        { t: "text", html: `<p>That works, but Python has a nicer way: <code>enumerate</code>. It gives you the index and the item together, as a pair:</p>` },
        { t: "code", code: `friends = ["Asha", "Leo", "Mira"]\nfor i, name in enumerate(friends):\n    print(i, name)\n\nprint("Starting from 1:")\nfor place, name in enumerate(friends, start=1):\n    print(f"{place}. {name}")`, run: true },
        { t: "analogy", html: `<code>enumerate</code> is like a teacher taking the register: "Number 1, Asha. Number 2, Leo. Number 3, Mira." Each name comes with its number.` },
        { t: "warn", html: `Don't add or remove items from a list <b>while looping over that same list</b>. Python gets confused about where it is and skips items. Build a new list instead.` },
        { t: "predict", code: `scores = [3, 7, 2]\nfor i, s in enumerate(scores):\n    print(i * s)`, answer: "0\n7\n4", explain: "Pairs are (0, 3), (1, 7), (2, 2). Multiply each: 0, 7, 4." },
        { t: "quiz", q: "What does <code>enumerate([\"a\", \"b\"])</code> give you on each round?", options: ["Just the items", "Just the indexes", "Pairs of (index, item)", "The length"], answer: 2, explain: "Each round gives a pair: (0, 'a'), then (1, 'b'). Writing for i, x in ... unpacks the pair into two variables." },
      ],
      simpler: `<p><code>for x in my_list:</code> means "pick up each item one at a time and call it x".</p><p><code>for i, x in enumerate(my_list):</code> means the same, but you also get a number badge saying which position it was: 0, 1, 2...</p>`,
      exercises: [
        {
          id: "m06-l3-e1",
          title: "Numbered list",
          prompt: `<p>Print the <code>tasks</code> as a numbered list starting from 1, using <code>enumerate</code>:</p><pre class="expected">1. Study\n2. Gym\n3. Call mum</pre>`,
          starter: `tasks = ["Study", "Gym", "Call mum"]\n`,
          hints: ["<code>for n, task in enumerate(tasks, start=1):</code>", "Print with an f-string: <code>f\"{n}. {task}\"</code>"],
          solution: `tasks = ["Study", "Gym", "Call mum"]\nfor n, task in enumerate(tasks, start=1):\n    print(f"{n}. {task}")`,
          explain: `<p><code>start=1</code> makes the counting start at 1, which is friendlier for humans.</p>`,
          tests: `
assert _output.strip().split("\\n") == ["1. Study", "2. Gym", "3. Call mum"], "Expected:\\n1. Study\\n2. Gym\\n3. Call mum\\nYou printed:\\n" + _output
assert "enumerate" in _src, "Use enumerate for this one."
`,
        },
        {
          id: "m06-l3-e2",
          title: "Where is it?",
          prompt: `<p>Find the <b>index</b> of the first word in <code>words</code> that is longer than 5 letters, using a loop. Store it in <code>position</code> and print it. If no word is longer than 5, <code>position</code> should be <code>-1</code>.</p><p>For the given list, print <code>2</code> ("banana" is at index 2).</p>`,
          starter: `words = ["fig", "kiwi", "banana", "cherry"]\n`,
          hints: ["Start with <code>position = -1</code>.", "Use <code>for i, w in enumerate(words):</code>", "When <code>len(w) > 5</code>, set position = i and break."],
          solution: `words = ["fig", "kiwi", "banana", "cherry"]\nposition = -1\nfor i, w in enumerate(words):\n    if len(w) > 5:\n        position = i\n        break\nprint(position)`,
          explain: `<p>Starting at -1 means "not found yet". If the loop finds a match it overwrites it and stops with break. -1 is a common programmer convention for "not found".</p>`,
          tests: `
assert position == 2, "position should be 2 but it is " + repr(position)
for lst, want in [('["a", "bb", "ccccccc"]', 2), ('["tiny", "small"]', -1), ('["elephant"]', 0)]:
    src2 = _src.replace('["fig", "kiwi", "banana", "cherry"]', lst)
    if src2 == _src: break
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("position") == want, "With words = " + lst + " position should be " + str(want) + " but was " + repr(g2.get("position"))
`,
        },
      ],
      recap: ["<code>for item in lst:</code> visits each item.", "<code>enumerate(lst)</code> gives (index, item) pairs; <code>start=1</code> counts from 1.", "Don't change a list's length while looping over it."],
    },

    {
      id: "m06-l4",
      title: "Classic list patterns",
      minutes: 14,
      intro: "Maximum, minimum, average, search: build them yourself, then meet the shortcuts.",
      body: [
        { t: "text", html: `<p>Some jobs come up again and again with lists. Knowing how to build them yourself trains your logic, and is exactly what coding interviews ask for. Then you'll see that Python has shortcuts for most of them.</p>
<h3>Finding the maximum by hand</h3><p>Start with the <b>first item</b> as your "best so far", then compare every item with it:</p>` },
        { t: "code", code: `temps = [12, -3, 18, 7, 18, 4]\nbiggest = temps[0]\nfor t in temps:\n    if t > biggest:\n        biggest = t\nprint("Max:", biggest)`, run: true },
        { t: "table", caption: "Trace", head: ["t", "t > biggest?", "biggest"], rows: [
          ["(start)", "", "12"], ["12", "No", "12"], ["-3", "No", "12"], ["18", "Yes", "18"], ["7", "No", "18"], ["18", "No", "18"], ["4", "No", "18"],
        ]},
        { t: "tip", html: `Starting with <code>temps[0]</code> instead of 0 means it also works when every number is negative.` },
        { t: "text", html: `<h3>The built-in shortcuts</h3>` },
        { t: "code", code: `temps = [12, -3, 18, 7, 18, 4]\nprint(max(temps), min(temps))\nprint(sum(temps))\nprint(sum(temps) / len(temps))   # average\nprint(temps.count(18))           # how many 18s\nprint(temps.index(7))            # where is 7?`, run: true },
        { t: "analogy", html: `Finding the max by hand is like a talent show judge: the first act is the "best so far". Each new act is compared to the current champion, and if they're better, they take the crown.` },
        { t: "text", html: `<h3>Filter and transform</h3><p>Two patterns you met already: <b>filter</b> (keep only some items) and <b>transform</b> (make a new list by changing every item).</p>` },
        { t: "code", code: `prices = [20, 45, 8, 60]\ncheap = []\nwith_tax = []\nfor p in prices:\n    if p < 30:\n        cheap.append(p)\n    with_tax.append(p * 1.2)\nprint(cheap)\nprint(with_tax)`, run: true },
        { t: "warn", html: `<code>max([])</code> on an empty list is an error, and so is dividing by <code>len([])</code>, which is 0. Check <code>if lst:</code> first. An empty list counts as False.` },
        { t: "predict", code: `nums = [4, 1, 9, 1, 5]\nsmallest = nums[0]\nwhere = 0\nfor i, n in enumerate(nums):\n    if n < smallest:\n        smallest = n\n        where = i\nprint(smallest, where)`, answer: "1 1", explain: "The smallest is 1, first found at index 1. The second 1 at index 3 isn't smaller (it's equal), so where stays 1." },
        { t: "quiz", q: "What is <code>sum([2, 4, 6]) / len([2, 4, 6])</code>?", options: ["12", "3", "4.0", "6"], answer: 2, explain: "sum is 12, len is 3, 12 / 3 = 4.0 (division with / always gives a float)." },
      ],
      simpler: `<p>Biggest number by hand: hold the first number in your hand. Look at the next one. Is it bigger? Swap it into your hand. Keep going. Whatever's in your hand at the end is the biggest.</p><p>Python's shortcuts: <code>max()</code>, <code>min()</code>, <code>sum()</code>, <code>len()</code>. Average = sum divided by len.</p>`,
      exercises: [
        {
          id: "m06-l4-e1",
          title: "Max without max()",
          prompt: `<p>Find the largest number in <code>nums</code> <b>without</b> using <code>max()</code> or <code>sorted()</code>. Store it in <code>largest</code> and print it.</p>`,
          starter: `nums = [-8, -3, -12, -5]\n`,
          hints: ["Start with <code>largest = nums[0]</code> (not 0, because these are all negative!).", "Loop through every number.", "If a number is bigger than largest, replace largest."],
          solution: `nums = [-8, -3, -12, -5]\nlargest = nums[0]\nfor n in nums:\n    if n > largest:\n        largest = n\nprint(largest)`,
          explain: `<p>Did you try starting at 0 first? With all-negative numbers, 0 would never be beaten and you'd get the wrong answer. Starting with the first item avoids that trap.</p>`,
          tests: `
assert "max(" not in _src and "sorted(" not in _src and ".sort(" not in _src, "Do it by hand this time, without max(), sorted() or sort()."
assert largest == -3, "largest should be -3 but it is " + repr(largest) + ". (If you got 0, check where you started.)"
src2 = _src.replace("[-8, -3, -12, -5]", "[3, 99, 42, 7]")
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("largest") == 99, "With [3, 99, 42, 7] largest was " + repr(g2.get("largest"))
`,
        },
        {
          id: "m06-l4-e2",
          title: "Class report",
          prompt: `<p>Given <code>marks</code>, print a report like this (average rounded to 1 decimal place):</p><pre class="expected">Highest: 95\nLowest: 48\nAverage: 73.2\nPassed: 4</pre><p>A pass is 50 or more. You may use <code>max</code>, <code>min</code>, <code>sum</code> and <code>len</code>.</p>`,
          starter: `marks = [72, 95, 48, 81, 70]\n`,
          hints: ["<code>round(x, 1)</code> rounds to 1 decimal place.", "To count passes, use a counting accumulator: start at 0, add 1 when <code>mark >= 50</code>.", "Print each line with an f-string."],
          solution: `marks = [72, 95, 48, 81, 70]\npassed = 0\nfor m in marks:\n    if m >= 50:\n        passed += 1\nprint(f"Highest: {max(marks)}")\nprint(f"Lowest: {min(marks)}")\nprint(f"Average: {round(sum(marks) / len(marks), 1)}")\nprint(f"Passed: {passed}")`,
          explain: `<p>Shortcuts for highest, lowest and average, and a counting loop for passes. Combining tools like this is what real programs do.</p>`,
          tests: `
def rep(ms):
    return ["Highest: " + str(max(ms)), "Lowest: " + str(min(ms)), "Average: " + str(round(sum(ms)/len(ms), 1)), "Passed: " + str(len([m for m in ms if m >= 50]))]
got = [l.strip() for l in _output.strip().split("\\n")]
assert got == rep([72, 95, 48, 81, 70]), "Expected:\\n" + "\\n".join(rep([72, 95, 48, 81, 70])) + "\\nYou printed:\\n" + _output
src2 = _src.replace("[72, 95, 48, 81, 70]", "[50, 49, 100]")
if src2 != _src:
    _r, p = _capture(exec, src2, {})
    got2 = [l.strip() for l in p.strip().split("\\n")]
    assert got2 == rep([50, 49, 100]), "Your code should work for any marks. With [50, 49, 100] expected:\\n" + "\\n".join(rep([50, 49, 100])) + "\\nbut got:\\n" + p
`,
        },
        {
          id: "m06-l4-e3",
          title: "Second biggest",
          prompt: `<p>A real interview question! Find the <b>second largest</b> different value in <code>nums</code> using one loop, without sorting. Store it in <code>second</code> and print it. For <code>[5, 9, 3, 9, 7]</code> the answer is <code>7</code> (the 9s count once).</p>`,
          starter: `nums = [5, 9, 3, 9, 7]\n`,
          hints: ["Keep two variables: <code>first</code> and <code>second</code>. You can start both at <code>float(\"-inf\")</code>, which is smaller than any number.", "If n is bigger than first: the old first becomes second, and n becomes first.", "Else if n is smaller than first but bigger than second: n becomes second."],
          solution: `nums = [5, 9, 3, 9, 7]\nfirst = float("-inf")\nsecond = float("-inf")\nfor n in nums:\n    if n > first:\n        second = first\n        first = n\n    elif first > n > second:\n        second = n\nprint(second)`,
          explain: `<p>Two "best so far" variables. When a new champion arrives, the old champion moves down to second place. The <code>first > n</code> check stops a repeated 9 from becoming second. <code>first > n > second</code> is a chained comparison: both must be true.</p>`,
          tests: `
assert "sort" not in _src, "Try it without sorting."
assert second == 7, "second should be 7 but it is " + repr(second)
for lst, want in [("[1, 2]", 1), ("[10, 10, 4, 8]", 8), ("[-1, -5, -3]", -3)]:
    src2 = _src.replace("[5, 9, 3, 9, 7]", lst)
    if src2 == _src: break
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("second") == want, "With nums = " + lst + " second should be " + str(want) + " but was " + repr(g2.get("second"))
`,
        },
      ],
      recap: ["Max by hand: start with the first item, replace when you find bigger.", "Shortcuts: <code>max</code>, <code>min</code>, <code>sum</code>, <code>len</code>, <code>lst.count(x)</code>, <code>lst.index(x)</code>.", "Filter = keep some items; transform = change every item.", "Watch out for empty lists."],
    },

    {
      id: "m06-l5",
      title: "Sorting and slicing",
      minutes: 13,
      intro: "Put lists in order, and cut out the part you need.",
      body: [
        { t: "text", html: `<h3>Sorting</h3><p>There are two ways to sort, and the difference matters:</p>` },
        { t: "code", code: `nums = [5, 2, 9, 1]\nnew = sorted(nums)      # makes a NEW sorted list\nprint("sorted:", new, "original:", nums)\n\nnums.sort()             # sorts the list itself, in place\nprint("after .sort():", nums)`, run: true },
        { t: "table", head: ["", "sorted(lst)", "lst.sort()"], rows: [
          ["Original list", "unchanged", "changed"], ["Gives back", "a new list", "None"], ["Works on", "anything you can loop over", "lists only"],
        ]},
        { t: "code", code: `names = ["mira", "Leo", "asha", "Ben"]\nprint(sorted(names))\nprint(sorted(names, key=str.lower))\nprint(sorted([3, 1, 2], reverse=True))\nprint(sorted(names, key=len))`, run: true },
        { t: "tip", html: `Capital letters sort before lowercase ones, which surprises people. <code>key=str.lower</code> sorts ignoring case. <code>key=len</code> sorts by length. <code>key</code> means "sort by this instead".` },
        { t: "text", html: `<h3>Slicing</h3><p>Slicing works exactly like it does for strings: <code>lst[start:stop]</code> gives a <b>new list</b> from start up to (but not including) stop.</p>` },
        { t: "code", code: `letters = ["a", "b", "c", "d", "e", "f"]\nprint(letters[1:4])   # index 1, 2, 3\nprint(letters[:3])    # first 3\nprint(letters[3:])    # from index 3 to the end\nprint(letters[-2:])   # last 2\nprint(letters[::2])   # every second item\nprint(letters[::-1])  # reversed copy`, run: true },
        { t: "analogy", html: `Slicing is like cutting a loaf of bread: "give me slices 1 up to 4". The cut at 4 is where you stop, so slice 4 itself isn't included.` },
        { t: "warn", html: `<code>b = a</code> does NOT copy a list. Both names point at the same list, so changing one changes the "other". To copy, use <code>b = a[:]</code> or <code>b = a.copy()</code>.` },
        { t: "code", code: `a = [1, 2, 3]\nb = a\nb.append(4)\nprint("a is", a)\nc = a.copy()\nc.append(5)\nprint("a is still", a, "and c is", c)`, run: true },
        { t: "predict", code: `nums = [8, 3, 6, 1, 9]\ntop = sorted(nums, reverse=True)[:3]\nprint(top)\nprint(nums[1:3])`, answer: "[9, 8, 6]\n[3, 6]", explain: "Sorted biggest first is [9, 8, 6, 3, 1], and [:3] takes the first three. nums itself is unchanged, and [1:3] is index 1 and 2: [3, 6]." },
        { t: "quiz", q: "What does <code>x = [3, 1, 2].sort()</code> store in x?", options: ["[1, 2, 3]", "[3, 1, 2]", "None", "An error"], answer: 2, explain: ".sort() sorts in place and returns None. Use sorted([3, 1, 2]) if you want the sorted list as a value." },
      ],
      simpler: `<p><b>sorted(list)</b> = "show me a sorted copy" (original stays messy). <b>list.sort()</b> = "tidy up this list itself".</p><p><b>Slicing</b> = taking a piece: <code>lst[2:5]</code> is "from position 2, stop before 5". Leave a side empty to mean "from the start" or "to the end". <code>[::-1]</code> flips it.</p>`,
      exercises: [
        {
          id: "m06-l5-e1",
          title: "Top three",
          prompt: `<p>Create a variable <code>top3</code> holding the three highest <code>scores</code>, highest first, and print it. The original <code>scores</code> list must stay unchanged.</p><pre class="expected">[98, 91, 87]</pre>`,
          starter: `scores = [76, 91, 55, 98, 87, 62]\n`,
          hints: ["<code>sorted(scores, reverse=True)</code> gives highest first, as a new list.", "Slice the first three with <code>[:3]</code>."],
          solution: `scores = [76, 91, 55, 98, 87, 62]\ntop3 = sorted(scores, reverse=True)[:3]\nprint(top3)`,
          explain: `<p>Sorting then slicing: a two-step combo you'll use a lot. Using <code>sorted</code> instead of <code>.sort()</code> keeps the original list as it was.</p>`,
          tests: `
assert top3 == [98, 91, 87], "top3 should be [98, 91, 87] but it is " + repr(top3)
assert scores == [76, 91, 55, 98, 87, 62], "The original scores list was changed. Use sorted() instead of .sort()."
`,
        },
        {
          id: "m06-l5-e2",
          title: "Middle of the list",
          prompt: `<p>Using slicing, make a list <code>middle</code> that contains everything in <code>items</code> <b>except the first and last</b> item, and print it. It must work for any list length.</p>`,
          starter: `items = ["bread", "cheese", "tomato", "lettuce", "bread"]\n`,
          hints: ["Start at index 1 (skipping index 0).", "A negative stop counts from the end: <code>-1</code> stops before the last item.", "<code>items[1:-1]</code>"],
          solution: `items = ["bread", "cheese", "tomato", "lettuce", "bread"]\nmiddle = items[1:-1]\nprint(middle)`,
          explain: `<p><code>[1:-1]</code> means "from index 1 up to, but not including, the last item". Negative indexes in slices make code that works for any length. It's the filling of the sandwich!</p>`,
          tests: `
assert middle == ["cheese", "tomato", "lettuce"], "middle should be ['cheese', 'tomato', 'lettuce'] but it is " + repr(middle)
src2 = _src.replace('["bread", "cheese", "tomato", "lettuce", "bread"]', "[1, 2, 3]")
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("middle") == [2], "It should work for any length. With [1, 2, 3] middle was " + repr(g2.get("middle"))
`,
        },
        {
          id: "m06-l5-e3",
          title: "Shortest names first",
          prompt: `<p>Sort <code>names</code> by length (shortest first) into a new list <code>by_length</code>, then print it. Names with the same length keep their original order.</p><pre class="expected">['Al', 'Zoe', 'Ravi', 'Maria', 'Charlotte']</pre>`,
          starter: `names = ["Charlotte", "Zoe", "Maria", "Al", "Ravi"]\n`,
          hints: ["sorted can take a <code>key</code>: what to sort by.", "<code>key=len</code> sorts by length."],
          solution: `names = ["Charlotte", "Zoe", "Maria", "Al", "Ravi"]\nby_length = sorted(names, key=len)\nprint(by_length)`,
          explain: `<p><code>key=len</code> tells sorted to compare <code>len(name)</code> instead of the names themselves. Python's sort is "stable", which means equal items stay in their original order.</p>`,
          tests: `
assert by_length == ["Al", "Zoe", "Ravi", "Maria", "Charlotte"], "by_length should be ['Al', 'Zoe', 'Ravi', 'Maria', 'Charlotte'] but it is " + repr(by_length)
`,
        },
      ],
      recap: ["<code>sorted(lst)</code> makes a new sorted list; <code>lst.sort()</code> sorts in place and returns None.", "<code>reverse=True</code> for biggest first; <code>key=</code> to choose what to sort by.", "<code>lst[a:b]</code> slices; <code>[::-1]</code> reverses.", "<code>b = a</code> isn't a copy; use <code>a.copy()</code>."],
    },

    {
      id: "m06-l6",
      title: "Tuples and unpacking",
      minutes: 11,
      intro: "Lists that can't change, and a neat trick for splitting values apart.",
      body: [
        { t: "text", html: `<p>A <b>tuple</b> is like a list, but it <b>can't be changed</b> after it's made (it's <i>immutable</i>). Tuples use round brackets:</p>` },
        { t: "code", code: `point = (3, 7)\nbirthday = (14, "Feb", 2003)\nprint(point[0], point[1])\nprint(len(birthday))`, run: true },
        { t: "code", code: `point = (3, 7)\npoint[0] = 10`, run: true, error: true },
        { t: "text", html: `<p>Why would you want something you can't change? Because some data <b>shouldn't</b> change: a date, a map coordinate, an RGB colour. Using a tuple says "this is a fixed group of values" and protects it from accidental changes.</p>` },
        { t: "analogy", html: `A list is a whiteboard: you can rub things out and rewrite them. A tuple is something written in pen on a birthday card. Once it's written, it stays.` },
        { t: "text", html: `<h3>Unpacking</h3><p>You can split a tuple (or list) into separate variables in one line. The number of variables must match the number of items.</p>` },
        { t: "code", code: `birthday = (14, "Feb", 2003)\nday, month, year = birthday\nprint(month, day)\n\n# swapping two variables, the Python way\na = 1\nb = 2\na, b = b, a\nprint(a, b)`, run: true },
        { t: "tip", html: `<code>a, b = b, a</code> is a famous Python trick. In most languages swapping needs a temporary third variable.` },
        { t: "text", html: `<h3>Lists of tuples</h3><p>Very often you'll have a list of tuples, each one a small record. Unpacking in the <code>for</code> line makes them easy to read:</p>` },
        { t: "code", code: `people = [("Asha", 24), ("Leo", 31), ("Mira", 19)]\nfor name, age in people:\n    print(f"{name} is {age}")\n\noldest = max(people, key=lambda p: p[1])\nprint("Oldest:", oldest)`, run: true },
        { t: "tip", html: `Don't worry about <code>lambda</code> yet; it's a tiny function, covered in the functions module. Here it just means "compare by item 1, the age".` },
        { t: "predict", code: `x, y, z = (1, 2, 3)\nx, z = z, x\nprint(x, y, z)`, answer: "3 2 1", explain: "First x=1, y=2, z=3. Then x and z swap: x becomes 3, z becomes 1. y stays 2." },
        { t: "quiz", q: "Which of these is a tuple?", options: ["[1, 2]", "(1, 2)", "{1, 2}", "\"1, 2\""], answer: 1, explain: "Round brackets make a tuple. Square brackets are a list, curly ones a set, and quotes a string." },
      ],
      simpler: `<p>A tuple is a list that's been locked. You can read from it but not change it. Round brackets: <code>(3, 7)</code>.</p><p>Unpacking is opening a parcel and putting each thing in its own drawer: <code>day, month, year = (14, "Feb", 2003)</code> puts 14 in day, "Feb" in month and 2003 in year.</p>`,
      exercises: [
        {
          id: "m06-l6-e1",
          title: "Unpack the date",
          prompt: `<p>Unpack the tuple <code>date</code> into three variables called <code>day</code>, <code>month</code> and <code>year</code> in one line, then print:</p><pre class="expected">Month: June, Year: 2025, Day: 21</pre>`,
          starter: `date = (21, "June", 2025)\n`,
          hints: ["<code>day, month, year = date</code>", "Then print using an f-string."],
          solution: `date = (21, "June", 2025)\nday, month, year = date\nprint(f"Month: {month}, Year: {year}, Day: {day}")`,
          explain: `<p>Unpacking assigns each item to a variable, in order. It's much clearer than writing <code>date[0]</code>, <code>date[1]</code> and <code>date[2]</code> everywhere.</p>`,
          tests: `
assert (day, month, year) == (21, "June", 2025), "day, month, year should be 21, 'June', 2025"
assert _output.strip() == "Month: June, Year: 2025, Day: 21", "Expected 'Month: June, Year: 2025, Day: 21' but got " + repr(_output.strip())
`,
        },
        {
          id: "m06-l6-e2",
          title: "Shopping receipt",
          prompt: `<p><code>basket</code> is a list of (item, price, quantity) tuples. Print one line per item showing the line total, then the grand total:</p><pre class="expected">Tea: 4.5\nCake: 6.0\nMilk: 1.2\nTotal: 11.7</pre><p>Round each money amount to 2 decimal places with <code>round(x, 2)</code>.</p>`,
          starter: `basket = [("Tea", 1.5, 3), ("Cake", 3.0, 2), ("Milk", 1.2, 1)]\n`,
          hints: ["Loop with unpacking: <code>for item, price, qty in basket:</code>", "The line total is price * qty. Add it to a total accumulator.", "Print <code>round(...)</code> of each amount."],
          solution: `basket = [("Tea", 1.5, 3), ("Cake", 3.0, 2), ("Milk", 1.2, 1)]\ntotal = 0\nfor item, price, qty in basket:\n    line = price * qty\n    total += line\n    print(f"{item}: {round(line, 2)}")\nprint(f"Total: {round(total, 2)}")`,
          explain: `<p>Unpacking in the for line gives each part of the record a clear name. Then it's the familiar accumulator pattern. Rounding avoids ugly results like 11.700000000000001, which comes from how computers store decimals.</p>`,
          tests: `
def rec(b):
    t = 0
    out = []
    for i, p, q in b:
        t += p * q
        out.append(i + ": " + str(round(p * q, 2)))
    out.append("Total: " + str(round(t, 2)))
    return out
got = [l.strip() for l in _output.strip().split("\\n")]
assert got == rec([("Tea", 1.5, 3), ("Cake", 3.0, 2), ("Milk", 1.2, 1)]), "Expected:\\nTea: 4.5\\nCake: 6.0\\nMilk: 1.2\\nTotal: 11.7\\nYou printed:\\n" + _output
src2 = _src.replace('[("Tea", 1.5, 3), ("Cake", 3.0, 2), ("Milk", 1.2, 1)]', '[("Pen", 0.5, 4)]')
if src2 != _src:
    _r, p = _capture(exec, src2, {})
    assert [l.strip() for l in p.strip().split("\\n")] == ["Pen: 2.0", "Total: 2.0"], "It should work for any basket. With [('Pen', 0.5, 4)] you printed:\\n" + p
`,
        },
      ],
      recap: ["Tuples use <code>( )</code> and can't be changed.", "Use them for fixed groups of values like dates and coordinates.", "Unpacking: <code>a, b, c = (1, 2, 3)</code>.", "Swap with <code>a, b = b, a</code>."],
    },

    {
      id: "m06-l7",
      title: "List comprehensions",
      minutes: 13,
      intro: "Build a whole list in one elegant line.",
      body: [
        { t: "text", html: `<p>You've written this pattern many times now: empty list, loop, append. Python has a short, beautiful way to write it called a <b>list comprehension</b>.</p>` },
        { t: "code", code: `# the long way\nsquares = []\nfor n in range(1, 6):\n    squares.append(n * n)\nprint(squares)\n\n# the comprehension way\nsquares = [n * n for n in range(1, 6)]\nprint(squares)`, run: true },
        { t: "text", html: `<p>Read it from the middle out: "for each <code>n</code> in <code>range(1, 6)</code>, put <code>n * n</code> in the list". The part at the front is what goes into the new list.</p>` },
        { t: "table", head: ["Part", "In the example", "Meaning"], rows: [
          ["What to put in", "<code>n * n</code>", "the value for each new item"], ["Loop", "<code>for n in range(1, 6)</code>", "where the values come from"], ["Filter (optional)", "<code>if n % 2 == 0</code>", "keep only some"],
        ]},
        { t: "code", code: `nums = [3, 8, 1, 10, 7, 4]\nevens = [n for n in nums if n % 2 == 0]\ndoubled = [n * 2 for n in nums]\nnames = ["asha", "leo"]\ncaps = [name.capitalize() for name in names]\nprint(evens, doubled, caps)`, run: true },
        { t: "analogy", html: `A comprehension is like telling a helper: "Go through this basket of apples, keep only the red ones, and give me each one sliced." One sentence instead of a whole set of step-by-step instructions.` },
        { t: "warn", html: `Comprehensions are great for simple jobs. If you need more than one <code>if</code> or the line gets long and hard to read, a normal loop is better. Clear code beats clever code.` },
        { t: "predict", code: `words = ["hi", "hello", "hey", "greetings"]\nprint([len(w) for w in words if w.startswith("h")])`, answer: "[2, 5, 3]", explain: "Only words starting with 'h' are kept: hi, hello, hey. For each, we put its length in: 2, 5, 3." },
        { t: "quiz", q: "What does <code>[x - 1 for x in [5, 6, 7]]</code> give?", options: ["[5, 6, 7]", "[4, 5, 6]", "[6, 7, 8]", "17"], answer: 1, explain: "Each item has 1 subtracted: 4, 5, 6." },
      ],
      simpler: `<p><code>[thing for item in collection]</code> is a sentence: "make a list of <b>thing</b>, for each <b>item</b> in the <b>collection</b>".</p><p>Add <code>if condition</code> at the end to only include some: <code>[n for n in nums if n > 0]</code> = "the numbers from nums that are above 0".</p>`,
      exercises: [
        {
          id: "m06-l7-e1",
          title: "Celsius to Fahrenheit",
          prompt: `<p>Use a list comprehension to make <code>fahrenheit</code> from <code>celsius</code>, using <code>F = C * 9 / 5 + 32</code>. Print it.</p><pre class="expected">[32.0, 50.0, 68.0, 98.6, 212.0]</pre>`,
          starter: `celsius = [0, 10, 20, 37, 100]\n`,
          hints: ["The shape is <code>[ ... for c in celsius]</code>.", "Put the formula at the front: <code>c * 9 / 5 + 32</code>."],
          solution: `celsius = [0, 10, 20, 37, 100]\nfahrenheit = [c * 9 / 5 + 32 for c in celsius]\nprint(fahrenheit)`,
          explain: `<p>Every Celsius value is transformed by the formula. One line, and it reads almost like maths.</p>`,
          tests: `
assert [round(x, 1) for x in fahrenheit] == [32.0, 50.0, 68.0, 98.6, 212.0], "fahrenheit should be [32.0, 50.0, 68.0, 98.6, 212.0] but it is " + repr(fahrenheit)
assert "append" not in _src, "Try it as a list comprehension (no append)."
`,
        },
        {
          id: "m06-l7-e2",
          title: "Long words, shouted",
          prompt: `<p>Use one list comprehension to make <code>loud</code>: every word in <code>words</code> that has <b>more than 4 letters</b>, in UPPERCASE. Print it.</p><pre class="expected">['PYTHON', 'LEARNING', 'AMAZING']</pre>`,
          starter: `words = ["I", "love", "python", "and", "learning", "is", "amazing"]\n`,
          hints: ["Filter goes at the end: <code>if len(w) > 4</code>.", "Transform goes at the front: <code>w.upper()</code>."],
          solution: `words = ["I", "love", "python", "and", "learning", "is", "amazing"]\nloud = [w.upper() for w in words if len(w) > 4]\nprint(loud)`,
          explain: `<p>The comprehension both filters (<code>if len(w) > 4</code>) and transforms (<code>w.upper()</code>) in one go.</p>`,
          tests: `
assert loud == ["PYTHON", "LEARNING", "AMAZING"], "loud should be ['PYTHON', 'LEARNING', 'AMAZING'] but it is " + repr(loud)
assert "append" not in _src, "Use a list comprehension (no append)."
src2 = _src.replace('["I", "love", "python", "and", "learning", "is", "amazing"]', '["tiny", "giant", "huge", "enormous"]')
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("loud") == ["GIANT", "ENORMOUS"], "It should work for any words. Got " + repr(g2.get("loud"))
`,
        },
        {
          id: "m06-l7-e3",
          title: "Digits only",
          prompt: `<p>The text <code>code</code> mixes letters and digits. Use a comprehension to get a list of the digits <b>as numbers</b> (ints), store it in <code>digits</code>, and print their sum.</p><p>For <code>"a1b2c3d9"</code>, digits is <code>[1, 2, 3, 9]</code> and you print <code>15</code>.</p>`,
          starter: `code = "a1b2c3d9"\n`,
          hints: ["A comprehension can loop over a string: <code>for ch in code</code>.", "<code>ch.isdigit()</code> is True for digit characters.", "Turn each one into a number with <code>int(ch)</code>, then print <code>sum(digits)</code>."],
          solution: `code = "a1b2c3d9"\ndigits = [int(ch) for ch in code if ch.isdigit()]\nprint(sum(digits))`,
          explain: `<p>Loop over characters, keep only digits, convert each to an int. Then <code>sum</code> adds them up. Three ideas in one line!</p>`,
          tests: `
assert digits == [1, 2, 3, 9], "digits should be [1, 2, 3, 9] but it is " + repr(digits)
assert _output.strip() == "15", "Print the sum: expected 15 but got " + repr(_output.strip())
src2 = _src.replace('"a1b2c3d9"', '"x55y0"')
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("digits") == [5, 5, 0], "With 'x55y0' digits was " + repr(g2.get("digits"))
`,
        },
      ],
      recap: ["<code>[expr for x in items]</code> builds a list by transforming each item.", "<code>[expr for x in items if cond]</code> also filters.", "Use a normal loop when a comprehension gets hard to read."],
    },

    {
      id: "m06-l8",
      title: "Grids: lists inside lists",
      minutes: 14,
      intro: "Rows and columns: boards, seats, tables and images.",
      body: [
        { t: "text", html: `<p>A list can contain anything, including other lists. A list of lists is perfect for anything shaped like a <b>grid</b>: a tic-tac-toe board, cinema seats, a spreadsheet, even the pixels of an image.</p>` },
        { t: "code", code: `grid = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9],\n]\nprint(grid[0])       # the first row\nprint(grid[1][2])    # row 1, column 2\nprint(len(grid), "rows,", len(grid[0]), "columns")`, run: true },
        { t: "text", html: `<p><code>grid[1][2]</code> is read left to right: <code>grid[1]</code> gives the row <code>[4, 5, 6]</code>, then <code>[2]</code> picks index 2 of that row: <code>6</code>. Always <b>row first, then column</b>.</p>` },
        { t: "table", head: ["", "col 0", "col 1", "col 2"], rows: [["row 0", "1", "2", "3"], ["row 1", "4", "5", "6"], ["row 2", "7", "8", "9"]] },
        { t: "analogy", html: `It's like seats in a cinema: first you find your row, then your seat number in that row. <code>seats[5][3]</code> is row 5, seat 3.` },
        { t: "text", html: `<h3>Looping over a grid</h3><p>Nested loops! The outer loop goes through rows, the inner loop through the values in each row:</p>` },
        { t: "code", code: `board = [\n    ["X", "O", "X"],\n    [" ", "X", "O"],\n    ["O", " ", "X"],\n]\nfor row in board:\n    print(" | ".join(row))\n\ncount = 0\nfor row in board:\n    for cell in row:\n        if cell == "X":\n            count += 1\nprint("X count:", count)`, run: true },
        { t: "tip", html: `<code>" | ".join(row)</code> glues a list of strings together with <code>" | "</code> in between. It only works when every item is a string.` },
        { t: "warn", html: `Never build a grid with <code>[[0] * 3] * 3</code>. It makes three references to the <b>same</b> row, so changing one row changes all of them. Use <code>[[0] * 3 for _ in range(3)]</code> instead.` },
        { t: "predict", code: `m = [[2, 4], [6, 8], [1, 3]]\nprint(m[2][0] + m[0][1])\nprint(sum(m[1]))`, answer: "5\n14", explain: "m[2][0] is 1 and m[0][1] is 4, so 5. m[1] is [6, 8], whose sum is 14." },
        { t: "quiz", q: "For <code>g = [[1, 2], [3, 4], [5, 6]]</code>, what is <code>g[1][0]</code>?", options: ["2", "3", "4", "5"], answer: 1, explain: "Row 1 is [3, 4]; index 0 of that is 3." },
      ],
      simpler: `<p>A grid is a list where each item is itself a list (a row). To get one value you give two numbers: <b>which row</b>, then <b>which position in that row</b>. <code>grid[row][col]</code>.</p><p>To visit everything: loop through the rows, and inside, loop through each row's values.</p>`,
      exercises: [
        {
          id: "m06-l8-e1",
          title: "Row and column totals",
          prompt: `<p>For the grid <code>sales</code> (each row is a shop, each column a day), print the total for each row, then the grand total:</p><pre class="expected">Shop 1: 60\nShop 2: 15\nShop 3: 45\nAll shops: 120</pre>`,
          starter: `sales = [\n    [10, 20, 30],\n    [5, 5, 5],\n    [0, 15, 30],\n]\n`,
          hints: ["Loop rows with enumerate starting at 1 to get the shop number.", "<code>sum(row)</code> gives a row's total.", "Keep a grand total accumulator and add each row's sum."],
          solution: `sales = [\n    [10, 20, 30],\n    [5, 5, 5],\n    [0, 15, 30],\n]\ngrand = 0\nfor i, row in enumerate(sales, start=1):\n    print(f"Shop {i}: {sum(row)}")\n    grand += sum(row)\nprint(f"All shops: {grand}")`,
          explain: `<p>Each row is a normal list, so all your list tools work on it. enumerate gives the shop number and an accumulator gives the grand total.</p>`,
          tests: `
got = [l.strip() for l in _output.strip().split("\\n")]
assert got == ["Shop 1: 60", "Shop 2: 15", "Shop 3: 45", "All shops: 120"], "Expected:\\nShop 1: 60\\nShop 2: 15\\nShop 3: 45\\nAll shops: 120\\nYou printed:\\n" + _output
`,
        },
        {
          id: "m06-l8-e2",
          title: "Tic-tac-toe winner (rows)",
          prompt: `<p>Check whether any <b>row</b> of <code>board</code> has the same symbol in all three cells (and isn't empty <code>" "</code>). Set <code>winner</code> to that symbol, or to <code>None</code> if there's no winning row. Print winner.</p>`,
          starter: `board = [\n    ["X", "O", "X"],\n    ["O", "O", "O"],\n    ["X", " ", "X"],\n]\nwinner = None\n`,
          hints: ["Loop through each row.", "A row wins if <code>row[0] == row[1] == row[2]</code> and <code>row[0] != \" \"</code>.", "When you find one, set winner = row[0] (and you can break)."],
          solution: `board = [\n    ["X", "O", "X"],\n    ["O", "O", "O"],\n    ["X", " ", "X"],\n]\nwinner = None\nfor row in board:\n    if row[0] == row[1] == row[2] and row[0] != " ":\n        winner = row[0]\n        break\nprint(winner)`,
          explain: `<p>A chained comparison <code>a == b == c</code> checks all three are equal. We must also check it isn't an empty row of spaces, which would otherwise "win"!</p>`,
          tests: `
assert winner == "O", "winner should be 'O' (row 2) but it is " + repr(winner)
alt = 'board = [\\n    [" ", " ", " "],\\n    ["X", "O", "X"],\\n    ["X", "X", "X"],\\n]'
alt2 = 'board = [\\n    [" ", " ", " "],\\n    ["X", "O", "X"],\\n    ["O", "X", "O"],\\n]'
orig = 'board = [\\n    ["X", "O", "X"],\\n    ["O", "O", "O"],\\n    ["X", " ", "X"],\\n]'
if orig in _src:
    for b, want in [(alt, "X"), (alt2, None)]:
        g2 = {}
        _capture(exec, _src.replace(orig, b), g2)
        assert g2.get("winner") == want, "With a different board, winner should be " + repr(want) + " but was " + repr(g2.get("winner")) + ". (Does an empty row of spaces count as a win in your code?)"
`,
        },
        {
          id: "m06-l8-e3",
          title: "Column sums",
          prompt: `<p>Columns are trickier than rows! Build a list <code>col_sums</code> with the sum of each <b>column</b> of <code>grid</code>, then print it. Your code must work for any number of rows and columns.</p><pre class="expected">[12, 15, 18]</pre>`,
          starter: `grid = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9],\n]\n`,
          hints: ["The number of columns is <code>len(grid[0])</code>.", "Outer loop over column numbers: <code>for c in range(len(grid[0])):</code>", "Inner loop over rows, adding <code>row[c]</code> to a total. Append the total after the inner loop."],
          solution: `grid = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9],\n]\ncol_sums = []\nfor c in range(len(grid[0])):\n    total = 0\n    for row in grid:\n        total += row[c]\n    col_sums.append(total)\nprint(col_sums)`,
          explain: `<p>This time the <b>outer</b> loop is the column. For each column, we walk down every row and pick out the value at that column. Notice <code>total = 0</code> is inside the outer loop, because each column needs a fresh total.</p>`,
          tests: `
assert col_sums == [12, 15, 18], "col_sums should be [12, 15, 18] but it is " + repr(col_sums)
orig = 'grid = [\\n    [1, 2, 3],\\n    [4, 5, 6],\\n    [7, 8, 9],\\n]'
if orig in _src:
    g2 = {}
    _capture(exec, _src.replace(orig, "grid = [[1, 1], [2, 2], [3, 3], [4, 4]]"), g2)
    assert g2.get("col_sums") == [10, 10], "It should work for any grid size. With a 4x2 grid you got " + repr(g2.get("col_sums"))
`,
        },
      ],
      recap: ["A grid is a list of lists; <code>grid[row][col]</code>.", "Loop rows outside, cells inside.", "For columns, loop column numbers outside and rows inside.", "Build grids with a comprehension, never with <code>[[0]*n]*n</code>."],
    },
  ],
});
