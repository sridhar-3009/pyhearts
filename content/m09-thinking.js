COURSE.add({
  id: "m09",
  title: "Thinking Like a Programmer",
  tagline: "The real skill: how to break down problems, trace code, and design clever solutions.",
  lessons: [
    {
      id: "m09-l1",
      title: "A method for solving any problem",
      minutes: 14,
      intro: "Staring at a blank editor is normal. Here's a step-by-step method that always gets you moving.",
      body: [
        { t: "text", html: `<p>Experienced programmers don't magically see the answer. They follow a <b>process</b>. Once you learn it, blank-page panic goes away, because you always know what the next step is.</p>` },
        { t: "steps", title: "The five-step method", items: [
          "<b>Understand.</b> Say the problem in your own words. What goes in? What comes out?",
          "<b>Examples.</b> Work out 2 or 3 examples by hand, including a weird one (empty list, zero, one item).",
          "<b>Plan.</b> Write the steps in plain English (\"pseudocode\") before any Python. How did <i>you</i> solve the examples?",
          "<b>Code.</b> Turn each plan step into a line or two of Python.",
          "<b>Test.</b> Run your examples, especially the weird ones (\"edge cases\"). Fix, repeat.",
        ]},
        { t: "text", html: `<h3>Worked example: find the largest number in a list, without using max()</h3>
<p><b>1. Understand.</b> Input: a list of numbers. Output: the biggest one.</p>
<p><b>2. Examples.</b> <code>[3, 9, 2]</code> gives 9. <code>[-5, -1, -8]</code> gives -1. <code>[7]</code> gives 7.</p>
<p><b>3. Plan.</b> How did I do <code>[3, 9, 2]</code> in my head? I looked at each number, remembering the biggest I'd seen so far:</p>` },
        { t: "code", code: `# PLAN (pseudocode):
# biggest = the first number
# for each number in the list:
#     if this number is bigger than biggest:
#         biggest = this number
# answer is biggest` },
        { t: "text", html: `<p><b>4. Code.</b> Now each plan line becomes Python:</p>` },
        { t: "code", code: `def largest(nums):
    biggest = nums[0]
    for n in nums:
        if n > biggest:
            biggest = n
    return biggest

print(largest([3, 9, 2]))
print(largest([-5, -1, -8]))
print(largest([7]))`, run: true },
        { t: "text", html: `<p><b>5. Test.</b> All three examples work. Notice why we started with <code>nums[0]</code> and not 0: with <code>[-5, -1, -8]</code>, starting at 0 would wrongly return 0! The weird example caught a bug before it happened. That's why step 2 matters so much.</p>` },
        { t: "analogy", html: `It's like assembling furniture. You wouldn't start screwing random pieces together. You'd look at the picture of the finished thing (understand), check you have all the parts (examples), read the steps (plan), build it (code), then wiggle it to see if it's sturdy (test).` },
        { t: "tip", html: `Edge cases to always ask about: empty input, a single item, all items the same, negative numbers, zero, very large numbers, duplicates, upper vs lower case.` },
        { t: "predict", code: `def largest_wrong(nums):
    biggest = 0
    for n in nums:
        if n > biggest:
            biggest = n
    return biggest

print(largest_wrong([4, 8, 1]))
print(largest_wrong([-3, -7]))`, answer: "8\n0", explain: "With positive numbers it seems fine. But with all negatives, nothing is bigger than 0, so it returns 0, a number that isn't even in the list. A classic bug that edge-case testing catches." },
        { t: "quiz", q: "You're asked to write a function that averages a list. Which edge case is most likely to crash it?", options: ["A list of ten numbers", "An empty list", "A list with decimals", "A list in order"], answer: 1, explain: "Average = sum / length. For an empty list the length is 0, and dividing by zero raises ZeroDivisionError. Always think about empty input!" },
      ],
      simpler: `<p>Before writing code, solve the problem yourself with pen and paper on a tiny example. Then write down, in normal words, exactly what you did. Then translate those words into Python one at a time. The code is just your own thinking, written in Python.</p>`,
      exercises: [
        {
          id: "m09-l1-e1",
          title: "Smallest, without min()",
          prompt: `<p>Use the five-step method. Write <code>smallest(nums)</code> that returns the smallest number in a non-empty list, <b>without</b> using <code>min()</code> or <code>sorted()</code>.</p><p>Think about the edge cases: all positive, all negative, one item.</p>`,
          starter: `def smallest(nums):\n    pass\n`,
          hints: ["Plan: remember the smallest so far; look at each number; update when you see something smaller.", "Start with the first item: <code>low = nums[0]</code>, not 0.", "Inside the loop: <code>if n < low: low = n</code>"],
          solution: `def smallest(nums):\n    low = nums[0]\n    for n in nums:\n        if n < low:\n            low = n\n    return low`,
          explain: `<p>Same pattern as <code>largest</code>, with the comparison flipped. Starting from <code>nums[0]</code> guarantees the answer is always a real item from the list.</p>`,
          tests: `
for nums in [[3, 9, 2], [5], [-1, -9, -3], [10, 20, 30], [4, 4, 4], [0, -1, 1]]:
    got = smallest(nums)
    assert got == min(nums), "smallest(" + str(nums) + ") should be " + str(min(nums)) + " but was " + repr(got)
assert "min(" not in _src and "sort" not in _src, "Solve it without min() or sorting."
`,
        },
        {
          id: "m09-l1-e2",
          title: "Second largest",
          prompt: `<p>Write <code>second_largest(nums)</code> that returns the second-largest <b>distinct</b> value in a list. If there isn't one (empty list, or all items equal), return <code>None</code>.</p><ul><li><code>[4, 9, 2, 7]</code> gives <code>7</code></li><li><code>[5, 5, 3]</code> gives <code>3</code></li><li><code>[8, 8]</code> gives <code>None</code></li></ul>`,
          starter: `def second_largest(nums):\n    pass\n`,
          hints: ["Work through [5, 5, 3] by hand first: why is the answer 3 and not 5?", "One clean plan: remove duplicates with <code>set(nums)</code>, then check if fewer than 2 values remain.", "Then sort the unique values and take the second from the end: <code>sorted(unique)[-2]</code>"],
          solution: `def second_largest(nums):\n    unique = set(nums)\n    if len(unique) < 2:\n        return None\n    return sorted(unique)[-2]`,
          explain: `<p>The tricky examples drive the design: duplicates mean we should look at <i>distinct</i> values, so a set is the right tool. Then an edge-case check handles "not enough values" before we index into the list.</p>`,
          tests: `
cases = [([4, 9, 2, 7], 7), ([5, 5, 3], 3), ([8, 8], None), ([], None), ([1], None), ([-1, -5, -3], -3), ([2, 1], 1), ([10, 10, 9, 9, 8], 9)]
for nums, want in cases:
    got = second_largest(list(nums))
    assert got == want, "second_largest(" + str(nums) + ") should be " + repr(want) + " but was " + repr(got)
`,
        },
      ],
      recap: ["Understand, Examples, Plan, Code, Test.", "Solve tiny examples by hand and describe what you did: that's your algorithm.", "Always test edge cases: empty, one item, negatives, duplicates."],
    },

    {
      id: "m09-l2",
      title: "Tracing code by hand",
      minutes: 13,
      intro: "Be the computer. Tracing is the fastest way to understand code and find bugs.",
      body: [
        { t: "text", html: `<p><b>Tracing</b> means running code in your head (or on paper), one line at a time, writing down the value of every variable as it changes. It's the single best exercise for your logical brain, and it's what experienced programmers do when code surprises them.</p>` },
        { t: "code", code: `total = 0
for i in range(1, 5):
    if i % 2 == 0:
        total = total + i
print(total)` },
        { t: "text", html: `<p>Let's trace it with a table. One row per loop step:</p>` },
        { t: "table", head: ["i", "i % 2 == 0?", "total after this step"], rows: [
          ["(start)", "", "0"],
          ["1", "False", "0"],
          ["2", "True", "2"],
          ["3", "False", "2"],
          ["4", "True", "6"],
        ], caption: "range(1, 5) gives 1, 2, 3, 4. The final print shows 6." },
        { t: "code", code: `total = 0
for i in range(1, 5):
    if i % 2 == 0:
        total = total + i
print(total)`, run: true },
        { t: "steps", title: "How to trace", items: [
          "Draw a column for every variable.",
          "Go line by line. When a variable changes, write its new value in a new row.",
          "For loops, write down the loop variable each time round.",
          "For conditions, write down True or False, then follow only that branch.",
          "Don't skip steps \"because it's obvious\". Bugs hide in the obvious steps.",
        ]},
        { t: "analogy", html: `It's like following a treasure map with your finger: "three steps north, now turn left at the tree". If you skip ahead in your head, you'll end up in the wrong place. Keep your finger on the current line.` },
        { t: "tip", html: `The computer-based version of tracing is adding <code>print()</code> lines inside your loop, like <code>print("i =", i, "total =", total)</code>. Use it when tracing on paper gets long.` },
        { t: "predict", code: `a = 3
b = 5
a = a + b
b = a - b
a = a - b
print(a, b)`, answer: "5 3", explain: "Trace it: a=3, b=5. a = 3+5 = 8. b = 8-5 = 3. a = 8-3 = 5. The values have been swapped without a third variable!" },
        { t: "predict", code: `x = 1
while x < 30:
    x = x * 3
print(x)`, answer: "81", explain: "x goes 1, 3, 9, 27, 81. When x is 27 the condition 27 < 30 is still True, so it multiplies once more to 81. Then 81 < 30 is False and the loop ends." },
        { t: "predict", code: `word = "banana"
count = 0
for i in range(len(word) - 1):
    if word[i] == word[i + 1]:
        count += 1
    elif word[i] == "a":
        count += 2
print(count)`, answer: "4", explain: "i goes 0 to 4. No two neighbours in banana are equal, so the first branch never fires. The elif adds 2 whenever word[i] is 'a': that happens at i = 1 and i = 3 (the last 'a' at i = 5 is never reached as word[i]). So count = 2 + 2 = 4." },
        { t: "quiz", q: "<pre>n = 0\nfor i in range(3):\n    for j in range(2):\n        n += 1\nprint(n)</pre>What's printed?", options: ["3", "5", "6", "2"], answer: 2, explain: "The inner loop runs 2 times for each of the 3 outer steps: 3 × 2 = 6." },
      ],
      simpler: `<p>Pretend you're the computer and you have no imagination. Get a piece of paper, write each variable's name at the top, and go line by line, crossing out old values and writing new ones. Don't guess what the code "probably" does: just do exactly what each line says.</p>`,
      exercises: [
        {
          id: "m09-l2-e1",
          title: "Trace and report",
          prompt: `<p>Trace this code <b>by hand</b> (don't run it yet!):</p><pre>x = 2\ny = 10\nwhile y > x:\n    x = x + 2\n    y = y - 1</pre><p>Write a program that sets <code>final_x</code> and <code>final_y</code> to the values you think x and y have at the end. Then you can check by running the original.</p>`,
          starter: `final_x = 0\nfinal_y = 0\n`,
          hints: ["Make a table with columns x, y, and y > x?", "Start: x=2, y=10. Step 1: x=4, y=9. Keep going until y > x is False.", "Rows: (2,10), (4,9), (6,8), (8,7). Is 7 > 8?"],
          solution: `final_x = 8\nfinal_y = 7`,
          explain: `<p>Trace: (2,10) → (4,9) → (6,8) → (8,7). Now y > x is 7 > 8, which is False, so the loop stops. Final x = 8, y = 7.</p>`,
          tests: `
assert final_x == 8, "final_x isn't right yet. Trace again carefully: when exactly does y > x become False?"
assert final_y == 7, "final_x is right! final_y isn't. Check how many times y went down."
assert "while" not in _src, "Trace it by hand and type the numbers. No need to run the loop!"
`,
        },
        {
          id: "m09-l2-e2",
          title: "Debug by tracing",
          prompt: `<p>This function should return how many numbers in a list are bigger than the number <b>just before</b> them. For <code>[1, 3, 2, 5, 6]</code> the answer is <code>3</code> (3 > 1, 5 > 2, 6 > 5). But it crashes! Trace it to find the bug, then fix it.</p>`,
          starter: `def count_rises(nums):\n    count = 0\n    for i in range(len(nums)):\n        if nums[i + 1] > nums[i]:\n            count += 1\n    return count\n\nprint(count_rises([1, 3, 2, 5, 6]))\n`,
          hints: ["Trace the last step: when i is the last index (4), what is i + 1?", "nums[5] doesn't exist in a 5-item list. The loop goes one step too far.", "Loop to <code>range(len(nums) - 1)</code>, or compare nums[i] with nums[i - 1] starting from 1."],
          solution: `def count_rises(nums):\n    count = 0\n    for i in range(len(nums) - 1):\n        if nums[i + 1] > nums[i]:\n            count += 1\n    return count\n\nprint(count_rises([1, 3, 2, 5, 6]))`,
          explain: `<p>Comparing neighbours means there's one fewer pair than items: 5 items have 4 pairs. So the loop must stop one early. "Off by one" bugs like this are the most common bug in all of programming, and tracing the last loop step is how you catch them.</p>`,
          tests: `
for nums, want in [([1, 3, 2, 5, 6], 3), ([5, 4, 3], 0), ([1, 2, 3, 4], 3), ([7], 0), ([], 0), ([2, 2, 2], 0)]:
    got = count_rises(list(nums))
    assert got == want, "count_rises(" + str(nums) + ") should be " + str(want) + " but was " + repr(got)
`,
        },
      ],
      recap: ["Tracing = running code by hand, writing every variable change in a table.", "Follow every line exactly; never skip the obvious steps.", "Off-by-one errors live at the first and last loop steps, so trace those carefully."],
    },

    {
      id: "m09-l3",
      title: "Searching: linear and binary",
      minutes: 15,
      intro: "Two ways to find something, and why one is dramatically faster.",
      body: [
        { t: "text", html: `<p>An <b>algorithm</b> is a step-by-step method for solving a problem. Let's look at two algorithms for a very common job: finding where an item is in a list.</p>
<h3>Linear search</h3><p>Check every item, one by one, from the start. Simple and works on any list:</p>` },
        { t: "code", code: `def linear_search(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i          # found it: return the position
    return -1                 # checked everything: not there

names = ["Zoe", "Ali", "Mia", "Tom"]
print(linear_search(names, "Mia"))
print(linear_search(names, "Bob"))`, run: true },
        { t: "text", html: `<p>For a list of 1,000,000 items, linear search might need 1,000,000 checks. Can we do better? Yes, <b>if the list is sorted</b>.</p>
<h3>Binary search</h3>` },
        { t: "analogy", html: `The number-guessing game: "I'm thinking of a number from 1 to 100." Smart guessers say 50. "Higher." Then 75. "Lower." Then 62... Each guess throws away <b>half</b> of the remaining numbers. You'll always find it in at most 7 guesses. That's binary search.` },
        { t: "steps", title: "Binary search on a sorted list", items: [
          "Keep two markers: <code>low</code> (start) and <code>high</code> (end) of the part you're still searching.",
          "Look at the middle item: <code>mid = (low + high) // 2</code>.",
          "If it's the target: done!",
          "If the target is bigger, it must be on the right: move <code>low = mid + 1</code>.",
          "If the target is smaller, it must be on the left: move <code>high = mid - 1</code>.",
          "Repeat while <code>low <= high</code>. If they cross, the target isn't there.",
        ]},
        { t: "code", code: `def binary_search(items, target):
    low = 0
    high = len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        print("checking position", mid, "->", items[mid])
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

nums = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print("found at", binary_search(nums, 23))`, run: true },
        { t: "table", head: ["Step", "low", "high", "mid", "items[mid]", "Decision"], rows: [
          ["1", "0", "9", "4", "16", "23 > 16, go right: low = 5"],
          ["2", "5", "9", "7", "56", "23 < 56, go left: high = 6"],
          ["3", "5", "6", "5", "23", "Found it!"],
        ], caption: "Searching for 23: just 3 checks instead of up to 10." },
        { t: "table", head: ["List size", "Linear (worst case)", "Binary (worst case)"], rows: [
          ["10", "10", "4"], ["1,000", "1,000", "10"], ["1,000,000", "1,000,000", "20"], ["1,000,000,000", "1,000,000,000", "30"],
        ]},
        { t: "warn", html: `Binary search only works on a <b>sorted</b> list. On an unsorted list it will confidently give wrong answers.` },
        { t: "predict", code: `nums = [1, 3, 5, 7, 9, 11, 13]
low, high = 0, len(nums) - 1
steps = 0
target = 13
while low <= high:
    steps += 1
    mid = (low + high) // 2
    if nums[mid] == target:
        break
    elif nums[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
print(steps)`, answer: "3", explain: "Step 1: mid=3 (7), go right, low=4. Step 2: mid=5 (11), go right, low=6. Step 3: mid=6 (13), found. 3 steps." },
        { t: "quiz", q: "Roughly how many checks does binary search need for a sorted list of 1,000 items, at most?", options: ["1,000", "500", "About 10", "1"], answer: 2, explain: "Each check halves the list: 1000, 500, 250, 125, 63, 32, 16, 8, 4, 2, 1. About 10 halvings." },
      ],
      simpler: `<p>Looking for a word in a dictionary: you don't start at page 1 and read every word (linear search). You open it in the middle, see you're at "M", and know your word "cat" is in the first half. Open the middle of that half... a few flips and you're there. That's binary search, and it only works because the dictionary is in alphabetical order.</p>`,
      exercises: [
        {
          id: "m09-l3-e1",
          title: "Find all positions",
          prompt: `<p>Write <code>find_all(items, target)</code> that does a linear search but returns a <b>list of every position</b> where the target appears. Return an empty list if it's not there.</p><p><code>find_all([4, 2, 4, 1, 4], 4)</code> returns <code>[0, 2, 4]</code>.</p>`,
          starter: `def find_all(items, target):\n    pass\n`,
          hints: ["Start with an empty list: <code>positions = []</code>", "Loop over the positions with <code>range(len(items))</code>, and when <code>items[i] == target</code>, append i.", "Don't return inside the loop this time: return the list after the loop."],
          solution: `def find_all(items, target):\n    positions = []\n    for i in range(len(items)):\n        if items[i] == target:\n            positions.append(i)\n    return positions`,
          explain: `<p>Unlike the normal linear search, we don't stop at the first match. We collect every match and return the list at the end.</p>`,
          tests: `
for items, t, want in [([4, 2, 4, 1, 4], 4, [0, 2, 4]), ([1, 2, 3], 9, []), ([], 1, []), (["a", "b", "a"], "a", [0, 2]), ([7], 7, [0])]:
    got = find_all(list(items), t)
    assert got == want, "find_all(" + repr(items) + ", " + repr(t) + ") should be " + repr(want) + " but was " + repr(got)
`,
        },
        {
          id: "m09-l3-e2",
          title: "Write binary search",
          prompt: `<p>Write <code>binary_search(items, target)</code> for a <b>sorted</b> list. Return the position of the target, or <code>-1</code> if it isn't there. Don't use <code>.index()</code>, <code>in</code> or a <code>for</code> loop: use the halving method.</p>`,
          starter: `def binary_search(items, target):\n    low = 0\n    high = len(items) - 1\n    # your loop here\n    return -1\n`,
          hints: ["Loop with <code>while low <= high:</code>", "Inside, <code>mid = (low + high) // 2</code>, then compare <code>items[mid]</code> with target.", "Too small: <code>low = mid + 1</code>. Too big: <code>high = mid - 1</code>. Equal: <code>return mid</code>."],
          solution: `def binary_search(items, target):\n    low = 0\n    high = len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1`,
          explain: `<p>Each step shrinks the search area by half. The <code>+ 1</code> and <code>- 1</code> matter: we've already checked <code>mid</code>, so we exclude it. Without them, the loop can get stuck forever.</p>`,
          tests: `
nums = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
for i, v in enumerate(nums):
    got = binary_search(nums, v)
    assert got == i, "binary_search(nums, " + str(v) + ") should be " + str(i) + " but was " + repr(got)
for v in [1, 3, 50, 100]:
    got = binary_search(nums, v)
    assert got == -1, "binary_search(nums, " + str(v) + ") should be -1 (not in the list) but was " + repr(got)
assert binary_search([], 5) == -1, "An empty list should give -1"
assert binary_search([7], 7) == 0, "binary_search([7], 7) should be 0"
assert ".index(" not in _src and "for " not in _src, "Use the halving method with a while loop, not .index() or a for loop."
big = list(range(0, 2000000, 2))
assert binary_search(big, 1999998) == 999999, "It should work on a huge sorted list too."
`,
        },
      ],
      recap: ["Linear search: check every item. Works on any list; slow on big ones.", "Binary search: halve a <b>sorted</b> list each step. Incredibly fast.", "Return -1 (or None) to say \"not found\"."],
    },

    {
      id: "m09-l4",
      title: "Sorting algorithms by hand",
      minutes: 15,
      intro: "How do you actually sort? Two classic algorithms you can do with playing cards.",
      body: [
        { t: "text", html: `<p>Python's <code>sorted()</code> is brilliant and you should use it in real code. But <i>how</i> does sorting work? Learning two classic sorting algorithms is a fantastic workout for your logical thinking, and a favourite interview topic.</p>
<h3>Selection sort</h3><p>Idea: find the smallest item and put it first. Then find the smallest of the <i>rest</i> and put it second. And so on.</p>` },
        { t: "table", head: ["Pass", "List", "What happened"], rows: [
          ["start", "[5, 3, 8, 1]", ""],
          ["1", "[<b>1</b>, 3, 8, 5]", "Smallest is 1, swap it with position 0"],
          ["2", "[1, <b>3</b>, 8, 5]", "Smallest of the rest is 3, already in place"],
          ["3", "[1, 3, <b>5</b>, 8]", "Smallest of the rest is 5, swap with position 2"],
        ], caption: "Selection sort on [5, 3, 8, 1]. Bold = locked in place." },
        { t: "code", code: `def selection_sort(nums):
    nums = list(nums)                # work on a copy
    for i in range(len(nums)):
        smallest = i
        for j in range(i + 1, len(nums)):
            if nums[j] < nums[smallest]:
                smallest = j
        nums[i], nums[smallest] = nums[smallest], nums[i]   # swap
    return nums

print(selection_sort([5, 3, 8, 1]))`, run: true },
        { t: "tip", html: `<code>a, b = b, a</code> swaps two values in one line. Python works out the right side first, then assigns both at once.` },
        { t: "text", html: `<h3>Bubble sort</h3><p>Idea: walk through the list comparing <b>neighbours</b>. If a pair is in the wrong order, swap them. After one full pass, the biggest item has "bubbled up" to the end. Repeat until no swaps are needed.</p>` },
        { t: "analogy", html: `Picture kids lining up by height. Bubble sort: walk down the line, and whenever a taller kid is in front of a shorter one, swap them. After one walk, the tallest kid has drifted to the end. Walk again for the second tallest. Selection sort: scan the whole line for the shortest kid and bring them to the front, then repeat for the rest.` },
        { t: "code", code: `def bubble_sort(nums):
    nums = list(nums)
    n = len(nums)
    for p in range(n - 1):
        swapped = False
        for i in range(n - 1 - p):
            if nums[i] > nums[i + 1]:
                nums[i], nums[i + 1] = nums[i + 1], nums[i]
                swapped = True
        print("after pass", p + 1, ":", nums)
        if not swapped:
            break                    # already sorted: stop early
    return nums

print(bubble_sort([5, 1, 4, 2, 8]))`, run: true },
        { t: "text", html: `<p>Notice the inner loop goes to <code>n - 1 - p</code>: after each pass, one more item at the end is already in its final place, so we don't need to check it again. And <code>swapped</code> lets us stop early when the list is already sorted.</p>` },
        { t: "predict", code: `nums = [3, 1, 2]
for i in range(len(nums) - 1):
    if nums[i] > nums[i + 1]:
        nums[i], nums[i + 1] = nums[i + 1], nums[i]
print(nums)`, answer: "[1, 2, 3]", explain: "One bubble pass: compare 3,1 and swap to get [1,3,2]; compare 3,2 and swap to get [1,2,3]. Lucky: one pass was enough this time!" },
        { t: "predict", code: `nums = [4, 3, 2, 1]
for i in range(len(nums) - 1):
    if nums[i] > nums[i + 1]:
        nums[i], nums[i + 1] = nums[i + 1], nums[i]
print(nums)`, answer: "[3, 2, 1, 4]", explain: "4 swaps with 3, then with 2, then with 1, bubbling to the end: [3, 2, 1, 4]. Only the biggest is in place after one pass; the rest need more passes." },
        { t: "quiz", q: "After the first pass of bubble sort, what is guaranteed?", options: ["The smallest item is first", "The largest item is last", "The list is sorted", "Nothing"], answer: 1, explain: "The biggest value keeps winning comparisons and gets carried all the way to the end." },
      ],
      simpler: `<p>Grab some playing cards and try it! <b>Selection sort:</b> look through all cards, pick the lowest, put it on the left. Repeat with the cards that are left. <b>Bubble sort:</b> look at the first two cards; if the left is bigger, swap them. Move one step right and repeat. Keep walking along the row until you can walk the whole way without swapping anything.</p>`,
      exercises: [
        {
          id: "m09-l4-e1",
          title: "Implement selection sort",
          prompt: `<p>Write <code>selection_sort(nums)</code> that returns a new sorted list (smallest first). Don't use <code>sorted()</code>, <code>.sort()</code>, or <code>min()</code>: find the smallest yourself.</p>`,
          starter: `def selection_sort(nums):\n    nums = list(nums)\n    # your code here\n    return nums\n`,
          hints: ["Outer loop: <code>for i in range(len(nums)):</code> is the position you're filling.", "Inner loop: from i + 1 to the end, remember the index of the smallest value you've seen.", "After the inner loop, swap: <code>nums[i], nums[smallest] = nums[smallest], nums[i]</code>"],
          solution: `def selection_sort(nums):\n    nums = list(nums)\n    for i in range(len(nums)):\n        smallest = i\n        for j in range(i + 1, len(nums)):\n            if nums[j] < nums[smallest]:\n                smallest = j\n        nums[i], nums[smallest] = nums[smallest], nums[i]\n    return nums`,
          explain: `<p>Position <code>i</code> is the next slot to fill. The inner loop finds the smallest value in the unsorted part (from i onwards), and the swap moves it into slot i. After each outer step, one more slot is final.</p>`,
          tests: `
import random
random.seed(1)
tests = [[5, 3, 8, 1], [], [1], [2, 1], [3, 3, 1, 2], [-4, 10, 0, -9]] + [[random.randint(-50, 50) for _ in range(12)] for _ in range(5)]
for t in tests:
    got = selection_sort(list(t))
    assert got == sorted(t), "selection_sort(" + str(t) + ") should be " + str(sorted(t)) + " but was " + repr(got)
assert "sorted(" not in _src and ".sort(" not in _src and "min(" not in _src, "Write the sorting yourself, without sorted(), .sort() or min()."
`,
        },
        {
          id: "m09-l4-e2",
          title: "Bubble sort, counting swaps",
          prompt: `<p>Write <code>bubble_sort(nums)</code> that returns a tuple: <code>(sorted_list, number_of_swaps)</code>. Count every swap you make.</p><ul><li><code>bubble_sort([3, 1, 2])</code> returns <code>([1, 2, 3], 2)</code></li><li><code>bubble_sort([1, 2, 3])</code> returns <code>([1, 2, 3], 0)</code></li></ul><p>No <code>sorted()</code> or <code>.sort()</code>.</p>`,
          starter: `def bubble_sort(nums):\n    nums = list(nums)\n    swaps = 0\n    # your code here\n    return nums, swaps\n`,
          hints: ["Outer loop: repeat <code>len(nums) - 1</code> times (or until no swaps).", "Inner loop: <code>for i in range(len(nums) - 1):</code> compare nums[i] with nums[i + 1].", "When you swap, add 1 to swaps."],
          solution: `def bubble_sort(nums):\n    nums = list(nums)\n    swaps = 0\n    n = len(nums)\n    for p in range(n - 1):\n        swapped = False\n        for i in range(n - 1 - p):\n            if nums[i] > nums[i + 1]:\n                nums[i], nums[i + 1] = nums[i + 1], nums[i]\n                swaps += 1\n                swapped = True\n        if not swapped:\n            break\n    return nums, swaps`,
          explain: `<p>Each swap fixes exactly one pair that was out of order, so the swap count measures how "unsorted" the list was. A sorted list needs 0 swaps; a reversed list of n items needs the most: n × (n - 1) / 2.</p>`,
          tests: `
def inversions(t):
    return sum(1 for i in range(len(t)) for j in range(i + 1, len(t)) if t[i] > t[j])
for t in [[3, 1, 2], [1, 2, 3], [], [5], [4, 3, 2, 1], [2, 2, 1], [5, 1, 4, 2, 8]]:
    got = bubble_sort(list(t))
    assert isinstance(got, tuple) and len(got) == 2, "Return a tuple: (sorted_list, swaps). Got " + repr(got)
    assert got[0] == sorted(t), "For " + str(t) + " the list should be " + str(sorted(t)) + " but was " + repr(got[0])
    assert got[1] == inversions(t), "For " + str(t) + " there should be " + str(inversions(t)) + " swaps but you counted " + repr(got[1])
assert "sorted(" not in _src and ".sort(" not in _src, "Write bubble sort yourself, without sorted() or .sort()."
`,
        },
      ],
      recap: ["Selection sort: repeatedly pick the smallest remaining item and move it into place.", "Bubble sort: repeatedly swap out-of-order neighbours; the biggest bubbles to the end each pass.", "Swap with <code>a, b = b, a</code>. In real code, just use <code>sorted()</code>."],
    },

    {
      id: "m09-l5",
      title: "Efficiency and Big-O",
      minutes: 14,
      intro: "Two programs can give the same answer, but one takes a second and the other takes a year.",
      body: [
        { t: "text", html: `<p>When programmers say an algorithm is "fast" or "slow", they mean: <b>how does the number of steps grow as the input gets bigger?</b> This is described with <b>Big-O notation</b>. Don't worry, it's just a short way of saying how the work grows.</p>` },
        { t: "table", head: ["Big-O", "Name", "Example", "Steps for n = 1,000"], rows: [
          ["O(1)", "constant", "Get <code>items[0]</code>, look up a dict key", "1"],
          ["O(log n)", "logarithmic", "Binary search", "about 10"],
          ["O(n)", "linear", "One loop over the list (linear search, sum)", "1,000"],
          ["O(n log n)", "\"n log n\"", "Python's <code>sorted()</code>", "about 10,000"],
          ["O(n²)", "quadratic", "A loop inside a loop (bubble sort)", "1,000,000"],
        ]},
        { t: "analogy", html: `Handing out invitations at a party of n guests. Giving one to the host: O(1), always one step. Handing one to every guest: O(n). Introducing every guest to every other guest: O(n²): with 10 guests that's about 100 introductions, but with 1,000 guests it's a million. The party never ends!` },
        { t: "text", html: `<p>Let's count steps for real. Both functions check if a list has any duplicates:</p>` },
        { t: "code", code: `def has_dupes_slow(items):
    steps = 0
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            steps += 1
            if items[i] == items[j]:
                return True, steps
    return False, steps

def has_dupes_fast(items):
    steps = 0
    seen = set()
    for x in items:
        steps += 1
        if x in seen:           # checking a set is O(1)
            return True, steps
        seen.add(x)
    return False, steps

data = list(range(2000))
print("slow:", has_dupes_slow(data))
print("fast:", has_dupes_fast(data))`, run: true },
        { t: "text", html: `<p>Same answer, but the slow version did almost <b>2 million</b> comparisons while the fast one did <b>2,000</b>. The trick was using a <b>set</b>, which can answer "have I seen this?" instantly instead of scanning a list.</p>` },
        { t: "steps", title: "Quick rules for estimating Big-O", items: [
          "One loop over the input: O(n).",
          "A loop inside a loop over the same input: O(n²).",
          "Halving the problem each step: O(log n).",
          "Ignore constants: two separate loops in a row is still O(n), not O(2n).",
          "<code>x in list</code> is O(n) (it scans). <code>x in set</code> and <code>x in dict</code> are O(1).",
        ]},
        { t: "warn", html: `A hidden loop is still a loop! <code>if x in my_list</code> inside a for loop, or <code>my_list.count(x)</code> inside a loop, makes your code O(n²) even though you only wrote one <code>for</code>.` },
        { t: "predict", code: `count = 0
n = 8
for i in range(n):
    for j in range(n):
        count += 1
print(count)
c2 = 0
while n > 1:
    n = n // 2
    c2 += 1
print(c2)`, answer: "64\n3", explain: "Nested loops: 8 × 8 = 64, that's n². Halving 8 → 4 → 2 → 1 takes 3 steps, that's log n." },
        { t: "quiz", q: "A function loops over a list once, and inside the loop does <code>if item in other_list</code>. Both lists have n items. What's its Big-O?", options: ["O(1)", "O(n)", "O(n²)", "O(log n)"], answer: 2, explain: "'in' on a list scans it: that's a hidden O(n) inside an O(n) loop, giving O(n²). Turn other_list into a set first to make it O(n)." },
      ],
      simpler: `<p>Big-O is just "how much more work when the input doubles?"</p>
<ul><li>O(1): same work. Doubling changes nothing.</li><li>O(n): double the work.</li><li>O(n²): four times the work!</li><li>O(log n): just one extra step.</li></ul><p>Loops inside loops are the usual culprit for slow code. Sets and dicts are the usual cure.</p>`,
      exercises: [
        {
          id: "m09-l5-e1",
          title: "Common items, fast",
          prompt: `<p>Write <code>common(a, b)</code> that returns a <b>sorted</b> list of the values that appear in both lists (each value once). It must be fast: the checker uses lists of 50,000 items, so a nested loop or <code>x in list</code> inside a loop will be too slow.</p><p><code>common([1, 2, 3, 2], [2, 3, 4])</code> returns <code>[2, 3]</code>.</p>`,
          starter: `def common(a, b):\n    result = []\n    for x in a:\n        if x in b and x not in result:\n            result.append(x)\n    return sorted(result)\n`,
          hints: ["The starter works but is O(n²): <code>x in b</code> scans the whole list each time.", "Turn b into a set first: <code>b_set = set(b)</code>. Checking a set is instant.", "Even simpler: sets have an intersection operator: <code>set(a) & set(b)</code>"],
          solution: `def common(a, b):\n    return sorted(set(a) & set(b))`,
          explain: `<p>Building each set is O(n), the intersection <code>&</code> is O(n), and sorting is O(n log n). Far better than O(n²): for 50,000 items, that's the difference between thousands of steps and billions.</p>`,
          tests: `
assert common([1, 2, 3, 2], [2, 3, 4]) == [2, 3], "common([1, 2, 3, 2], [2, 3, 4]) should be [2, 3] but was " + repr(common([1, 2, 3, 2], [2, 3, 4]))
assert common([], [1]) == [], "common([], [1]) should be []"
assert common([5, 1], [1, 5, 5]) == [1, 5], "Each value should appear once, sorted."
import time
a = list(range(0, 100000, 2))
b = list(range(0, 150000, 3))
t = time.time()
got = common(a, b)
took = time.time() - t
assert got == list(range(0, 100000, 6)), "Wrong answer on the big lists."
assert took < 1.0, "Correct, but too slow on 50,000 items (" + str(round(took, 1)) + "s). Use a set so membership checks are instant."
`,
        },
        {
          id: "m09-l5-e2",
          title: "Name the Big-O",
          prompt: `<p>For each function below, decide its Big-O and set the variables to one of these strings: <code>"O(1)"</code>, <code>"O(log n)"</code>, <code>"O(n)"</code>, <code>"O(n^2)"</code>.</p><pre>def a(nums):
    return nums[-1]

def b(nums):
    total = 0
    for x in nums:
        total += x
    for x in nums:
        total -= 1
    return total

def c(nums):
    pairs = 0
    for x in nums:
        for y in nums:
            if x + y == 10:
                pairs += 1
    return pairs

def d(n):
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1
    return steps</pre>`,
          starter: `answer_a = ""\nanswer_b = ""\nanswer_c = ""\nanswer_d = ""\n`,
          hints: ["a: getting one item by position doesn't depend on the list size.", "b: two loops one after another, not nested. Constants don't count.", "c: a loop inside a loop. d: n halves each time."],
          solution: `answer_a = "O(1)"\nanswer_b = "O(n)"\nanswer_c = "O(n^2)"\nanswer_d = "O(log n)"`,
          explain: `<p>a is O(1): one step whatever the size. b is O(n): 2n steps, but we drop the constant 2. c is O(n²): for every x, a full loop over y. d is O(log n): halving.</p>`,
          tests: `
norm = lambda s: str(s).replace(" ", "").replace("²", "^2").replace("**", "^").lower()
assert norm(answer_a) == "o(1)", "answer_a isn't right. Does nums[-1] take longer on a bigger list?"
assert norm(answer_b) == "o(n)", "answer_b isn't right. Two loops one after the other: do they multiply or add?"
assert norm(answer_c) == "o(n^2)", "answer_c isn't right. Look at how the loops are arranged."
assert norm(answer_d) == "o(logn)", "answer_d isn't right. What happens to n each step?"
`,
        },
      ],
      recap: ["Big-O describes how work grows with input size.", "O(1) < O(log n) < O(n) < O(n log n) < O(n²).", "Nested loops are often O(n²); sets and dicts give O(1) lookups.", "Watch for hidden loops like <code>x in list</code>."],
    },

    {
      id: "m09-l6",
      title: "Classic patterns: two pointers, sliding window, frequency map",
      minutes: 15,
      intro: "Three reusable tricks that solve a huge number of problems, including interview questions.",
      body: [
        { t: "text", html: `<p>Experienced programmers recognise <b>patterns</b>. When a new problem looks like one they've seen, they reach for a trick that worked before. Here are three of the most useful.</p>
<h3>1. Frequency map</h3><p>Count how often each thing appears, using a dictionary. Whenever a problem says "how many", "most common", "duplicates" or "same letters", think frequency map.</p>` },
        { t: "code", code: `def freq(items):
    counts = {}
    for x in items:
        counts[x] = counts.get(x, 0) + 1
    return counts

def is_anagram(a, b):
    return freq(a) == freq(b)

print(freq("banana"))
print(is_anagram("listen", "silent"))
print(is_anagram("hello", "world"))`, run: true },
        { t: "text", html: `<h3>2. Two pointers</h3><p>Use two positions in a list that move towards each other (or in the same direction). It often turns an O(n²) problem into O(n).</p>` },
        { t: "code", code: `def is_palindrome(s):
    left = 0
    right = len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("racecar"), is_palindrome("python"))`, run: true },
        { t: "text", html: `<p>A famous use: in a <b>sorted</b> list, find two numbers that add up to a target. Start one pointer at each end. If the sum is too small, move the left one right (to a bigger number). If too big, move the right one left.</p>` },
        { t: "code", code: `def pair_sum(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        s = nums[left] + nums[right]
        if s == target:
            return (nums[left], nums[right])
        elif s < target:
            left += 1
        else:
            right -= 1
    return None

print(pair_sum([1, 3, 4, 6, 8, 11], 10))`, run: true },
        { t: "table", head: ["left → value", "right → value", "sum", "move"], rows: [
          ["0 → 1", "5 → 11", "12", "too big: right left"],
          ["0 → 1", "4 → 8", "9", "too small: left right"],
          ["1 → 3", "4 → 8", "11", "too big: right left"],
          ["1 → 3", "3 → 6", "9", "too small: left right"],
          ["2 → 4", "3 → 6", "10", "found (4, 6)!"],
        ]},
        { t: "text", html: `<h3>3. Sliding window</h3><p>For problems about a run of <b>consecutive</b> items ("best 3 days in a row"), keep a "window" and slide it along. Instead of re-adding everything, add the item that enters and subtract the one that leaves.</p>` },
        { t: "code", code: `def best_window(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window = window + nums[i] - nums[i - k]   # slide by one
        best = max(best, window)
    return best

sales = [2, 1, 5, 1, 3, 2]
print(best_window(sales, 3))`, run: true },
        { t: "analogy", html: `The sliding window is like a train window passing fence posts: you always see exactly 3 posts. As the train moves, one new post appears on the right and one disappears on the left. You don't need to re-count all three, just update for the one that came and the one that went.` },
        { t: "predict", code: `nums = [4, 2, 1, 7, 8, 1]
k = 2
window = nums[0] + nums[1]
best = window
for i in range(k, len(nums)):
    window = window + nums[i] - nums[i - k]
    best = max(best, window)
print(best)`, answer: "15", explain: "The windows of 2 are 4+2=6, 2+1=3, 1+7=8, 7+8=15, 8+1=9. The best is 15." },
        { t: "tip", html: `When you meet a new problem, ask: "Is it about counting? (frequency map) Is the data sorted, or do I compare both ends? (two pointers) Is it about consecutive items? (sliding window)".` },
        { t: "quiz", q: "\"Find the first character in a word that appears only once.\" Which pattern fits best?", options: ["Sliding window", "Frequency map", "Binary search", "Two pointers"], answer: 1, explain: "Count every character with a frequency map, then loop through the word again and return the first with a count of 1." },
      ],
      simpler: `<p>Three tricks to keep in your back pocket:</p>
<ul><li><b>Frequency map</b>: a dictionary tally chart. Great for "how many of each".</li>
<li><b>Two pointers</b>: one finger at each end of the list, walking towards each other.</li>
<li><b>Sliding window</b>: a fixed-size frame you slide along, updating as one item enters and one leaves.</li></ul>`,
      exercises: [
        {
          id: "m09-l6-e1",
          title: "First unique character",
          prompt: `<p>Write <code>first_unique(s)</code> that returns the first character that appears <b>exactly once</b> in the string, or <code>None</code> if there isn't one.</p><ul><li><code>"swiss"</code> gives <code>"w"</code></li><li><code>"aabb"</code> gives <code>None</code></li></ul>`,
          starter: `def first_unique(s):\n    pass\n`,
          hints: ["First pass: build a frequency map of every character.", "Second pass: loop over s again in order and return the first character whose count is 1.", "After the second loop, <code>return None</code>."],
          solution: `def first_unique(s):\n    counts = {}\n    for c in s:\n        counts[c] = counts.get(c, 0) + 1\n    for c in s:\n        if counts[c] == 1:\n            return c\n    return None`,
          explain: `<p>Two separate passes, so it's O(n). The second pass goes over the original string (not the dict) so we find the <i>first</i> unique one in the original order.</p>`,
          tests: `
for s, want in [("swiss", "w"), ("aabb", None), ("", None), ("z", "z"), ("loveleetcode", "v"), ("abcabcd", "d")]:
    got = first_unique(s)
    assert got == want, "first_unique(" + repr(s) + ") should be " + repr(want) + " but was " + repr(got)
`,
        },
        {
          id: "m09-l6-e2",
          title: "Two pointers: pair sum",
          prompt: `<p>Write <code>has_pair(nums, target)</code>: <code>nums</code> is <b>sorted</b>. Return <code>True</code> if any two <b>different</b> items add up to target, otherwise <code>False</code>. Use two pointers, so it stays O(n); the checker uses a list of 200,000 items.</p>`,
          starter: `def has_pair(nums, target):\n    pass\n`,
          hints: ["<code>left = 0</code>, <code>right = len(nums) - 1</code>, loop <code>while left < right</code>.", "If the sum is too small, <code>left += 1</code>; if too big, <code>right -= 1</code>.", "Return True when you find it, and False after the loop."],
          solution: `def has_pair(nums, target):\n    left, right = 0, len(nums) - 1\n    while left < right:\n        s = nums[left] + nums[right]\n        if s == target:\n            return True\n        elif s < target:\n            left += 1\n        else:\n            right -= 1\n    return False`,
          explain: `<p>Because the list is sorted, moving the left pointer always makes the sum bigger and moving the right one makes it smaller. Each step rules out one number for good, so at most n steps.</p>`,
          tests: `
for nums, t, want in [([1, 3, 4, 6, 8, 11], 10, True), ([1, 2, 3], 7, False), ([], 0, False), ([5], 10, False), ([5, 5], 10, True), ([-3, 0, 2, 9], -1, True)]:
    got = has_pair(list(nums), t)
    assert got is want, "has_pair(" + str(nums) + ", " + str(t) + ") should be " + str(want) + " but was " + repr(got)
import time
big = list(range(200000))
t0 = time.time()
assert has_pair(big, 399997) is True and has_pair(big, 400000) is False, "Wrong answer on the big list."
assert time.time() - t0 < 1.5, "Correct, but too slow on a big list. Use two pointers instead of nested loops."
`,
        },
        {
          id: "m09-l6-e3",
          title: "Sliding window: best average",
          prompt: `<p>Write <code>best_average(nums, k)</code> that returns the highest <b>average</b> of any <code>k</code> consecutive numbers, rounded to 2 decimal places. Use a sliding window so each new window is updated in one step.</p><p><code>best_average([1, 12, -5, -6, 50, 3], 4)</code> returns <code>12.75</code> (from 12, -5, -6, 50).</p>`,
          starter: `def best_average(nums, k):\n    pass\n`,
          hints: ["Start with the sum of the first k numbers: <code>window = sum(nums[:k])</code>", "Slide: <code>window = window + nums[i] - nums[i - k]</code> for i from k to the end, tracking the best sum.", "At the end, <code>return round(best / k, 2)</code>"],
          solution: `def best_average(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window = window + nums[i] - nums[i - k]\n        best = max(best, window)\n    return round(best / k, 2)`,
          explain: `<p>The best average is just the best sum divided by k, so we track sums and divide once at the end. Each slide costs one addition and one subtraction, so the whole thing is O(n).</p>`,
          tests: `
for nums, k, want in [([1, 12, -5, -6, 50, 3], 4, 12.75), ([5], 1, 5.0), ([1, 2, 3, 4], 2, 3.5), ([-1, -2, -3], 2, -1.5), ([3, 3, 3], 3, 3.0)]:
    got = best_average(list(nums), k)
    assert got == want, "best_average(" + str(nums) + ", " + str(k) + ") should be " + str(want) + " but was " + repr(got)
import time
big = list(range(300000))
t0 = time.time()
assert best_average(big, 1000) == 299499.5, "Wrong answer on a big list."
assert time.time() - t0 < 1.5, "Correct but slow. Update the window sum instead of re-adding k numbers each time."
`,
        },
      ],
      recap: ["Frequency map: count with a dict. For \"how many\", duplicates, anagrams.", "Two pointers: move from both ends, especially on sorted data.", "Sliding window: for consecutive runs; add what enters, subtract what leaves."],
    },
  ],
});

