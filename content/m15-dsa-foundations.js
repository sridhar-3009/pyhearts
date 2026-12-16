COURSE.add({
  id: "m15",
  title: "DSA Foundations",
  tagline: "Data structures, algorithms and the pattern thinking that cracks problems you've never seen.",
  lessons: [
    // ───────────────────────────────────────────── L1
    {
      id: "m15-l1",
      title: "The pattern mindset",
      minutes: 20,
      intro: "Most coding problems are disguised versions of about a dozen patterns. Learn to spot the disguise.",
      body: [
        { t: "text", html: `<p><b>DSA</b> stands for <b>Data Structures and Algorithms</b>.</p>
<ul><li>A <b>data structure</b> is a way of organising data so the operations you need are fast: a list, a dictionary, a set, a stack, a queue, a heap, a tree, a graph.</li>
<li>An <b>algorithm</b> is a step-by-step method for solving a problem: searching, sorting, finding a shortest path.</li></ul>
<p>Here's the secret that makes DSA learnable: you don't need to invent a new idea for every problem. Almost every problem you'll meet in interviews and real work is a variation of roughly a dozen <b>patterns</b>. Good programmers don't memorise thousands of solutions; they recognise which pattern a problem belongs to, then adapt the template.</p>` },
        { t: "analogy", html: `A doctor doesn't learn a separate cure for every patient. They learn to read <b>symptoms</b>: fever plus cough points to one thing, a rash plus itching to another. In DSA the "symptoms" are words in the problem: <i>sorted</i>, <i>contiguous</i>, <i>top k</i>, <i>all combinations</i>, <i>shortest path</i>. Each one points to a pattern.` },
        { t: "text", html: `<h3>The pattern map</h3><p>Keep coming back to this table. By the end of the DSA modules you'll know every row in depth.</p>` },
        { t: "table", head: ["If the problem says…", "Think of this pattern", "Classic example", "Usual speed"], rows: [
          ["Sorted array, find a pair / triple", "<b>Two pointers</b>", "Pair with target sum", "O(n)"],
          ["Contiguous subarray or substring, longest / shortest / max", "<b>Sliding window</b>", "Longest substring without repeats", "O(n)"],
          ["\"Have I seen this before?\", count, group, find the complement", "<b>Hash map / set</b>", "Two-sum, group anagrams", "O(n)"],
          ["Many range-sum questions, \"subarray sums to k\"", "<b>Prefix sums</b>", "Range sum query", "O(n) build, O(1) query"],
          ["Sorted data, or \"minimum value that still works\"", "<b>Binary search</b> (also on the answer)", "Search insert position", "O(log n)"],
          ["\"Next greater / smaller element\", matching brackets", "<b>Stack / monotonic stack</b>", "Daily temperatures", "O(n)"],
          ["\"Top k\", \"k-th largest\", always need the current min/max", "<b>Heap</b>", "K largest elements", "O(n log k)"],
          ["\"All combinations / permutations / subsets\"", "<b>Backtracking</b>", "Generate subsets", "O(2ⁿ) or O(n!)"],
          ["Tree or graph, connected parts, levels", "<b>DFS / BFS</b>", "Number of islands", "O(V + E)"],
          ["Shortest path in an unweighted grid/graph", "<b>BFS</b>", "Shortest path in a maze", "O(V + E)"],
          ["\"Number of ways\", \"min cost\", choices that overlap", "<b>Dynamic programming</b>", "Climbing stairs, coin change", "varies"],
          ["Intervals, meetings, schedules", "<b>Sort + sweep</b> (often greedy)", "Merge intervals", "O(n log n)"],
        ], caption: "Signals → patterns. The words in the problem are your clues." },
        { t: "steps", title: "How to attack a problem you've never seen", items: [
          "<b>Restate it</b> in your own words. What goes in, what comes out?",
          "<b>Make 2-3 tiny examples</b> by hand, including an edge case (empty input, one item, duplicates, negatives).",
          "<b>Write the brute force</b> in words: the simplest thing that is obviously correct, even if slow.",
          "<b>Find the waste.</b> What does the brute force recompute or re-scan? That waste is what a pattern removes.",
          "<b>Match the signals</b> to the pattern map. Pick a template.",
          "<b>Code it, then dry-run it</b> on your tiny examples with a trace table.",
          "<b>State the time and space cost</b>, then test the edge cases.",
        ]},
        { t: "text", html: `<h3>Brute force first, then remove the waste</h3><p>Let's see the whole process on a tiny problem: <i>does a list contain any value twice?</i> The brute force compares every pair. Run it and look at how many comparisons it makes:</p>` },
        { t: "code", code: `nums = [5, 3, 8, 1, 9, 2]
checks = 0
found = False
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        checks += 1
        if nums[i] == nums[j]:
            found = True
print("duplicate?", found, "| comparisons:", checks)`, run: true },
        { t: "text", html: `<p>6 items needed 15 comparisons. With 10,000 items it would need about 50 million. The waste: we keep re-scanning items we've already looked at. The fix is the <b>hash set</b> pattern: remember what you've seen, and checking "have I seen it?" takes one step.</p>` },
        { t: "code", code: `nums = [5, 3, 8, 1, 9, 2]
seen = set()
checks = 0
found = False
for x in nums:
    checks += 1
    if x in seen:
        found = True
        break
    seen.add(x)
print("duplicate?", found, "| steps:", checks)`, run: true },
        { t: "predict", code: `nums = [4, 1, 3]
checks = 0
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        checks += 1
print(checks)`, answer: "3", explain: "Pairs (0,1), (0,2), (1,2). With n items the number of pairs is n×(n−1)/2, so 3×2/2 = 3." },
        { t: "predict", code: `seen = set()
for x in [3, 1, 3, 2, 1]:
    if x in seen:
        print("repeat", x)
    seen.add(x)`, answer: "repeat 3\nrepeat 1", explain: "The second 3 finds 3 already in the set. 2 is new. The second 1 finds 1 already there. The order of the checks matters: check first, then add." },
        { t: "parsons", q: "Put this duplicate-checker in the right order. Watch the indentation: it tells you which block each line belongs to.", lines: [
          "def has_duplicate(nums):",
          "    seen = set()",
          "    for x in nums:",
          "        if x in seen:",
          "            return True",
          "        seen.add(x)",
          "    return False",
          "print(has_duplicate([1, 2, 1]))",
        ], output: "True", explain: "Create the set once before the loop. Inside the loop, <b>check before adding</b>. If you add first, every value would \"already be seen\". <code>return False</code> sits outside the loop, so it only runs after every value has been checked." },
        { t: "quiz", label: "Which pattern?", q: "You get a <b>sorted</b> list of prices and a budget. Find two prices that add up exactly to the budget.", options: ["Backtracking", "Two pointers", "Heap", "Dynamic programming"], answer: 1, explain: "\"Sorted\" + \"pair\" is the classic two-pointers signal: start one pointer at each end and move them towards each other." },
        { t: "quiz", label: "Which pattern?", q: "Find the length of the <b>longest substring</b> of a word that has no repeated letters.", options: ["Sliding window", "Binary search", "BFS", "Prefix sums"], answer: 0, explain: "\"Substring\" means contiguous, and \"longest\" means grow/shrink a range. That's the sliding window." },
        { t: "quiz", label: "Complexity check", q: "A loop goes over n items, and inside it does one <code>x in my_set</code> check. What's the time complexity?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 2, explain: "A set lookup is O(1) on average, done n times: O(n). If <code>my_set</code> were a list, each check would be O(n) and the total O(n²)." },
      ],
      simpler: `<p>Imagine you're looking for your keys. Brute force is checking every room, every drawer, every time. A pattern is a <i>habit</i> that saves effort, like "always put the keys in the bowl by the door". Now finding them takes one look.</p>
<p>DSA patterns are those habits for code. The problem's wording tells you which habit to use: "sorted" → walk from both ends; "longest stretch" → a sliding window; "seen before?" → a set or dictionary.</p>`,
      exercises: [
        {
          id: "m15-l1-e1",
          title: "Has a duplicate?",
          prompt: `<p>Write <code>has_duplicate(nums)</code> that returns <code>True</code> if any value appears at least twice, otherwise <code>False</code>. Use a set so it runs in O(n).</p><pre class="expected">has_duplicate([1, 2, 3, 1])  →  True
has_duplicate([1, 2, 3])     →  False
has_duplicate([])            →  False</pre>`,
          starter: `def has_duplicate(nums):\n    # your code here\n    pass\n`,
          hints: ["Make an empty set before the loop: <code>seen = set()</code>", "For each value: if it's already in <code>seen</code>, return True. Otherwise add it.", "After the loop, return False."],
          solution: `def has_duplicate(nums):\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False`,
          explain: `<p>One pass over the list, with an O(1) set lookup per value: O(n) time and O(n) extra space for the set. (A one-liner also works: <code>len(set(nums)) != len(nums)</code>. It's the same idea, but it can't stop early.)</p>`,
          tests: `
cases = [([1, 2, 3, 1], True), ([1, 2, 3], False), ([], False), ([7], False), ([-1, -1], True), ([0, 5, 9, 0], True), ([2, 4, 6, 8, 10, 4], True)]
for nums, exp in cases:
    got = has_duplicate(list(nums))
    assert got == exp, f"has_duplicate({nums}) should be {exp}, but got {got}"
import time
big = list(range(200000))
t = time.perf_counter()
assert has_duplicate(big) == False, "Wrong answer for 200,000 different numbers"
assert time.perf_counter() - t < 0.5, "Correct, but too slow on a big list. Use a set."
`,
        },
        {
          id: "m15-l1-e2",
          title: "Fix the bug: first repeat",
          prompt: `<p><code>first_repeat(nums)</code> should return the <b>first value that appears for a second time</b> as you read left to right, or <code>None</code> if nothing repeats.</p><pre class="expected">first_repeat([2, 5, 1, 5, 2])  →  5   (5 is the first to show up again)
first_repeat([1, 2, 3])        →  None</pre><p>The code below runs, but it gives the wrong answer. Find the bug and fix it.</p>`,
          starter: `def first_repeat(nums):\n    seen = set()\n    for x in nums:\n        seen.add(x)\n        if x in seen:\n            return x\n    return None\n`,
          hints: ["Try <code>print(first_repeat([1, 2, 3]))</code>. What does it return, and why?", "Look at the order of the two lines inside the loop.", "Check whether you've seen <code>x</code> <b>before</b> adding it."],
          solution: `def first_repeat(nums):\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return x\n        seen.add(x)\n    return None`,
          explain: `<p>Adding <code>x</code> first meant <code>x in seen</code> was always True, so it returned the very first value. The order of two lines changed the meaning completely: <b>check, then record</b>.</p>`,
          tests: `
cases = [([2, 5, 1, 5, 2], 5), ([1, 2, 3], None), ([], None), ([4, 4], 4), ([1, 2, 3, 2, 1], 2), ([9, 8, 7, 9], 9), ([-3, 0, -3], -3)]
for nums, exp in cases:
    got = first_repeat(list(nums))
    assert got == exp, f"first_repeat({nums}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m15-l1-e3",
          title: "Make it fast: pair with a sum",
          prompt: `<p><code>has_pair_sum(nums, target)</code> returns <code>True</code> if two <b>different positions</b> hold values adding up to <code>target</code>. The starter is correct but O(n²): it compares every pair. Rewrite it to run in O(n) using a set.</p><pre class="expected">has_pair_sum([3, 8, 1, 5], 9)  →  True   (8 + 1)
has_pair_sum([3, 8, 1, 5], 20) →  False
has_pair_sum([5], 10)          →  False  (can't use the same 5 twice)</pre><p>The checker tries a list of 13,000 numbers and needs an answer in under 0.3 seconds.</p>`,
          starter: `def has_pair_sum(nums, target):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return True\n    return False\n`,
          hints: ["For each number <code>x</code>, the partner you need is <code>target - x</code>.", "Keep a set of numbers you've already passed. If the partner is in it, you've found a pair.", "Check for the partner <b>before</b> adding <code>x</code>, so a single 5 can't pair with itself for target 10."],
          solution: `def has_pair_sum(nums, target):\n    seen = set()\n    for x in nums:\n        if target - x in seen:\n            return True\n        seen.add(x)\n    return False`,
          explain: `<p>Instead of searching for a partner (O(n) each time), we <i>remember</i> every number in a set and ask "is my partner there?" in O(1). Total: O(n) time, O(n) space. Trading a little memory for a lot of speed is the most common optimisation in DSA.</p>`,
          tests: `
cases = [([3, 8, 1, 5], 9, True), ([3, 8, 1, 5], 20, False), ([5], 10, False), ([5, 5], 10, True), ([], 0, False), ([-2, 7, 4], 2, True), ([0, 0], 0, True), ([1, 2, 3], 6, False)]
for nums, t, exp in cases:
    got = has_pair_sum(list(nums), t)
    assert got == exp, f"has_pair_sum({nums}, {t}) should be {exp}, but got {got}"
import time
big = list(range(0, 26000, 2))
start = time.perf_counter()
r = has_pair_sum(big, 1)
el = time.perf_counter() - start
assert r == False, "Wrong answer on the big test (even numbers can't sum to 1)"
assert el < 0.3, f"Correct, but too slow: {el:.2f} seconds for 13,000 numbers. Avoid comparing every pair; use a set."
`,
        },
      ],
      recap: [
        "DSA = data structures (how data is organised) + algorithms (step-by-step methods).",
        "Problems are mostly disguised patterns: read the signal words and match them to the pattern map.",
        "Always start from a brute force, find the waste, then remove it with a pattern.",
        "A set or dict turns \"search for it\" (O(n)) into \"look it up\" (O(1)).",
      ],
    },

    // ───────────────────────────────────────────── L2
    {
      id: "m15-l2",
      title: "Big-O in depth",
      minutes: 25,
      intro: "How to tell, before running anything, whether your code will take a millisecond or a week.",
      body: [
        { t: "text", html: `<p><b>Big-O</b> describes how the work grows as the input grows. We don't count seconds (those depend on the computer); we count <b>steps</b> as a function of the input size <i>n</i>, and keep only the part that dominates when n is huge.</p>
<ul><li>Drop constants: 3n + 5 steps is <b>O(n)</b>.</li><li>Keep the biggest term: n² + n is <b>O(n²)</b>.</li><li>Different inputs get different letters: a loop over a then a loop over b is <b>O(a + b)</b>; one inside the other is <b>O(a × b)</b>.</li></ul>` },
        { t: "table", head: ["Big-O", "Name", "n = 10", "n = 1,000", "n = 1,000,000", "Typical code"], rows: [
          ["O(1)", "constant", "1", "1", "1", "<code>d[key]</code>, <code>a[i]</code>"],
          ["O(log n)", "logarithmic", "~3", "~10", "~20", "binary search, halving loop"],
          ["O(n)", "linear", "10", "1,000", "1,000,000", "one loop"],
          ["O(n log n)", "linearithmic", "~33", "~10,000", "~20,000,000", "<code>sorted()</code>, merge sort"],
          ["O(n²)", "quadratic", "100", "1,000,000", "10¹² (days!)", "loop inside a loop"],
          ["O(2ⁿ)", "exponential", "1,024", "astronomical", "never finishes", "all subsets"],
        ], caption: "A computer does roughly 10-100 million simple Python steps per second." },
        { t: "analogy", html: `Finding a word in a dictionary book. Reading every page from the start is <b>O(n)</b>. Opening the middle, seeing if your word is before or after, and halving again is <b>O(log n)</b>: a 1,000-page dictionary takes about 10 halvings. Comparing every page with every other page would be <b>O(n²)</b>, and nobody would ever do that with a real book.` },
        { t: "text", html: `<h3>Reading loops like a pro</h3><p>Four shapes cover most code:</p>` },
        { t: "code", code: `n = 8

# 1) One loop: O(n)
steps = 0
for i in range(n):
    steps += 1
print("single loop:", steps)

# 2) Loop inside a loop: O(n^2)
steps = 0
for i in range(n):
    for j in range(n):
        steps += 1
print("nested loops:", steps)

# 3) Halving loop: O(log n)
steps = 0
k = n
while k > 1:
    k //= 2
    steps += 1
print("halving loop:", steps)

# 4) Two loops one after another: O(n + n) = O(n)
steps = 0
for i in range(n):
    steps += 1
for i in range(n):
    steps += 1
print("two separate loops:", steps)`, run: true },
        { t: "tip", html: `A loop where the variable is <b>multiplied or divided</b> each time (<code>k *= 2</code>, <code>k //= 2</code>) is O(log n). A loop where it's <b>added to</b> (<code>k += 1</code>, <code>k += 5</code>) is O(n).` },
        { t: "text", html: `<h3>Hidden loops: what Python's built-ins cost</h3><p>One line of Python can hide a whole loop. These costs are worth memorising:</p>` },
        { t: "table", head: ["Operation", "Cost", "Why"], rows: [
          ["<code>a[i]</code>, <code>a[i] = x</code>, <code>len(a)</code>", "O(1)", "jump straight to the position"],
          ["<code>a.append(x)</code>, <code>a.pop()</code>", "O(1)", "work at the end only"],
          ["<code>a.insert(0, x)</code>, <code>a.pop(0)</code>", "O(n)", "every other item shifts over"],
          ["<code>x in a</code> (list)", "O(n)", "checks items one by one"],
          ["<code>x in s</code>, <code>s.add(x)</code> (set)", "O(1)", "hashing jumps to the right bucket"],
          ["<code>d[k]</code>, <code>d[k] = v</code>, <code>k in d</code>", "O(1)", "hashing again"],
          ["<code>a[i:j]</code>, <code>a.copy()</code>, <code>sum(a)</code>, <code>max(a)</code>", "O(k) / O(n)", "touches every item it copies or reads"],
          ["<code>sorted(a)</code>, <code>a.sort()</code>", "O(n log n)", "the best general sorting is possible"],
        ]},
        { t: "warn", html: `<code>if x in my_list:</code> inside a loop looks like one loop, but it's really two: O(n²). Swapping the list for a set makes it O(n). This one change fixes a huge number of slow programs.` },
        { t: "text", html: `<h3>Space complexity</h3><p>Big-O also measures <b>extra memory</b>. A few variables is O(1) space. Building a new list or set the size of the input is O(n) space. Often you trade one for the other: the set in the duplicate checker costs O(n) space to save O(n²) time.</p>` },
        { t: "predict", code: `n = 16
steps = 0
while n > 1:
    n = n // 2
    steps += 1
print(steps)`, answer: "4", explain: "16 → 8 → 4 → 2 → 1: four halvings. log₂(16) = 4. Doubling n adds just one more step." },
        { t: "predict", code: `count = 0
for i in range(4):
    for j in range(i):
        count += 1
print(count)`, answer: "6", explain: "The inner loop runs 0, 1, 2, 3 times: 0+1+2+3 = 6. In general that's n(n−1)/2, which is still O(n²): the triangle is half the square, and Big-O ignores the half." },
        { t: "predict", code: `count = 0
for i in range(3):
    count += 1
for j in range(5):
    count += 1
print(count)`, answer: "8", explain: "Separate loops add: 3 + 5 = 8. That's O(a + b), not O(a × b)." },
        { t: "parsons", q: "Arrange this function, which counts how many times n can be halved.", lines: [
          "def halvings(n):",
          "    steps = 0",
          "    while n > 1:",
          "        n, steps = n // 2, steps + 1",
          "    return steps",
          "print(halvings(1000))",
        ], output: "9", explain: "1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1 is 9 halvings, about log₂(1000) ≈ 10. The return must be outside the loop, otherwise the function stops after one step." },
        { t: "quiz", label: "Complexity check", q: "What's the time complexity of this?<pre class=\"code\">for x in a:\n    if x in b:      # b is a list\n        print(x)</pre>(a has n items, b has m items)", options: ["O(n)", "O(n + m)", "O(n × m)", "O(log m)"], answer: 2, explain: "<code>x in b</code> on a list scans up to m items, and it happens n times: O(n × m). Turning b into a set first (O(m)) makes each check O(1), giving O(n + m)." },
        { t: "quiz", label: "Complexity check", q: "<code>result.insert(0, x)</code> is called once for each of n items. Total cost?", options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"], answer: 3, explain: "Each insert at the front shifts every existing item: 1 + 2 + … + n ≈ n²/2 shifts. Append to the end and reverse once at the end instead: O(n)." },
        { t: "quiz", label: "Which pattern?", q: "A delivery van must ship packages within D days. Find the <b>smallest daily capacity</b> that makes it possible. (You can test any capacity in O(n).)", options: ["Sliding window", "Binary search on the answer", "Hash map", "Backtracking"], answer: 1, explain: "\"Smallest value that still works\" where bigger always works too: binary search over the possible capacities, testing each guess. That's O(n log(range))." },
      ],
      simpler: `<p>Big-O answers one question: <b>if I give the program 10 times more data, how much longer does it take?</b></p>
<ul><li>O(1): no longer at all.</li><li>O(log n): a tiny bit longer.</li><li>O(n): 10 times longer.</li><li>O(n²): 100 times longer. That's why loops inside loops get slow.</li></ul>
<p>To find it, look at your loops. One loop is n. A loop inside a loop is n×n. A loop that halves is log n.</p>`,
      exercises: [
        {
          id: "m15-l2-e1",
          title: "Count the halvings",
          prompt: `<p>Write <code>halving_steps(n)</code> that returns how many times you can do <code>n = n // 2</code> before n becomes 1 (n is at least 1). This number is ⌊log₂ n⌋.</p><pre class="expected">halving_steps(1)    →  0
halving_steps(8)    →  3
halving_steps(10)   →  3   (10 → 5 → 2 → 1)
halving_steps(1000000) → 19</pre>`,
          starter: `def halving_steps(n):\n    pass\n`,
          hints: ["Start a counter at 0.", "Loop <code>while n > 1:</code>, halving and counting each time.", "Return the counter after the loop."],
          solution: `def halving_steps(n):\n    steps = 0\n    while n > 1:\n        n //= 2\n        steps += 1\n    return steps`,
          explain: `<p>A million only needs 19 halvings. That's why O(log n) algorithms like binary search are so fast: the input can grow enormously while the work barely grows.</p>`,
          tests: `
import math
for n in [1, 2, 3, 4, 7, 8, 10, 1000, 1024, 1000000, 999999999]:
    exp = n.bit_length() - 1
    got = halving_steps(n)
    assert got == exp, f"halving_steps({n}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m15-l2-e2",
          title: "Fix the bug: all pairs",
          prompt: `<p><code>all_pairs(items)</code> should return every pair <code>(a, b)</code> where a comes <b>before</b> b in the list. Each item must not pair with itself.</p><pre class="expected">all_pairs(["x", "y", "z"])  →  [("x", "y"), ("x", "z"), ("y", "z")]</pre><p>The code runs but returns too many pairs. Fix it. (Then think: how many pairs are there for n items? That's why this is O(n²).)</p>`,
          starter: `def all_pairs(items):\n    pairs = []\n    for i in range(len(items)):\n        for j in range(i, len(items)):\n            pairs.append((items[i], items[j]))\n    return pairs\n`,
          hints: ["Run <code>print(all_pairs([\"x\", \"y\"]))</code>. Which pairs shouldn't be there?", "<code>j</code> starts at <code>i</code>, so the item gets paired with itself.", "Start the inner loop at <code>i + 1</code>."],
          solution: `def all_pairs(items):\n    pairs = []\n    for i in range(len(items)):\n        for j in range(i + 1, len(items)):\n            pairs.append((items[i], items[j]))\n    return pairs`,
          explain: `<p>A classic off-by-one: the inner range must start one after <code>i</code>. For n items there are n(n−1)/2 pairs, so any algorithm that lists all pairs is O(n²): the output alone is that big.</p>`,
          tests: `
cases = [(["x", "y", "z"], [("x", "y"), ("x", "z"), ("y", "z")]), ([], []), ([1], []), ([1, 2], [(1, 2)]), ([1, 1], [(1, 1)])]
for items, exp in cases:
    got = all_pairs(list(items))
    assert got == exp, f"all_pairs({items}) should be {exp}, but got {got}"
got = all_pairs(list(range(10)))
assert len(got) == 45, f"10 items should give 45 pairs, but got {len(got)}"
`,
        },
        {
          id: "m15-l2-e3",
          title: "Make it fast: common values",
          prompt: `<p><code>common(a, b)</code> returns a <b>sorted</b> list of the distinct values that appear in both lists. The starter is correct but compares everything with everything: O(n × m). Make it O(n + m) (plus the final sort).</p><pre class="expected">common([4, 1, 2, 2], [2, 4, 4, 9])  →  [2, 4]
common([1, 2], [3])                 →  []</pre><p>The checker uses two lists of 12,000 numbers and needs under 0.3 seconds.</p>`,
          starter: `def common(a, b):\n    result = []\n    for x in a:\n        for y in b:\n            if x == y and x not in result:\n                result.append(x)\n    return sorted(result)\n`,
          hints: ["Sets make \"is it in there?\" an O(1) question.", "<code>set(a) & set(b)</code> gives the values in both.", "Return <code>sorted(...)</code> of that."],
          solution: `def common(a, b):\n    return sorted(set(a) & set(b))`,
          explain: `<p>Building each set is O(n) and O(m). The intersection is O(min(n, m)), and the sort is O(k log k) for the k common values. The brute force did up to n × m = 144 million comparisons; this does about 24 thousand steps.</p>`,
          tests: `
cases = [([4, 1, 2, 2], [2, 4, 4, 9], [2, 4]), ([1, 2], [3], []), ([], [1], []), ([5, 5], [5], [5]), ([-1, 0, 3], [3, -1], [-1, 3])]
for a, b, exp in cases:
    got = common(list(a), list(b))
    assert got == exp, f"common({a}, {b}) should be {exp}, but got {got}"
import time
a = list(range(0, 24000, 2)); b = list(range(1, 24000, 2))
t = time.perf_counter()
r = common(a, b)
el = time.perf_counter() - t
assert r == [], "Wrong answer on the big test: evens and odds share nothing"
assert el < 0.3, f"Correct, but too slow: {el:.2f} s. Use sets instead of a loop inside a loop."
`,
        },
      ],
      recap: [
        "Big-O counts how steps grow with input size; drop constants and smaller terms.",
        "One loop O(n); nested loops O(n²); halving O(log n); sorting O(n log n).",
        "Hidden loops: <code>x in list</code>, <code>insert(0, …)</code>, slicing and <code>sum()</code> all cost O(n).",
        "Space complexity counts extra memory; sets and dicts often trade O(n) space for big time savings.",
      ],
    },

    // ───────────────────────────────────────────── L3
    {
      id: "m15-l3",
      title: "Arrays and strings under the hood",
      minutes: 20,
      intro: "Why some list operations are instant and others are slow, and how to work in place.",
      body: [
        { t: "text", html: `<p>A Python list stores its items in one <b>continuous row of memory slots</b>, numbered 0, 1, 2, … That one fact explains almost every cost:</p>
<ul><li><b>Indexing is O(1).</b> To find slot 500, the computer jumps straight there; it doesn't count from the start.</li>
<li><b>Appending is O(1)</b> (on average). Python keeps spare slots at the end, so usually there's room.</li>
<li><b>Inserting or removing at the front is O(n).</b> Every other item must shift one slot over to make room or close the gap.</li></ul>` },
        { t: "analogy", html: `A row of cinema seats. Finding seat 12 is instant: you walk straight to it. Someone arriving at the end of the row just sits down. But if someone wants seat 1 in a full row, <b>everybody</b> has to shuffle over one place. That shuffle is the O(n) cost of <code>insert(0, x)</code>.` },
        { t: "table", head: ["Operation", "Cost", "Better alternative when it matters"], rows: [
          ["<code>a.insert(0, x)</code>", "O(n)", "append, then reverse once at the end; or <code>collections.deque</code>"],
          ["<code>a.pop(0)</code>", "O(n)", "<code>deque.popleft()</code> is O(1)"],
          ["<code>x in a</code>", "O(n)", "keep a set alongside"],
          ["<code>a.remove(x)</code>", "O(n)", "rebuild with a filter, or the read/write pointer trick"],
          ["<code>s = s + piece</code> in a loop", "can be O(n²)", "collect pieces in a list, then <code>\"\".join(pieces)</code>"],
        ]},
        { t: "text", html: `<h3>Strings can't be changed</h3><p>Strings are <b>immutable</b>: once made, they can't be edited. <code>s = s + "x"</code> builds a brand-new string and copies all the old characters into it. In a loop that can mean copying 1 + 2 + 3 + … characters: O(n²). The professional habit is to collect the pieces in a list and join them once:</p>` },
        { t: "code", code: `words = ["data", "structures", "are", "fun"]

# Collect pieces, then join once: O(total length)
pieces = []
for w in words:
    pieces.append(w.upper())
print("-".join(pieces))

# Strings can't be edited in place:
s = "cat"
try:
    s[0] = "b"
except TypeError as e:
    print("Error:", e)
print("b" + s[1:])   # make a new string instead`, run: true },
        { t: "text", html: `<h3>Working in place with two indices</h3><p><b>In place</b> means changing the list you were given, using only O(1) extra memory (a few variables), instead of building a new list. The basic move is a swap between two indices that walk towards each other:</p>` },
        { t: "code", code: `def reverse_in_place(a):
    left, right = 0, len(a) - 1
    while left < right:
        a[left], a[right] = a[right], a[left]   # swap
        left += 1
        right -= 1

nums = [1, 2, 3, 4, 5]
reverse_in_place(nums)
print(nums)`, run: true },
        { t: "table", head: ["step", "left", "right", "list after swap"], rows: [
          ["start", "0", "4", "[1, 2, 3, 4, 5]"],
          ["1", "0", "4", "[5, 2, 3, 4, 1]"],
          ["2", "1", "3", "[5, 4, 3, 2, 1]"],
          ["stop", "2", "2", "left is no longer < right: the middle stays put"],
        ]},
        { t: "text", html: `<h3>The rotation trick</h3><p>To rotate a list right by k (last k items move to the front), reverse the whole list, then reverse the first k items, then reverse the rest. Three in-place reversals, O(n) time, O(1) space. Try it on paper with [1, 2, 3, 4, 5] and k = 2: reverse all → [5, 4, 3, 2, 1], first two → [4, 5, 3, 2, 1], rest → [4, 5, 1, 2, 3]. ✓</p>` },
        { t: "predict", code: `nums = [1, 2, 3, 4, 5]
i, j = 0, len(nums) - 1
while i < j:
    nums[i], nums[j] = nums[j], nums[i]
    i += 1
    j -= 1
print(nums)`, answer: "[5, 4, 3, 2, 1]", explain: "Swap the ends, step inwards, repeat until the indices meet. Two swaps reverse five items." },
        { t: "predict", code: `s = "cat"
t = s
s = s + "s"
print(s, t)`, answer: "cats cat", explain: "<code>s + \"s\"</code> creates a new string and points s at it. t still points at the original \"cat\", which was never changed." },
        { t: "predict", code: `nums = [1, 2, 3, 4, 5]
k = 2
print(nums[-k:] + nums[:-k])`, answer: "[4, 5, 1, 2, 3]", explain: "<code>nums[-2:]</code> is the last two items [4, 5]; <code>nums[:-2]</code> is everything before them, [1, 2, 3]. Glued together, that's a right rotation by 2 (with O(n) extra memory)." },
        { t: "parsons", q: "Order this in-place reversal, including the test at the bottom.", lines: [
          "def reverse_in_place(a):",
          "    left, right = 0, len(a) - 1",
          "    while left < right:",
          "        a[left], a[right] = a[right], a[left]",
          "        left, right = left + 1, right - 1",
          "data = [1, 2, 3]",
          "reverse_in_place(data)",
          "print(data)",
        ], output: "[3, 2, 1]", explain: "Set up both indices, loop while they haven't met, swap, then step both inwards. The function changes <code>data</code> directly, so printing it afterwards shows the reversed list." },
        { t: "quiz", label: "Complexity check", q: "You process a queue of n tasks with <code>task = tasks.pop(0)</code> in a loop. Total time?", options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"], answer: 2, explain: "Each <code>pop(0)</code> shifts every remaining item: O(n) each, O(n²) total. <code>collections.deque</code> with <code>popleft()</code> makes it O(n)." },
        { t: "quiz", label: "Which pattern?", q: "Reverse the order of the <b>words</b> in a sentence stored as a list of characters, using O(1) extra memory.", options: ["Two indices moving inwards (reverse whole, then each word)", "A heap", "Prefix sums", "BFS"], answer: 0, explain: "Same trick as rotation: reverse the whole thing, then reverse each word back. Every step is the in-place two-index swap." },
      ],
      simpler: `<p>A list is like a row of numbered lockers in a corridor. Opening locker 37 is instant: you walk straight to it. Putting something in a new locker at the end is easy too. But squeezing a new locker in at the <i>start</i> means moving everything else along by one, which is slow if the corridor is long.</p>
<p>A string is like something written in pen: you can't rub out a letter, you can only write a new copy. So build text as a list of pieces and join them once at the end.</p>`,
      exercises: [
        {
          id: "m15-l3-e1",
          title: "Reverse in place",
          prompt: `<p>Write <code>reverse_in_place(a)</code> that reverses the list <b>itself</b> (don't return a new list) using two indices. Don't use <code>[::-1]</code>, <code>reversed()</code> or <code>.reverse()</code>.</p><pre class="expected">nums = [1, 2, 3, 4]
reverse_in_place(nums)
print(nums)   →  [4, 3, 2, 1]</pre>`,
          starter: `def reverse_in_place(a):\n    pass\n`,
          hints: ["Start <code>left = 0</code> and <code>right = len(a) - 1</code>.", "While <code>left < right</code>, swap <code>a[left]</code> and <code>a[right]</code>.", "Then move both inwards: <code>left += 1</code>, <code>right -= 1</code>."],
          solution: `def reverse_in_place(a):\n    left, right = 0, len(a) - 1\n    while left < right:\n        a[left], a[right] = a[right], a[left]\n        left += 1\n        right -= 1`,
          explain: `<p>n/2 swaps: O(n) time and O(1) extra space. The loop condition <code>left < right</code> stops at the middle, so an odd-length list leaves its centre alone.</p>`,
          tests: `
code = _src.replace(" ", "")
assert "[::-1]" not in code and "reversed(" not in code and ".reverse(" not in code, "Do it with two indices, without [::-1], reversed() or .reverse()."
for nums in [[1, 2, 3, 4], [1, 2, 3], [], [7], [5, 5, 1], [-1, 0, 1, 2, 3, 4]]:
    a = list(nums)
    r = reverse_in_place(a)
    assert a == nums[::-1], f"After reverse_in_place({nums}) the list should be {nums[::-1]}, but it is {a}"
`,
        },
        {
          id: "m15-l3-e2",
          title: "Rotate right in place",
          prompt: `<p>Write <code>rotate_right(nums, k)</code> that moves the last k items to the front, changing the list itself. k can be bigger than the list length (rotating by the length changes nothing).</p><pre class="expected">nums = [1, 2, 3, 4, 5]
rotate_right(nums, 2)   →  nums is now [4, 5, 1, 2, 3]
rotate_right(nums, 7)   →  same as rotating by 2</pre>`,
          starter: `def rotate_right(nums, k):\n    pass\n`,
          hints: ["If the list is empty, there's nothing to do. Otherwise use <code>k = k % len(nums)</code>.", "Option 1 (O(n) space): <code>nums[:] = nums[-k:] + nums[:-k]</code>. Assigning to <code>nums[:]</code> changes the list itself. Careful when k is 0!", "Option 2 (O(1) space): reverse everything, then reverse the first k, then reverse the rest. Write a helper <code>rev(a, i, j)</code>."],
          solution: `def rotate_right(nums, k):\n    n = len(nums)\n    if n == 0:\n        return\n    k %= n\n\n    def rev(i, j):\n        while i < j:\n            nums[i], nums[j] = nums[j], nums[i]\n            i += 1\n            j -= 1\n\n    rev(0, n - 1)\n    rev(0, k - 1)\n    rev(k, n - 1)`,
          explain: `<p><code>k %= n</code> handles k larger than n. The triple reversal is O(n) time with O(1) extra space, which is the answer interviewers hope for. Watch out for <code>nums[-0:]</code>: that's the whole list, which is why the slicing version needs care when k is 0.</p>`,
          tests: `
for nums, k in [([1, 2, 3, 4, 5], 2), ([1, 2, 3, 4, 5], 7), ([1, 2, 3], 0), ([1, 2, 3], 3), ([], 4), ([9], 5), ([1, 2], 1), ([-1, -100, 3, 99], 2)]:
    a = list(nums)
    r = rotate_right(a, k)
    n = len(nums)
    exp = nums[-(k % n):] + nums[:-(k % n)] if n and k % n else list(nums)
    assert a == exp, f"rotate_right({nums}, {k}) should leave the list as {exp}, but it is {a}"
`,
        },
        {
          id: "m15-l3-e3",
          title: "Make it fast: remove duplicates, keep order",
          prompt: `<p><code>dedupe(nums)</code> returns a new list with repeats removed, keeping the <b>first</b> time each value appears, in order. The starter uses <code>x not in result</code> on a list: a hidden O(n) scan inside a loop, so O(n²) overall. Make it O(n).</p><pre class="expected">dedupe([3, 1, 3, 2, 1])  →  [3, 1, 2]</pre><p>The checker uses 25,000 different numbers and needs under 0.3 seconds.</p>`,
          starter: `def dedupe(nums):\n    result = []\n    for x in nums:\n        if x not in result:\n            result.append(x)\n    return result\n`,
          hints: ["The slow part is <code>x not in result</code>, because result is a list.", "Keep a separate <code>seen = set()</code> for the membership check.", "Still append to <code>result</code> so the order is kept."],
          solution: `def dedupe(nums):\n    seen = set()\n    result = []\n    for x in nums:\n        if x not in seen:\n            seen.add(x)\n            result.append(x)\n    return result`,
          explain: `<p>The list keeps the order and the set answers "seen it?" in O(1). Using two structures, each for what it's good at, is a very common move. (Python trick: <code>list(dict.fromkeys(nums))</code> does the same thing, because dicts keep insertion order.)</p>`,
          tests: `
for nums, exp in [([3, 1, 3, 2, 1], [3, 1, 2]), ([], []), ([1, 1, 1], [1]), ([5, 4, 3], [5, 4, 3]), ([-1, 2, -1, 0, 2], [-1, 2, 0])]:
    got = dedupe(list(nums))
    assert got == exp, f"dedupe({nums}) should be {exp}, but got {got}"
import time
big = list(range(25000))
t = time.perf_counter()
r = dedupe(big)
el = time.perf_counter() - t
assert r == big, "Wrong answer on the big test"
assert el < 0.3, f"Correct, but too slow: {el:.2f} s for 25,000 numbers. 'x not in a_list' scans the whole list; use a set for the check."
`,
        },
        {
          id: "m15-l3-e4",
          title: "Fix the bug: join without join",
          prompt: `<p><code>join_words(words, sep)</code> should glue the words together with <code>sep</code> <b>between</b> them, like <code>sep.join(words)</code> but written by hand.</p><pre class="expected">join_words(["a", "b", "c"], "-")  →  "a-b-c"
join_words([], "-")               →  ""</pre><p>The code runs but leaves an extra separator. Fix it (without using <code>.join</code>).</p>`,
          starter: `def join_words(words, sep):\n    result = ""\n    for w in words:\n        result += w + sep\n    return result\n`,
          hints: ["Try it with <code>[\"a\", \"b\"]</code>: you get <code>\"a-b-\"</code>.", "The separator belongs <b>before</b> every word except the first.", "Use <code>enumerate</code> and only add <code>sep</code> when <code>i > 0</code>."],
          solution: `def join_words(words, sep):\n    result = ""\n    for i, w in enumerate(words):\n        if i > 0:\n            result += sep\n        result += w\n    return result`,
          explain: `<p>The "fence-post" problem: 3 words need only 2 separators, like a fence with 3 posts needs only 2 panels. Off-by-one errors like this are the most common bug in all of programming. In real code, use <code>sep.join(words)</code>: it's correct and O(total length).</p>`,
          tests: `
assert ".join" not in _src, "Write it by hand, without .join"
for words, sep in [(["a", "b", "c"], "-"), ([], "-"), (["solo"], ", "), (["x", "y"], ""), (["hi", "there", "Hari"], " ")]:
    got = join_words(list(words), sep)
    exp = sep.join(words)
    assert got == exp, f"join_words({words}, {sep!r}) should be {exp!r}, but got {got!r}"
`,
        },
      ],
      recap: [
        "Lists are continuous rows of slots: indexing and append are O(1); inserting/removing at the front is O(n).",
        "Strings are immutable. Build text as a list of pieces and <code>join</code> once.",
        "\"In place\" means changing the given list using O(1) extra memory, usually with two indices.",
        "Rotate by k with three reversals; always reduce k with <code>k % n</code>.",
      ],
    },

    // ───────────────────────────────────────────── L4
    {
      id: "m15-l4",
      title: "The hashing pattern",
      minutes: 25,
      intro: "Dictionaries and sets: the single most useful tool for making slow code fast.",
      body: [
        { t: "text", html: `<p>A dictionary or set uses <b>hashing</b>: it turns each key into a number that says exactly which "bucket" to store it in. Looking something up means computing that number and jumping straight to the bucket, so it's <b>O(1) on average</b>, whether there are 10 items or 10 million.</p>
<p><b>How to recognise the hashing pattern.</b> Reach for a dict or set when the problem involves:</p>
<ul><li>"Have I seen this before?" → a <b>set</b> of seen values</li>
<li>"Find two things that match / add up to…" → a <b>dict</b> from value to position (the complement trick)</li>
<li>"How many times does each … appear?" → a <b>count dict</b></li>
<li>"Group items that share a property" → a <b>dict from key to list</b></li></ul>` },
        { t: "analogy", html: `A coat check. You hand over your coat and get ticket #47. Later you show ticket #47 and the attendant walks straight to hook 47; they don't search every coat. Hashing is the ticket system: the key tells you exactly where to look.` },
        { t: "text", html: `<h3>Template: the complement trick (two-sum)</h3><p>"Find two numbers that add up to target." For each number x, the partner you need is <code>target - x</code>. Instead of searching for it, keep a dict of every number you've passed and its index:</p>` },
        { t: "code", code: `def two_sum(nums, target):
    seen = {}                      # value -> index
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:           # partner already passed?
            return [seen[need], i]
        seen[x] = i                # remember me for later
    return None

print(two_sum([2, 7, 11, 15], 9))
print(two_sum([3, 2, 4], 6))
print(two_sum([1, 2], 10))`, run: true },
        { t: "table", head: ["i", "x", "need = 9 − x", "need in seen?", "seen after"], rows: [
          ["0", "2", "7", "no", "{2: 0}"],
          ["1", "7", "2", "<b>yes, at index 0</b>", "return [0, 1]"],
        ], caption: "Dry run of two_sum([2, 7, 11, 15], 9). Found after 2 steps instead of checking every pair." },
        { t: "text", html: `<h3>Template: grouping with a key</h3><p>Anagrams are words with the same letters (eat, tea, ate). Sorting a word's letters gives the same "signature" for all its anagrams, so use it as a dict key:</p>` },
        { t: "code", code: `groups = {}
for w in ["eat", "tea", "tan", "ate", "nat", "bat"]:
    key = "".join(sorted(w))        # "aet" for eat/tea/ate
    if key not in groups:
        groups[key] = []
    groups[key].append(w)
print(groups)
print(list(groups.values()))`, run: true },
        { t: "text", html: `<h3>Template: use a set to find where things start</h3><p><b>Longest consecutive sequence:</b> in [100, 4, 200, 1, 3, 2] the longest run of consecutive numbers is 1, 2, 3, 4 (length 4). Sorting would be O(n log n). The O(n) idea: put everything in a set, and only start counting from numbers that <b>begin</b> a run (x − 1 is not in the set). Each number is then counted only once.</p>` },
        { t: "code", code: `nums = [100, 4, 200, 1, 3, 2]
s = set(nums)
best = 0
for x in s:
    if x - 1 not in s:          # x starts a run
        length = 1
        while x + length in s:
            length += 1
        print("run starting at", x, "has length", length)
        best = max(best, length)
print("longest:", best)`, run: true },
        { t: "predict", code: `counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)`, answer: "{'b': 1, 'a': 3, 'n': 2}", explain: "<code>counts.get(ch, 0)</code> gives the current count, or 0 the first time. Dicts keep keys in the order they were first added: b, a, n." },
        { t: "predict", code: `groups = {}
for w in ["eat", "tea", "tan", "ate"]:
    key = "".join(sorted(w))
    groups.setdefault(key, []).append(w)
print(list(groups.values()))`, answer: "[['eat', 'tea', 'ate'], ['tan']]", explain: "eat, tea and ate all sort to \"aet\"; tan sorts to \"ant\". <code>setdefault(key, [])</code> creates the empty list the first time, then returns it so we can append." },
        { t: "parsons", q: "Arrange two-sum with the complement trick.", lines: [
          "def two_sum(nums, target):",
          "    seen = {}",
          "    for i, x in enumerate(nums):",
          "        if target - x in seen:",
          "            return [seen[target - x], i]",
          "        seen[x] = i",
          "    return None",
          "print(two_sum([3, 2, 4], 6))",
        ], output: "[1, 2]", explain: "Check for the partner <i>before</i> storing x. If you store first, [3, 2, 4] with target 6 would pair the 3 with itself and return [0, 0]." },
        { t: "quiz", label: "Which pattern?", q: "Given a list of transactions, find the first customer ID that appears <b>more than once</b>.", options: ["Sliding window", "Set of seen IDs", "Binary search", "Two pointers on the unsorted list"], answer: 1, explain: "\"Seen before?\" is the set signal. One pass, O(n)." },
        { t: "quiz", label: "Which pattern?", q: "Given a list of emails, group together the ones from the <b>same domain</b> (after the @).", options: ["Dict from domain to a list of emails", "Heap", "Stack", "Prefix sums"], answer: 0, explain: "Grouping by a shared property means a dict whose key is that property: <code>email.split(\"@\")[1]</code>." },
        { t: "quiz", label: "Complexity check", q: "Group anagrams: n words, each up to k letters long, using the sorted-letters key. Time?", options: ["O(n)", "O(n · k log k)", "O(n²)", "O(k)"], answer: 1, explain: "Each word is sorted (k log k), and that happens n times. The dict operations are O(1) each (well, O(k) to hash the key, which is smaller)." },
      ],
      simpler: `<p>A dictionary is a super-fast notebook. Whenever you look at something, write it down: "saw 7 at position 1". Later, instead of searching back through everything, just open the notebook to the right page.</p>
<p>For two-sum: for each number, ask the notebook "have I already seen the number that would complete my pair?" If yes, done. If not, write yourself down and move on.</p>`,
      exercises: [
        {
          id: "m15-l4-e1",
          title: "Make it fast: two-sum",
          prompt: `<p><code>two_sum(nums, target)</code> returns <code>[i, j]</code> (with i &lt; j) for the two positions whose values add up to target, or <code>None</code>. There's at most one answer. The starter checks every pair. Make it O(n) with a dict.</p><pre class="expected">two_sum([2, 7, 11, 15], 9)  →  [0, 1]
two_sum([3, 3], 6)          →  [0, 1]
two_sum([1, 2], 7)          →  None</pre><p>The checker uses 13,000 numbers and needs under 0.3 seconds.</p>`,
          starter: `def two_sum(nums, target):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return None\n`,
          hints: ["Keep <code>seen = {}</code> that maps a value to its index.", "For each <code>i, x</code>: if <code>target - x</code> is in seen, return <code>[seen[target - x], i]</code>.", "Otherwise store <code>seen[x] = i</code>. Storing after the check is what makes [3, 3] work."],
          solution: `def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i\n    return None`,
          explain: `<p>One pass with O(1) lookups: O(n) time, O(n) space. This exact problem is one of the most asked interview questions in the world, and you just solved the optimal version.</p>`,
          tests: `
cases = [([2, 7, 11, 15], 9, [0, 1]), ([3, 3], 6, [0, 1]), ([1, 2], 7, None), ([3, 2, 4], 6, [1, 2]), ([], 1, None), ([-3, 4, 3, 90], 0, [0, 2]), ([0, 4, 3, 0], 0, [0, 3])]
for nums, t, exp in cases:
    got = two_sum(list(nums), t)
    assert got == exp, f"two_sum({nums}, {t}) should be {exp}, but got {got}"
import time
big = list(range(1, 13001))
t0 = time.perf_counter()
r = two_sum(big, 12999 + 13000)
el = time.perf_counter() - t0
assert r == [12998, 12999], f"Wrong answer on the big test: got {r}"
assert el < 0.3, f"Correct, but too slow: {el:.2f} s. Use a dict so each partner lookup is O(1)."
`,
        },
        {
          id: "m15-l4-e2",
          title: "Group anagrams",
          prompt: `<p>Write <code>group_anagrams(words)</code> that returns a list of groups (each group a list of words that are anagrams of each other). Any order of groups and words is fine.</p><pre class="expected">group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
→  [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]</pre>`,
          starter: `def group_anagrams(words):\n    pass\n`,
          hints: ["Anagrams have the same letters, so sorting them gives the same string: <code>\"\".join(sorted(w))</code>.", "Use a dict from that key to a list of words.", "Return <code>list(groups.values())</code>."],
          solution: `def group_anagrams(words):\n    groups = {}\n    for w in words:\n        key = "".join(sorted(w))\n        groups.setdefault(key, []).append(w)\n    return list(groups.values())`,
          explain: `<p>The key is the "signature" that all anagrams share. O(n · k log k) for n words of length k. An alternative key is a tuple of 26 letter counts, which avoids sorting.</p>`,
          tests: `
def norm(groups):
    return sorted(sorted(g) for g in groups)
cases = [
    (["eat", "tea", "tan", "ate", "nat", "bat"], [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]),
    ([], []),
    ([""], [[""]]),
    (["a"], [["a"]]),
    (["ab", "ba", "abc", "cab", "bca", "x"], [["ab", "ba"], ["abc", "bca", "cab"], ["x"]]),
    (["dog", "god", "dog"], [["dog", "dog", "god"]]),
]
for words, exp in cases:
    got = group_anagrams(list(words))
    assert got is not None, "group_anagrams returned None. Did you forget to return?"
    assert norm(got) == exp, f"group_anagrams({words}) should group as {exp}, but got {got}"
`,
        },
        {
          id: "m15-l4-e3",
          title: "Longest consecutive sequence",
          prompt: `<p>Write <code>longest_consecutive(nums)</code> that returns the length of the longest run of consecutive integers (in any order in the list). Aim for O(n) with a set.</p><pre class="expected">longest_consecutive([100, 4, 200, 1, 3, 2])  →  4   (1, 2, 3, 4)
longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])  →  9
longest_consecutive([])  →  0</pre>`,
          starter: `def longest_consecutive(nums):\n    pass\n`,
          hints: ["Put the numbers in a set: <code>s = set(nums)</code>.", "Only start counting at x if <code>x - 1</code> is NOT in the set (x is the start of a run).", "From a start, count up while <code>x + length</code> is in the set. Keep the best."],
          solution: `def longest_consecutive(nums):\n    s = set(nums)\n    best = 0\n    for x in s:\n        if x - 1 not in s:\n            length = 1\n            while x + length in s:\n                length += 1\n            best = max(best, length)\n    return best`,
          explain: `<p>It looks like a loop inside a loop, but each number is visited by the inner <code>while</code> at most once (only runs that start at x get walked), so the total is O(n). Spotting when nested loops are actually linear is an advanced skill. Well done!</p>`,
          tests: `
cases = [([100, 4, 200, 1, 3, 2], 4), ([0, 3, 7, 2, 5, 8, 4, 6, 0, 1], 9), ([], 0), ([5], 1), ([1, 1, 1], 1), ([-1, -2, 0, 5], 3), ([10, 30, 20], 1)]
for nums, exp in cases:
    got = longest_consecutive(list(nums))
    assert got == exp, f"longest_consecutive({nums}) should be {exp}, but got {got}"
import random, time
random.seed(4)
big = list(range(150000)); random.shuffle(big)
t = time.perf_counter()
r = longest_consecutive(big)
el = time.perf_counter() - t
assert r == 150000, f"Big test: expected 150000, got {r}"
assert el < 1.0, f"Correct, but too slow: {el:.2f} s. Only start counting where x - 1 is not in the set."
`,
        },
        {
          id: "m15-l4-e4",
          title: "Fix the bug: first unique character",
          prompt: `<p><code>first_unique(s)</code> should return the <b>index</b> of the first character that appears exactly once in the whole string, or -1 if there isn't one.</p><pre class="expected">first_unique("leetcode")    →  0   ("l")
first_unique("loveleetcode") →  2   ("v")
first_unique("aabb")        →  -1</pre><p>This version runs, but it's wrong for some inputs. Find out why and fix it.</p>`,
          starter: `def first_unique(s):\n    counts = {}\n    for i, ch in enumerate(s):\n        counts[ch] = counts.get(ch, 0) + 1\n        if counts[ch] == 1:\n            return i\n    return -1\n`,
          hints: ["Try <code>first_unique(\"aab\")</code>. The answer should be 2.", "It decides too early: when it sees the first \"a\", it doesn't know yet that another \"a\" is coming.", "Use two passes: first count everything, then scan again to find the first char with count 1."],
          solution: `def first_unique(s):\n    counts = {}\n    for ch in s:\n        counts[ch] = counts.get(ch, 0) + 1\n    for i, ch in enumerate(s):\n        if counts[ch] == 1:\n            return i\n    return -1`,
          explain: `<p>You can't know a character is unique until you've seen the <i>whole</i> string. Two passes are still O(n). "Count first, then decide" is a pattern worth remembering.</p>`,
          tests: `
cases = [("leetcode", 0), ("loveleetcode", 2), ("aabb", -1), ("", -1), ("aab", 2), ("z", 0), ("abcabc", -1), ("abcab", 2), ("Hari", 0)]
for s, exp in cases:
    got = first_unique(s)
    assert got == exp, f"first_unique({s!r}) should be {exp}, but got {got}"
`,
        },
      ],
      recap: [
        "Hashing gives O(1) average lookups in dicts and sets.",
        "Signals: seen before? (set) · find a partner (dict, complement trick) · count (dict) · group (dict of lists).",
        "Check before you store, so an item never pairs with itself.",
        "Sometimes you need the whole input first: count in one pass, decide in a second.",
      ],
    },

    // ───────────────────────────────────────────── L5
    {
      id: "m15-l5",
      title: "Prefix sums",
      minutes: 25,
      intro: "Pre-compute running totals once, then answer any range question instantly.",
      body: [
        { t: "text", html: `<p>Suppose you have daily sales for a year and you'll be asked hundreds of questions like "what were total sales from day 40 to day 95?". Adding up the range each time is O(n) per question. With a <b>prefix sum</b> list you do O(n) work once, then every question is O(1).</p>
<p><code>prefix[i]</code> = the sum of the first i items. So <code>prefix[0] = 0</code>, <code>prefix[1] = nums[0]</code>, <code>prefix[2] = nums[0] + nums[1]</code>, and so on. Then:</p>
<p style="text-align:center"><b>sum of nums[l..r] (inclusive) = prefix[r + 1] − prefix[l]</b></p>` },
        { t: "analogy", html: `A car's odometer. To know how far you drove between Monday and Thursday, you don't need to re-add every trip: read the odometer on Thursday evening and subtract Monday morning's reading. The prefix list is the odometer reading at each point.` },
        { t: "table", head: ["i", "0", "1", "2", "3", "4", "5"], rows: [
          ["nums[i]", "3", "1", "4", "1", "5", "–"],
          ["prefix[i]", "0", "3", "4", "8", "9", "14"],
        ], caption: "Sum of nums[1..3] = 1 + 4 + 1 = prefix[4] − prefix[1] = 9 − 3 = 6." },
        { t: "code", code: `nums = [3, 1, 4, 1, 5]
prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
print("prefix:", prefix)

def range_sum(l, r):            # inclusive l..r
    return prefix[r + 1] - prefix[l]

print(range_sum(1, 3))          # 1 + 4 + 1
print(range_sum(0, 4))          # everything
print(range_sum(2, 2))          # just nums[2]`, run: true },
        { t: "text", html: `<h3>How to recognise it</h3><ul><li>Many questions about sums over ranges of the same list.</li><li>"Number of subarrays whose sum is k" (prefix + hash map, see below).</li><li>"Balance point", "equilibrium index", "left side equals right side".</li><li>Running products from the left and right (product except self).</li></ul>
<h3>The power move: prefix sums + hash map</h3><p><b>Count subarrays that sum to k.</b> A subarray from l to r sums to k exactly when <code>prefix[r+1] − prefix[l] = k</code>, i.e. when an earlier prefix equals <code>current − k</code>. So walk through, keep a running sum, and count how many earlier prefixes had the value <code>running − k</code>. That's the complement trick from the last lesson, applied to prefix sums. It works with negative numbers too, which a sliding window can't handle.</p>` },
        { t: "code", code: `def subarray_sum_count(nums, k):
    count = 0
    running = 0
    seen = {0: 1}          # the empty prefix, sum 0, seen once
    for x in nums:
        running += x
        count += seen.get(running - k, 0)
        seen[running] = seen.get(running, 0) + 1
    return count

print(subarray_sum_count([1, 1, 1], 2))      # [1,1] twice
print(subarray_sum_count([1, 2, 3], 3))      # [1,2] and [3]
print(subarray_sum_count([3, -1, 1, 2], 2))  # works with negatives`, run: true },
        { t: "table", head: ["x", "running", "running − k (k=3)", "times seen before", "count", "seen after"], rows: [
          ["–", "0", "–", "–", "0", "{0: 1}"],
          ["1", "1", "−2", "0", "0", "{0:1, 1:1}"],
          ["2", "3", "0", "<b>1</b>", "1", "{0:1, 1:1, 3:1}"],
          ["3", "6", "3", "<b>1</b>", "2", "{…, 6:1}"],
        ], caption: "subarray_sum_count([1, 2, 3], 3) = 2: the subarrays [1, 2] and [3]." },
        { t: "text", html: `<h3>Prefix products: product of everything except me</h3><p>For each position, multiply everything to its <b>left</b> and everything to its <b>right</b>. Build a left-products list going forwards and multiply in right-products going backwards. No division needed (which matters when there are zeros).</p>` },
        { t: "predict", code: `nums = [3, 1, 4, 1, 5]
prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
print(prefix)
print(prefix[4] - prefix[1])`, answer: "[0, 3, 4, 8, 9, 14]\n6", explain: "Each entry adds the next number to the last total. prefix[4] − prefix[1] = 9 − 3 = 6 = nums[1] + nums[2] + nums[3]." },
        { t: "predict", code: `nums = [1, 2, 3, 4]
left = [1] * len(nums)
for i in range(1, len(nums)):
    left[i] = left[i - 1] * nums[i - 1]
print(left)`, answer: "[1, 1, 2, 6]", explain: "left[i] is the product of everything strictly to the left of i: nothing (1), then 1, then 1×2, then 1×2×3." },
        { t: "parsons", q: "Arrange this range-sum function.", lines: [
          "def range_sum(nums, l, r):",
          "    prefix = [0]",
          "    for x in nums:",
          "        prefix.append(prefix[-1] + x)",
          "    return prefix[r + 1] - prefix[l]",
          "print(range_sum([2, 4, 6, 8], 1, 2))",
        ], output: "10", explain: "Build the prefix list, then subtract. prefix = [0, 2, 6, 12, 20], so prefix[3] − prefix[1] = 12 − 2 = 10 = 4 + 6. (In real use, build the prefix once and reuse it for many queries.)" },
        { t: "quiz", label: "Which pattern?", q: "A fitness app stores steps per day. Users constantly ask \"how many steps between day a and day b?\". The data doesn't change.", options: ["Sort the days", "Prefix sums built once", "A heap", "Backtracking"], answer: 1, explain: "Many range-sum queries on fixed data is the textbook prefix-sum case: O(n) once, then O(1) per query." },
        { t: "quiz", label: "Which pattern?", q: "Count the subarrays whose sum is exactly k. The numbers can be <b>negative</b>.", options: ["Sliding window", "Prefix sums + hash map", "Two pointers on the sorted list", "Binary search"], answer: 1, explain: "A sliding window relies on sums growing as the window grows, and negatives break that. Prefix sums + counting earlier prefixes works for any numbers." },
        { t: "quiz", label: "Complexity check", q: "You build a prefix list for n numbers, then answer q range queries. Total time?", options: ["O(n × q)", "O(n + q)", "O(q log n)", "O(n²)"], answer: 1, explain: "O(n) to build, O(1) per query. Without prefix sums it would be O(n × q)." },
      ],
      simpler: `<p>Write a running total under your numbers:</p>
<p><code>numbers: 3  1  4  1  5</code><br><code>running: 3  4  8  9  14</code></p>
<p>Now any stretch's total is just "total at the end of the stretch minus total just before it". From the 2nd to the 4th number: 9 − 3 = 6. No re-adding needed, ever.</p>`,
      exercises: [
        {
          id: "m15-l5-e1",
          title: "Build and query",
          prompt: `<p>Write two functions:</p><ul><li><code>build_prefix(nums)</code> returns the prefix list, starting with 0 (length = len(nums) + 1).</li><li><code>range_sum(prefix, l, r)</code> returns the sum of nums[l..r] <b>inclusive</b>, using only the prefix list.</li></ul><pre class="expected">p = build_prefix([3, 1, 4, 1, 5])   →  [0, 3, 4, 8, 9, 14]
range_sum(p, 1, 3)                  →  6</pre>`,
          starter: `def build_prefix(nums):\n    pass\n\ndef range_sum(prefix, l, r):\n    pass\n`,
          hints: ["Start with <code>prefix = [0]</code> and append <code>prefix[-1] + x</code> for each x.", "<code>range_sum</code> is one line: <code>prefix[r + 1] - prefix[l]</code>.", "Don't loop inside range_sum; that's the whole point."],
          solution: `def build_prefix(nums):\n    prefix = [0]\n    for x in nums:\n        prefix.append(prefix[-1] + x)\n    return prefix\n\ndef range_sum(prefix, l, r):\n    return prefix[r + 1] - prefix[l]`,
          explain: `<p>Build once in O(n), answer each query in O(1). The leading 0 is what makes ranges that start at index 0 work without a special case.</p>`,
          tests: `
for nums in [[3, 1, 4, 1, 5], [], [7], [-2, 5, -1, 0, 3]]:
    exp = [0]
    for x in nums:
        exp.append(exp[-1] + x)
    got = build_prefix(list(nums))
    assert got == exp, f"build_prefix({nums}) should be {exp}, but got {got}"
nums = [-2, 5, -1, 0, 3, 8]
p = build_prefix(nums)
for l in range(len(nums)):
    for r in range(l, len(nums)):
        got = range_sum(p, l, r)
        assert got == sum(nums[l:r + 1]), f"range_sum for nums={nums}, l={l}, r={r} should be {sum(nums[l:r+1])}, got {got}"
`,
        },
        {
          id: "m15-l5-e2",
          title: "Make it fast: subarrays that sum to k",
          prompt: `<p><code>subarray_sum_count(nums, k)</code> returns how many <b>contiguous</b> subarrays sum to exactly k. The numbers can be negative or zero. The starter is a correct O(n²) brute force. Make it O(n) with prefix sums + a dict.</p><pre class="expected">subarray_sum_count([1, 1, 1], 2)      →  2
subarray_sum_count([1, 2, 3], 3)      →  2
subarray_sum_count([3, -1, 1, 2], 2)  →  2   ([3, -1] and [2])  </pre><p>The checker uses 13,000 numbers and needs under 0.3 seconds.</p>`,
          starter: `def subarray_sum_count(nums, k):\n    count = 0\n    for start in range(len(nums)):\n        total = 0\n        for end in range(start, len(nums)):\n            total += nums[end]\n            if total == k:\n                count += 1\n    return count\n`,
          hints: ["Keep a running sum and a dict counting how many times each running sum has appeared. Start it as <code>{0: 1}</code>.", "At each step, the number of subarrays ending here with sum k is <code>seen.get(running - k, 0)</code>.", "Add that to the count, <b>then</b> record the current running sum in the dict."],
          solution: `def subarray_sum_count(nums, k):\n    count = 0\n    running = 0\n    seen = {0: 1}\n    for x in nums:\n        running += x\n        count += seen.get(running - k, 0)\n        seen[running] = seen.get(running, 0) + 1\n    return count`,
          explain: `<p>Every subarray is "prefix at the end minus prefix at the start". Counting earlier prefixes equal to <code>running − k</code> counts every subarray ending here in O(1). <code>{0: 1}</code> represents the empty prefix, so subarrays starting at index 0 are counted. Hard problem, beautiful solution, and it's yours now.</p>`,
          tests: `
def ref(nums, k):
    c = 0
    for i in range(len(nums)):
        t = 0
        for j in range(i, len(nums)):
            t += nums[j]
            c += t == k
    return c
cases = [([1, 1, 1], 2), ([1, 2, 3], 3), ([3, -1, 1, 2], 2), ([], 0), ([0, 0, 0], 0), ([5], 5), ([5], 1), ([1, -1, 1, -1], 0), ([-2, -3, 5, 0], 0)]
for nums, k in cases:
    got = subarray_sum_count(list(nums), k)
    exp = ref(nums, k)
    assert got == exp, f"subarray_sum_count({nums}, {k}) should be {exp}, but got {got}"
import time
big = [1] * 13000
t = time.perf_counter()
r = subarray_sum_count(big, -5)
el = time.perf_counter() - t
assert r == 0, f"Big test: expected 0, got {r}"
assert el < 0.3, f"Correct, but too slow: {el:.2f} s. Use a running sum and a dict of earlier running sums."
`,
        },
        {
          id: "m15-l5-e3",
          title: "Product of everything except me",
          prompt: `<p>Write <code>product_except_self(nums)</code> that returns a list where position i holds the product of every number <b>except</b> nums[i]. <b>Don't use division</b> (it breaks when there's a 0). Aim for O(n).</p><pre class="expected">product_except_self([1, 2, 3, 4])   →  [24, 12, 8, 6]
product_except_self([2, 0, 5])      →  [0, 10, 0]</pre>`,
          starter: `def product_except_self(nums):\n    pass\n`,
          hints: ["Make <code>result = [1] * n</code>. In a forward pass, result[i] = product of everything to the LEFT of i.", "Then go backwards keeping <code>right = 1</code>: multiply result[i] by right, then update <code>right *= nums[i]</code>.", "Left products × right products = everything except me."],
          solution: `def product_except_self(nums):\n    n = len(nums)\n    result = [1] * n\n    left = 1\n    for i in range(n):\n        result[i] = left\n        left *= nums[i]\n    right = 1\n    for i in range(n - 1, -1, -1):\n        result[i] *= right\n        right *= nums[i]\n    return result`,
          explain: `<p>Prefix products from the left, suffix products from the right, multiplied together. O(n) time and O(1) extra space besides the output. A famous interview question that only feels hard until you see the "left × right" idea.</p>`,
          tests: `
import re
code_lines = [l.split("#")[0] for l in _src.split("\\n")]
assert not any("/" in l for l in code_lines), "Solve it without division (no / in your code)."
def ref(nums):
    out = []
    for i in range(len(nums)):
        p = 1
        for j, x in enumerate(nums):
            if j != i:
                p *= x
        out.append(p)
    return out
for nums in [[1, 2, 3, 4], [2, 0, 5], [0, 0, 3], [5], [-1, 2, -3, 4], [1, 1], []]:
    got = product_except_self(list(nums))
    exp = ref(nums)
    assert got == exp, f"product_except_self({nums}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m15-l5-e4",
          title: "Fix the bug: pivot index",
          prompt: `<p><code>pivot_index(nums)</code> should return the <b>leftmost</b> index where the sum of everything to its left equals the sum of everything to its right (the item itself counts on neither side), or -1.</p><pre class="expected">pivot_index([1, 7, 3, 6, 5, 6])  →  3   (1+7+3 = 11 = 5+6)
pivot_index([2, 1, -1])          →  0   (left is empty = 0, right is 1 + -1 = 0)
pivot_index([1, 2, 3])           →  -1</pre><p>This version runs but gets it wrong. Fix it.</p>`,
          starter: `def pivot_index(nums):\n    total = sum(nums)\n    left = 0\n    for i, x in enumerate(nums):\n        left += x\n        if left == total - left:\n            return i\n    return -1\n`,
          hints: ["Trace [2, 1, -1] by hand. At i = 0, what should \"left\" be? What is it in the code?", "The left sum must <b>not</b> include nums[i]. The right sum is <code>total - left - x</code>.", "Compare first, then add x to left at the end of the loop body."],
          solution: `def pivot_index(nums):\n    total = sum(nums)\n    left = 0\n    for i, x in enumerate(nums):\n        if left == total - left - x:\n            return i\n        left += x\n    return -1`,
          explain: `<p>At index i, the left sum is everything <i>before</i> i, so add x only after comparing. The right side is the total minus the left minus the item itself. This is a prefix sum computed on the fly, in O(n) with O(1) space.</p>`,
          tests: `
def ref(nums):
    for i in range(len(nums)):
        if sum(nums[:i]) == sum(nums[i+1:]):
            return i
    return -1
for nums in [[1, 7, 3, 6, 5, 6], [2, 1, -1], [1, 2, 3], [], [0], [5], [0, 0, 0], [-1, -1, -1, 0, 1, 1]]:
    got = pivot_index(list(nums))
    exp = ref(nums)
    assert got == exp, f"pivot_index({nums}) should be {exp}, but got {got}"
`,
        },
      ],
      recap: [
        "<code>prefix[i]</code> = sum of the first i items, starting with 0.",
        "Range sum l..r = <code>prefix[r + 1] − prefix[l]</code>: O(1) per query after O(n) setup.",
        "Prefix sums + a dict of earlier prefixes counts \"subarrays summing to k\", even with negatives.",
        "Left products × right products gives \"product except self\" without division.",
      ],
    },

    // ───────────────────────────────────────────── L6
    {
      id: "m15-l6",
      title: "Matrix traversal",
      minutes: 25,
      intro: "Grids are everywhere: images, game boards, maps, spreadsheets. Learn to walk them confidently.",
      body: [
        { t: "text", html: `<p>A matrix (grid) in Python is a list of rows, and each row is a list: <code>grid[r][c]</code> is row r, column c. Two numbers describe its shape:</p>
<ul><li><code>rows = len(grid)</code></li><li><code>cols = len(grid[0])</code> (the length of the first row)</li></ul>
<p>Most grid problems need one of four moves: <b>visit every cell</b> (two nested loops), <b>look at neighbours</b> (a list of directions), <b>walk the edges / layers</b> (boundaries), or <b>transform</b> (transpose, rotate).</p>` },
        { t: "analogy", html: `A cinema seating plan. Row letter, seat number. "Your neighbours" are the seats in front, behind, left and right, unless you're on the edge, where some of those seats don't exist. Checking you're still inside the cinema before looking is the <b>bounds check</b>, and it's the source of most grid bugs.` },
        { t: "code", code: `grid = [[1, 2, 3],
        [4, 5, 6]]
rows, cols = len(grid), len(grid[0])
print("rows:", rows, "cols:", cols)

for r in range(rows):
    for c in range(cols):
        print(f"({r},{c})={grid[r][c]}", end="  ")
    print()`, run: true },
        { t: "text", html: `<h3>Template: neighbours with a bounds check</h3><p>Store the four directions as (row change, column change) pairs. For each one, compute the neighbour and check it's inside the grid before using it:</p>` },
        { t: "code", code: `grid = [[1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]]
rows, cols = len(grid), len(grid[0])
DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]   # up, down, left, right

def neighbours(r, c):
    result = []
    for dr, dc in DIRS:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols:   # the bounds check
            result.append(grid[nr][nc])
    return result

print("middle:", neighbours(1, 1))
print("corner:", neighbours(0, 0))`, run: true },
        { t: "warn", html: `Python allows negative indices, so <code>grid[-1][0]</code> silently gives you the <i>last</i> row instead of crashing. A missing bounds check often doesn't error; it just gives wrong answers. Always check <code>0 &lt;= nr &lt; rows</code> and <code>0 &lt;= nc &lt; cols</code>.` },
        { t: "text", html: `<h3>Transform: transpose and rotate</h3><p><b>Transpose</b> flips across the diagonal: row r becomes column r, so <code>t[c][r] = m[r][c]</code>. A 2×3 matrix becomes 3×2.</p><p><b>Rotate 90° clockwise</b> (square matrix, in place) = transpose, then reverse each row. Try it on paper with [[1,2],[3,4]]: transpose → [[1,3],[2,4]], reverse rows → [[3,1],[4,2]]. ✓</p>
<h3>Layers: spiral order</h3><p>Keep four boundaries: top, bottom, left, right. Walk right along the top row and move top down; walk down the right column and move right left; walk left along the bottom (if any rows remain) and move bottom up; walk up the left column (if any columns remain) and move left right. Repeat while top ≤ bottom and left ≤ right.</p>` },
        { t: "table", head: ["step", "walk", "cells", "boundaries after"], rows: [
          ["1", "top row →", "1 2 3", "top = 1"],
          ["2", "right column ↓", "6 9", "right = 1"],
          ["3", "bottom row ←", "8 7", "bottom = 1"],
          ["4", "left column ↑", "4", "left = 1"],
          ["5", "top row →", "5", "top = 2 (> bottom: stop)"],
        ], caption: "Spiral of [[1,2,3],[4,5,6],[7,8,9]] → 1 2 3 6 9 8 7 4 5" },
        { t: "predict", code: `grid = [[1, 2, 3],
        [4, 5, 6]]
print(len(grid), len(grid[0]))
print(grid[1][2])`, answer: "2 3\n6", explain: "2 rows, 3 columns. grid[1] is the second row [4, 5, 6], and its index 2 is 6." },
        { t: "predict", code: `m = [[1, 2], [3, 4]]
t = [list(row) for row in zip(*m)]
print(t)`, answer: "[[1, 3], [2, 4]]", explain: "<code>zip(*m)</code> pairs up the first items of each row, then the second items: that's the columns, i.e. the transpose." },
        { t: "predict", code: `grid = [[0, 1, 0],
        [1, 1, 1],
        [0, 1, 0]]
r, c = 1, 1
total = 0
for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
    total += grid[r + dr][c + dc]
print(total)`, answer: "4", explain: "The centre's four neighbours (up, down, left, right) are all 1. No bounds check was needed here because the centre has neighbours on every side." },
        { t: "parsons", q: "Arrange this transpose function.", lines: [
          "def transpose(m):",
          "    rows, cols = len(m), len(m[0])",
          "    t = [[0] * rows for _ in range(cols)]",
          "    for r in range(rows):",
          "        for c in range(cols):",
          "            t[c][r] = m[r][c]",
          "    return t",
          "print(transpose([[1, 2, 3], [4, 5, 6]]))",
        ], output: "[[1, 4], [2, 5], [3, 6]]", explain: "The result has <code>cols</code> rows and <code>rows</code> columns. Every cell (r, c) moves to (c, r). Note <code>[[0] * rows for _ in range(cols)]</code>: never use <code>[[0] * rows] * cols</code>, which makes all rows the same list!" },
        { t: "quiz", label: "Which pattern?", q: "Count how many cells in a grid of 0s and 1s have <b>exactly two</b> neighbouring 1s (up/down/left/right).", options: ["Nested loops over cells + direction list with bounds check", "Binary search", "Heap", "Prefix sums on one row"], answer: 0, explain: "Visit every cell, and for each one count neighbours with the direction list. O(rows × cols)." },
        { t: "quiz", label: "Complexity check", q: "Spiral order of an R × C matrix. Time?", options: ["O(R + C)", "O(R × C)", "O((R × C)²)", "O(log(R × C))"], answer: 1, explain: "Every cell is visited exactly once. You can't do better, because the output itself has R × C items." },
      ],
      simpler: `<p>A grid is a list of rows. To reach a cell, say which row, then which seat in that row: <code>grid[row][seat]</code>.</p>
<p>To look around a cell, try each direction (up, down, left, right), but first ask "is that square still on the board?". Like a chess piece on the edge of the board: some moves would fall off.</p>`,
      exercises: [
        {
          id: "m15-l6-e1",
          title: "Transpose",
          prompt: `<p>Write <code>transpose(m)</code> that returns a <b>new</b> matrix where rows become columns. It must work for rectangular matrices. An empty matrix <code>[]</code> gives <code>[]</code>.</p><pre class="expected">transpose([[1, 2, 3], [4, 5, 6]])  →  [[1, 4], [2, 5], [3, 6]]</pre>`,
          starter: `def transpose(m):\n    pass\n`,
          hints: ["Handle <code>if not m: return []</code> first.", "The result has <code>len(m[0])</code> rows, each with <code>len(m)</code> items.", "Either nested loops with <code>t[c][r] = m[r][c]</code>, or <code>[list(col) for col in zip(*m)]</code>."],
          solution: `def transpose(m):\n    if not m:\n        return []\n    rows, cols = len(m), len(m[0])\n    t = [[0] * rows for _ in range(cols)]\n    for r in range(rows):\n        for c in range(cols):\n            t[c][r] = m[r][c]\n    return t`,
          explain: `<p>Each cell moves from (r, c) to (c, r). O(R × C) time and space. The <code>zip(*m)</code> one-liner is great in real code, but be able to write the loops in interviews.</p>`,
          tests: `
for m in [[[1, 2, 3], [4, 5, 6]], [[1]], [], [[1, 2], [3, 4]], [[1], [2], [3]], [[1, 2, 3]]]:
    orig = [row[:] for row in m]
    got = transpose([row[:] for row in m])
    exp = [list(c) for c in zip(*m)] if m else []
    assert got == exp, f"transpose({m}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m15-l6-e2",
          title: "Spiral order",
          prompt: `<p>Write <code>spiral_order(m)</code> that returns all values of the matrix in clockwise spiral order, starting at the top-left. It must work for rectangles, single rows, single columns and the empty matrix.</p><pre class="expected">spiral_order([[1, 2, 3], [4, 5, 6], [7, 8, 9]])        →  [1, 2, 3, 6, 9, 8, 7, 4, 5]
spiral_order([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]) → [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]</pre>`,
          starter: `def spiral_order(m):\n    pass\n`,
          hints: ["Keep <code>top, bottom, left, right = 0, len(m) - 1, 0, len(m[0]) - 1</code> (handle empty m first).", "Loop while <code>top <= bottom and left <= right</code>: go right along top, then <code>top += 1</code>; go down the right column, then <code>right -= 1</code>.", "Only walk the bottom row if <code>top <= bottom</code> still, and only walk the left column if <code>left <= right</code> still. That's what stops single rows/columns being visited twice."],
          solution: `def spiral_order(m):\n    if not m:\n        return []\n    out = []\n    top, bottom, left, right = 0, len(m) - 1, 0, len(m[0]) - 1\n    while top <= bottom and left <= right:\n        for c in range(left, right + 1):\n            out.append(m[top][c])\n        top += 1\n        for r in range(top, bottom + 1):\n            out.append(m[r][right])\n        right -= 1\n        if top <= bottom:\n            for c in range(right, left - 1, -1):\n                out.append(m[bottom][c])\n            bottom -= 1\n        if left <= right:\n            for r in range(bottom, top - 1, -1):\n                out.append(m[r][left])\n            left += 1\n    return out`,
          explain: `<p>Four boundaries that shrink after each side is walked. The two <code>if</code> checks are the subtle part: without them, a single remaining row would be read forwards and then backwards. If you got this one, your boundary-handling skills are seriously good.</p>`,
          tests: `
def ref(m):
    m = [row[:] for row in m]
    out = []
    while m:
        out += m.pop(0)
        m = [list(r) for r in zip(*m)][::-1]
    return out
for m in [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], [], [[1]], [[1, 2, 3]], [[1], [2], [3]], [[1, 2], [3, 4], [5, 6]], [[1, 2, 3], [4, 5, 6]]]:
    got = spiral_order([row[:] for row in m])
    exp = ref(m)
    assert got == exp, f"spiral_order({m}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m15-l6-e3",
          title: "Rotate 90° in place",
          prompt: `<p>Write <code>rotate(m)</code> that rotates a <b>square</b> matrix 90° clockwise, changing it in place (return nothing).</p><pre class="expected">m = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
rotate(m)   →  m is now [[7, 4, 1], [8, 5, 2], [9, 6, 3]]</pre>`,
          starter: `def rotate(m):\n    pass\n`,
          hints: ["Step 1: transpose in place by swapping <code>m[r][c]</code> and <code>m[c][r]</code>, but only for <code>c > r</code> (otherwise you swap twice and undo it).", "Step 2: reverse each row: <code>row.reverse()</code>.", "Don't create a new matrix and assign it to m inside the function; the caller's list wouldn't change."],
          solution: `def rotate(m):\n    n = len(m)\n    for r in range(n):\n        for c in range(r + 1, n):\n            m[r][c], m[c][r] = m[c][r], m[r][c]\n    for row in m:\n        row.reverse()`,
          explain: `<p>Transpose + reverse each row = rotate clockwise. (Transpose + reverse the order of the rows = counter-clockwise.) Only swapping above the diagonal (<code>c > r</code>) is the key detail. O(n²) time, O(1) extra space.</p>`,
          tests: `
def ref(m):
    return [list(row) for row in zip(*m[::-1])]
for m in [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1]], [[1, 2], [3, 4]], [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]], []]:
    a = [row[:] for row in m]
    rotate(a)
    exp = ref(m)
    assert a == exp, f"After rotate({m}) the matrix should be {exp}, but it is {a}"
`,
        },
        {
          id: "m15-l6-e4",
          title: "Fix the bug: count live neighbours",
          prompt: `<p><code>live_neighbours(grid, r, c)</code> should count the 1s in the up-to-8 cells around (r, c) (including diagonals), staying inside the grid. Grids can be rectangular.</p><pre class="expected">g = [[1, 0, 1, 1],
     [0, 1, 1, 0]]
live_neighbours(g, 0, 3)  →  2
live_neighbours(g, 1, 1)  →  3</pre><p>The code runs, but it's wrong for some cells. Fix it.</p>`,
          starter: `def live_neighbours(grid, r, c):\n    count = 0\n    for dr in (-1, 0, 1):\n        for dc in (-1, 0, 1):\n            if dr == 0 and dc == 0:\n                continue\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < len(grid) and 0 <= nc < len(grid):\n                count += grid[nr][nc]\n    return count\n`,
          hints: ["It works on square grids. What's different about a 2 × 4 grid?", "Look carefully at the column bounds check.", "Columns must be checked against <code>len(grid[0])</code>, the row length."],
          solution: `def live_neighbours(grid, r, c):\n    count = 0\n    rows, cols = len(grid), len(grid[0])\n    for dr in (-1, 0, 1):\n        for dc in (-1, 0, 1):\n            if dr == 0 and dc == 0:\n                continue\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols:\n                count += grid[nr][nc]\n    return count`,
          explain: `<p>The bounds check compared columns with the number of <b>rows</b>. On square grids that's the same number, so the bug hid until a rectangle came along. That's why good tests include rectangles, single rows and edges. Naming <code>rows</code> and <code>cols</code> up front prevents this mix-up.</p>`,
          tests: `
def ref(g, r, c):
    t = 0
    for nr in range(r - 1, r + 2):
        for nc in range(c - 1, c + 2):
            if (nr, nc) != (r, c) and 0 <= nr < len(g) and 0 <= nc < len(g[0]):
                t += g[nr][nc]
    return t
grids = [[[1, 0, 1, 1], [0, 1, 1, 0]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]], [[1], [1], [0]], [[1, 1, 0, 1, 1]]]
for g in grids:
    for r in range(len(g)):
        for c in range(len(g[0])):
            got = live_neighbours(g, r, c)
            exp = ref(g, r, c)
            assert got == exp, f"live_neighbours({g}, {r}, {c}) should be {exp}, but got {got}"
`,
        },
      ],
      recap: [
        "<code>grid[r][c]</code>; <code>rows = len(grid)</code>, <code>cols = len(grid[0])</code>.",
        "Neighbours: a direction list plus a bounds check <code>0 &lt;= nr &lt; rows and 0 &lt;= nc &lt; cols</code>.",
        "Transpose: (r, c) → (c, r). Rotate clockwise = transpose + reverse each row.",
        "Spiral: four shrinking boundaries, with checks so single rows/columns aren't walked twice.",
      ],
    },
  ],
});

// ── Enrichment: extra explanations, real-life context, common mistakes ──
(function () {
  const M = COURSE.modules.find(m => m.id === "m15");
  const L = id => M.lessons.find(l => l.id === id);
  const E = id => M.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const add = (id, ...blocks) => { const b = L(id).body; let i = b.findIndex(x => x.t === "quiz"); if (i < 0) i = b.length; b.splice(i, 0, ...blocks); };
  const walk = (id, html) => { E(id).explain += html; };

  // ── l1: pattern mindset ──
  add("m15-l1",
    { t: "mistake", html: `<p>Jumping straight into code. It feels productive, but without a plan you end up patching bug after bug. A typical sign is writing a double loop for "is there a duplicate?":</p><pre class="code">for i in range(len(nums)):\n    for j in range(len(nums)):\n        if i != j and nums[i] == nums[j]:\n            return True</pre><p>It works, but it's O(n²), and the word "seen" in your own head ("have I <i>seen</i> this before?") was shouting <b>use a set</b>. <b>Fix:</b> spend one minute matching the problem to a pattern from the table before typing.</p>` },
    { t: "fun", html: `<p>Engineers at Google, Amazon and Netflix use these exact patterns daily. "Have I seen this before?" with a set is how Gmail spots duplicate emails and how Spotify avoids playing the same song twice in a shuffle. Recognising the pattern quickly is also what turns a 45-minute interview into a relaxed conversation.</p>` },
  );
  walk("m15-l1-e1", `<p><b>Line by line:</b> <code>seen = set()</code> is our memory. For each <code>x</code>, <code>if x in seen</code> asks a set question that takes O(1) time, so the whole function is O(n). If we find it, there's a duplicate: <code>return True</code> right away. Otherwise we remember it with <code>seen.add(x)</code>. If the loop finishes, nothing repeated, so <code>return False</code>.</p>`);
  walk("m15-l1-e2", `<p><b>Line by line:</b> the correct version checks <code>if x in seen</code> <i>before</i> adding <code>x</code>. That order matters: the first value that is already in the set is the first one to appear a second time, so we return it immediately. Only after the check do we <code>seen.add(x)</code>. If nothing repeats, the loop ends and we return <code>None</code>.</p>`);

  // ── l2: Big-O ──
  add("m15-l2",
    { t: "mistake", html: `<p>Thinking "one loop = O(n)" without looking inside the loop:</p><pre class="code">for x in nums:\n    if x in other_list:   # 'in' on a LIST walks the whole list\n        ...</pre><p>That hidden <code>in</code> is itself a loop, so this is O(n × m). <b>Fix:</b> turn <code>other_list</code> into a set first (<code>other = set(other_list)</code>); then <code>in</code> is O(1) and the whole thing is O(n + m). Always ask what each line costs, not just how many loops you can see.</p>` },
    { t: "fun", html: `<p>Big-O decides whether an app feels instant or broken. Instagram has billions of photos: an O(n²) feed algorithm would never finish, but an O(n log n) one runs in a blink. When companies say they "scaled" their system, they mostly mean they replaced slow-growing-steps code with faster patterns like the ones in this module.</p>` },
  );
  walk("m15-l2-e1", `<p><b>Line by line:</b> <code>steps = 0</code> counts how many times we halve. <code>while n > 1</code> keeps going until only one item is "left". <code>n //= 2</code> cuts the number in half (whole-number division), and <code>steps += 1</code> records that halving. For 16 the values go 16 → 8 → 4 → 2 → 1, which is 4 steps, matching log₂ 16 = 4. That's why halving loops are O(log n).</p>`);
  walk("m15-l2-e2", `<p><b>Line by line:</b> the outer loop picks the first item of the pair by index <code>i</code>. The inner loop starts at <code>i + 1</code>, so it only looks <i>later</i> in the list. That one detail avoids pairing an item with itself and avoids listing both (a, b) and (b, a). Each pair is appended as a tuple, and the list of pairs is returned. Pairs grow like n²/2, so this is O(n²), which is fine because we must output every pair.</p>`);

  // ── l3: arrays & strings ──
  add("m15-l3",
    { t: "mistake", html: `<p>Building a long string with <code>+=</code> inside a loop:</p><pre class="code">result = ""\nfor w in words:\n    result += w + " "</pre><p>Strings can't be changed, so every <code>+=</code> creates a brand-new string and copies everything so far: that can become O(n²) for big inputs. <b>Fix:</b> collect pieces in a list and join once: <code>" ".join(words)</code>. Another classic: <code>nums.insert(0, x)</code> inside a loop shifts the whole list every time; use <code>collections.deque</code> with <code>appendleft</code> instead.</p>` },
    { t: "fun", html: `<p>Your phone's photo gallery is a giant array of pixels: grabbing pixel number 3,000,000 is instant because of O(1) indexing. Text editors like VS Code use special structures so that typing in the middle of a huge file doesn't shift millions of characters every keystroke, which is exactly the "insert at the front is O(n)" problem you just learned.</p>` },
  );
  walk("m15-l3-e1", `<p><b>Line by line:</b> <code>left</code> starts at the first index and <code>right</code> at the last. While they haven't met, we swap the two ends in one line with tuple unpacking: <code>a[left], a[right] = a[right], a[left]</code>. Then both pointers step towards the middle. When they meet or cross, every pair has been swapped. No new list is made, so the memory used is O(1).</p>`);
  walk("m15-l3-e3", `<p><b>Line by line:</b> <code>seen</code> (a set) answers "have I kept this already?" in O(1), while <code>result</code> (a list) keeps the original order. For each <code>x</code>, if it's new we add it to both. Duplicates are skipped. Using a set for the check is what makes it O(n) instead of the O(n²) of checking <code>x not in result</code> on a list.</p>`);

  // ── l4: hashing ──
  add("m15-l4",
    { t: "mistake", html: `<p>Using a list as the "memory" instead of a set or dictionary:</p><pre class="code">seen = []\nif target - x in seen:   # O(n) search every time!</pre><p>The code looks identical to the fast version but secretly does a full scan each time. <b>Fix:</b> use <code>seen = {}</code> (when you need to remember an index or count) or <code>seen = set()</code> (when you only need "yes/no"). Another trap: lists can't be dictionary keys, so to group anagrams use a string or tuple key like <code>"".join(sorted(w))</code>.</p>` },
    { t: "fun", html: `<p>Hash maps are probably the most used data structure in industry. Python's own variables live in dictionaries. Caches like Redis (used by Twitter/X and GitHub) are giant hash maps. When you type a username on Instagram and it instantly says "taken", that's a hash lookup.</p>` },
  );
  walk("m15-l4-e1", `<p><b>Line by line:</b> <code>seen</code> maps a value to its index. For each <code>x</code> we compute the partner <code>target - x</code>. If that partner is already a key, we found the pair and return <code>[seen[target - x], i]</code>: the earlier index first. Otherwise store <code>seen[x] = i</code>. Check first, store second, so a number is never paired with itself. One pass: O(n).</p>`);
  walk("m15-l4-e2", `<p><b>Line by line:</b> words that are anagrams have the same letters, so sorting the letters gives them the same <b>key</b>: "eat", "tea" and "ate" all become "aet". <code>groups.setdefault(key, [])</code> returns the list for that key, creating an empty one the first time, and <code>.append(w)</code> drops the word in. Finally <code>list(groups.values())</code> returns just the groups.</p>`);
  walk("m15-l4-e4", `<p><b>Line by line:</b> the first loop counts every character with <code>counts.get(ch, 0) + 1</code>. The second loop uses <code>enumerate</code> because the task wants the <b>index</b>, not the character. The first index whose character has count 1 is returned. If none, we return <code>-1</code>, the usual "not found" signal for index questions.</p>`);

  // ── l5: prefix sums ──
  add("m15-l5",
    { t: "mistake", html: `<p>Off-by-one with prefix arrays:</p><pre class="code">range_sum = prefix[r] - prefix[l]   # misses nums[r]!</pre><p>Because <code>prefix[0]</code> is 0 and <code>prefix[i]</code> holds the sum of the first <i>i</i> items, the sum from <code>l</code> to <code>r</code> inclusive is <code>prefix[r + 1] - prefix[l]</code>. <b>Fix:</b> test with a tiny example like <code>[3, 1, 4]</code>, l = r = 0: the answer must be 3.</p>` },
    { t: "fun", html: `<p>Prefix sums are how fitness apps instantly show "steps this week" without re-adding every day, and how banking dashboards show running balances. In image processing, a 2D version called an "integral image" lets cameras detect faces quickly by summing rectangles in O(1).</p>` },
  );
  L("m15-l5").simpler += `<p>Another way to see it: a prefix array is a running total written down at every step, like the odometer in a car. To know how far you drove between two towns, you don't re-drive the road, you subtract the two odometer readings.</p>`;
  walk("m15-l5-e1", `<p><b>Line by line:</b> <code>prefix = [0]</code> starts with a 0 so that "sum of nothing" exists. Each new entry is the previous total plus the next number: <code>prefix[-1] + x</code>. To get the sum from index <code>l</code> to <code>r</code>, take everything up to <code>r</code> (<code>prefix[r + 1]</code>) and subtract everything before <code>l</code> (<code>prefix[l]</code>). Building is O(n) once; every query is O(1).</p>`);
  walk("m15-l5-e3", `<p><b>Line by line:</b> <code>result[i]</code> must end up as (product of everything left of i) × (product of everything right of i). The first loop walks left to right: it stores <code>left</code>, the product so far, then multiplies <code>nums[i]</code> in. The second loop walks right to left, multiplying each slot by <code>right</code>, the product of everything after it. Two passes, no division, O(n).</p>`);

  // ── l6: matrices ──
  add("m15-l6",
    { t: "mistake", html: `<p>Creating a grid with multiplication of lists:</p><pre class="code">grid = [[0] * 3] * 3\ngrid[0][0] = 9\nprint(grid)   # [[9, 0, 0], [9, 0, 0], [9, 0, 0]]  surprise!</pre><p>All three rows are the <i>same</i> list object, so changing one changes them all. <b>Fix:</b> <code>grid = [[0] * 3 for _ in range(3)]</code> creates a fresh row each time. Also watch row/column order: it's <code>grid[row][col]</code>, and <code>len(grid)</code> is the number of rows while <code>len(grid[0])</code> is the number of columns.</p>` },
    { t: "fun", html: `<p>Every photo is a matrix of pixels, so "rotate 90°" in your phone's photo editor is literally the transpose-then-reverse trick from this lesson. Spreadsheets, chess engines, Minesweeper (counting neighbours!) and the maps in games are all 2D grids.</p>` },
  );
  L("m15-l6").simpler += `<p>Picture a cinema seating chart: the row letter is the first index and the seat number is the second. Moving around the grid means changing row and seat numbers carefully so you never walk off the edge of the cinema.</p>`;
  walk("m15-l6-e1", `<p><b>Line by line:</b> an empty matrix returns <code>[]</code>. The transposed matrix has the rows and columns swapped, so it needs <code>cols</code> rows of length <code>rows</code>: <code>[[0] * rows for _ in range(cols)]</code>. The double loop visits every cell and copies <code>m[r][c]</code> into <code>t[c][r]</code>, which mirrors the matrix across its diagonal.</p>`);
  walk("m15-l6-e3", `<p><b>Line by line:</b> the first double loop transposes in place, but only for <code>c > r</code> (above the diagonal); swapping both halves would undo every swap. After transposing, each row is reversed with <code>row.reverse()</code>. Transpose + reverse rows = a 90° clockwise turn. Try it on a 2×2 grid by hand to see it.</p>`);
})();
