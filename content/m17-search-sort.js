COURSE.add({
  id: "m17",
  title: "Binary Search, Sorting & Intervals",
  tagline: "Halve the problem every step, sort to reveal structure, and tame overlapping ranges.",
  lessons: [
    {
      id: "m17-l1",
      title: "Binary search: the template and off-by-one errors",
      minutes: 22,
      intro: "The most famous algorithm in interviews, and the one people get subtly wrong most often. Let's get it right forever.",
      body: [
        { t: "text", html: `<p>Imagine a <b>sorted</b> list of a million numbers, and you want to know where 742,113 is. Checking every number one by one (a <i>linear search</i>) could take a million steps. <b>Binary search</b> takes about <b>20</b>.</p>
<p>The idea: look at the <b>middle</b> element. If it's the target, done. If it's too small, the target can only be in the <i>right half</i>, so throw the left half away. If it's too big, throw the right half away. Every step halves what's left: 1,000,000 → 500,000 → 250,000 → … → 1.</p>
<h3>How to recognise a binary search problem</h3>
<ul><li>The input is <b>sorted</b> (or can be sorted once and searched many times).</li>
<li>The task asks you to <b>find</b> a value, a position, or a boundary ("first", "last", "smallest that works").</li>
<li>The input is huge, or the problem says "in O(log n)".</li>
<li>There's a yes/no question whose answers look like <code>no no no no yes yes yes</code>. (You'll exploit this in lesson 4.)</li></ul>` },
        { t: "analogy", html: `It's the "guess my number from 1 to 100" game. A smart player never guesses 1, 2, 3… They guess 50. "Higher!" Then 75. "Lower!" Then 62. Each guess cuts the possibilities in half, so 7 guesses are always enough for 100 numbers.` },
        { t: "text", html: `<h3>The template</h3><p>Learn this version by heart. Every line has a reason, and the comments say what it is.</p>` },
        { t: "code", code: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1      # search space is nums[lo..hi], BOTH ends included
    while lo <= hi:                # the space is empty only when lo > hi
        mid = (lo + hi) // 2       # middle index (rounded down)
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            lo = mid + 1           # mid is too small, and so is everything left of it
        else:
            hi = mid - 1           # mid is too big, and so is everything right of it
    return -1                      # the space became empty: target isn't here

print(binary_search([2, 5, 8, 12, 16, 23, 38], 23))
print(binary_search([2, 5, 8, 12, 16, 23, 38], 7))`, run: true },
        { t: "text", html: `<p>Let's dry-run the <b>unsuccessful</b> search for 7 in <code>[2, 5, 8, 12, 16, 23, 38]</code> (indexes 0 to 6). Watch the space <code>lo..hi</code> shrink until it's empty.</p>` },
        { t: "table", head: ["lo", "hi", "mid", "nums[mid]", "compare with 7", "action"], rows: [
          ["0", "6", "3", "12", "12 > 7", "hi = mid - 1 = 2"],
          ["0", "2", "1", "5", "5 < 7", "lo = mid + 1 = 2"],
          ["2", "2", "2", "8", "8 > 7", "hi = mid - 1 = 1"],
          ["2", "1", "-", "-", "lo > hi", "space empty, return -1"],
        ], caption: "Only 3 comparisons to prove 7 isn't in the list." },
        { t: "text", html: `<h3>The off-by-one traps</h3>
<p>Almost every binary search bug comes from three decisions not matching each other. Ask yourself these three questions and make the answers agree:</p>` },
        { t: "steps", title: "The three questions", items: [
          "<b>What is the search space?</b> Here, <code>nums[lo..hi]</code> with both ends included, so we start with <code>hi = len(nums) - 1</code>.",
          "<b>When is it empty?</b> With both ends included, a space like <code>lo = hi = 4</code> still has one element! It's only empty when <code>lo &gt; hi</code>. So the loop is <code>while lo &lt;= hi</code>.",
          "<b>How do I shrink it, always making progress?</b> We already checked <code>mid</code>, so exclude it: <code>lo = mid + 1</code> or <code>hi = mid - 1</code>. If you wrote <code>lo = mid</code>, the loop could get stuck forever on two elements.",
        ]},
        { t: "warn", html: `Mixing styles is the classic bug: <code>while lo &lt; hi</code> with <code>hi = len(nums) - 1</code> stops one step too early and never checks the last remaining element. Searching for 4 in <code>[4]</code> would say "not found".` },
        { t: "predict", code: `nums = [1, 3, 5, 7, 9, 11, 13]
lo, hi = 0, len(nums) - 1
steps = 0
while lo <= hi:
    mid = (lo + hi) // 2
    steps += 1
    if nums[mid] == 13:
        break
    elif nums[mid] < 13:
        lo = mid + 1
    else:
        hi = mid - 1
print(mid, steps)`, answer: "6 3", explain: "Step 1: lo=0, hi=6, mid=3 (value 7), too small, so lo=4. Step 2: mid=5 (value 11), too small, so lo=6. Step 3: mid=6 (value 13), found. So mid is 6 after 3 steps." },
        { t: "predict", code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(search([4], 4))
print(search([1, 2, 3], 3))`, answer: "-1\n-1", explain: "This is the mismatched version. For [4], lo = hi = 0, and 0 &lt; 0 is False, so the loop never runs. For [1, 2, 3], after one step lo = hi = 2, the loop stops before checking index 2. Both searches wrongly say -1: the last remaining element is never checked." },
        { t: "predict", code: `n = 1000000
steps = 0
while n > 1:
    n = n // 2
    steps += 1
print(steps)`, answer: "19", explain: "Halving a million until 1 is left takes about log2(1,000,000), which is just under 20. That's why binary search on a million items needs only about 20 comparisons." },
        { t: "parsons", q: "Rebuild the binary search template. Think: what must be set up before the loop, and which line belongs to which branch?", lines: [
          "def binary_search(nums, target):",
          "    lo, hi = 0, len(nums) - 1",
          "    while lo <= hi:",
          "        mid = (lo + hi) // 2",
          "        if nums[mid] == target:",
          "            return mid",
          "        elif nums[mid] < target:",
          "            lo = mid + 1",
          "        else:",
          "            hi = mid - 1",
          "    return -1",
        ], explain: "Set up the space, loop while it isn't empty, compute mid, then compare. Too small means move lo past mid; too big means move hi before mid. Only after the loop do we give up with -1." },
        { t: "tip", html: `In Python, <code>(lo + hi) // 2</code> is safe. In languages like Java or C++, huge indexes can overflow, so people write <code>lo + (hi - lo) // 2</code>. It's the same number, and it's a nice detail to mention in an interview.` },
        { t: "quiz", label: "Which pattern?", q: "A phone book app stores 10 million names in alphabetical order. You need to check whether \"Hari Kumar\" is in it, as fast as possible. Which approach fits?", options: ["Check every name from the start", "Binary search on the sorted names", "Sort the names again, then check every name", "Use a sliding window"], answer: 1, explain: "The data is already sorted and you're looking for one item, so binary search is the textbook fit: about 24 comparisons instead of up to 10 million." },
        { t: "quiz", label: "Complexity check", q: "Roughly how many comparisons does binary search need on a sorted list of 1,000,000 items in the worst case?", options: ["About 20", "About 1,000", "About 500,000", "About 1,000,000"], answer: 0, explain: "Each comparison halves the space, so it's about log2(1,000,000), roughly 20. That's O(log n) time." },
      ],
      simpler: `<p>Open a printed dictionary to look up "pizza". You don't start at "a". You open it in the middle, see "m", and know "pizza" is later, so you ignore the whole first half. Open the middle of what's left, and so on. A few flips and you're there.</p>
<p>In code: keep two fingers, <code>lo</code> at the start and <code>hi</code> at the end. Look at the middle. Too small? Move <code>lo</code> just after the middle. Too big? Move <code>hi</code> just before it. If your fingers cross (<code>lo &gt; hi</code>), the word isn't in the dictionary.</p>`,
      exercises: [
        {
          id: "m17-l1-e1",
          title: "Write binary search",
          prompt: `<p>Write <code>binary_search(nums, target)</code>. <code>nums</code> is sorted in increasing order with no duplicates. Return the <b>index</b> of <code>target</code>, or <code>-1</code> if it isn't there.</p><p>It must be a real binary search: the checker counts how many times your code looks at the list, and on 1,000,000 items it must be fewer than 50 looks. (So no <code>in</code>, <code>.index()</code> or loops over the whole list.)</p>`,
          starter: `def binary_search(nums, target):\n    # your code here\n    return -1\n`,
          hints: [
            "Start with <code>lo, hi = 0, len(nums) - 1</code>.",
            "Loop <code>while lo &lt;= hi:</code> and compute <code>mid = (lo + hi) // 2</code>.",
            "If <code>nums[mid] &lt; target</code>, the answer is to the right: <code>lo = mid + 1</code>. Otherwise if it's bigger, <code>hi = mid - 1</code>.",
          ],
          solution: `def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1`,
          explain: `<p>The search space <code>lo..hi</code> includes both ends, so the loop runs while it has at least one element (<code>lo &lt;= hi</code>). Each comparison removes <code>mid</code> and everything on its wrong side, so the space halves each time: O(log n).</p>`,
          tests: `
class Spy(list):
    def __init__(self, data):
        super().__init__(data); self.reads = 0
    def __getitem__(self, i):
        self.reads += len(range(*i.indices(len(self)))) if isinstance(i, slice) else 1
        return list.__getitem__(self, i)
    def __iter__(self):
        self.reads += len(self); return list.__iter__(self)
    def __contains__(self, x):
        self.reads += len(self); return list.__contains__(self, x)
    def index(self, *a):
        self.reads += len(self); return list.index(self, *a)
cases = [([2, 5, 8, 12, 16, 23, 38], 23, 5), ([2, 5, 8, 12, 16, 23, 38], 7, -1), ([2, 5, 8, 12, 16, 23, 38], 2, 0),
         ([2, 5, 8, 12, 16, 23, 38], 38, 6), ([], 3, -1), ([4], 4, 0), ([4], 5, -1), ([-10, -3, 0, 1], -3, 1), ([1, 2], 2, 1), ([1, 2], 0, -1), ([1, 2], 3, -1)]
for nums, t, want in cases:
    got = binary_search(list(nums), t)
    assert got == want, f"binary_search({nums}, {t}) should return {want}, but returned {got}"
big = Spy(range(0, 2000000, 2))
for t, want in [(742112, 371056), (1999998, 999999), (0, 0), (742113, -1), (-5, -1)]:
    big.reads = 0
    got = binary_search(big, t)
    assert got == want, f"On the big list, searching {t} should return {want}, got {got}"
    assert big.reads < 50, f"Correct answer, but your code looked at the list {big.reads} times for one search. Binary search needs about 20."
`,
        },
        {
          id: "m17-l1-e2",
          title: "Fix the bug: the search that misses",
          prompt: `<p>Your teammate wrote this binary search. It passes their quick test, but users report that some numbers that <i>are</i> in the list come back as <code>-1</code>. Find and fix the bug. Change as little as possible.</p>`,
          starter: `def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(binary_search([1, 3, 5, 7, 9], 3))   # works...\nprint(binary_search([1, 3, 5, 7, 9], 9))   # ...but this says -1!\n`,
          hints: [
            "Trace <code>binary_search([1, 3, 5, 7, 9], 9)</code> by hand. What are lo and hi when the loop stops?",
            "When <code>lo == hi</code>, there is still one element left to check. Does the loop condition allow that?",
            "The space includes both ends, so the loop must be <code>while lo &lt;= hi</code>.",
          ],
          solution: `def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(binary_search([1, 3, 5, 7, 9], 3))\nprint(binary_search([1, 3, 5, 7, 9], 9))`,
          explain: `<p>With <code>hi = len(nums) - 1</code> the space <code>lo..hi</code> includes both ends. When <code>lo == hi</code> there's one element left, but <code>while lo &lt; hi</code> stops before checking it. One character, <code>&lt;=</code>, makes the three decisions agree again.</p>`,
          tests: `
import itertools
for n in range(0, 9):
    nums = [3 * i + 1 for i in range(n)]
    for t in range(-1, 3 * n + 2):
        want = nums.index(t) if t in nums else -1
        got = binary_search(list(nums), t)
        assert got == want, f"binary_search({nums}, {t}) should return {want}, but returned {got}"
`,
        },
        {
          id: "m17-l1-e3",
          title: "Make it fast: membership checks",
          prompt: `<p><code>count_present(nums, queries)</code> returns how many of the <code>queries</code> appear in <code>nums</code>. <code>nums</code> is sorted. The starter code is correct but slow: <code>q in nums</code> scans the whole list for every query, so it's O(n × q).</p><p>Make it fast. With 20,000 numbers and 20,000 queries it must finish in under 0.4 seconds. You can use your binary search, or another idea from earlier modules.</p>`,
          starter: `def count_present(nums, queries):\n    count = 0\n    for q in queries:\n        if q in nums:        # scans the whole list every time\n            count += 1\n    return count\n`,
          hints: [
            "Which data structure from module 7 can answer \"is x in here?\" in one step on average?",
            "Option A: <code>seen = set(nums)</code> once, then check <code>q in seen</code>. That's O(n + q).",
            "Option B: binary search each query, which is O(q log n). Both are fast enough.",
          ],
          solution: `def count_present(nums, queries):\n    seen = set(nums)\n    count = 0\n    for q in queries:\n        if q in seen:\n            count += 1\n    return count`,
          explain: `<p>Building a set costs O(n) once, and then each lookup is O(1) on average, so the total is O(n + q) instead of O(n × q). Binary search per query (O(q log n)) also works and uses no extra memory. Both turn about 400 million steps into well under a million.</p>`,
          tests: `
import time, random
for nums, qs, want in [([1, 3, 5], [1, 2, 3, 4, 5], 3), ([], [1, 2], 0), ([2, 4], [], 0), ([1, 2, 3], [3, 3, 3], 3), ([-5, 0, 5], [-5, 5, 6], 2)]:
    got = count_present(list(nums), list(qs))
    assert got == want, f"count_present({nums}, {qs}) should be {want}, got {got}"
rng = random.Random(7)
nums = list(range(0, 40000, 2))
qs = [rng.randrange(40000) for _ in range(20000)]
want = sum(1 for q in qs if q % 2 == 0)
t0 = time.perf_counter()
got = count_present(nums, qs)
took = time.perf_counter() - t0
assert got == want, f"On the big test the answer should be {want}, got {got}"
assert took < 0.4, f"Correct, but it took {took:.2f}s on 20,000 x 20,000. It needs to be under 0.4s, so avoid scanning the list for every query."
`,
        },
      ],
      recap: [
        "Binary search needs <b>sorted</b> data and halves the search space each step: O(log n).",
        "Template: <code>lo, hi = 0, len - 1</code>, <code>while lo &lt;= hi</code>, <code>mid = (lo + hi) // 2</code>, then <code>lo = mid + 1</code> or <code>hi = mid - 1</code>.",
        "Avoid off-by-one bugs by making three answers agree: what the space is, when it's empty, and how it shrinks.",
        "A set gives O(1) average membership checks: often the simplest way to speed up repeated \"is x in here?\" questions.",
      ],
    },
    {
      id: "m17-l2",
      title: "Boundaries: first, last, count and insert position",
      minutes: 22,
      intro: "When there are duplicates, \"find any match\" isn't enough. Learn the lower-bound template that finds edges.",
      body: [
        { t: "text", html: `<p>In <code>[1, 3, 3, 3, 5, 8]</code>, the plain binary search might return index 1, 2 or 3 for target 3. Often you need something more exact:</p>
<ul><li>the <b>first</b> position of 3 (index 1)</li><li>the <b>last</b> position of 3 (index 3)</li><li><b>how many</b> 3s there are (3)</li><li>where 4 <b>would be inserted</b> to keep the list sorted (index 4)</li></ul>
<p>All four come from one idea: the <b>lower bound</b>, the first index whose value is <code>&gt;= target</code>.</p>
<h3>How to recognise it</h3><p>Sorted data plus words like <i>first</i>, <i>last</i>, <i>how many</i>, <i>insert position</i>, <i>smallest value that is at least…</i>, or <i>how many items are below x</i>.</p>` },
        { t: "analogy", html: `In a library, books are sorted by author. "Is there a book by Kumar?" is a plain search. "Where does the Kumar section <i>start</i>?" is a boundary search: you keep going left while you're still inside the Kumar section, until you find its first book.` },
        { t: "text", html: `<h3>The lower-bound template (half-open style)</h3><p>This second template uses a <b>half-open</b> space <code>nums[lo:hi]</code>: <code>lo</code> is included, <code>hi</code> is not. That's why it starts at <code>hi = len(nums)</code> and loops <code>while lo &lt; hi</code>. When <code>mid</code> <i>might be</i> the answer, we keep it with <code>hi = mid</code> instead of throwing it away.</p>` },
        { t: "code", code: `def lower_bound(nums, target):
    lo, hi = 0, len(nums)          # space is nums[lo:hi], hi NOT included
    while lo < hi:                 # empty when lo == hi
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1           # mid is too small: the answer is to the right
        else:
            hi = mid               # mid is >= target: it could be the answer, keep it
    return lo                      # first index with nums[i] >= target

nums = [1, 3, 3, 3, 5, 8]
print(lower_bound(nums, 3))   # first 3
print(lower_bound(nums, 4))   # where 4 would go
print(lower_bound(nums, 9))   # past the end`, run: true },
        { t: "table", head: ["lo", "hi", "mid", "nums[mid]", "nums[mid] < 3?", "action"], rows: [
          ["0", "6", "3", "3", "no", "hi = 3"],
          ["0", "3", "1", "3", "no", "hi = 1"],
          ["0", "1", "0", "1", "yes", "lo = 1"],
          ["1", "1", "-", "-", "lo == hi", "return 1"],
        ], caption: "lower_bound([1, 3, 3, 3, 5, 8], 3): even after finding a 3 at index 3, it keeps going left to find the FIRST one." },
        { t: "text", html: `<p>Change one character and you get the <b>upper bound</b>, the first index whose value is <code>&gt; target</code>: use <code>if nums[mid] &lt;= target</code>. Then:</p>
<ul><li>first occurrence = <code>lower_bound</code> (if the value there equals target)</li>
<li>last occurrence = <code>upper_bound - 1</code> (if the value there equals target)</li>
<li>count = <code>upper_bound - lower_bound</code></li>
<li>insert position = <code>lower_bound</code></li></ul>
<p>Python has these built in, in the <code>bisect</code> module. <code>bisect_left</code> is lower bound and <code>bisect_right</code> is upper bound. Use them in real code, but be able to write them yourself for interviews.</p>` },
        { t: "code", code: `from bisect import bisect_left, bisect_right, insort

nums = [1, 3, 3, 3, 5, 8]
print(bisect_left(nums, 3), bisect_right(nums, 3))
print("count of 3:", bisect_right(nums, 3) - bisect_left(nums, 3))
insort(nums, 4)        # insert while keeping the list sorted
print(nums)`, run: true },
        { t: "predict", code: `from bisect import bisect_left, bisect_right
nums = [2, 2, 2, 7, 9]
print(bisect_left(nums, 2), bisect_right(nums, 2), bisect_left(nums, 8))`, answer: "0 3 4", explain: "The first 2 is at index 0 (bisect_left). bisect_right gives the index just after the last 2, which is 3. 8 would go between 7 and 9, at index 4." },
        { t: "predict", code: `def upper_bound(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] <= target:
            lo = mid + 1
        else:
            hi = mid
    return lo

scores = [10, 20, 20, 20, 30]
print(upper_bound(scores, 20) - 1)
print(upper_bound(scores, 5))`, answer: "3\n0", explain: "The first value greater than 20 is 30 at index 4, so the last 20 is at index 4 - 1 = 3. Nothing is less than or equal to 5, so the upper bound of 5 is 0." },
        { t: "parsons", q: "Put the lower-bound function in order. Watch out: this is the half-open template, not the one from lesson 1.", lines: [
          "def lower_bound(nums, target):",
          "    lo, hi = 0, len(nums)",
          "    while lo < hi:",
          "        mid = (lo + hi) // 2",
          "        if nums[mid] < target:",
          "            lo = mid + 1",
          "        else:",
          "            hi = mid",
          "    return lo",
          "print(lower_bound([1, 3, 3, 5], 3))",
        ], output: "1", explain: "hi starts at len(nums) because hi is excluded. Too-small mids are thrown away with lo = mid + 1; a mid that might be the answer is kept with hi = mid. When lo meets hi, that's the boundary." },
        { t: "tip", html: `Two templates, two styles. Lesson 1 (<code>lo &lt;= hi</code>, <code>hi = mid - 1</code>) is for "find this exact value". This lesson (<code>lo &lt; hi</code>, <code>hi = mid</code>) is for "find the boundary". Don't mix their lines!` },
        { t: "quiz", label: "Which pattern?", q: "Exam scores are stored in a sorted list. How do you count how many students scored from 60 to 79 (inclusive) quickly?", options: ["Loop over every score and count", "bisect_left(scores, 80) - bisect_left(scores, 60)", "A sliding window of size 20", "Sort the list again first"], answer: 1, explain: "bisect_left(scores, 60) is the first index with a score of at least 60, and bisect_left(scores, 80) is the first with at least 80. Everything between them is 60 to 79. Two binary searches: O(log n)." },
        { t: "quiz", label: "Complexity check", q: "You count how many times x appears in a sorted list of n numbers using lower and upper bound. What's the time complexity?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 1, explain: "Two binary searches, each O(log n). Even if x appears a million times, you never walk through the copies one by one." },
      ],
      simpler: `<p>Imagine a row of 1,000 people sorted by height, and many people are exactly 170 cm. You want the <b>first</b> 170 cm person. Look at the middle person. If they're shorter than 170, the first 170 is to the right. If they're 170 or taller, the first 170 is here <i>or to the left</i>, so keep this person as a candidate and look left. Keep halving until only one spot is left: that's the start of the 170 group.</p>`,
      exercises: [
        {
          id: "m17-l2-e1",
          title: "First and last position",
          prompt: `<p>Write <code>first_and_last(nums, target)</code>. <code>nums</code> is sorted and may contain duplicates. Return <code>[first_index, last_index]</code> of target, or <code>[-1, -1]</code> if it's not there.</p><p>It must be O(log n) even when the list is full of copies of the target. The checker counts list reads.</p>`,
          starter: `def first_and_last(nums, target):\n    # your code here\n    return [-1, -1]\n`,
          hints: [
            "Write a lower-bound helper: the first index with <code>nums[i] &gt;= target</code>.",
            "The last index is (first index with <code>nums[i] &gt; target</code>) minus 1. That's the same helper with <code>&lt;=</code> instead of <code>&lt;</code>.",
            "If the lower bound is <code>len(nums)</code> or <code>nums[lower] != target</code>, the target isn't there.",
          ],
          solution: `def first_and_last(nums, target):\n    def bound(strict):\n        lo, hi = 0, len(nums)\n        while lo < hi:\n            mid = (lo + hi) // 2\n            if nums[mid] < target or (not strict and nums[mid] == target):\n                lo = mid + 1\n            else:\n                hi = mid\n        return lo\n    first = bound(True)\n    if first == len(nums) or nums[first] != target:\n        return [-1, -1]\n    last = bound(False) - 1\n    return [first, last]`,
          explain: `<p><code>bound(True)</code> is the lower bound (first value &gt;= target). <code>bound(False)</code> also moves right past values equal to the target, so it's the upper bound. The last copy is just before the upper bound. Two binary searches: O(log n), no matter how many copies there are.</p>`,
          tests: `
class Spy(list):
    def __init__(self, data):
        super().__init__(data); self.reads = 0
    def __getitem__(self, i):
        self.reads += len(range(*i.indices(len(self)))) if isinstance(i, slice) else 1
        return list.__getitem__(self, i)
    def __iter__(self):
        self.reads += len(self); return list.__iter__(self)
    def __contains__(self, x):
        self.reads += len(self); return list.__contains__(self, x)
    def index(self, *a):
        self.reads += len(self); return list.index(self, *a)
    def count(self, x):
        self.reads += len(self); return list.count(self, x)
def ref(nums, t):
    if t not in nums: return [-1, -1]
    return [nums.index(t), len(nums) - 1 - nums[::-1].index(t)]
cases = [([5, 7, 7, 8, 8, 10], 8), ([5, 7, 7, 8, 8, 10], 6), ([], 0), ([1], 1), ([2, 2], 2), ([1, 2, 3], 1), ([1, 2, 3], 3), ([-3, -3, 0, 4, 4, 4], 4), ([-3, -3, 0, 4, 4, 4], -3)]
for nums, t in cases:
    got = first_and_last(list(nums), t)
    want = ref(nums, t)
    assert list(got) == want, f"first_and_last({nums}, {t}) should be {want}, got {got}"
big = Spy([1] * 10 + [5] * 500000 + [9] * 10)
got = first_and_last(big, 5)
assert list(got) == [10, 500009], f"On a list with 500,000 fives the answer is [10, 500009], got {got}"
assert big.reads < 120, f"Correct, but your code read the list {big.reads} times. Walking through the duplicates is O(n); use two binary searches."
`,
        },
        {
          id: "m17-l2-e2",
          title: "Search insert position",
          prompt: `<p>Write <code>search_insert(nums, target)</code>: <code>nums</code> is sorted with no duplicates. If target is in the list, return its index; otherwise return the index where it <b>would be inserted</b> to keep the list sorted.</p><p>Write the binary search yourself (no <code>bisect</code>).</p><pre class="expected">search_insert([1, 3, 5, 6], 5)  ->  2\nsearch_insert([1, 3, 5, 6], 2)  ->  1\nsearch_insert([1, 3, 5, 6], 7)  ->  4</pre>`,
          starter: `def search_insert(nums, target):\n    # your code here\n    return 0\n`,
          hints: [
            "This is exactly the lower bound: the first index with <code>nums[i] &gt;= target</code>.",
            "Use <code>lo, hi = 0, len(nums)</code> and <code>while lo &lt; hi</code>.",
            "If <code>nums[mid] &lt; target</code> then <code>lo = mid + 1</code>, else <code>hi = mid</code>. Return <code>lo</code>.",
          ],
          solution: `def search_insert(nums, target):\n    lo, hi = 0, len(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo`,
          explain: `<p>"Where would it go" means "the first position whose value is at least target", which is the lower bound. When the target exists, that's its own index. Starting with <code>hi = len(nums)</code> allows the answer "at the very end".</p>`,
          tests: `
from bisect import bisect_left
assert "bisect" not in _src, "Nice idea, but write the binary search yourself here (no bisect)."
cases = [([1, 3, 5, 6], 5), ([1, 3, 5, 6], 2), ([1, 3, 5, 6], 7), ([1, 3, 5, 6], 0), ([], 4), ([2], 2), ([2], 1), ([2], 3), ([-5, -1, 4], -2)]
for nums, t in cases:
    got = search_insert(list(nums), t)
    want = bisect_left(nums, t)
    assert got == want, f"search_insert({nums}, {t}) should be {want}, got {got}"
for n in range(12):
    nums = list(range(0, 2 * n, 2))
    for t in range(-1, 2 * n + 1):
        got = search_insert(list(nums), t)
        assert got == bisect_left(nums, t), f"search_insert({nums}, {t}) should be {bisect_left(nums, t)}, got {got}"
`,
        },
        {
          id: "m17-l2-e3",
          title: "Fix the bug: first bad version",
          prompt: `<p>Versions <code>1..n</code> of an app were released. At some point a bug crept in, and every version after that is also bad: <code>good good good bad bad</code>. <code>is_bad(v)</code> tells you if version v is bad. <code>first_bad_version(n, is_bad)</code> should return the first bad one.</p><p>This code is <i>almost</i> right. It works for some cases but returns the wrong version for others. Fix it.</p>`,
          starter: `def first_bad_version(n, is_bad):\n    lo, hi = 1, n\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if is_bad(mid):\n            hi = mid - 1\n        else:\n            lo = mid + 1\n    return lo\n\n# versions 1..5, the first bad one is 3\nprint(first_bad_version(5, lambda v: v >= 3))   # should print 3\n`,
          hints: [
            "Trace the example: n = 5, first bad = 3. What happens when mid = 3?",
            "If <code>mid</code> is bad, it might BE the first bad version. Is it safe to throw it away with <code>hi = mid - 1</code>?",
            "This is a boundary search with <code>while lo &lt; hi</code>, so a candidate answer must be kept: <code>hi = mid</code>.",
          ],
          solution: `def first_bad_version(n, is_bad):\n    lo, hi = 1, n\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if is_bad(mid):\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n\nprint(first_bad_version(5, lambda v: v >= 3))`,
          explain: `<p>A bad <code>mid</code> could be the first bad version, so we must keep it in the space: <code>hi = mid</code>. A good <code>mid</code> is definitely not the answer, so <code>lo = mid + 1</code> is right. With <code>hi = mid - 1</code>, the first bad version could be thrown away and the loop ends on a good one.</p>`,
          tests: `
for n in range(1, 40):
    for first in range(1, n + 1):
        calls = [0]
        def is_bad(v, first=first):
            calls[0] += 1
            return v >= first
        got = first_bad_version(n, is_bad)
        assert got == first, f"With n = {n} and first bad version {first}, you returned {got}"
calls = [0]
def is_bad(v):
    calls[0] += 1
    return v >= 1702766719
got = first_bad_version(2 ** 31 - 1, is_bad)
assert got == 1702766719, f"For n = 2**31 - 1 the answer is 1702766719, got {got}"
assert calls[0] <= 40, f"is_bad was called {calls[0]} times; binary search needs about 31"
`,
        },
        {
          id: "m17-l2-e4",
          title: "Make it fast: counting numbers in ranges",
          prompt: `<p><code>count_in_ranges(nums, ranges)</code>: <code>nums</code> is sorted; <code>ranges</code> is a list of <code>(a, b)</code> pairs. For each pair, count how many numbers <code>x</code> in nums satisfy <code>a &lt;= x &lt;= b</code>. Return the list of counts.</p><p>The starter is correct but scans all of <code>nums</code> for every range. With 20,000 numbers and 8,000 ranges it must finish in under 0.3 seconds.</p>`,
          starter: `def count_in_ranges(nums, ranges):\n    result = []\n    for a, b in ranges:\n        count = 0\n        for x in nums:\n            if a <= x <= b:\n                count += 1\n        result.append(count)\n    return result\n`,
          hints: [
            "How many numbers are <code>&lt;= b</code>? That's an upper bound. How many are <code>&lt; a</code>? That's a lower bound.",
            "Count in [a, b] = <code>bisect_right(nums, b) - bisect_left(nums, a)</code>.",
            "Here you may use <code>from bisect import bisect_left, bisect_right</code>.",
          ],
          solution: `from bisect import bisect_left, bisect_right\n\ndef count_in_ranges(nums, ranges):\n    return [bisect_right(nums, b) - bisect_left(nums, a) for a, b in ranges]`,
          explain: `<p>Instead of looking at every number (O(n) per range), two binary searches find the edges of the range in O(log n). Total: O(q log n) instead of O(q × n), about 30 steps per range instead of 20,000.</p>`,
          tests: `
import time, random
cases = [([1, 2, 3, 4, 5], [(2, 4), (0, 0), (5, 9), (1, 5)], [3, 0, 1, 5]), ([], [(1, 2)], [0]), ([3, 3, 3], [(3, 3), (4, 5)], [3, 0]), ([-5, -2, 0, 7], [(-3, 0)], [2])]
for nums, rs, want in cases:
    got = count_in_ranges(list(nums), list(rs))
    assert list(got) == want, f"count_in_ranges({nums}, {rs}) should be {want}, got {got}"
rng = random.Random(11)
nums = sorted(rng.randrange(100000) for _ in range(20000))
rs = []
for _ in range(8000):
    a = rng.randrange(100000)
    rs.append((a, a + rng.randrange(5000)))
from bisect import bisect_left, bisect_right
want = [bisect_right(nums, b) - bisect_left(nums, a) for a, b in rs]
t0 = time.perf_counter()
got = count_in_ranges(nums, rs)
took = time.perf_counter() - t0
assert list(got) == want, "Your counts on the big test are wrong"
assert took < 0.3, f"Correct, but it took {took:.2f}s. It must be under 0.3s: find the range edges with binary search instead of scanning."
`,
        },
      ],
      recap: [
        "Lower bound = first index with value <code>&gt;= target</code>; upper bound = first index with value <code>&gt; target</code>.",
        "Half-open template: <code>hi = len(nums)</code>, <code>while lo &lt; hi</code>, keep candidates with <code>hi = mid</code>.",
        "first = lower, last = upper - 1, count = upper - lower, insert position = lower.",
        "<code>bisect_left</code> / <code>bisect_right</code> / <code>insort</code> are the built-in versions.",
        "\"Good good good bad bad\" problems (first bad version) are boundary searches too.",
      ],
    },
    {
      id: "m17-l3",
      title: "Modified binary search: rotated arrays and peaks",
      minutes: 22,
      intro: "Binary search works even when the list isn't fully sorted, as long as you can always tell which half to throw away.",
      body: [
        { t: "text", html: `<p>Binary search isn't really about sorted lists. It's about this question: <b>can I look at the middle and decide which half can't contain the answer?</b> If yes, you get O(log n).</p>
<p>A <b>rotated sorted array</b> is a sorted list that was cut and swapped: <code>[0, 1, 2, 4, 5, 6, 7]</code> becomes <code>[4, 5, 6, 7, 0, 1, 2]</code>. It's not sorted, but it's made of two sorted pieces. The key fact: <b>if you split it anywhere, at least one of the two halves is fully sorted.</b></p>
<h3>How to recognise it</h3><ul><li>"Sorted, then rotated", "shifted", "circular".</li><li>"Find a peak / local maximum" in O(log n).</li><li>Anything that asks for O(log n) on data that isn't simply sorted: look for a comparison at <code>mid</code> that tells you which side is safe to drop.</li></ul>` },
        { t: "analogy", html: `Think of a clock face read starting from 4 o'clock: 4, 5, 6, … 12, 1, 2, 3. The numbers go up, drop once (12 → 1), then go up again. To find the drop, compare the middle with the end: if the middle is bigger than the end, the drop must be between them.` },
        { t: "text", html: `<h3>Finding the minimum (the rotation point)</h3><p>Compare <code>nums[mid]</code> with <code>nums[hi]</code>. If <code>nums[mid] &gt; nums[hi]</code>, the numbers drop somewhere between mid and hi, so the minimum is to the right of mid. Otherwise <code>mid..hi</code> is sorted, so the minimum is mid or further left.</p>` },
        { t: "code", code: `def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1      # the drop (and the minimum) is to the right of mid
        else:
            hi = mid          # mid..hi is sorted: the minimum is mid or to its left
    return nums[lo]

print(find_min([4, 5, 6, 7, 0, 1, 2]))
print(find_min([1, 2, 3]))
print(find_min([2, 1]))`, run: true },
        { t: "table", head: ["lo", "hi", "mid", "nums[mid]", "nums[hi]", "action"], rows: [
          ["0", "6", "3", "7", "2", "7 > 2, so lo = 4"],
          ["4", "6", "5", "1", "2", "1 <= 2, so hi = 5"],
          ["4", "5", "4", "0", "1", "0 <= 1, so hi = 4"],
          ["4", "4", "-", "-", "-", "return nums[4] = 0"],
        ], caption: "find_min([4, 5, 6, 7, 0, 1, 2])" },
        { t: "text", html: `<h3>Searching in a rotated array</h3><p>To find a target, compute <code>mid</code> and work out <b>which half is sorted</b>:</p>` },
        { t: "steps", title: "Search in a rotated sorted array", items: [
          "If <code>nums[mid] == target</code>, return mid.",
          "If <code>nums[lo] &lt;= nums[mid]</code>, the <b>left half</b> <code>lo..mid</code> is sorted. If target is inside it (<code>nums[lo] &lt;= target &lt; nums[mid]</code>), go left; otherwise go right.",
          "Otherwise the <b>right half</b> <code>mid..hi</code> is sorted. If <code>nums[mid] &lt; target &lt;= nums[hi]</code>, go right; otherwise go left.",
          "Because one half is always sorted, you can always check \"is the target inside it?\" with two comparisons.",
        ]},
        { t: "predict", code: `nums = [6, 7, 9, 1, 3, 4, 5]
lo, hi = 0, len(nums) - 1
mid = (lo + hi) // 2
if nums[lo] <= nums[mid]:
    print("left half sorted:", nums[lo:mid + 1])
else:
    print("right half sorted:", nums[mid:hi + 1])`, answer: "right half sorted: [1, 3, 4, 5]", explain: "mid = 3 and nums[3] = 1. Is nums[0] = 6 <= 1? No, so the drop is in the left half and the right half [1, 3, 4, 5] must be sorted." },
        { t: "predict", code: `def find_min(nums):
    lo, hi = 0, len(nums) - 1
    steps = 0
    while lo < hi:
        steps += 1
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo], steps

print(find_min([3, 4, 5, 1, 2]))`, answer: "(1, 2)", explain: "lo=0, hi=4, mid=2: 5 > 2 so lo = 3. Then mid = 3: 1 <= 2 so hi = 3. lo == hi, so the minimum is nums[3] = 1 after 2 steps. The function returns a tuple." },
        { t: "text", html: `<h3>Peaks</h3><p>A <b>peak</b> is an element bigger than its neighbours (imagine -infinity beyond both ends). Compare <code>nums[mid]</code> with <code>nums[mid + 1]</code>: if the next one is bigger, you're walking <i>uphill</i>, and there must be a peak to the right (the hill has to come down eventually, or the end counts as a peak). Otherwise there's a peak at mid or to its left.</p>` },
        { t: "parsons", q: "Rebuild find_min for a rotated sorted array.", lines: [
          "def find_min(nums):",
          "    lo, hi = 0, len(nums) - 1",
          "    while lo < hi:",
          "        mid = (lo + hi) // 2",
          "        if nums[mid] > nums[hi]:",
          "            lo = mid + 1",
          "        else:",
          "            hi = mid",
          "    return nums[lo]",
          "print(find_min([5, 6, 1, 2, 3, 4]))",
        ], output: "1", explain: "If the middle is bigger than the end, the drop is to the right of mid. Otherwise the minimum is at mid or to the left, so we keep mid with hi = mid." },
        { t: "quiz", label: "Which pattern?", q: "A list of daily temperatures went up every day for a while, then down every day (like a mountain). Find the hottest day in O(log n).", options: ["Linear scan for the maximum", "Binary search comparing nums[mid] with nums[mid + 1]", "Sort the list and take the last item", "Use a stack"], answer: 1, explain: "If nums[mid] &lt; nums[mid + 1] you're still climbing, so the top is to the right; otherwise it's at mid or to the left. That's the peak-finding binary search: O(log n). A linear scan works but is O(n)." },
        { t: "quiz", label: "Complexity check", q: "What's the time complexity of searching a rotated sorted array of n distinct numbers with the modified binary search?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 1, explain: "Each step still throws away half the space, because one half is always sorted and we can tell if the target is in it." },
      ],
      simpler: `<p>A rotated list is like a song playlist that starts in the middle and wraps around: songs 5, 6, 7, then 1, 2, 3, 4. Pick the middle song. One side of it is a clean, in-order run. Check whether the song you want falls inside that clean run. If it does, search there; if not, it's on the other side. Either way you've thrown away half the playlist.</p>`,
      exercises: [
        {
          id: "m17-l3-e1",
          title: "Search in a rotated sorted array",
          prompt: `<p>Write <code>search_rotated(nums, target)</code>. <code>nums</code> is a sorted list of <b>distinct</b> numbers that may have been rotated. Return the index of target, or -1. It must be O(log n): on 1,000,000 items the checker allows fewer than 200 list reads (a full scan would need a million).</p><pre class="expected">search_rotated([4, 5, 6, 7, 0, 1, 2], 0)  ->  4\nsearch_rotated([4, 5, 6, 7, 0, 1, 2], 3)  ->  -1</pre>`,
          starter: `def search_rotated(nums, target):\n    # your code here\n    return -1\n`,
          hints: [
            "Use the lesson 1 template (<code>lo &lt;= hi</code>), but before moving, decide which half is sorted.",
            "If <code>nums[lo] &lt;= nums[mid]</code>, the left half is sorted. Go left if <code>nums[lo] &lt;= target &lt; nums[mid]</code>, otherwise go right.",
            "Otherwise the right half is sorted. Go right if <code>nums[mid] &lt; target &lt;= nums[hi]</code>, otherwise go left.",
          ],
          solution: `def search_rotated(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[lo] <= nums[mid]:\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1\n            else:\n                lo = mid + 1\n        else:\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return -1`,
          explain: `<p>At every step one half is sorted, and for a sorted half you can check "is target in here?" with two comparisons. If yes, search it; if no, the target can only be in the other half. Each step halves the space, so it's O(log n).</p>`,
          tests: `
class Spy(list):
    def __init__(self, data):
        super().__init__(data); self.reads = 0
    def __getitem__(self, i):
        self.reads += len(range(*i.indices(len(self)))) if isinstance(i, slice) else 1
        return list.__getitem__(self, i)
    def __iter__(self):
        self.reads += len(self); return list.__iter__(self)
    def __contains__(self, x):
        self.reads += len(self); return list.__contains__(self, x)
    def index(self, *a):
        self.reads += len(self); return list.index(self, *a)
for n in range(0, 9):
    base = list(range(10, 10 + 3 * n, 3))
    for r in range(max(n, 1)):
        nums = base[r:] + base[:r]
        for t in range(8, 10 + 3 * n + 2):
            want = nums.index(t) if t in nums else -1
            got = search_rotated(list(nums), t)
            assert got == want, f"search_rotated({nums}, {t}) should be {want}, got {got}"
data = list(range(600000, 1000000)) + list(range(0, 600000))
for t in [0, 599999, 600000, 999999, 123456, 777777, -1, 1000001]:
    big = Spy(data)
    want = data.index(t) if 0 <= t < 1000000 else -1
    got = search_rotated(big, t)
    assert got == want, f"On the big rotated list, searching {t} should give {want}, got {got}"
    assert big.reads < 200, f"Correct, but it read the list {big.reads} times. It must be O(log n)."
`,
        },
        {
          id: "m17-l3-e2",
          title: "Fix the bug: find a peak",
          prompt: `<p><code>find_peak(nums)</code> should return the index of <b>any</b> peak: an element strictly bigger than its neighbours (outside the list counts as minus infinity). Neighbouring elements are never equal.</p><p>The code below runs and always stops, but it often returns an index that isn't a peak. Fix it.</p>`,
          starter: `def find_peak(nums):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < nums[mid + 1]:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n\nprint(find_peak([1, 3, 20, 4, 1, 0]))   # 2 is the peak (value 20)\n`,
          hints: [
            "Trace the example. When <code>nums[mid] &lt; nums[mid + 1]</code>, which direction is uphill?",
            "If the next element is bigger, you're climbing to the right, so a peak is to the RIGHT of mid.",
            "Swap the two moves: uphill means <code>lo = mid + 1</code>, downhill means <code>hi = mid</code>.",
          ],
          solution: `def find_peak(nums):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < nums[mid + 1]:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n\nprint(find_peak([1, 3, 20, 4, 1, 0]))`,
          explain: `<p>If <code>nums[mid + 1]</code> is bigger, there's a rise to the right of mid, and a rise must end in a peak (or at the end of the list, which also counts). So <code>lo = mid + 1</code>. If <code>nums[mid]</code> is bigger, mid itself or something to its left is a peak, so <code>hi = mid</code> keeps it. The original code went downhill.</p>`,
          tests: `
import random
def is_peak(nums, i):
    left = nums[i - 1] if i > 0 else float("-inf")
    right = nums[i + 1] if i < len(nums) - 1 else float("-inf")
    return nums[i] > left and nums[i] > right
rng = random.Random(5)
cases = [[1, 3, 20, 4, 1, 0], [1], [1, 2], [2, 1], [1, 2, 3, 4], [4, 3, 2, 1], [1, 3, 2, 4, 1], [5, 10, 2, 7, 8, 9]]
for _ in range(300):
    n = rng.randint(1, 12)
    arr = [rng.randint(-20, 20)]
    while len(arr) < n:
        v = rng.randint(-20, 20)
        if v != arr[-1]:
            arr.append(v)
    cases.append(arr)
for nums in cases:
    got = find_peak(list(nums))
    assert isinstance(got, int) and 0 <= got < len(nums), f"find_peak({nums}) returned {got}, which isn't a valid index"
    assert is_peak(nums, got), f"find_peak({nums}) returned index {got} (value {nums[got]}), which isn't a peak"
`,
        },
        {
          id: "m17-l3-e3",
          title: "Make it fast: how many rotations?",
          prompt: `<p>A sorted list of distinct numbers was rotated some number of times to the right. <code>count_rotations(nums)</code> should return how many: that's simply the <b>index of the smallest element</b>.</p><pre class="expected">count_rotations([15, 18, 2, 3, 6, 12])  ->  2\ncount_rotations([7, 9, 11])  ->  0</pre><p>The starter uses <code>min</code> and <code>index</code>, which read the whole list (O(n)). Make it O(log n): on 1,000,000 items the checker allows fewer than 100 list reads.</p>`,
          starter: `def count_rotations(nums):\n    if not nums:\n        return 0\n    return nums.index(min(nums))\n`,
          hints: [
            "Use the find_min idea from the lesson, but return the index <code>lo</code> instead of the value.",
            "Compare <code>nums[mid]</code> with <code>nums[hi]</code>. Bigger means the minimum is right of mid.",
            "Don't forget the empty list: return 0.",
          ],
          solution: `def count_rotations(nums):\n    if not nums:\n        return 0\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] > nums[hi]:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo`,
          explain: `<p>The number of rotations is where the minimum ended up. The find_min binary search finds that index in O(log n) by asking "is the drop to the right of mid?" at each step.</p>`,
          tests: `
class Spy(list):
    def __init__(self, data):
        super().__init__(data); self.reads = 0
    def __getitem__(self, i):
        self.reads += len(range(*i.indices(len(self)))) if isinstance(i, slice) else 1
        return list.__getitem__(self, i)
    def __iter__(self):
        self.reads += len(self); return list.__iter__(self)
    def __contains__(self, x):
        self.reads += len(self); return list.__contains__(self, x)
    def index(self, *a):
        self.reads += len(self); return list.index(self, *a)
assert count_rotations([]) == 0, "count_rotations([]) should be 0"
for n in range(1, 10):
    base = list(range(-5, -5 + 2 * n, 2))
    for r in range(n):
        nums = base[n - r:] + base[:n - r]
        got = count_rotations(list(nums))
        assert got == r % n, f"count_rotations({nums}) should be {r % n}, got {got}"
for r in [0, 1, 333333, 999999]:
    data = list(range(1000000))
    data = data[len(data) - r:] + data[:len(data) - r]
    big = Spy(data)
    got = count_rotations(big)
    assert got == r, f"On the big list rotated {r} times you returned {got}"
    assert big.reads < 100, f"Correct, but it read the list {big.reads} times. Make it O(log n) with binary search."
`,
        },
      ],
      recap: [
        "Binary search works whenever looking at <code>mid</code> tells you which half can't hold the answer.",
        "In a rotated sorted array, one half around mid is always sorted.",
        "Minimum: compare <code>nums[mid]</code> with <code>nums[hi]</code>. Search: find the sorted half, check if target is in it.",
        "Peak: if <code>nums[mid] &lt; nums[mid + 1]</code> go right (uphill), else keep mid and go left.",
      ],
    },
    {
      id: "m17-l4",
      title: "Binary search on the answer",
      minutes: 24,
      intro: "The trick that turns \"find the minimum speed / size / capacity\" problems into a few dozen yes/no checks.",
      body: [
        { t: "text", html: `<p>Sometimes there's no list to search at all. Instead, the <b>answer itself</b> is a number in some range, and you can easily <b>check</b> whether a guess works.</p>
<p>Example: <i>"Hari has piles of bananas and h hours. What's the slowest eating speed (bananas per hour) that still finishes in time?"</i> Checking one speed is easy: add up the hours. And the answers line up like this:</p>
<pre class="code">speed:  1    2    3    4    5    6 ...
works?  no   no   no   YES  YES  YES ...</pre>
<p>Once a speed works, every faster speed works too. That's called <b>monotonic</b>: a run of "no" followed by a run of "yes". Finding the first "yes" is a boundary binary search, just like "first bad version"!</p>
<h3>How to recognise it</h3><ul><li>"Find the <b>minimum</b> X such that…" or "the <b>maximum</b> X such that…" (speed, capacity, size, distance, time).</li>
<li>The answer is a number in a range you can name (for example 1 to max(piles)).</li>
<li>Given a guess, you can <b>check</b> it with a simple loop.</li>
<li>If a guess works, all bigger (or all smaller) guesses work too.</li></ul>` },
        { t: "analogy", html: `Choosing a suitcase: you have sizes 20 L to 120 L and want the smallest one that fits all your clothes. You don't try every size. Try 70 L: fits? Then try 45 L. Doesn't fit? Try 57 L. Each try halves the possible sizes, and "does it fit?" is the easy check.` },
        { t: "code", code: `def smallest_that_works(lo, hi, works):
    # works(x) must look like: False False ... False True True ... True on lo..hi
    while lo < hi:
        mid = (lo + hi) // 2
        if works(mid):
            hi = mid        # mid works: the answer is mid or smaller
        else:
            lo = mid + 1    # mid fails: the answer is bigger
    return lo

# The smallest whole number x with x * x >= 50
print(smallest_that_works(0, 50, lambda x: x * x >= 50))`, run: true },
        { t: "table", head: ["lo", "hi", "mid", "mid * mid", ">= 50?", "action"], rows: [
          ["0", "50", "25", "625", "yes", "hi = 25"],
          ["0", "25", "12", "144", "yes", "hi = 12"],
          ["0", "12", "6", "36", "no", "lo = 7"],
          ["7", "12", "9", "81", "yes", "hi = 9"],
          ["7", "9", "8", "64", "yes", "hi = 8"],
          ["7", "8", "7", "49", "no", "lo = 8"],
          ["8", "8", "-", "-", "-", "return 8"],
        ], caption: "Six cheap checks instead of testing 0, 1, 2, ... one by one." },
        { t: "steps", title: "Recipe for any \"binary search on the answer\" problem", items: [
          "<b>Name the answer range.</b> The smallest possible answer and the largest one that surely works. (Koko: 1 to max(piles).)",
          "<b>Write <code>works(x)</code>.</b> A plain loop that checks one guess. This is usually the only problem-specific part.",
          "<b>Check it's monotonic.</b> If x works, does x + 1 also work? If yes, binary search for the first x that works.",
          "<b>Cost:</b> O(log(range) × cost of works). With a range of a billion that's only about 30 checks.",
        ]},
        { t: "predict", code: `piles = [3, 6, 7, 11]
k = 4
hours = 0
for p in piles:
    hours += (p + k - 1) // k     # hours for one pile, rounded up
print(hours)`, answer: "8", explain: "At speed 4: the pile of 3 takes 1 hour, 6 takes 2, 7 takes 2 and 11 takes 3, so 8 hours in total. (p + k - 1) // k is a trick for rounding a division UP without floats." },
        { t: "predict", code: `def days_needed(weights, cap):
    days, load = 1, 0
    for w in weights:
        if load + w > cap:      # this package doesn't fit today
            days += 1           # start a new day
            load = 0
        load += w
    return days

print(days_needed([1, 2, 3, 4, 5], 5))
print(days_needed([1, 2, 3, 4, 5], 15))`, answer: "4\n1", explain: "With capacity 5: day 1 carries 1 + 2 = 3 (adding 3 would make 6), day 2 carries 3, day 3 carries 4, day 4 carries 5. That's 4 days. With capacity 15 everything fits on one day." },
        { t: "parsons", q: "Rebuild the generic \"smallest value that works\" search.", lines: [
          "def smallest_that_works(lo, hi, works):",
          "    while lo < hi:",
          "        mid = (lo + hi) // 2",
          "        if works(mid):",
          "            hi = mid",
          "        else:",
          "            lo = mid + 1",
          "    return lo",
          "print(smallest_that_works(1, 100, lambda x: x * 3 >= 20))",
        ], output: "7", explain: "It's the boundary template: a working mid stays as a candidate (hi = mid), a failing one is thrown away (lo = mid + 1). 7 is the smallest x with 3x >= 20 (6 × 3 = 18 is too small)." },
        { t: "warn", html: `The range must include the right answer. For ship capacity, the lowest possible capacity is <code>max(weights)</code>, not 1: a ship smaller than the heaviest package can never carry it, and a sloppy <code>works</code> function may not notice.` },
        { t: "quiz", label: "Which pattern?", q: "A factory must produce 1,000 toys. Given a number of machines, you can quickly calculate how many days it takes. Find the minimum number of machines so it finishes within 10 days.", options: ["Sort the machines", "Binary search on the number of machines, checking days(machines) <= 10", "Two pointers", "Try every number of machines from 1 upward"], answer: 1, explain: "More machines never makes it slower, so \"finishes in 10 days\" is no, no, ..., yes, yes. Binary search the first yes. Trying every number works but can be very slow." },
        { t: "quiz", label: "Complexity check", q: "Koko has n piles and the biggest pile has M bananas. What's the cost of binary search on the answer?", options: ["O(n)", "O(M)", "O(n log M)", "O(n × M)"], answer: 2, explain: "About log2(M) guesses, and each guess loops over all n piles. Trying every speed one by one would be O(n × M)." },
      ],
      simpler: `<p>You're adjusting the shower temperature. Too cold? Turn it a lot warmer. Too hot? Turn it back halfway. You don't try every degree from 1 to 100; you jump around, halving the gap each time.</p>
<p>Binary search on the answer is the same: guess a number, run a quick test ("is this fast enough?"), and use the yes/no to cut the range of possible answers in half.</p>`,
      exercises: [
        {
          id: "m17-l4-e1",
          title: "Integer square root",
          prompt: `<p>Write <code>int_sqrt(n)</code> that returns the largest whole number <code>x</code> with <code>x * x &lt;= n</code> (for n &gt;= 0). For example <code>int_sqrt(17)</code> is 4.</p><p>Don't use <code>math.sqrt</code>, <code>math.isqrt</code>, <code>**</code> or <code>pow</code>. It must handle numbers like <code>10**30</code> quickly, so a loop counting up from 0 is too slow.</p>`,
          starter: `def int_sqrt(n):\n    # your code here\n    return 0\n`,
          hints: [
            "The answer is between 0 and n. Can you search that range?",
            "Find the smallest x where <code>x * x &gt; n</code>; the answer is one less than that.",
            "Use <code>lo, hi = 0, n + 1</code> and the boundary template with <code>works = x * x &gt; n</code>.",
          ],
          solution: `def int_sqrt(n):\n    lo, hi = 0, n + 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if mid * mid > n:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo - 1`,
          explain: `<p>The condition "x × x &gt; n" is false for small x and true for big x, so it's monotonic. The boundary search finds the first x where it's true; the integer square root is the one just before it. For n = 10<sup>30</sup> that's only about 100 steps.</p>`,
          tests: `
import math
body = _src.replace("int_sqrt", "")
assert "sqrt" not in body and "**" not in body and "pow(" not in body, "Please don't use sqrt, isqrt, ** or pow here; the point is to binary search."
for n in list(range(0, 2000)) + [10 ** 12, 10 ** 12 - 1, 10 ** 18 + 12345, 10 ** 30, 2 ** 61 - 1]:
    got = int_sqrt(n)
    want = math.isqrt(n)
    assert got == want, f"int_sqrt({n}) should be {want}, got {got}"
`,
        },
        {
          id: "m17-l4-e2",
          title: "Make it fast: Hari eats bananas",
          prompt: `<p>Hari has piles of bananas, <code>piles[i]</code> in pile i, and <code>h</code> hours. Each hour she picks one pile and eats up to <code>k</code> bananas from it (if the pile has fewer, she finishes it and waits for the next hour). <code>min_eating_speed(piles, h)</code> returns the smallest k that lets her finish in at most h hours. (h is always at least the number of piles.)</p><p>The starter tries k = 1, 2, 3, … and is far too slow when the answer is big. Make it fast: binary search on k. The big test must run in under 0.3 seconds.</p>`,
          starter: `def min_eating_speed(piles, h):\n    k = 1\n    while True:\n        hours = 0\n        for p in piles:\n            hours += (p + k - 1) // k\n        if hours <= h:\n            return k\n        k += 1\n`,
          hints: [
            "The answer is between 1 and <code>max(piles)</code>. At speed max(piles), every pile takes exactly one hour.",
            "Keep the hours calculation as a helper <code>works(k)</code>: hours at speed k is at most h.",
            "Boundary template: if <code>works(mid)</code> then <code>hi = mid</code>, else <code>lo = mid + 1</code>.",
          ],
          solution: `def min_eating_speed(piles, h):\n    def works(k):\n        hours = 0\n        for p in piles:\n            hours += (p + k - 1) // k\n        return hours <= h\n    lo, hi = 1, max(piles)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if works(mid):\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo`,
          explain: `<p>The check stays the same; only the order of guesses changes. Instead of trying 25,000 speeds one by one, binary search tries about 17. Total cost: O(n log M) instead of O(n × answer).</p>`,
          tests: `
import time
def ref(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        m = (lo + hi) // 2
        if sum((p + m - 1) // m for p in piles) <= h: hi = m
        else: lo = m + 1
    return lo
for piles, h in [([3, 6, 7, 11], 8), ([30, 11, 23, 4, 20], 5), ([30, 11, 23, 4, 20], 6), ([1], 1), ([5], 10), ([2, 2], 2), ([9, 9, 9], 5)]:
    got = min_eating_speed(list(piles), h)
    assert got == ref(piles, h), f"min_eating_speed({piles}, {h}) should be {ref(piles, h)}, got {got}"
piles = [(i * 7919) % 100000 + 1 for i in range(2000)]
t0 = time.perf_counter()
got = min_eating_speed(list(piles), 5000)
took = time.perf_counter() - t0
assert got == 24960, f"On the big test (2,000 piles, h = 5000) the answer is 24960, got {got}"
assert took < 0.3, f"Correct, but it took {took:.2f}s. It must be under 0.3s: binary search on k instead of trying every speed."
for piles, h in [([1000000000], 2), ([1000000000, 999999999], 3)]:
    got = min_eating_speed(list(piles), h)
    assert got == ref(piles, h), f"min_eating_speed({piles}, {h}) should be {ref(piles, h)}, got {got}"
`,
        },
        {
          id: "m17-l4-e3",
          title: "Ship packages within D days",
          prompt: `<p>Packages on a conveyor belt must be shipped <b>in order</b>. Each day the ship is loaded with packages (in order) up to its weight capacity. <code>ship_within_days(weights, days)</code> returns the smallest capacity that ships everything within <code>days</code> days.</p><pre class="expected">ship_within_days([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5)  ->  15\nship_within_days([3, 2, 2, 4, 1, 4], 3)  ->  6</pre>`,
          starter: `def ship_within_days(weights, days):\n    # your code here\n    return 0\n`,
          hints: [
            "Write <code>days_needed(cap)</code> like the predict example: start a new day whenever the next package doesn't fit.",
            "The range: at least <code>max(weights)</code> (the heaviest package must fit), at most <code>sum(weights)</code> (everything in one day).",
            "Binary search the smallest cap with <code>days_needed(cap) &lt;= days</code>.",
          ],
          solution: `def ship_within_days(weights, days):\n    def days_needed(cap):\n        d, load = 1, 0\n        for w in weights:\n            if load + w > cap:\n                d += 1\n                load = 0\n            load += w\n        return d\n    lo, hi = max(weights), sum(weights)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if days_needed(mid) <= days:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo`,
          explain: `<p>A bigger ship never needs more days, so "fits in D days" is monotonic in the capacity. Starting the range at <code>max(weights)</code> guarantees every package fits on its own. Cost: O(n log(sum)).</p>`,
          tests: `
import random
def ref(ws, d):
    def need(c):
        k, load = 1, 0
        for w in ws:
            if load + w > c:
                k += 1; load = 0
            load += w
        return k
    c = max(ws)
    while need(c) > d:
        c += 1
    return c
cases = [(list(range(1, 11)), 5), ([3, 2, 2, 4, 1, 4], 3), ([1, 2, 3, 1, 1], 4), ([10], 1), ([5, 5, 5], 3), ([5, 5, 5], 1), ([10, 1, 1], 3), ([1, 1, 1, 10], 2)]
rng = random.Random(2)
for _ in range(150):
    ws = [rng.randint(1, 30) for _ in range(rng.randint(1, 12))]
    cases.append((ws, rng.randint(1, len(ws))))
for ws, d in cases:
    got = ship_within_days(list(ws), d)
    want = ref(ws, d)
    assert got == want, f"ship_within_days({ws}, {d}) should be {want}, got {got}"
`,
        },
        {
          id: "m17-l4-e4",
          title: "Fix the bug: smallest divisor",
          prompt: `<p>Given positive numbers and a <code>threshold</code>, find the smallest positive divisor d such that the sum of every number divided by d, <b>rounded up</b>, is at most threshold. For <code>[1, 2, 5, 9]</code> with threshold 6, the answer is 5 (1 + 1 + 1 + 2 = 5).</p><p>This code always finishes, but gives wrong answers. Fix it.</p>`,
          starter: `def smallest_divisor(nums, threshold):\n    def total(d):\n        return sum((x + d - 1) // d for x in nums)\n    lo, hi = 1, max(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if total(mid) <= threshold:\n            hi = mid - 1\n        else:\n            lo = mid + 1\n    return lo\n\nprint(smallest_divisor([1, 2, 5, 9], 6))   # should be 5\n`,
          hints: [
            "Trace the example. When mid = 5 works, the code sets <code>hi = 4</code>. Was that safe?",
            "A divisor that works might be THE answer, so it must stay in the range.",
            "Use <code>hi = mid</code> when <code>total(mid) &lt;= threshold</code>.",
          ],
          solution: `def smallest_divisor(nums, threshold):\n    def total(d):\n        return sum((x + d - 1) // d for x in nums)\n    lo, hi = 1, max(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if total(mid) <= threshold:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n\nprint(smallest_divisor([1, 2, 5, 9], 6))`,
          explain: `<p>Same bug as "first bad version": in a boundary search a "yes" might be the answer, so keep it with <code>hi = mid</code>. Spotting the same bug in a new disguise is exactly what makes you a strong problem solver.</p>`,
          tests: `
import random
def ref(nums, th):
    d = 1
    while sum((x + d - 1) // d for x in nums) > th:
        d += 1
    return d
cases = [([1, 2, 5, 9], 6), ([44, 22, 33, 11, 1], 5), ([2, 3, 5, 7, 11], 11), ([19], 5), ([1, 1, 1], 3), ([7], 7)]
rng = random.Random(9)
for _ in range(200):
    nums = [rng.randint(1, 50) for _ in range(rng.randint(1, 8))]
    cases.append((nums, rng.randint(len(nums), len(nums) * 6)))
for nums, th in cases:
    got = smallest_divisor(list(nums), th)
    want = ref(nums, th)
    assert got == want, f"smallest_divisor({nums}, {th}) should be {want}, got {got}"
`,
        },
      ],
      recap: [
        "If the answer is a number and you can cheaply check a guess, binary search the answer itself.",
        "The check must be monotonic: no, no, …, yes, yes. Find the first yes with the boundary template.",
        "Get the range right: smallest possible and largest surely-working answer (ship: <code>max(weights)</code> to <code>sum(weights)</code>).",
        "Rounding a division up: <code>(p + k - 1) // k</code>.",
        "Cost: O(log(range) × cost of one check).",
      ],
    },
    {
      id: "m17-l5",
      title: "Sorting deep dive: merge sort, quicksort, counting sort",
      minutes: 25,
      intro: "How the classic sorts really work, why they cost what they cost, and the superpower of sorting first.",
      body: [
        { t: "text", html: `<p>In real code you'll almost always write <code>sorted(nums)</code>. Python uses <b>Timsort</b>: O(n log n) and <b>stable</b> (equal items keep their original order). But knowing how sorts work matters for three reasons: interviews ask, the ideas (divide and conquer, partitioning) show up everywhere, and you'll learn when sorting <i>first</i> makes a hard problem easy.</p>
<h3>When to sort first</h3><ul><li>Finding <b>duplicates</b> or the <b>closest pair</b>: after sorting, they're next to each other.</li><li><b>Two pointers</b> on pairs that sum to a target.</li><li><b>Intervals</b> and schedules (next lesson).</li><li><b>Greedy</b> choices: "always take the smallest / earliest".</li><li><b>Grouping</b>: anagrams share the same sorted letters.</li></ul>` },
        { t: "analogy", html: `Merge sort is how a group of friends sorts a huge pile of exam papers. Split the pile in two and give each half to a friend, who splits it again, and so on, until everyone holds one paper (one paper is always sorted!). Then pairs of friends <b>merge</b>: look at the top paper of both piles and take the smaller one, again and again.` },
        { t: "code", code: `def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:      # <= keeps equal items in order: stable
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])          # one side may still have items left
    result.extend(right[j:])
    return result

def merge_sort(nums):
    if len(nums) <= 1:               # base case: 0 or 1 item is already sorted
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    return merge(left, right)

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))`, run: true },
        { t: "text", html: `<p><b>Why O(n log n)?</b> The list is halved about log n times (levels), and at each level all n items are merged once. n work × log n levels.</p>
<h3>Quicksort and partitioning</h3><p>Quicksort picks a <b>pivot</b>, then <b>partitions</b>: everything smaller goes to the left, everything bigger to the right, and the pivot lands in its final position. Then it sorts the two sides the same way. Here is the partition step (Lomuto's version):</p>` },
        { t: "code", code: `def partition(nums, lo, hi):
    pivot = nums[hi]              # use the last element as the pivot
    i = lo                        # nums[lo:i] holds the items smaller than pivot
    for j in range(lo, hi):
        if nums[j] < pivot:
            nums[i], nums[j] = nums[j], nums[i]
            i += 1
    nums[i], nums[hi] = nums[hi], nums[i]   # put the pivot between the two groups
    return i                      # the pivot's final position

nums = [7, 2, 9, 4, 3]
p = partition(nums, 0, len(nums) - 1)
print(p, nums)`, run: true },
        { t: "table", head: ["j", "nums[j]", "< 3?", "action", "list after", "i"], rows: [
          ["0", "7", "no", "-", "[7, 2, 9, 4, 3]", "0"],
          ["1", "2", "yes", "swap nums[0] and nums[1]", "[2, 7, 9, 4, 3]", "1"],
          ["2", "9", "no", "-", "[2, 7, 9, 4, 3]", "1"],
          ["3", "4", "no", "-", "[2, 7, 9, 4, 3]", "1"],
          ["end", "", "", "swap pivot into nums[1]", "[2, 3, 9, 4, 7]", "return 1"],
        ], caption: "Partition with pivot 3: smaller items to the left, then 3 lands at its final index 1." },
        { t: "text", html: `<p>Quicksort is usually O(n log n) and very fast in practice, but if the pivot is always the smallest or biggest item (for example, last-element pivot on an already sorted list), each partition only removes one item and it degrades to <b>O(n²)</b>. Choosing a random pivot avoids that.</p>
<h3>Counting sort: beating n log n</h3><p>If values are small whole numbers, say 0 to k, you don't need comparisons at all: <b>count</b> how many of each value there are, then write them out in order. That's O(n + k).</p>` },
        { t: "table", head: ["Sort", "Time", "Extra memory", "Stable?"], rows: [
          ["Merge sort", "O(n log n) always", "O(n)", "yes"],
          ["Quicksort", "O(n log n) average, O(n²) worst", "O(log n) stack", "no"],
          ["Counting sort", "O(n + k)", "O(k)", "can be"],
          ["Timsort (sorted)", "O(n log n), O(n) on nearly sorted data", "O(n)", "yes"],
        ]},
        { t: "predict", code: `people = [("Hari", 25), ("Asha", 30), ("Ravi", 25), ("Mina", 30)]
print(sorted(people, key=lambda p: p[1]))
print(sorted(people, key=lambda p: (-p[1], p[0])))`, answer: "[('Hari', 25), ('Ravi', 25), ('Asha', 30), ('Mina', 30)]\n[('Asha', 30), ('Mina', 30), ('Hari', 25), ('Ravi', 25)]", explain: "Sorting by age is stable, so Hari stays before Ravi and Asha before Mina, as in the original list. The key (-age, name) sorts by age from high to low (the minus flips it), and breaks ties by name A to Z." },
        { t: "predict", code: `nums = [3, 1, 3, 0, 1, 3]
counts = [0] * 4
for x in nums:
    counts[x] += 1
print(counts)
out = []
for value, c in enumerate(counts):
    out += [value] * c
print(out)`, answer: "[1, 2, 0, 3]\n[0, 1, 1, 3, 3, 3]", explain: "counts[v] is how many times v appears: one 0, two 1s, no 2s, three 3s. Writing each value out 'count' times gives the sorted list, with no comparisons at all." },
        { t: "parsons", q: "Put merge_sort in order (assume merge is already written).", lines: [
          "def merge_sort(nums):",
          "    if len(nums) <= 1:",
          "        return nums",
          "    mid = len(nums) // 2",
          "    left = merge_sort(nums[:mid])",
          "    right = merge_sort(nums[mid:])",
          "    return merge(left, right)",
        ], explain: "Base case first (a list of 0 or 1 items is sorted), then split, sort each half recursively, and merge the two sorted halves." },
        { t: "quiz", label: "Which pattern?", q: "Given a list of words, group together the anagrams (like \"listen\" and \"silent\"). What's the key idea?", options: ["Binary search each word", "Sort each word's letters and use that as a dictionary key", "Sliding window over the list", "A stack of words"], answer: 1, explain: "Anagrams have exactly the same letters, so they have the same sorted letters: ''.join(sorted('listen')) == 'eilnst' == ''.join(sorted('silent')). Group them in a dict by that key." },
        { t: "quiz", label: "Complexity check", q: "Quicksort always picks the LAST element as pivot. What happens on an already sorted list of n items?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"], answer: 3, explain: "The pivot is always the biggest item, so each partition only removes the pivot: n + (n-1) + (n-2) + … steps, which is O(n²). A random pivot fixes this." },
      ],
      simpler: `<p><b>Merge sort:</b> keep cutting the pile in half until each pile has one card, then keep joining two sorted piles by always taking the smaller top card.</p>
<p><b>Quicksort:</b> pick one card. Put smaller cards on its left and bigger on its right. Now that card is in its final place. Do the same to each side.</p>
<p><b>Counting sort:</b> if every card is a number 0 to 9, just count how many 0s, 1s, 2s… you have and lay them out.</p>`,
      exercises: [
        {
          id: "m17-l5-e1",
          title: "Write quicksort",
          prompt: `<p>Write <code>quick_sort(nums)</code> that returns the numbers sorted in increasing order. Use the <code>partition</code> function from the lesson (it's in the starter) and recursion. No <code>sorted()</code> or <code>.sort()</code>.</p>`,
          starter: `def partition(nums, lo, hi):\n    pivot = nums[hi]\n    i = lo\n    for j in range(lo, hi):\n        if nums[j] < pivot:\n            nums[i], nums[j] = nums[j], nums[i]\n            i += 1\n    nums[i], nums[hi] = nums[hi], nums[i]\n    return i\n\ndef quick_sort(nums):\n    # your code here\n    return nums\n`,
          hints: [
            "Write a helper <code>sort_range(lo, hi)</code> that sorts <code>nums[lo..hi]</code> in place.",
            "If <code>lo &gt;= hi</code> there's nothing to do. Otherwise <code>p = partition(nums, lo, hi)</code>.",
            "Then sort the two sides: <code>sort_range(lo, p - 1)</code> and <code>sort_range(p + 1, hi)</code>. Finally call <code>sort_range(0, len(nums) - 1)</code> and return nums.",
          ],
          solution: `def partition(nums, lo, hi):\n    pivot = nums[hi]\n    i = lo\n    for j in range(lo, hi):\n        if nums[j] < pivot:\n            nums[i], nums[j] = nums[j], nums[i]\n            i += 1\n    nums[i], nums[hi] = nums[hi], nums[i]\n    return i\n\ndef quick_sort(nums):\n    def sort_range(lo, hi):\n        if lo >= hi:\n            return\n        p = partition(nums, lo, hi)\n        sort_range(lo, p - 1)\n        sort_range(p + 1, hi)\n    sort_range(0, len(nums) - 1)\n    return nums`,
          explain: `<p>After <code>partition</code>, the pivot is in its final place and never moves again. Everything left of it is smaller and everything right is bigger or equal, so each side can be sorted on its own. A range with 0 or 1 items is the base case.</p>`,
          tests: `
import random
assert "sorted(" not in _src and ".sort(" not in _src, "Write the sorting yourself: no sorted() or .sort() here."
rng = random.Random(4)
cases = [[], [1], [2, 1], [3, 1, 2], [5, 5, 5], [7, 2, 9, 4, 3], [-1, -5, 3, 0, -5], list(range(300)), list(range(300, 0, -1))]
for _ in range(80):
    cases.append([rng.randint(-50, 50) for _ in range(rng.randint(0, 60))])
for nums in cases:
    got = quick_sort(list(nums))
    want = sorted(nums)
    assert list(got) == want, f"quick_sort({nums[:12]}{'...' if len(nums) > 12 else ''}) gave {list(got)[:12]}..., expected {want[:12]}..."
`,
        },
        {
          id: "m17-l5-e2",
          title: "Fix the bug: the disappearing numbers",
          prompt: `<p>This merge sort runs, but the sorted lists come out <b>shorter</b> than the input: numbers go missing! Find out why and fix <code>merge</code>.</p>`,
          starter: `def merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    return result\n\ndef merge_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))\n\nprint(merge_sort([5, 2, 4, 1]))   # should be [1, 2, 4, 5]\n`,
          hints: [
            "Try <code>print(merge([1, 2], [5, 6]))</code>. What's left over when the loop ends?",
            "The loop stops as soon as ONE list runs out. The other list may still have items, already in sorted order.",
            "Add <code>result.extend(left[i:])</code> and <code>result.extend(right[j:])</code> before returning.",
          ],
          solution: `def merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\ndef merge_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))\n\nprint(merge_sort([5, 2, 4, 1]))`,
          explain: `<p>The <code>while</code> loop needs both lists to have items. When one runs out, everything still in the other list is bigger than what we've taken and already sorted, so it can be added in one go. "What happens to the leftovers?" is a question worth asking for every two-list loop.</p>`,
          tests: `
import random
for a, b in [([1, 2], [5, 6]), ([], [1]), ([3], []), ([1, 4, 9], [2, 3]), ([2, 2], [2])]:
    got = merge(list(a), list(b))
    assert got == sorted(a + b), f"merge({a}, {b}) should be {sorted(a + b)}, got {got}"
rng = random.Random(8)
for _ in range(100):
    nums = [rng.randint(-20, 20) for _ in range(rng.randint(0, 25))]
    got = merge_sort(list(nums))
    assert got == sorted(nums), f"merge_sort({nums}) should be {sorted(nums)}, got {got}"
`,
        },
        {
          id: "m17-l5-e3",
          title: "Counting sort",
          prompt: `<p>Write <code>counting_sort(nums, max_value)</code>. Every number is a whole number from 0 to <code>max_value</code>. Return a new sorted list using counting, without <code>sorted()</code> or <code>.sort()</code>.</p><pre class="expected">counting_sort([3, 1, 3, 0, 1, 3], 3)  ->  [0, 1, 1, 3, 3, 3]</pre>`,
          starter: `def counting_sort(nums, max_value):\n    # your code here\n    return nums\n`,
          hints: [
            "Make a list of zeros with one slot per possible value: <code>counts = [0] * (max_value + 1)</code>.",
            "Loop over nums and do <code>counts[x] += 1</code>.",
            "Then loop over <code>enumerate(counts)</code> and add each value to the result <code>count</code> times.",
          ],
          solution: `def counting_sort(nums, max_value):\n    counts = [0] * (max_value + 1)\n    for x in nums:\n        counts[x] += 1\n    result = []\n    for value, c in enumerate(counts):\n        result.extend([value] * c)\n    return result`,
          explain: `<p>Two passes: one to count (O(n)) and one over the possible values (O(k)). No item is ever compared with another, which is why it can beat the O(n log n) limit of comparison sorts, but only when the range of values is small.</p>`,
          tests: `
import random
assert "sorted(" not in _src and ".sort(" not in _src, "Use counting here, not sorted() or .sort()."
cases = [([3, 1, 3, 0, 1, 3], 3), ([], 5), ([0], 0), ([5, 4, 3, 2, 1, 0], 5), ([2, 2, 2], 9)]
rng = random.Random(1)
for _ in range(50):
    k = rng.randint(0, 20)
    cases.append(([rng.randint(0, k) for _ in range(rng.randint(0, 40))], k))
for nums, k in cases:
    got = counting_sort(list(nums), k)
    assert list(got) == sorted(nums), f"counting_sort({nums}, {k}) should be {sorted(nums)}, got {got}"
big = [rng.randint(0, 9) for _ in range(200000)]
assert list(counting_sort(big, 9)) == sorted(big), "Wrong result on a list of 200,000 digits"
`,
        },
        {
          id: "m17-l5-e4",
          title: "Rank the students",
          prompt: `<p><code>rank_students(students)</code> takes a list of <code>(name, score)</code> pairs. Return just the <b>names</b>, ordered by score from <b>highest to lowest</b>; students with the same score are ordered by name A to Z.</p><pre class="expected">rank_students([("Ravi", 80), ("Hari", 95), ("Asha", 80)])  ->  ["Hari", "Asha", "Ravi"]</pre>`,
          starter: `def rank_students(students):\n    # your code here\n    return []\n`,
          hints: [
            "<code>sorted(..., key=...)</code> can sort by a tuple: it compares the first item, then the second to break ties.",
            "To sort a number from high to low inside a tuple key, use its negative: <code>-score</code>.",
            "<code>key=lambda s: (-s[1], s[0])</code>, then take the names with a list comprehension.",
          ],
          solution: `def rank_students(students):\n    ordered = sorted(students, key=lambda s: (-s[1], s[0]))\n    return [name for name, score in ordered]`,
          explain: `<p>Tuple keys sort by the first element, then the second, and so on. Negating the score flips its direction while names stay A to Z. This one-liner pattern solves a huge number of real "sort by this, then that" tasks.</p>`,
          tests: `
import random
def ref(st):
    return [n for n, s in sorted(st, key=lambda x: (-x[1], x[0]))]
cases = [[("Ravi", 80), ("Hari", 95), ("Asha", 80)], [], [("Zed", 10)], [("b", 5), ("a", 5), ("c", 5)], [("x", -1), ("y", 0)]]
rng = random.Random(3)
names = ["Hari", "Asha", "Ravi", "Mina", "Zoya", "Arun", "Bela", "Kiran"]
for _ in range(60):
    cases.append([(rng.choice(names) + str(i), rng.randint(0, 5)) for i in range(rng.randint(0, 8))])
for st in cases:
    got = rank_students(list(st))
    assert list(got) == ref(st), f"rank_students({st}) should be {ref(st)}, got {got}"
`,
        },
      ],
      recap: [
        "Merge sort: split, sort halves, merge. O(n log n) always, stable, O(n) extra memory.",
        "Quicksort: partition around a pivot, recurse on both sides. Fast on average, O(n²) worst case; random pivots help.",
        "Counting sort: O(n + k) for small whole-number ranges.",
        "<code>sorted(items, key=lambda x: (-x[1], x[0]))</code> sorts by one field descending, then another ascending.",
        "Sorting first often makes duplicates, pairs, intervals and grouping problems easy.",
      ],
    },
    {
      id: "m17-l6",
      title: "Intervals: merge, insert, rooms and overlaps",
      minutes: 24,
      intro: "Meetings, bookings, time ranges: one family of problems, solved almost every time by sorting first.",
      body: [
        { t: "text", html: `<p>An <b>interval</b> is a range with a start and an end, like a meeting <code>[9, 11]</code>. Interval problems are everywhere: calendars, room bookings, CPU scheduling, video timelines.</p>
<p>The key fact about overlap: if <code>a</code> starts no later than <code>b</code>, then they overlap exactly when <code>b.start &lt;= a.end</code>. (In general, two intervals overlap when each one starts before the other ends.)</p>
<h3>How to recognise it</h3><ul><li>Input is a list of <code>[start, end]</code> pairs.</li><li>Words like <i>overlap, merge, free time, conflict, rooms, schedule, cover</i>.</li><li>The first move is nearly always: <b>sort by start</b> (or by end, for greedy "fit the most" problems).</li></ul>` },
        { t: "analogy", html: `Look at a week in a paper calendar. Once you write all appointments in time order, it's easy to see which ones clash and where your free gaps are. Sorting the intervals is "writing them in time order".` },
        { t: "code", code: `def merge_intervals(intervals):
    intervals = sorted(intervals, key=lambda iv: iv[0])   # 1. sort by start
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:            # 2. overlaps the last one?
            merged[-1][1] = max(merged[-1][1], end)      #    stretch the last one
        else:
            merged.append([start, end])                  # 3. no: start a new block
    return merged

print(merge_intervals([[1, 3], [8, 10], [2, 6], [15, 18]]))`, run: true },
        { t: "table", head: ["current (sorted)", "last merged", "overlap?", "merged after"], rows: [
          ["[1, 3]", "-", "-", "[[1, 3]]"],
          ["[2, 6]", "[1, 3]", "2 <= 3 yes", "[[1, 6]]"],
          ["[8, 10]", "[1, 6]", "8 <= 6 no", "[[1, 6], [8, 10]]"],
          ["[15, 18]", "[8, 10]", "15 <= 10 no", "[[1, 6], [8, 10], [15, 18]]"],
        ], caption: "After sorting, each interval only needs to be compared with the LAST merged block." },
        { t: "text", html: `<p><b>Why max?</b> In <code>[[1, 10], [2, 3]]</code>, the second interval is completely inside the first. Writing <code>merged[-1][1] = end</code> would wrongly shrink the end to 3.</p>
<h3>Counting overlaps: the sweep line</h3><p>"How many meeting rooms do we need?" is "what's the most meetings happening at the same moment?". Turn every meeting into two events, <code>+1</code> at its start and <code>-1</code> at its end, sort the events by time, and walk through them keeping a running total.</p>` },
        { t: "predict", code: `def overlaps(a, b):
    return a[0] <= b[1] and b[0] <= a[1]

print(overlaps([1, 5], [5, 8]), overlaps([1, 4], [5, 8]), overlaps([2, 9], [3, 4]))`, answer: "True False True", explain: "[1, 5] and [5, 8] touch at 5, which counts as overlapping with &lt;=. [1, 4] ends before 5, so no overlap. [3, 4] is inside [2, 9]." },
        { t: "predict", code: `meetings = [[0, 30], [5, 10], [15, 20]]
events = []
for s, e in meetings:
    events.append((s, 1))
    events.append((e, -1))
events.sort()
rooms = best = 0
for time, change in events:
    rooms += change
    best = max(best, rooms)
print(best)`, answer: "2", explain: "Sorted events: 0 (+1), 5 (+1), 10 (-1), 15 (+1), 20 (-1), 30 (-1). The running total goes 1, 2, 1, 2, 1, 0, so at most 2 meetings happen at once. (At the same time, -1 sorts before +1, so a meeting ending at 10 frees its room for one starting at 10.)" },
        { t: "parsons", q: "Rebuild merge_intervals.", lines: [
          "def merge_intervals(intervals):",
          "    intervals = sorted(intervals, key=lambda iv: iv[0])",
          "    merged = []",
          "    for start, end in intervals:",
          "        if merged and start <= merged[-1][1]:",
          "            merged[-1][1] = max(merged[-1][1], end)",
          "        else:",
          "            merged.append([start, end])",
          "    return merged",
          "print(merge_intervals([[5, 7], [1, 2], [2, 4]]))",
        ], output: "[[1, 4], [5, 7]]", explain: "Sort, then compare each interval only with the last merged block: extend it if they overlap, otherwise start a new block." },
        { t: "tip", html: `<b>Sort by start</b> to merge or to scan a timeline. <b>Sort by end</b> when you want to fit the <i>most</i> non-overlapping intervals: always keeping the one that finishes earliest leaves the most room for the rest. (This is the classic greedy "activity selection" idea.)` },
        { t: "quiz", label: "Which pattern?", q: "You have everyone's busy times for tomorrow as [start, end] pairs. Find the times when everyone is free.", options: ["Binary search on the time", "Sort by start, merge overlapping busy times, then the gaps between merged blocks are free", "A stack of meetings", "Counting sort on names"], answer: 1, explain: "Merging all the busy intervals gives clean blocks of busy time. The gaps between consecutive blocks are exactly the free times." },
        { t: "quiz", label: "Complexity check", q: "What's the time complexity of merging n intervals with the sort-then-scan approach?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], answer: 1, explain: "Sorting costs O(n log n) and the scan is O(n), so the sort dominates. Without sorting you'd have to compare every pair: O(n²)." },
      ],
      simpler: `<p>Lay all your meetings out on a timeline, from earliest start to latest. Now walk along it from left to right. If the next meeting starts before the current block ends, glue it on (and stretch the block if needed). If there's a gap, the current block is finished, so start a new one.</p>`,
      exercises: [
        {
          id: "m17-l6-e1",
          title: "Insert an interval",
          prompt: `<p><code>intervals</code> is sorted by start and has no overlaps. Write <code>insert_interval(intervals, new)</code> that adds <code>new</code> and merges anything that now overlaps. Return a list of <code>[start, end]</code> lists, sorted. Touching intervals like [1, 2] and [2, 3] count as overlapping.</p><pre class="expected">insert_interval([[1, 3], [6, 9]], [2, 5])  ->  [[1, 5], [6, 9]]\ninsert_interval([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8])  ->  [[1, 2], [3, 10], [12, 16]]</pre>`,
          starter: `def insert_interval(intervals, new):\n    # your code here\n    return intervals\n`,
          hints: [
            "The simplest correct approach: add <code>new</code> to the list and run the merge algorithm from the lesson.",
            "Copy intervals as lists (<code>[list(iv) for iv in intervals]</code>) so you don't change the caller's data.",
            "Advanced: an O(n) version adds intervals ending before new, merges the overlapping ones into new, then adds the rest.",
          ],
          solution: `def insert_interval(intervals, new):\n    result = []\n    start, end = new\n    i = 0\n    n = len(intervals)\n    while i < n and intervals[i][1] < start:\n        result.append(list(intervals[i]))\n        i += 1\n    while i < n and intervals[i][0] <= end:\n        start = min(start, intervals[i][0])\n        end = max(end, intervals[i][1])\n        i += 1\n    result.append([start, end])\n    while i < n:\n        result.append(list(intervals[i]))\n        i += 1\n    return result`,
          explain: `<p>Because the input is already sorted, one pass is enough: copy everything that ends before <code>new</code> starts, swallow everything that overlaps (stretching <code>start</code> and <code>end</code>), then copy the rest. O(n). Reusing merge_intervals is also correct, just O(n log n).</p>`,
          tests: `
import random
def ref(ivs, new):
    allv = sorted([list(x) for x in ivs] + [list(new)])
    out = []
    for s, e in allv:
        if out and s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)
        else: out.append([s, e])
    return out
cases = [([[1, 3], [6, 9]], [2, 5]), ([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]), ([], [5, 7]), ([[1, 5]], [2, 3]), ([[1, 5]], [6, 8]), ([[3, 5]], [0, 1]), ([[1, 2], [5, 6]], [2, 5]), ([[1, 5]], [0, 10])]
rng = random.Random(6)
for _ in range(200):
    pts = sorted(rng.sample(range(40), rng.randrange(0, 10) * 2))
    ivs = [[pts[i], pts[i + 1]] for i in range(0, len(pts), 2)]
    a = rng.randint(0, 40); b = rng.randint(a, 45)
    cases.append((ivs, [a, b]))
for ivs, new in cases:
    got = insert_interval([list(x) for x in ivs], list(new))
    want = ref(ivs, new)
    assert [list(x) for x in got] == want, f"insert_interval({ivs}, {new}) should be {want}, got {got}"
`,
        },
        {
          id: "m17-l6-e2",
          title: "Make it fast: meeting rooms",
          prompt: `<p><code>min_meeting_rooms(meetings)</code> returns how many rooms are needed so no two meetings in one room overlap. A meeting <code>[s, e]</code> occupies its room from s up to (but not including) e, so a meeting ending at 10 and one starting at 10 can share a room.</p><p>The starter is correct but compares every meeting with every other one: O(n²). With 12,000 meetings it must take under 0.3 seconds. Use the sweep line (or sort plus a heap).</p>`,
          starter: `def min_meeting_rooms(meetings):\n    best = 0\n    for s, _ in meetings:\n        count = 0\n        for a, b in meetings:\n            if a <= s < b:\n                count += 1\n        best = max(best, count)\n    return best\n`,
          hints: [
            "Make an event <code>(start, 1)</code> and <code>(end, -1)</code> for every meeting.",
            "Sort the events. At equal times, <code>-1</code> sorts before <code>+1</code>, which is exactly what we want (end before start).",
            "Walk through them with a running total; the answer is the biggest total you see.",
          ],
          solution: `def min_meeting_rooms(meetings):\n    events = []\n    for s, e in meetings:\n        events.append((s, 1))\n        events.append((e, -1))\n    events.sort()\n    rooms = best = 0\n    for time, change in events:\n        rooms += change\n        best = max(best, rooms)\n    return best`,
          explain: `<p>Instead of asking "who overlaps whom?" for every pair, we walk through time once. Sorting 2n events is O(n log n), and the walk is O(n). The biggest number of meetings running at once is exactly the number of rooms needed.</p>`,
          tests: `
import time, random
cases = [([[0, 30], [5, 10], [15, 20]], 2), ([[7, 10], [2, 4]], 1), ([], 0), ([[1, 5], [5, 10]], 1), ([[1, 10], [1, 10], [1, 10]], 3), ([[1, 3], [2, 4], [3, 5]], 2), ([[5, 8]], 1)]
for ms, want in cases:
    got = min_meeting_rooms([list(m) for m in ms])
    assert got == want, f"min_meeting_rooms({ms}) should be {want}, got {got}"
rng = random.Random(3)
big = []
for _ in range(12000):
    s = rng.randrange(100000)
    big.append([s, s + rng.randint(1, 500)])
t0 = time.perf_counter()
got = min_meeting_rooms(big)
took = time.perf_counter() - t0
assert got == 49, f"On the big test the answer is 49, got {got}"
assert took < 0.3, f"Correct, but it took {took:.2f}s. It must be under 0.3s: sweep through sorted start/end events instead of comparing every pair."
`,
        },
        {
          id: "m17-l6-e3",
          title: "Fix the bug: fewest removals",
          prompt: `<p><code>erase_overlap_intervals(intervals)</code> should return the <b>minimum number of intervals to remove</b> so the rest don't overlap. Touching is fine: [1, 2] and [2, 3] don't overlap here.</p><p>This greedy code gives too-big answers on some inputs, for example <code>[[1, 10], [2, 3], [3, 4]]</code> (the answer is 1: remove [1, 10]). Fix it.</p>`,
          starter: `def erase_overlap_intervals(intervals):\n    intervals = sorted(intervals, key=lambda iv: iv[0])\n    removed = 0\n    last_end = float("-inf")\n    for start, end in intervals:\n        if start >= last_end:\n            last_end = end\n        else:\n            removed += 1\n    return removed\n\nprint(erase_overlap_intervals([[1, 10], [2, 3], [3, 4]]))   # should be 1\n`,
          hints: [
            "Trace the example. Which interval does the code keep first, and why is that a bad choice?",
            "Keeping the long [1, 10] blocks everything else. Which interval leaves the most room for the others?",
            "Sort by END instead of start: always keep the interval that finishes earliest.",
          ],
          solution: `def erase_overlap_intervals(intervals):\n    intervals = sorted(intervals, key=lambda iv: iv[1])\n    removed = 0\n    last_end = float("-inf")\n    for start, end in intervals:\n        if start >= last_end:\n            last_end = end\n        else:\n            removed += 1\n    return removed\n\nprint(erase_overlap_intervals([[1, 10], [2, 3], [3, 4]]))`,
          explain: `<p>Keeping the interval that <b>ends earliest</b> is always safe: whatever an optimal answer keeps first, swapping it for the earliest-ending interval can't cause a new clash. Sorting by start instead can lock in a long interval that blocks many short ones. One changed index, a completely different algorithm.</p>`,
          tests: `
import random, itertools
def ref(ivs):
    best = 0
    n = len(ivs)
    for r in range(n, -1, -1):
        for combo in itertools.combinations(sorted(ivs), r):
            if all(combo[i][1] <= combo[i + 1][0] for i in range(len(combo) - 1)):
                return n - r
    return n
cases = [[[1, 10], [2, 3], [3, 4]], [[1, 2], [2, 3], [3, 4], [1, 3]], [[1, 2], [1, 2], [1, 2]], [[1, 2], [2, 3]], [], [[0, 5]]]
rng = random.Random(12)
for _ in range(150):
    ivs = []
    for _ in range(rng.randint(0, 7)):
        a = rng.randint(0, 15)
        ivs.append([a, a + rng.randint(1, 8)])
    cases.append(ivs)
for ivs in cases:
    got = erase_overlap_intervals([list(x) for x in ivs])
    want = ref(ivs)
    assert got == want, f"erase_overlap_intervals({ivs}) should be {want}, got {got}"
`,
        },
        {
          id: "m17-l6-e4",
          title: "Interval list intersections",
          prompt: `<p><code>a</code> and <code>b</code> are each sorted lists of non-overlapping <b>closed</b> intervals. Return the list of their intersections (where both lists are \"busy\"), in order.</p><pre class="expected">interval_intersection([[0, 2], [5, 10]], [[1, 5], [8, 12]])\n->  [[1, 2], [5, 5], [8, 10]]</pre>`,
          starter: `def interval_intersection(a, b):\n    # your code here\n    return []\n`,
          hints: [
            "Use two pointers, <code>i</code> into a and <code>j</code> into b.",
            "The intersection of two intervals is <code>[max(starts), min(ends)]</code>; it exists if that start &lt;= that end.",
            "Then move forward the pointer whose interval ends first: it can't intersect anything else.",
          ],
          solution: `def interval_intersection(a, b):\n    i = j = 0\n    result = []\n    while i < len(a) and j < len(b):\n        lo = max(a[i][0], b[j][0])\n        hi = min(a[i][1], b[j][1])\n        if lo <= hi:\n            result.append([lo, hi])\n        if a[i][1] < b[j][1]:\n            i += 1\n        else:\n            j += 1\n    return result`,
          explain: `<p>Both lists are sorted, so we walk them together like merging. Whichever interval ends first can't overlap anything later in the other list, so we advance it. O(len(a) + len(b)). This is the "two pointers" idea applied to intervals.</p>`,
          tests: `
import random
def ref(a, b):
    out = []
    for x in a:
        for y in b:
            lo, hi = max(x[0], y[0]), min(x[1], y[1])
            if lo <= hi: out.append([lo, hi])
    return sorted(out)
def rand_list(rng):
    pts = sorted(rng.sample(range(30), rng.randrange(0, 6) * 2))
    return [[pts[k], pts[k + 1]] for k in range(0, len(pts), 2)]
cases = [([[0, 2], [5, 10], [13, 23], [24, 25]], [[1, 5], [8, 12], [15, 24], [25, 26]]), ([], [[1, 2]]), ([[1, 3]], []), ([[1, 7]], [[3, 10]]), ([[1, 2]], [[3, 4]])]
rng = random.Random(10)
for _ in range(200):
    cases.append((rand_list(rng), rand_list(rng)))
for a, b in cases:
    got = interval_intersection([list(x) for x in a], [list(x) for x in b])
    want = ref(a, b)
    assert [list(x) for x in got] == want, f"interval_intersection({a}, {b}) should be {want}, got {got}"
`,
        },
      ],
      recap: [
        "Interval problems: sort first. By start to merge or scan; by end to keep the most non-overlapping intervals.",
        "After sorting, compare each interval only with the last merged block, and stretch with <code>max</code>.",
        "Sweep line: +1 at each start, -1 at each end, sorted; the biggest running total is the number of rooms.",
        "Two sorted interval lists: walk them with two pointers, advancing whichever ends first.",
      ],
    },
  ],
});

// ── Enrichment: extra explanations, real-life context, common mistakes ──
(function () {
  const M = COURSE.modules.find(m => m.id === "m17");
  const L = id => M.lessons.find(l => l.id === id);
  const E = id => M.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const add = (id, ...blocks) => { const b = L(id).body; let i = b.findIndex(x => x.t === "quiz"); if (i < 0) i = b.length; b.splice(i, 0, ...blocks); };
  const walk = (id, html) => { E(id).explain += html; };

  add("m17-l1",
    { t: "mistake", html: `<p>Mixing two templates:</p><pre class="code">lo, hi = 0, len(nums)        # "half-open" style...\nwhile lo <= hi:               # ...with the "closed" loop\n    mid = (lo + hi) // 2\n    if nums[mid] == target:   # IndexError when mid == len(nums)</pre><p><b>Fix:</b> pick one style and keep it consistent. Closed: <code>hi = len(nums) - 1</code>, <code>while lo <= hi</code>, move with <code>mid ± 1</code>. Half-open: <code>hi = len(nums)</code>, <code>while lo < hi</code>, set <code>hi = mid</code>.</p>` },
    { t: "fun", html: `<p>Binary search is in your pocket every day: phone contact lists, dictionary apps and the "seek" bar on video players all jump to the middle and narrow down. In 1946 it was first described; the first <i>bug-free</i> version wasn't published until 1962, so off-by-one errors here have tripped up experts for decades. You're in good company.</p>` },
  );
  walk("m17-l1-e2", `<p><b>Line by line:</b> the fixed version keeps the search range "closed": <code>hi</code> starts at the last index and the loop runs while <code>lo <= hi</code>, so a range with one item is still checked. If the middle is too small we move past it with <code>lo = mid + 1</code>; too big, <code>hi = mid - 1</code>. That ±1 makes the range shrink every round, so it can neither skip the target nor loop forever.</p>`);

  add("m17-l2",
    { t: "mistake", html: `<p>Stopping as soon as you find the target when the question asks for the <b>first</b> one:</p><pre class="code">if nums[mid] == target:\n    return mid      # might be the 3rd copy, not the 1st</pre><p><b>Fix:</b> when you find it, remember it (<code>ans = mid</code>) and keep searching left (<code>hi = mid - 1</code>). Or use the boundary template, which naturally lands on the first position where <code>nums[i] >= target</code>.</p>` },
    { t: "fun", html: `<p>Python's <code>bisect</code> module is used in real systems for things like grading scales (which band does this score fall into?), time-series databases (find all events between 9:00 and 9:05), and keeping leaderboards sorted as new scores arrive.</p>` },
  );
  walk("m17-l2-e2", `<p><b>Line by line:</b> this is the half-open template: the answer can be anywhere from 0 to <code>len(nums)</code> (inserting at the very end is allowed), so <code>hi = len(nums)</code>. If the middle is smaller than the target, the answer is to the right: <code>lo = mid + 1</code>. Otherwise the middle itself might be the answer, so <code>hi = mid</code>. When <code>lo == hi</code>, that's the first position where target fits.</p>`);
  walk("m17-l2-e4", `<p><b>Line by line:</b> for each range <code>(a, b)</code>, <code>bisect_left(nums, a)</code> finds the first index whose value is at least a, and <code>bisect_right(nums, b)</code> finds the first index whose value is bigger than b. Everything between those two indexes is inside the range, so the count is their difference. Each query costs O(log n) instead of scanning the whole list.</p>`);

  add("m17-l3",
    { t: "mistake", html: `<p>Comparing the middle with the wrong end in a rotated array:</p><pre class="code">if nums[mid] > nums[lo]:   # ambiguous when lo == mid</pre><p>Comparing with <code>nums[lo]</code> gets confusing on tiny ranges. <b>Fix:</b> compare with <code>nums[hi]</code>: if <code>nums[mid] > nums[hi]</code>, the "drop" (the smallest value) must be to the right of mid; otherwise it's at mid or to its left.</p>` },
    { t: "fun", html: `<p>Rotated sorted arrays appear in circular buffers: the "last 24 hours" log in a server where new entries overwrite the oldest. Peak finding is used in signal processing, for example finding heartbeat peaks in a smartwatch's ECG data.</p>` },
  );
  walk("m17-l3-e3", `<p><b>Line by line:</b> the number of rotations equals the index of the smallest value. We binary search for it: if <code>nums[mid] > nums[hi]</code>, the list "drops" somewhere after mid, so the minimum is right of mid (<code>lo = mid + 1</code>). Otherwise the minimum is at mid or before it (<code>hi = mid</code>). When the range has one item, <code>lo</code> is the minimum's index. Each step halves the range: O(log n).</p>`);

  add("m17-l4",
    { t: "mistake", html: `<p>Searching over the wrong range of answers:</p><pre class="code">lo, hi = 0, max(piles)   # speed 0 means dividing by zero later!</pre><p><b>Fix:</b> choose <code>lo</code> as the smallest answer that could possibly make sense (speed 1, or the heaviest single package for shipping) and <code>hi</code> as one that surely works (the biggest pile, or the total weight). Also, integer "ceiling division" is <code>(p + k - 1) // k</code>; plain <code>p // k</code> rounds the wrong way.</p>` },
    { t: "fun", html: `<p>"Binary search on the answer" is how delivery companies pick the smallest truck capacity that still meets a deadline, and how video apps choose the highest video quality your internet can handle without buffering: try a middle value, check if it works, and halve the range.</p>` },
  );
  walk("m17-l4-e2", `<p><b>Line by line:</b> <code>works(k)</code> answers a yes/no question: at speed k, does Hari finish within h hours? Each pile takes <code>(p + k - 1) // k</code> hours, which is "p divided by k, rounded up". The answer is somewhere from 1 to the biggest pile. If speed <code>mid</code> works, a slower speed might too, so <code>hi = mid</code>; if not, she must eat faster: <code>lo = mid + 1</code>. The search ends on the slowest speed that works.</p>`);
  walk("m17-l4-e3", `<p><b>Line by line:</b> <code>days_needed(cap)</code> simulates loading the ship: add packages in order, and when the next one would exceed the capacity, start a new day. The capacity must be at least the heaviest package (<code>max</code>) and never needs to exceed the total (<code>sum</code>), which would ship everything in one day. Binary search finds the smallest capacity whose <code>days_needed</code> fits within <code>days</code>.</p>`);

  add("m17-l5",
    { t: "mistake", html: `<p>Thinking <code>nums.sort()</code> returns the sorted list:</p><pre class="code">nums = nums.sort()\nprint(nums)   # None!</pre><p><code>.sort()</code> sorts in place and returns <code>None</code>. <b>Fix:</b> either call <code>nums.sort()</code> on its own line, or use <code>sorted(nums)</code>, which returns a new list. For sorting by several things (score high-to-low, then name A-Z), use a key tuple: <code>sorted(students, key=lambda s: (-s[1], s[0]))</code>.</p>` },
    { t: "fun", html: `<p>Sorting is one of the most-run algorithms on Earth. Amazon sorts products by price, Spotify sorts playlists, Excel sorts your columns. Python's <code>sorted()</code> uses Timsort, invented by Tim Peters in 2002 and now also used by Java and Android. Counting sort is how a cash machine might sort coins: just count how many of each value there are.</p>` },
  );

  add("m17-l6",
    { t: "text", html: `<h3>The sort-first trick</h3><p>Almost every interval problem becomes easy after one line: <b>sort the intervals by their start</b>. Once sorted, any interval that overlaps the current one must come right after it, so you only ever compare neighbours. That's why interval solutions are usually O(n log n): the sort, plus one linear pass.</p><p>Worked example, merging <code>[[1,3], [8,10], [2,6]]</code>: sorted it's <code>[[1,3], [2,6], [8,10]]</code>. [2,6] starts before [1,3] ends (2 ≤ 3), so they merge into [1,6]. [8,10] starts after 6, so it's separate. Answer: <code>[[1,6], [8,10]]</code>.</p><p>Two intervals <code>[a, b]</code> and <code>[c, d]</code> overlap exactly when <code>max(a, c) <= min(b, d)</code>: the later start comes no later than the earlier end. Keep that formula handy; it shows up in every lesson exercise.</p>` },
    { t: "mistake", html: `<p>Forgetting to sort, or sorting by the end when you meant the start:</p><pre class="code">for s, e in intervals:      # unsorted: [8,10] might come before [1,3]\n    ...</pre><p><b>Fix:</b> <code>intervals.sort(key=lambda x: x[0])</code> before merging. (For "fewest removals" and activity selection, sorting by <b>end</b> is the right choice, so always ask which one the problem needs.)</p>` },
    { t: "fun", html: `<p>Google Calendar uses interval logic to show when you're free and to warn about double-booking. "Minimum meeting rooms" is a real problem for office-booking software, and airports solve the same problem to assign gates to flights.</p>` },
  );
  L("m17-l6").simpler += `<p>Picture appointments written on strips of paper. Lay them out in order of start time. Now walk along: if the next strip starts before the current one ends, tape them together. If not, start a new pile. That's merging intervals.</p>`;
  walk("m17-l6-e4", `<p><b>Line by line:</b> both lists are already sorted and have no overlaps inside themselves. <code>i</code> and <code>j</code> point at the current interval of each. The overlap of two intervals is from the later start (<code>max</code>) to the earlier end (<code>min</code>); if <code>lo <= hi</code> it's real, so we save it. Then we move past whichever interval ends first, since it can't overlap anything further on.</p>`);
})();