// ── Enrichment: deeper explanations, real-life notes, common mistakes, line-by-line walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m09");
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

  enrich("m09-l1", {
    early: [{ t: "text", html: `<h3>Why a method helps</h3><p>When a problem feels big, our brain tries to hold the whole thing at once, and that's when we freeze. A method breaks the job into small questions you can answer one at a time: <i>What goes in? What comes out? What would I do by hand?</i></p><p>Here's the secret most beginners never hear: experienced programmers don't magically "see" the code. They solve a tiny example with pen and paper first, then notice the steps their hand took. Those steps become the code. So if you can solve it by hand, you can code it. You just translate one step at a time.</p><p>Try it with "find the smallest number in [7, 3, 9, 2]". By hand you'd look at 7 and remember it, see 3 (smaller, so remember 3 instead), see 9 (not smaller), see 2 (smaller, remember 2). That "remember the best so far" is the whole algorithm.</p>` }],
    late: [
      { t: "fun", html: `Google engineers write a short design doc before coding anything big: the problem, examples, the plan, the edge cases. That's exactly this method, just with a fancier name. Interviewers at big companies also say they care more about your plan than your final code.` },
      { t: "mistake", html: `<p>Jumping straight into code and forgetting the edge cases. For example:</p><pre>def smallest(nums):\n    low = 0\n    for n in nums:\n        if n &lt; low:\n            low = n\n    return low</pre><p>Starting <code>low</code> at 0 looks fine, until every number is positive: <code>smallest([5, 8])</code> returns 0, which isn't even in the list! Fix: start with the first real item, <code>low = nums[0]</code>. Writing down an example like [5, 8] <i>before</i> coding would have caught it.</p>` },
    ],
    simpler: `<p>Think of it like cooking a new recipe: first read it, then picture a tiny portion, then follow the steps one by one, then taste it. Coding is the same: understand, tiny example, steps, test.</p>`,
  });
  walk("m09-l1-e1", `<p><b>Line by line:</b></p><ul><li><code>low = nums[0]</code>: start with a real item as "smallest so far".</li><li><code>for n in nums:</code> visit every number once.</li><li><code>if n &lt; low:</code> found something smaller? Then <code>low = n</code> remembers it.</li><li><code>return low</code> after the loop, when every number has been compared.</li></ul>`);
  walk("m09-l1-e2", `<p><b>Line by line:</b></p><ul><li><code>set(nums)</code> removes duplicates, so [5, 5, 3] becomes {5, 3}. Without this, the "second largest" of [5, 5] would wrongly be 5.</li><li>If fewer than 2 different values exist, there is no second largest, so return <code>None</code>.</li><li><code>sorted(unique)[-2]</code>: sort small to big, then take the second from the end.</li></ul>`);

  enrich("m09-l2", {
    early: [{ t: "text", html: `<h3>Why trace by hand?</h3><p>Reading code is not the same as understanding it. Your eyes skim; the computer doesn't. Tracing forces you to slow down to the computer's speed: one line, one change, written down.</p><p>The trick is a little table. Each column is a variable, and each row is a moment in time. Every time a line changes a variable, you write its new value in a new row. When there's a condition, you write down whether it's True or False and follow only that path.</p><p>Let's trace <code>x = 2</code>, <code>y = 10</code>, and a loop that adds 2 to x and takes 1 from y while y &gt; x. Before the first round: is 10 &gt; 2? True, so x becomes 4 and y becomes 9. Is 9 &gt; 4? True: x is 6, y is 8. Is 8 &gt; 6? True: x is 8, y is 7. Is 7 &gt; 8? False, so we stop. Final answer: x = 8, y = 7. Notice we checked the condition <i>before</i> each round. That's exactly what a while loop does.</p>` }],
    late: [
      { t: "fun", html: `Professional debuggers in tools like VS Code and PyCharm are just automatic tracing tables: they pause your program and show every variable's value line by line. Learning to trace on paper means you'll understand those tools instantly.` },
      { t: "mistake", html: `<p>Tracing what you <i>expect</i> instead of what the code says. With <code>for i in range(len(nums) - 1)</code> on a list of 5 items, people often write i = 0..4, but <code>range(4)</code> gives 0, 1, 2, 3. Always compute the range exactly, and write each value in the table. Off-by-one bugs hide right there.</p>` },
    ],
    simpler: `<p>Pretend you're the computer and you have a tiny notebook. Every time a variable changes, cross out the old number and write the new one. That's all tracing is.</p>`,
  });
  walk("m09-l2-e1", `<p><b>The trace:</b> start x = 2, y = 10. Round 1: 10 &gt; 2, so x = 4, y = 9. Round 2: 9 &gt; 4, so x = 6, y = 8. Round 3: 8 &gt; 6, so x = 8, y = 7. Check again: 7 &gt; 8 is False, so the loop ends. That's why the answer is <code>final_x = 8</code> and <code>final_y = 7</code>.</p>`);
  walk("m09-l2-e2", `<p><b>Line by line:</b> <code>range(len(nums) - 1)</code> stops one early so that <code>nums[i + 1]</code> always exists. Each time the next number is bigger than the current one, that's a "rise", so <code>count += 1</code>. For [1, 3, 2, 5, 6] the rises are 1→3, 2→5, 5→6: three.</p>`);

  enrich("m09-l3", {
    early: [{ t: "text", html: `<h3>Two ways to look for something</h3><p><b>Linear search</b> is what you do with a messy drawer: check item 1, item 2, item 3... until you find it. It works on anything, but in the worst case you look at every item.</p><p><b>Binary search</b> only works when things are <i>sorted</i>, but it's dramatically faster. You look at the middle. If the target is bigger, you throw away the whole left half; if smaller, the whole right half. Each look cuts the problem in half.</p><p>How much faster? For 1,000 sorted items, linear search may need 1,000 looks, while binary search needs at most about 10, because 1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1. For a million items it's about 20 looks instead of a million. That's the power of halving.</p><p>The careful part is the boundaries: <code>low</code> and <code>high</code> mark the part of the list that could still contain the target. After checking <code>mid</code>, you move <code>low</code> to <code>mid + 1</code> or <code>high</code> to <code>mid - 1</code>, because mid itself has been checked.</p>` }],
    late: [
      { t: "fun", html: `Git, the tool every software team uses, has a command called <code>git bisect</code> that uses binary search to find which of hundreds of changes introduced a bug. Databases use the same halving idea (in B-trees) to find one row among billions in milliseconds.` },
      { t: "mistake", html: `<p>Writing <code>low = mid</code> instead of <code>low = mid + 1</code>. When low and high are next to each other, mid keeps landing on low, so nothing changes and the loop runs forever. Always move past mid, since you've already checked it.</p>` },
    ],
  });
  walk("m09-l3-e1", `<p><b>Line by line:</b> start with an empty list <code>positions</code>. Loop over every index <code>i</code> (not the item), because we need the <i>position</i>. When <code>items[i] == target</code>, save that position with <code>append</code>. If the target never appears, the empty list is returned, which is exactly right.</p>`);
  walk("m09-l3-e2", `<p><b>Line by line:</b> <code>low</code> and <code>high</code> start at the two ends. <code>while low &lt;= high</code> means "there's still something to search". <code>mid = (low + high) // 2</code> picks the middle. If it's the target, return its position. If it's too small, everything to its left is also too small, so <code>low = mid + 1</code>. Otherwise <code>high = mid - 1</code>. If the loop ends, the target isn't there: return -1.</p>`);

  enrich("m09-l4", {
    early: [{ t: "text", html: `<h3>Two ways to sort a hand of cards</h3><p><b>Selection sort</b>: find the smallest card, put it first. Find the smallest of the rest, put it second. Repeat. Each round "selects" one card and locks it into place.</p><p><b>Bubble sort</b>: walk along the row comparing neighbours, and swap any pair that's in the wrong order. After one full walk, the biggest card has "bubbled" to the end. Repeat until a walk needs no swaps.</p><p>Both are slow for huge lists (they compare roughly every pair, about n×n steps), and in real code you'll use <code>sorted()</code>. But writing them teaches the most important skill in algorithms: nested loops, swapping values, and keeping track of which part is finished. In Python, a swap is one beautiful line: <code>a, b = b, a</code>.</p>` }],
    late: [
      { t: "fun", html: `Python's built-in <code>sorted()</code> uses an algorithm called Timsort, invented by Tim Peters in 2002 for Python. It was so good that Java and Android adopted it too. It's very fast on data that's already partly sorted, which real data often is.` },
      { t: "mistake", html: `<p>Swapping in two lines without a temporary variable:</p><pre>nums[i] = nums[j]\nnums[j] = nums[i]</pre><p>After the first line, the old <code>nums[i]</code> is gone, so both become the same value. Use Python's swap instead: <code>nums[i], nums[j] = nums[j], nums[i]</code>.</p>` },
    ],
  });
  walk("m09-l4-e1", `<p><b>Line by line:</b> <code>nums = list(nums)</code> makes a copy so we don't change the caller's list. For each position <code>i</code>, assume it holds the smallest, then the inner loop scans everything after it and remembers the position of anything smaller. Finally one swap moves that smallest item into position <code>i</code>.</p>`);
  walk("m09-l4-e2", `<p><b>Line by line:</b> the outer loop is one "walk" along the list. The inner loop compares neighbours and stops <code>p</code> places early, because the last <code>p</code> items are already in place. Every swap adds 1 to <code>swaps</code>. If a whole walk made no swaps, the list is sorted, so <code>break</code> early.</p>`);

  enrich("m09-l5", {
    early: [{ t: "text", html: `<h3>What Big-O really measures</h3><p>Big-O isn't about seconds; computers differ. It's about <b>how the work grows</b> when the input grows. Ask: "If my list became 10 times longer, how much more work would this do?"</p><ul><li><b>O(1)</b>: the same work no matter what, like grabbing <code>nums[-1]</code>.</li><li><b>O(log n)</b>: the input is halved each step, like binary search. 10× more data adds only a few steps.</li><li><b>O(n)</b>: one pass over the data. 10× more data, 10× more work. Two separate passes are still O(n), because we drop constant factors.</li><li><b>O(n²)</b>: a loop inside a loop over the same data. 10× more data, 100× more work. This is the one that makes programs freeze on big inputs.</li></ul><p>The quick rule: count how many times the busiest line runs. One loop over n items: n. A loop inside a loop: n × n. Halving: log n.</p>` }],
    late: [
      { t: "fun", html: `When Instagram checks whether a username is taken, it can't loop through a billion usernames (O(n)). It uses hash-based lookups, the same idea as Python's <code>set</code> and <code>dict</code>, which are O(1) on average. That's why sign-up feels instant.` },
      { t: "mistake", html: `<p>Using <code>in</code> on a list inside a loop and thinking it's fast:</p><pre>for x in a:\n    if x in b:   # b is a list\n        ...</pre><p><code>x in b</code> secretly loops over all of <code>b</code>, so this is O(n²). Convert first: <code>b_set = set(b)</code>, then <code>x in b_set</code> is O(1), making the whole thing O(n).</p>` },
    ],
    simpler: `<p>Imagine looking for a friend at a party. Shouting their name once is O(1). Checking every person is O(n). Asking every person about every other person is O(n²): that's why it gets so slow so fast.</p>`,
  });
  walk("m09-l5-e1", `<p><b>Line by line:</b> <code>set(a)</code> and <code>set(b)</code> each take one pass (O(n)). The <code>&amp;</code> operator keeps only the items found in both, using fast set lookups. <code>sorted(...)</code> turns the result into a neatly ordered list, so the answer is predictable. The whole thing is O(n log n) at worst, far better than comparing every pair.</p>`);
  walk("m09-l5-e2", `<p><b>Why each answer:</b> <code>a</code> grabs the last item directly: O(1). <code>b</code> has two loops one after the other, not nested: n + n, still O(n). <code>c</code> has a loop inside a loop over the same list: n × n = O(n^2). <code>d</code> halves n every step, so it runs about log n times: O(log n).</p>`);

  enrich("m09-l6", {
    early: [{ t: "text", html: `<h3>Patterns are shortcuts for your brain</h3><p>After solving a few hundred problems, programmers notice the same shapes coming back. Learn the shape once and you can use it everywhere:</p><ul><li><b>Frequency map</b>: "how many times does each thing appear?" Count with a dictionary in one pass, then use the counts.</li><li><b>Two pointers</b>: on a <i>sorted</i> list, put one finger at each end and move them towards each other depending on what you find.</li><li><b>Sliding window</b>: for "best stretch of k items in a row", keep a running total; when the window slides one step right, add the new item and subtract the one that fell off.</li></ul><p>The sliding window is a lovely example of avoiding repeated work. Recomputing <code>sum(nums[i:i+k])</code> for every position redoes almost the same addition again and again. Updating the total with one add and one subtract does the same job in one pass.</p>` }],
    late: [
      { t: "fun", html: `Spotify's "most played this week" lists are frequency maps at heart: count plays per song, then sort by count. Network monitoring tools use sliding windows to spot traffic spikes in the last 60 seconds without re-adding every packet each second.` },
      { t: "mistake", html: `<p>Using two pointers on an <b>unsorted</b> list. The trick "sum too small, move the left pointer right" only works because moving right gives a bigger number. On [5, 1, 4] that promise is broken and you'll miss pairs. Sort first, or use a set instead.</p>` },
    ],
    simpler: `<p>Patterns are like dance moves. Once you know the step, you can use it in any song. Counting with a dictionary, two fingers walking towards each other, and a window sliding along: three moves that solve a huge number of problems.</p>`,
  });
  walk("m09-l6-e1", `<p><b>Line by line:</b> the first loop builds a dictionary of counts: <code>counts.get(c, 0) + 1</code> means "the old count, or 0 if new, plus one". The second loop walks the string again <i>in order</i> and returns the first character whose count is exactly 1. If none is found, return <code>None</code>.</p>`);
  walk("m09-l6-e2", `<p><b>Line by line:</b> <code>left</code> starts at the smallest number and <code>right</code> at the biggest. If their sum is the target, we're done. If it's too small, the only way to grow the sum is to move <code>left</code> right. If it's too big, move <code>right</code> left. When the pointers meet, every useful pair has been tried.</p>`);
  walk("m09-l6-e3", `<p><b>Line by line:</b> <code>window = sum(nums[:k])</code> adds up the first k items. Then for each new position, add the item entering on the right (<code>nums[i]</code>) and subtract the one leaving on the left (<code>nums[i - k]</code>). Keep the biggest total in <code>best</code>, and at the end divide by k and round to 2 decimals.</p>`);
})();
