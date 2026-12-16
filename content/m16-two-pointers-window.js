COURSE.add({
  id: "m16",
  title: "Two Pointers & Sliding Window",
  tagline: "Two of the most powerful patterns in DSA: turn O(n²) scans into a single O(n) pass.",
  lessons: [
    // ───────────────────────────────────────────── L1
    {
      id: "m16-l1",
      title: "Pointers from both ends",
      minutes: 22,
      intro: "Start one finger at each end and walk them towards each other.",
      body: [
        { t: "text", html: `<p>A <b>pointer</b> here just means an index variable that marks a position in a list or string. In the <b>opposite-ends</b> pattern you keep two of them: <code>left</code> starts at 0, <code>right</code> starts at the last index, and each step moves one of them inwards. They meet in the middle after at most n steps, so the whole thing is <b>O(n)</b> with O(1) extra memory.</p>
<p><b>How to recognise it:</b></p>
<ul><li>The input is <b>sorted</b> (or you can sort it) and you're looking for a <b>pair</b> with some property (sum, difference).</li>
<li>You compare or swap things <b>symmetrically</b>: palindromes, reversing, mirroring.</li>
<li>The brute force is "try every pair (i, j)", but there's a rule that tells you which side to give up on.</li></ul>` },
        { t: "analogy", html: `Two people searching a long corridor of doors for a matching pair, starting at opposite ends. Each step one of them takes a step towards the other. They never re-check a door, and once they meet, every possibility has been covered.` },
        { t: "text", html: `<h3>Why can we safely skip pairs?</h3><p>Pair sum in a <b>sorted</b> list: if <code>a[left] + a[right]</code> is <b>too small</b>, then <code>a[left]</code> paired with anything to the left of right would be even smaller, so <code>a[left]</code> can never be part of the answer. Drop it: <code>left += 1</code>. If the sum is <b>too big</b>, by the same logic <code>a[right]</code> is useless: <code>right -= 1</code>. Every step rules out a whole row of pairs at once. That's how O(n²) becomes O(n).</p>` },
        { t: "code", code: `# TEMPLATE: opposite-end pointers on a sorted list
def pair_sum_sorted(a, target):
    left, right = 0, len(a) - 1
    while left < right:
        s = a[left] + a[right]
        if s == target:
            return [left, right]
        elif s < target:
            left += 1      # need a bigger sum
        else:
            right -= 1     # need a smaller sum
    return None

print(pair_sum_sorted([1, 3, 4, 6, 9], 13))
print(pair_sum_sorted([1, 3, 4, 6, 9], 2))`, run: true },
        { t: "table", head: ["step", "left", "right", "a[left] + a[right]", "vs 13", "move"], rows: [
          ["1", "0", "4", "1 + 9 = 10", "too small", "left → 1"],
          ["2", "1", "4", "3 + 9 = 12", "too small", "left → 2"],
          ["3", "2", "4", "4 + 9 = 13", "<b>found</b>", "return [2, 4]"],
        ], caption: "Dry run of pair_sum_sorted([1, 3, 4, 6, 9], 13)." },
        { t: "text", html: `<h3>Same pattern, different job: palindromes</h3><p>A palindrome reads the same both ways. Compare the outermost characters and walk inwards. Real-world version: ignore spaces, punctuation and capital letters, so skip anything that isn't a letter or digit (<code>ch.isalnum()</code>).</p>` },
        { t: "code", code: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        elif s[left].lower() != s[right].lower():
            return False
        else:
            left += 1
            right -= 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))
print(is_palindrome("race a car"))`, run: true },
        { t: "predict", code: `a = [1, 3, 4, 6, 9]
left, right = 0, len(a) - 1
while left < right:
    s = a[left] + a[right]
    print(left, right, s)
    if s == 13:
        break
    elif s < 13:
        left += 1
    else:
        right -= 1`, answer: "0 4 10\n1 4 12\n2 4 13", explain: "Exactly the dry-run table: two \"too small\" steps move left, then 4 + 9 hits 13." },
        { t: "predict", code: `s = "Race car!"
clean = [ch.lower() for ch in s if ch.isalnum()]
print("".join(clean), clean == clean[::-1])`, answer: "racecar True", explain: "Keeping only letters/digits and lowercasing gives \"racecar\", which equals its reverse. (This version uses O(n) extra memory; the pointer version uses O(1).)" },
        { t: "parsons", q: "Arrange this two-pointer palindrome check (no cleaning needed).", lines: [
          "def is_pal(s):",
          "    i, j = 0, len(s) - 1",
          "    while i < j:",
          "        if s[i] != s[j]:",
          "            return False",
          "        i, j = i + 1, j - 1",
          "    return True",
          "print(is_pal('level'), is_pal('lever'))",
        ], output: "True False", explain: "Compare the ends; a mismatch means no. Otherwise step both inwards. If the pointers meet without a mismatch, it's a palindrome." },
        { t: "quiz", label: "Which pattern?", q: "Given a sorted list of song lengths, find two songs whose total length is <b>exactly</b> a flight's duration.", options: ["Two pointers from both ends", "Sliding window", "Backtracking", "Prefix sums"], answer: 0, explain: "Sorted + pair with a target sum. Move left if the total is too short, right if too long." },
        { t: "quiz", label: "Complexity check", q: "Pair sum with two pointers on a list that is <b>not</b> sorted yet. You sort first. Total time?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], answer: 1, explain: "Sorting costs O(n log n) and the pointer walk is O(n), so sorting dominates. (If you need the original indices, the hash-map two-sum is O(n) without sorting.)" },
      ],
      simpler: `<p>Put one finger on the first number and one on the last. Add them up.</p>
<ul><li>Too small? Move the left finger right (to a bigger number).</li><li>Too big? Move the right finger left (to a smaller number).</li><li>Just right? Done!</li></ul>
<p>Because the list is sorted, you always know which finger to move, so you never need to try every pair.</p>`,
      exercises: [
        {
          id: "m16-l1-e1",
          title: "Valid palindrome",
          prompt: `<p>Write <code>valid_palindrome(s)</code> that returns True if s reads the same forwards and backwards, <b>ignoring</b> anything that isn't a letter or digit, and ignoring case. Try to use two pointers rather than building a cleaned copy.</p><pre class="expected">valid_palindrome("A man, a plan, a canal: Panama")  →  True
valid_palindrome("race a car")                       →  False
valid_palindrome("")                                 →  True</pre>`,
          starter: `def valid_palindrome(s):\n    pass\n`,
          hints: ["Start with <code>left, right = 0, len(s) - 1</code> and loop while <code>left < right</code>.", "If <code>s[left]</code> isn't alphanumeric (<code>.isalnum()</code>), move left and continue. Same for right.", "Otherwise compare <code>.lower()</code> versions. Mismatch → False; match → move both."],
          solution: `def valid_palindrome(s):\n    left, right = 0, len(s) - 1\n    while left < right:\n        if not s[left].isalnum():\n            left += 1\n        elif not s[right].isalnum():\n            right -= 1\n        elif s[left].lower() != s[right].lower():\n            return False\n        else:\n            left += 1\n            right -= 1\n    return True`,
          explain: `<p>O(n) time, O(1) space. Skipping one non-alphanumeric character per step keeps the logic simple: each step moves at least one pointer, so the loop always ends.</p>`,
          tests: `
cases = [("A man, a plan, a canal: Panama", True), ("race a car", False), ("", True), (" ", True), ("a", True), ("ab", False), ("0P", False), ("Was it a car or a cat I saw?", True), ("No 'x' in Nixon", True), ("abca", False), ("12321", True)]
for s, exp in cases:
    got = valid_palindrome(s)
    assert got == exp, f"valid_palindrome({s!r}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m16-l1-e2",
          title: "Make it fast: pair sum in a sorted list",
          prompt: `<p><code>pair_sum_sorted(nums, target)</code>: nums is sorted ascending. Return <code>[i, j]</code> (i &lt; j) of the two values that add up to target, or <code>None</code>. There's at most one answer. The starter tries every pair: O(n²). Make it O(n) with two pointers and no extra memory.</p><pre class="expected">pair_sum_sorted([1, 3, 4, 6, 9], 13)  →  [2, 4]
pair_sum_sorted([2, 7, 11, 15], 9)    →  [0, 1]
pair_sum_sorted([1, 2, 3], 100)       →  None</pre><p>The checker uses 13,000 numbers and needs under 0.3 seconds.</p>`,
          starter: `def pair_sum_sorted(nums, target):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return None\n`,
          hints: ["<code>left, right = 0, len(nums) - 1</code>, loop while <code>left < right</code>.", "Compute the sum. Equal → return. Too small → <code>left += 1</code>. Too big → <code>right -= 1</code>.", "Return None after the loop."],
          solution: `def pair_sum_sorted(nums, target):\n    left, right = 0, len(nums) - 1\n    while left < right:\n        s = nums[left] + nums[right]\n        if s == target:\n            return [left, right]\n        elif s < target:\n            left += 1\n        else:\n            right -= 1\n    return None`,
          explain: `<p>Each step permanently rules out one value, so at most n steps: O(n) time, O(1) space. Compare with the hash-map two-sum (O(n) time but O(n) space): when the input is sorted, two pointers win.</p>`,
          tests: `
cases = [([1, 3, 4, 6, 9], 13, [2, 4]), ([2, 7, 11, 15], 9, [0, 1]), ([1, 2, 3], 100, None), ([], 5, None), ([5], 10, None), ([-5, -2, 0, 3], -7, [0, 1]), ([1, 1], 2, [0, 1]), ([-3, 1, 4, 10], 1, [0, 2])]
for nums, t, exp in cases:
    got = pair_sum_sorted(list(nums), t)
    assert got == exp, f"pair_sum_sorted({nums}, {t}) should be {exp}, but got {got}"
import time
big = list(range(1, 13001))
t0 = time.perf_counter()
r = pair_sum_sorted(big, 12999 + 13000)
el = time.perf_counter() - t0
assert r == [12998, 12999], f"Big test: expected [12998, 12999], got {r}"
assert el < 0.3, f"Correct, but too slow: {el:.2f} s. Use two pointers instead of checking every pair."
`,
        },
        {
          id: "m16-l1-e3",
          title: "Reverse only the vowels",
          prompt: `<p>Write <code>reverse_vowels(s)</code> that reverses the order of only the vowels (a, e, i, o, u, in upper or lower case) and leaves every other character where it is.</p><pre class="expected">reverse_vowels("hello")     →  "holle"
reverse_vowels("leetcode")  →  "leotcede"
reverse_vowels("Hari")      →  "Hira"</pre>`,
          starter: `def reverse_vowels(s):\n    pass\n`,
          hints: ["Strings can't be changed, so start with <code>chars = list(s)</code>.", "Two pointers: move left until it's on a vowel, move right until it's on a vowel, then swap and step both.", "Finish with <code>\"\".join(chars)</code>."],
          solution: `def reverse_vowels(s):\n    vowels = set("aeiouAEIOU")\n    chars = list(s)\n    left, right = 0, len(chars) - 1\n    while left < right:\n        if chars[left] not in vowels:\n            left += 1\n        elif chars[right] not in vowels:\n            right -= 1\n        else:\n            chars[left], chars[right] = chars[right], chars[left]\n            left += 1\n            right -= 1\n    return "".join(chars)`,
          explain: `<p>Same skeleton as the palindrome check: skip what doesn't matter, act when both pointers are on something that does. Converting to a list first is the standard trick for "editing" a string.</p>`,
          tests: `
def ref(s):
    v = [c for c in s if c in "aeiouAEIOU"]
    out = []
    for c in s:
        out.append(v.pop() if c in "aeiouAEIOU" else c)
    return "".join(out)
for s in ["hello", "leetcode", "Hari", "", "xyz", "a", "aA", "Programming is fun", "UnIvErSiTy"]:
    got = reverse_vowels(s)
    exp = ref(s)
    assert got == exp, f"reverse_vowels({s!r}) should be {exp!r}, but got {got!r}"
`,
        },
        {
          id: "m16-l1-e4",
          title: "Fix the bug: squares of a sorted list",
          prompt: `<p><code>sorted_squares(nums)</code>: nums is sorted and may contain negatives. Return the squares, sorted. The trick: the biggest square is at one of the two ends, so fill the result from the back with two pointers.</p><pre class="expected">sorted_squares([-4, -1, 0, 3, 10])  →  [0, 1, 9, 16, 100]
sorted_squares([1, 2])              →  [1, 4]</pre><p>The code runs, but one value is sometimes missing. Find the off-by-one.</p>`,
          starter: `def sorted_squares(nums):\n    n = len(nums)\n    result = [0] * n\n    left, right = 0, n - 1\n    pos = n - 1\n    while left < right:\n        if abs(nums[left]) > abs(nums[right]):\n            result[pos] = nums[left] ** 2\n            left += 1\n        else:\n            result[pos] = nums[right] ** 2\n            right -= 1\n        pos -= 1\n    return result\n`,
          hints: ["Try <code>sorted_squares([1, 2])</code>. Which position never gets filled?", "When <code>left == right</code>, there's still one value left to place.", "Change the loop condition to <code>left <= right</code>."],
          solution: `def sorted_squares(nums):\n    n = len(nums)\n    result = [0] * n\n    left, right = 0, n - 1\n    pos = n - 1\n    while left <= right:\n        if abs(nums[left]) > abs(nums[right]):\n            result[pos] = nums[left] ** 2\n            left += 1\n        else:\n            result[pos] = nums[right] ** 2\n            right -= 1\n        pos -= 1\n    return result`,
          explain: `<p>With <code>&lt;</code> the loop stops when the pointers meet, leaving the last value unplaced. The bug hid in the first example because the missing value happened to be 0! Ask yourself: <i>should the loop run when left == right?</i> For swapping, no (an item doesn't swap with itself). For placing every item, yes.</p>`,
          tests: `
for nums in [[-4, -1, 0, 3, 10], [1, 2], [-7, -3, 2, 3, 11], [], [5], [-5], [-3, -2, -1], [0, 0, 1]]:
    got = sorted_squares(list(nums))
    exp = sorted(x * x for x in nums)
    assert got == exp, f"sorted_squares({nums}) should be {exp}, but got {got}"
`,
        },
      ],
      recap: [
        "Opposite-end pointers: <code>left = 0</code>, <code>right = n − 1</code>, move one inwards each step: O(n), O(1) space.",
        "Signals: sorted + pair, palindromes / mirroring, \"try every pair\" with a rule for which side to drop.",
        "Too small → move left; too big → move right. Each move rules out a whole set of pairs.",
        "Decide carefully between <code>left &lt; right</code> and <code>left &lt;= right</code>.",
      ],
    },

    // ───────────────────────────────────────────── L2
    {
      id: "m16-l2",
      title: "Read and write pointers",
      minutes: 22,
      intro: "Filter, compact or merge a list in place, with one pointer reading and one writing.",
      body: [
        { t: "text", html: `<p>In this version both pointers move in the <b>same direction</b>. The <code>read</code> pointer visits every item. The <code>write</code> pointer marks where the next item we want to <b>keep</b> should go. Items we keep get copied to <code>write</code>, and write moves on; items we drop are simply skipped. At the end, the first <code>write</code> positions hold the answer.</p>
<p><b>How to recognise it:</b> "remove … <b>in place</b>", "move all X to the end", "compact", "dedupe a sorted list", "return the new length k". Anything where you filter a list without making a new one.</p>` },
        { t: "analogy", html: `Tidying a bookshelf without taking the books off. Your left hand (<b>read</b>) checks each book in turn. Your right hand (<b>write</b>) marks the next free spot for a book you're keeping. Keep a book → slide it to the right hand's spot and move that hand along. Old junk past the right hand doesn't matter anymore.` },
        { t: "code", code: `# TEMPLATE: read/write pointers (keep items that pass a test)
def keep_if(nums, keep):
    write = 0
    for read in range(len(nums)):
        if keep(nums[read]):
            nums[write] = nums[read]
            write += 1
    return write          # the first 'write' items are the result

nums = [3, 2, 2, 3, 4, 2]
k = keep_if(nums, lambda x: x != 2)
print(k, nums[:k], "| whole list now:", nums)`, run: true },
        { t: "table", head: ["read", "nums[read]", "keep?", "write after", "list"], rows: [
          ["0", "3", "yes → nums[0] = 3", "1", "[3, 2, 2, 3, 4, 2]"],
          ["1", "2", "no", "1", "unchanged"],
          ["2", "2", "no", "1", "unchanged"],
          ["3", "3", "yes → nums[1] = 3", "2", "[3, 3, 2, 3, 4, 2]"],
          ["4", "4", "yes → nums[2] = 4", "3", "[3, 3, 4, 3, 4, 2]"],
          ["5", "2", "no", "3", "result: first 3 items [3, 3, 4]"],
        ]},
        { t: "text", html: `<h3>Dedupe a sorted list</h3><p>In a sorted list, duplicates sit next to each other. Keep an item only if it differs from the <b>last kept</b> item, <code>nums[write - 1]</code>.</p>
<h3>Merge two sorted lists into the first (from the back!)</h3><p>A classic: <code>nums1</code> has m real values followed by n empty slots (0s); <code>nums2</code> has n values. Merge into nums1. Filling from the <b>front</b> would overwrite values we haven't read yet. Filling from the <b>back</b> is safe: the biggest remaining value goes in the last empty slot.</p>` },
        { t: "code", code: `def merge(nums1, m, nums2, n):
    i, j, write = m - 1, n - 1, m + n - 1
    while j >= 0:                      # until nums2 is used up
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[write] = nums1[i]
            i -= 1
        else:
            nums1[write] = nums2[j]
            j -= 1
        write -= 1

a = [1, 2, 3, 0, 0, 0]
merge(a, 3, [2, 5, 6], 3)
print(a)`, run: true },
        { t: "tip", html: `Why <code>while j &gt;= 0</code> and not "while either list has items"? If nums2 runs out first, the rest of nums1 is already in the right place. Doing less work is also less code to get wrong.` },
        { t: "predict", code: `nums = [0, 1, 0, 3, 12]
write = 0
for read in range(len(nums)):
    if nums[read] != 0:
        nums[write] = nums[read]
        write += 1
print(write, nums)`, answer: "3 [1, 3, 12, 3, 12]", explain: "The three non-zeros are copied to the front. The positions after write still hold old values (3, 12): the algorithm only promises the first write items. To finish \"move zeros\", you'd fill the rest with 0s, or swap instead of copying." },
        { t: "predict", code: `nums = [1, 1, 2, 2, 2, 3]
write = 1
for read in range(1, len(nums)):
    if nums[read] != nums[write - 1]:
        nums[write] = nums[read]
        write += 1
print(nums[:write])`, answer: "[1, 2, 3]", explain: "The first item is always kept (write starts at 1). After that, an item is kept only if it differs from the last kept one." },
        { t: "parsons", q: "Arrange \"move zeros to the end\" using swaps. Function first, then the test.", lines: [
          "def move_zeros(nums):",
          "    write = 0",
          "    for read in range(len(nums)):",
          "        if nums[read] != 0:",
          "            nums[write], nums[read] = nums[read], nums[write]",
          "            write += 1",
          "a = [0, 1, 0, 3]",
          "move_zeros(a)",
          "print(a)",
        ], output: "[1, 3, 0, 0]", explain: "Swapping instead of copying moves the zero that was at <code>write</code> back to where the non-zero came from, so zeros drift to the end and the order of the non-zeros is kept." },
        { t: "quiz", label: "Which pattern?", q: "Remove every negative number from a list <b>in place</b> and return how many are left.", options: ["Read/write pointers", "Opposite-end pointers", "Binary search", "Heap"], answer: 0, explain: "Filter in place + return the new length k: read every item, write the ones you keep." },
        { t: "quiz", label: "Complexity check", q: "Compare: (a) <code>while 0 in nums: nums.remove(0)</code> vs (b) the read/write filter. For n items with many zeros…", options: ["Both O(n)", "(a) O(n²), (b) O(n)", "(a) O(n), (b) O(n²)", "Both O(n²)"], answer: 1, explain: "Each <code>remove</code> (and each <code>in</code>) scans/shifts the list: O(n) each, up to n times. Read/write touches each item once." },
      ],
      simpler: `<p>Imagine copying a shopping list onto the same piece of paper, but skipping the items you've crossed out. You read each line, and if you want to keep it, you rewrite it at the next free line at the top. When you're done, everything you kept is at the top, in order. Whatever is below that line is leftover scribble you can ignore.</p>`,
      exercises: [
        {
          id: "m16-l2-e1",
          title: "Remove duplicates from a sorted list",
          prompt: `<p>Write <code>remove_duplicates(nums)</code>: nums is sorted. Rearrange it <b>in place</b> so the first k items are the distinct values in order, and return k. What's after the first k doesn't matter.</p><pre class="expected">nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
k = remove_duplicates(nums)   →  k = 5, nums[:5] = [0, 1, 2, 3, 4]</pre>`,
          starter: `def remove_duplicates(nums):\n    pass\n`,
          hints: ["An empty list → return 0.", "<code>write = 1</code> (the first item is always kept). Loop <code>read</code> from 1.", "Keep nums[read] if it's different from <code>nums[write - 1]</code>."],
          solution: `def remove_duplicates(nums):\n    if not nums:\n        return 0\n    write = 1\n    for read in range(1, len(nums)):\n        if nums[read] != nums[write - 1]:\n            nums[write] = nums[read]\n            write += 1\n    return write`,
          explain: `<p>Comparing with the last <i>kept</i> value (not just the previous item) is what makes it correct. O(n) time, O(1) space.</p>`,
          tests: `
for nums in [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4], [1, 1, 2], [], [7], [1, 2, 3], [-3, -3, -3], [-1, 0, 0, 5, 5, 9]]:
    a = list(nums)
    k = remove_duplicates(a)
    exp = sorted(set(nums))
    assert k == len(exp), f"remove_duplicates({nums}) should return {len(exp)}, but returned {k}"
    assert a[:k] == exp, f"After remove_duplicates({nums}) the first {k} items should be {exp}, but are {a[:k]}"
    assert len(a) == len(nums), "Don't change the list's length: rearrange in place."
`,
        },
        {
          id: "m16-l2-e2",
          title: "Remove a value in place",
          prompt: `<p>Write <code>remove_element(nums, val)</code> that removes every occurrence of val <b>in place</b>, keeping the order of the other items. Return k, the number of items left; the first k items must be those items. Don't use <code>.remove</code> or build a new list.</p><pre class="expected">nums = [3, 2, 2, 3]
remove_element(nums, 3)   →  2, and nums[:2] == [2, 2]</pre>`,
          starter: `def remove_element(nums, val):\n    pass\n`,
          hints: ["This is exactly the read/write template.", "Keep an item if <code>nums[read] != val</code>.", "Return <code>write</code>."],
          solution: `def remove_element(nums, val):\n    write = 0\n    for read in range(len(nums)):\n        if nums[read] != val:\n            nums[write] = nums[read]\n            write += 1\n    return write`,
          explain: `<p>One pass, O(n) time, O(1) space. Compare that with <code>while val in nums: nums.remove(val)</code>, which is O(n²).</p>`,
          tests: `
assert ".remove(" not in _src, "Use the read/write pointers instead of .remove()"
for nums, val in [([3, 2, 2, 3], 3), ([0, 1, 2, 2, 3, 0, 4, 2], 2), ([], 1), ([1, 1, 1], 1), ([4, 5], 9), ([-1, 0, -1], -1)]:
    a = list(nums)
    k = remove_element(a, val)
    exp = [x for x in nums if x != val]
    assert k == len(exp), f"remove_element({nums}, {val}) should return {len(exp)}, but returned {k}"
    assert a[:k] == exp, f"After remove_element({nums}, {val}) the first {k} items should be {exp}, but are {a[:k]}"
`,
        },
        {
          id: "m16-l2-e3",
          title: "Merge into the first list",
          prompt: `<p>Write <code>merge(nums1, m, nums2, n)</code>. nums1 has m sorted values followed by n zeros (empty slots); nums2 has n sorted values. Merge nums2 into nums1 so that nums1 is fully sorted. Change nums1 in place, return nothing, and don't just call sort.</p><pre class="expected">a = [1, 2, 3, 0, 0, 0]
merge(a, 3, [2, 5, 6], 3)   →  a is [1, 2, 2, 3, 5, 6]</pre>`,
          starter: `def merge(nums1, m, nums2, n):\n    pass\n`,
          hints: ["Fill from the back: <code>write = m + n - 1</code>, <code>i = m - 1</code>, <code>j = n - 1</code>.", "While <code>j >= 0</code>: put the bigger of nums1[i] and nums2[j] at write. Check <code>i >= 0</code> first!", "Move whichever pointer you took from, and move write left."],
          solution: `def merge(nums1, m, nums2, n):\n    i, j, write = m - 1, n - 1, m + n - 1\n    while j >= 0:\n        if i >= 0 and nums1[i] > nums2[j]:\n            nums1[write] = nums1[i]\n            i -= 1\n        else:\n            nums1[write] = nums2[j]\n            j -= 1\n        write -= 1`,
          explain: `<p>Writing from the back never overwrites an unread value, because the write position is always at or after i. O(m + n) time, O(1) extra space. This is the merge step of merge sort, done in place.</p>`,
          tests: `
assert "sort" not in _src, "Merge with pointers instead of sorting."
for a, m, b, n in [([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3), ([1], 1, [], 0), ([0], 0, [1], 1), ([4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3), ([1, 2, 0, 0], 2, [3, 4], 2), ([-1, 0, 0, 3, 0, 0], 4, [-2, 5], 2), ([2, 0], 1, [1], 1)]:
    arr = list(a)
    merge(arr, m, list(b), n)
    exp = sorted(a[:m] + b)
    assert arr == exp, f"merge({a}, {m}, {b}, {n}) should leave nums1 as {exp}, but it is {arr}"
`,
        },
        {
          id: "m16-l2-e4",
          title: "Fix the bug: keep at most two copies",
          prompt: `<p><code>keep_two(nums)</code>: nums is sorted. Rearrange in place so each value appears <b>at most twice</b>, keeping order, and return the new length k.</p><pre class="expected">nums = [1, 1, 1, 2, 2, 3]
keep_two(nums)   →  5, and nums[:5] == [1, 1, 2, 2, 3]</pre><p>This version runs, but it only ever keeps one copy of later values. Fix the comparison.</p>`,
          starter: `def keep_two(nums):\n    write = 0\n    for x in nums:\n        if write < 2 or x != nums[write - 1]:\n            nums[write] = x\n            write += 1\n    return write\n`,
          hints: ["Trace [1, 1, 1, 2, 2, 3]. Why is the second 2 dropped?", "To allow two copies, compare with the item <b>two</b> places back in the kept part.", "Use <code>nums[write - 2]</code>."],
          solution: `def keep_two(nums):\n    write = 0\n    for x in nums:\n        if write < 2 or x != nums[write - 2]:\n            nums[write] = x\n            write += 1\n    return write`,
          explain: `<p>If x equals the item two places back in the kept part, then (because the list is sorted) the last two kept items are both x already. The same trick generalises: for "at most k copies", compare with <code>nums[write - k]</code>.</p>`,
          tests: `
def ref(nums):
    out = []
    for x in nums:
        if out.count(x) < 2:
            out.append(x)
    return out
for nums in [[1, 1, 1, 2, 2, 3], [0, 0, 1, 1, 1, 1, 2, 3, 3], [], [5], [5, 5], [5, 5, 5, 5], [1, 2, 3], [-2, -2, -2, 0, 0, 0, 7]]:
    a = list(nums)
    k = keep_two(a)
    exp = ref(nums)
    assert k == len(exp) and a[:k] == exp, f"keep_two({nums}) should give k={len(exp)} and {exp}, but gave k={k} and {a[:k]}"
`,
        },
      ],
      recap: [
        "Read/write pointers: read every item, copy keepers to <code>write</code>, return <code>write</code>.",
        "Signals: \"in place\", \"remove / compact / move to end\", \"return the new length\".",
        "Dedupe sorted data by comparing with the last kept item; \"at most k\" compares <code>k</code> places back.",
        "Merging into the front list? Fill from the back so nothing unread is overwritten.",
      ],
    },

    // ───────────────────────────────────────────── L3
    {
      id: "m16-l3",
      title: "Fast and slow pointers",
      minutes: 22,
      intro: "The tortoise and the hare: detect cycles using O(1) memory.",
      body: [
        { t: "text", html: `<p>Some problems give you a <b>"next" rule</b>: from x you always go to next(x). Follow the rule and either you reach an end, or you get stuck going round a <b>cycle</b> forever. How can you tell which, without storing everything you've visited?</p>
<p><b>Floyd's algorithm:</b> move a <code>slow</code> pointer one step at a time and a <code>fast</code> pointer two steps at a time. If there's an end, fast reaches it first. If there's a cycle, fast laps slow and they <b>meet</b>, just like a faster runner on a circular track.</p>
<p><b>How to recognise it:</b> "detect a cycle / loop", "will this process repeat forever?", "find the duplicate using O(1) space", "middle of a linked list", any sequence defined by a next-step rule.</p>` },
        { t: "analogy", html: `Two runners on a track you can't see the shape of. One jogs, one sprints at double speed. If the track is a straight road, the sprinter just reaches the end. If it secretly loops back on itself, the sprinter eventually comes up behind the jogger and taps them on the shoulder. Meeting = proof of a loop, and they never needed a map.` },
        { t: "code", code: `# TEMPLATE: cycle detection with fast and slow pointers
def has_cycle(start, step, is_end):
    slow = fast = start
    while True:
        # fast moves two steps, checking for the end each time
        for _ in range(2):
            if is_end(fast):
                return False
            fast = step(fast)
        slow = step(slow)
        if slow == fast:
            return True

# Example: the rule "x -> x * 2 mod 7", ending if we reach 0
print(has_cycle(3, lambda x: x * 2 % 7, lambda x: x == 0))`, run: true },
        { t: "text", html: `<h3>Happy numbers</h3><p>Replace a number by the sum of the squares of its digits, again and again. If you reach 1, the number is <b>happy</b>. Otherwise you get stuck in a cycle that never contains 1. 19 → 1² + 9² = 82 → 68 → 100 → 1: happy! Fast/slow detects the cycle without a set.</p>` },
        { t: "table", head: ["round", "slow", "fast", "note"], rows: [
          ["start", "2", "4", "2 → 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 …"],
          ["1", "4", "37", "fast jumped 16, 37"],
          ["2", "16", "89", ""],
          ["3", "37", "42", ""],
          ["4", "58", "4", "fast has gone round the loop"],
          ["5", "89", "37", ""],
          ["6", "145", "89", ""],
          ["7", "42", "42", "<b>they meet: a cycle without 1, so 2 is not happy</b>"],
        ], caption: "Happy-number check for 2 (slow starts at n, fast one step ahead)." },
        { t: "text", html: `<h3>Find the duplicate with O(1) space</h3><p>A list of n + 1 numbers, each between 1 and n, so at least one value repeats. Treat each value as a pointer: from index i go to index <code>nums[i]</code>. Two indices pointing to the same place means a cycle, and the <b>entrance of the cycle</b> is the duplicate value. Phase 1: fast/slow until they meet. Phase 2: put one pointer back at the start and move both one step at a time; where they meet is the entrance.</p>` },
        { t: "predict", code: `def nxt(n):
    return sum(int(d) ** 2 for d in str(n))

n = 19
while n != 1:
    print(n)
    n = nxt(n)
print(n)`, answer: "19\n82\n68\n100\n1", explain: "1² + 9² = 82; 8² + 2² = 68; 6² + 8² = 100; 1² + 0² + 0² = 1. So 19 is happy. (For an unhappy number, this loop would never end. That's exactly why we need cycle detection!)" },
        { t: "predict", code: `nxt = [1, 2, 3, 1]   # from index i, go to nxt[i]
slow = fast = 0
steps = 0
while True:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
    steps += 1
    if slow == fast:
        break
print(steps, slow)`, answer: "3 3", explain: "Path: 0 → 1 → 2 → 3 → 1 → … (loop 1, 2, 3). Step 1: slow 1, fast 2. Step 2: slow 2, fast 1. Step 3: slow 3, fast 3. They meet inside the loop." },
        { t: "parsons", q: "Arrange the happy-number checker.", lines: [
          "def nxt(n):",
          "    return sum(int(d) ** 2 for d in str(n))",
          "def is_happy(n):",
          "    slow, fast = n, nxt(n)",
          "    while fast != 1 and slow != fast:",
          "        slow, fast = nxt(slow), nxt(nxt(fast))",
          "    return fast == 1",
          "print(is_happy(19), is_happy(2))",
        ], output: "True False", explain: "Start fast one step ahead so the loop condition isn't instantly false. Stop when fast reaches 1 (happy) or catches slow (a cycle without 1)." },
        { t: "quiz", label: "Which pattern?", q: "A game moves you from square i to square <code>board[i]</code>. Decide whether starting from square 0 you'd loop forever, using <b>O(1) extra memory</b>.", options: ["Fast and slow pointers", "Sliding window", "Prefix sums", "Sorting"], answer: 0, explain: "A next-step rule plus \"loop forever?\" plus O(1) memory: Floyd's cycle detection. (With O(n) memory, a visited set also works.)" },
        { t: "quiz", label: "Complexity check", q: "Cycle detection with a <b>visited set</b> vs fast/slow pointers on a path of n steps:", options: ["Set: O(n) time, O(n) space · Fast/slow: O(n) time, O(1) space", "Both O(1) space", "Fast/slow is O(n²)", "Set is O(log n)"], answer: 0, explain: "Both are linear in time. The set remembers every node (O(n) space); the pointers only remember two positions." },
      ],
      simpler: `<p>Two people walk the same path, one twice as fast. If the path has an end, the fast one gets there first. If the path is secretly a circle, the fast one will catch up with the slow one from behind. So: if they ever stand in the same spot, there's a loop.</p>`,
      exercises: [
        {
          id: "m16-l3-e1",
          title: "Sum of squared digits",
          prompt: `<p>Write <code>digit_square_sum(n)</code> that returns the sum of the squares of n's digits (n ≥ 0). This is the "next" rule for happy numbers.</p><pre class="expected">digit_square_sum(19)   →  82
digit_square_sum(100)  →  1
digit_square_sum(0)    →  0</pre>`,
          starter: `def digit_square_sum(n):\n    pass\n`,
          hints: ["Option 1: loop over <code>str(n)</code> and add <code>int(d) ** 2</code>.", "Option 2 (maths): <code>n % 10</code> is the last digit and <code>n // 10</code> removes it. Loop while n > 0."],
          solution: `def digit_square_sum(n):\n    total = 0\n    while n > 0:\n        d = n % 10\n        total += d * d\n        n //= 10\n    return total`,
          explain: `<p><code>% 10</code> and <code>// 10</code> peel digits off from the right, a classic trick that avoids converting to a string. The loop runs once per digit, so it's O(log n).</p>`,
          tests: `
for n in [19, 100, 0, 1, 7, 82, 68, 999, 12345]:
    got = digit_square_sum(n)
    exp = sum(int(d) ** 2 for d in str(n))
    assert got == exp, f"digit_square_sum({n}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m16-l3-e2",
          title: "Fix the bug: is it happy?",
          prompt: `<p><code>is_happy(n)</code> should return True if repeatedly replacing n by the sum of its squared digits eventually reaches 1, and False if it gets stuck in a cycle. It uses fast/slow pointers, but it says 19 isn't happy. Fix it.</p><pre class="expected">is_happy(19)  →  True
is_happy(2)   →  False
is_happy(1)   →  True</pre>`,
          starter: `def is_happy(n):\n    def nxt(x):\n        return sum(int(d) ** 2 for d in str(x))\n    slow = n\n    fast = n\n    while slow != fast:\n        slow = nxt(slow)\n        fast = nxt(nxt(fast))\n    return slow == 1\n`,
          hints: ["How many times does the while loop run? Look at the starting values.", "slow and fast start equal, so <code>slow != fast</code> is False immediately. Start fast one step ahead: <code>fast = nxt(n)</code>.", "Also stop when fast reaches 1: <code>while fast != 1 and slow != fast</code>, then <code>return fast == 1</code>."],
          solution: `def is_happy(n):\n    def nxt(x):\n        return sum(int(d) ** 2 for d in str(x))\n    slow = n\n    fast = nxt(n)\n    while fast != 1 and slow != fast:\n        slow = nxt(slow)\n        fast = nxt(nxt(fast))\n    return fast == 1`,
          explain: `<p>A loop whose condition starts out False never runs: a subtle bug, because the code still returns something. Starting fast one step ahead fixes it. And checking <code>fast != 1</code> stops as soon as we know it's happy (1 → 1 is itself a tiny cycle, so it would stop anyway, just a bit later).</p>`,
          tests: `
def ref(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1
for n in [19, 2, 1, 7, 4, 100, 20, 23, 28, 1111111, 116]:
    got = is_happy(n)
    exp = ref(n)
    assert got == exp, f"is_happy({n}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m16-l3-e3",
          title: "Make it fast: find the duplicate",
          prompt: `<p><code>find_duplicate(nums)</code>: nums has n + 1 numbers, each between 1 and n, and exactly one value is repeated (maybe several times). Return it <b>without changing nums</b>. The starter compares every pair: O(n²). Make it O(n). Bonus challenge: O(1) extra space with Floyd's algorithm (a set is O(n) space but also passes).</p><pre class="expected">find_duplicate([1, 3, 4, 2, 2])  →  2
find_duplicate([3, 1, 3, 4, 2])  →  3</pre><p>The checker uses 13,001 numbers and needs under 0.3 seconds.</p>`,
          starter: `def find_duplicate(nums):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] == nums[j]:\n                return nums[i]\n`,
          hints: ["Easy O(n): a set of seen values. Floyd's O(1)-space version: treat each value as \"go to index nums[i]\".", "Phase 1: <code>slow = fast = nums[0]</code>; repeat <code>slow = nums[slow]</code>, <code>fast = nums[nums[fast]]</code> until they're equal.", "Phase 2: <code>slow = nums[0]</code>; move both one step (<code>slow = nums[slow]</code>, <code>fast = nums[fast]</code>) until equal. That value is the duplicate."],
          solution: `def find_duplicate(nums):\n    slow = fast = nums[0]\n    while True:\n        slow = nums[slow]\n        fast = nums[nums[fast]]\n        if slow == fast:\n            break\n    slow = nums[0]\n    while slow != fast:\n        slow = nums[slow]\n        fast = nums[fast]\n    return slow`,
          explain: `<p>Values in 1..n used as indices form a path that must eventually loop, and the duplicate value is where two arrows point to the same index: the cycle's entrance. Phase 2 works because the distance from the start to the entrance equals the distance from the meeting point to the entrance (going round the loop). O(n) time, O(1) space, without modifying the input. That's genuinely advanced; be proud of this one.</p>`,
          tests: `
cases = [([1, 3, 4, 2, 2], 2), ([3, 1, 3, 4, 2], 3), ([1, 1], 1), ([1, 1, 2], 1), ([2, 2, 2, 2, 2], 2), ([1, 4, 4, 2, 4], 4), ([2, 5, 9, 6, 9, 3, 8, 9, 7, 1], 9)]
for nums, exp in cases:
    a = list(nums)
    got = find_duplicate(a)
    assert a == nums, f"find_duplicate must not change the list: {nums} became {a}"
    assert got == exp, f"find_duplicate({nums}) should be {exp}, but got {got}"
import time
big = list(range(1, 13001)) + [13000]
t = time.perf_counter()
r = find_duplicate(big)
el = time.perf_counter() - t
assert r == 13000, f"Big test: expected 13000, got {r}"
assert el < 0.3, f"Correct, but too slow: {el:.2f} s. Avoid comparing every pair."
`,
        },
        {
          id: "m16-l3-e4",
          title: "Will you escape?",
          prompt: `<p>You're on square 0 of a board. <code>jumps[i]</code> is where square i sends you next, or <code>-1</code> meaning "you've escaped". Write <code>escapes(jumps)</code> that returns True if you eventually escape and False if you loop forever. Use fast and slow pointers, without a set.</p><pre class="expected">escapes([2, -1, 1])    →  True    (0 → 2 → 1 → out)
escapes([1, 2, 0])     →  False   (0 → 1 → 2 → 0 → …)
escapes([0])           →  False   (square 0 sends you to itself)</pre>`,
          starter: `def escapes(jumps):\n    pass\n`,
          hints: ["<code>slow = fast = 0</code>. In each round, move fast two steps and slow one step.", "Before each of fast's moves, check whether it has escaped: after <code>fast = jumps[fast]</code>, if <code>fast == -1</code> return True.", "After slow's step, if <code>slow == fast</code> they're in a loop: return False."],
          solution: `def escapes(jumps):\n    slow = fast = 0\n    while True:\n        fast = jumps[fast]\n        if fast == -1:\n            return True\n        fast = jumps[fast]\n        if fast == -1:\n            return True\n        slow = jumps[slow]\n        if slow == fast:\n            return False`,
          explain: `<p>Fast is always ahead, so it hits -1 first if there's an exit; slow never needs its own check. If there's no exit, the path must loop (there are only n squares), and fast catches slow inside the loop. O(n) time, O(1) space.</p>`,
          tests: `
def ref(j):
    seen = set(); i = 0
    while i != -1:
        if i in seen:
            return False
        seen.add(i); i = j[i]
    return True
cases = [[2, -1, 1], [1, 2, 0], [0], [-1], [1, -1], [1, 0], [1, 2, 3, 1], [3, 0, -1, 2], [1, 2, 3, 4, -1], [4, 0, 1, 2, 3]]
for j in cases:
    got = escapes(list(j))
    exp = ref(j)
    assert got == exp, f"escapes({j}) should be {exp}, but got {got}"
`,
        },
      ],
      recap: [
        "Fast/slow pointers detect cycles: slow moves 1 step, fast moves 2; meeting = cycle.",
        "Signals: a next-step rule, \"loop forever?\", \"find the duplicate in O(1) space\", middle of a linked list.",
        "Watch the starting positions: a loop whose condition starts False never runs.",
        "Floyd phase 2 (reset one pointer, move both one step) finds where the cycle begins.",
      ],
    },

    // ───────────────────────────────────────────── L4
    {
      id: "m16-l4",
      title: "3Sum and container with most water",
      minutes: 25,
      intro: "Two famous interview problems that combine sorting with the two-pointer squeeze.",
      body: [
        { t: "text", html: `<h3>3Sum: fix one, two-pointer the rest</h3><p>Find all <b>unique</b> triplets that add up to 0. Brute force tries every triple: O(n³). The pattern: <b>sort</b>, then for each index i, solve "pair sum = −nums[i]" on the part to its right using opposite-end pointers. That's O(n) per i, so O(n²) total.</p>
<p>The tricky part is <b>duplicates</b>. Because the list is sorted, equal values are neighbours. Skip an i if it's the same value as the previous i, and after finding a triplet, move left and right past any repeats.</p>` },
        { t: "code", code: `def three_sum(nums):
    nums = sorted(nums)
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue                         # same first value: skip
        left, right = i + 1, len(nums) - 1
        while left < right:
            s = nums[i] + nums[left] + nums[right]
            if s < 0:
                left += 1
            elif s > 0:
                right -= 1
            else:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1                # skip repeated second values
    return result

print(three_sum([-1, 0, 1, 2, -1, -4]))`, run: true },
        { t: "table", head: ["i (value)", "left, right (values)", "sum", "action"], rows: [
          ["0 (−4)", "−1, 2", "−3", "too small → left"],
          ["0 (−4)", "…", "never 0", "i done"],
          ["1 (−1)", "−1, 2", "0", "<b>record [−1, −1, 2]</b>, move both"],
          ["1 (−1)", "0, 1", "0", "<b>record [−1, 0, 1]</b>"],
          ["2 (−1)", "–", "–", "same value as i = 1 → skip"],
          ["3 (0)", "1, 2", "3", "too big → right; pointers meet"],
        ], caption: "three_sum on sorted [−4, −1, −1, 0, 1, 2]." },
        { t: "text", html: `<h3>Container with most water: move the shorter wall</h3><p>Heights stand in a row. Pick two walls; the water between them holds <code>min(h[l], h[r]) × (r − l)</code>. Find the biggest. Start with the widest container (both ends). Then <b>move the shorter wall inwards</b>. Why? The width only shrinks from now on, and the shorter wall caps the height. Keeping it can never beat what we already measured, so it's safe to drop.</p>` },
        { t: "analogy", html: `Choosing two people to hold a banner as wide as possible. The banner's height is limited by the <i>shorter</i> person. If you swap out the taller person you can only lose: the banner gets narrower and is still capped by the same short person. Your only hope of a bigger banner is replacing the short person.` },
        { t: "predict", code: `h = [1, 8, 6, 2, 5, 4, 8, 3, 7]
l, r = 0, len(h) - 1
best = 0
while l < r:
    best = max(best, min(h[l], h[r]) * (r - l))
    if h[l] < h[r]:
        l += 1
    else:
        r -= 1
print(best)`, answer: "49", explain: "The best pair is heights 8 (index 1) and 7 (index 8): min(8, 7) × 7 = 49. The squeeze finds it in 8 steps instead of checking all 36 pairs." },
        { t: "predict", code: `nums = sorted([0, -1, 2, -1, 1, 2])
print(nums)
for i in range(len(nums)):
    if i > 0 and nums[i] == nums[i - 1]:
        continue
    print("fix", nums[i])`, answer: "[-1, -1, 0, 1, 2, 2]\nfix -1\nfix 0\nfix 1\nfix 2", explain: "After sorting, equal values sit together, so \"same as the previous one\" is enough to skip every repeat. This is how 3Sum avoids duplicate triplets." },
        { t: "parsons", q: "Arrange the container-with-most-water squeeze.", lines: [
          "def max_area(h):",
          "    l, r, best = 0, len(h) - 1, 0",
          "    while l < r:",
          "        best = max(best, min(h[l], h[r]) * (r - l))",
          "        if h[l] < h[r]:",
          "            l += 1",
          "        else:",
          "            r -= 1",
          "    return best",
          "print(max_area([1, 1]), max_area([4, 3, 2, 1, 4]))",
        ], output: "1 16", explain: "Measure first, then move the shorter wall. For [4, 3, 2, 1, 4] the two 4s at the ends give 4 × 4 = 16 straight away." },
        { t: "quiz", label: "Which pattern?", q: "Count how many pairs (i &lt; j) in a list have a sum <b>less than</b> a target.", options: ["Sort + two pointers (count r − l pairs at once)", "Sliding window", "Heap", "Backtracking"], answer: 0, explain: "After sorting, if a[l] + a[r] &lt; target, then a[l] works with every index from l+1 to r: that's r − l pairs counted in one step. Then move l." },
        { t: "quiz", label: "Complexity check", q: "3Sum with sort + two pointers. Time?", options: ["O(n)", "O(n log n)", "O(n²)", "O(n³)"], answer: 2, explain: "Sorting is O(n log n), then n choices of i, each with an O(n) pointer walk: O(n²) dominates. That beats the O(n³) brute force." },
      ],
      simpler: `<p><b>3Sum:</b> sort the numbers. Pick the first number, then use the two-finger trick on the numbers to its right to find a pair that cancels it out. Do that for every first number. To avoid repeats, skip a number if it's the same as the one before.</p>
<p><b>Container:</b> start with the widest pair of walls. The short wall is the problem, so always move the short one inwards, hoping to find a taller wall.</p>`,
      exercises: [
        {
          id: "m16-l4-e1",
          title: "3Sum",
          prompt: `<p>Write <code>three_sum(nums)</code> that returns all <b>unique</b> triplets <code>[a, b, c]</code> with a + b + c = 0. Write each triplet in increasing order; the order of the triplets doesn't matter. Use sort + two pointers.</p><pre class="expected">three_sum([-1, 0, 1, 2, -1, -4])  →  [[-1, -1, 2], [-1, 0, 1]]
three_sum([0, 0, 0, 0])           →  [[0, 0, 0]]
three_sum([1, 2, 3])              →  []</pre>`,
          starter: `def three_sum(nums):\n    pass\n`,
          hints: ["Sort a copy: <code>nums = sorted(nums)</code>. Loop <code>i</code> over every index, skipping when <code>nums[i] == nums[i - 1]</code>.", "For each i, run opposite-end pointers on <code>i + 1 .. end</code> looking for a total of 0.", "When you find one, record it, move both pointers, and then keep moving left while it equals the previous value."],
          solution: `def three_sum(nums):\n    nums = sorted(nums)\n    result = []\n    for i in range(len(nums) - 2):\n        if i > 0 and nums[i] == nums[i - 1]:\n            continue\n        left, right = i + 1, len(nums) - 1\n        while left < right:\n            s = nums[i] + nums[left] + nums[right]\n            if s < 0:\n                left += 1\n            elif s > 0:\n                right -= 1\n            else:\n                result.append([nums[i], nums[left], nums[right]])\n                left += 1\n                right -= 1\n                while left < right and nums[left] == nums[left - 1]:\n                    left += 1\n    return result`,
          explain: `<p>O(n²) time. The two "skip if equal to the previous one" checks guarantee every triplet appears once. 3Sum is one of the most-asked interview questions ever, and you just wrote the standard solution.</p>`,
          tests: `
from itertools import combinations
def ref(nums):
    return sorted({tuple(sorted(c)) for c in combinations(nums, 3) if sum(c) == 0})
for nums in [[-1, 0, 1, 2, -1, -4], [0, 0, 0, 0], [1, 2, 3], [], [0], [-2, 0, 1, 1, 2], [-4, -2, -2, -2, 0, 1, 2, 2, 2, 3, 3, 4, 4, 6, 6], [3, -2, 1, 0]]:
    got = three_sum(list(nums))
    assert got is not None, "three_sum returned None. Did you forget to return the list?"
    assert all(list(t) == sorted(t) for t in got), f"Write each triplet in increasing order. Got {got}"
    norm = sorted(tuple(t) for t in got)
    exp = ref(nums)
    assert norm == exp, f"three_sum({nums}) should give {[list(t) for t in exp]}, but got {got}" + (" (duplicates!)" if len(norm) != len(set(norm)) else "")
`,
        },
        {
          id: "m16-l4-e2",
          title: "Make it fast: container with most water",
          prompt: `<p><code>max_area(heights)</code> returns the most water two walls can hold: <code>min(h[i], h[j]) × (j − i)</code>. The starter tries every pair: O(n²). Use the two-pointer squeeze to make it O(n).</p><pre class="expected">max_area([1, 8, 6, 2, 5, 4, 8, 3, 7])  →  49
max_area([1, 1])                       →  1</pre><p>The checker uses 5,000 walls and needs under 0.3 seconds.</p>`,
          starter: `def max_area(heights):\n    best = 0\n    for i in range(len(heights)):\n        for j in range(i + 1, len(heights)):\n            area = min(heights[i], heights[j]) * (j - i)\n            if area > best:\n                best = area\n    return best\n`,
          hints: ["Start <code>l, r = 0, len(heights) - 1</code>.", "Each step: measure the area, update best.", "Then move the <b>shorter</b> wall inwards (if equal, moving either is fine)."],
          solution: `def max_area(heights):\n    l, r = 0, len(heights) - 1\n    best = 0\n    while l < r:\n        best = max(best, min(heights[l], heights[r]) * (r - l))\n        if heights[l] < heights[r]:\n            l += 1\n        else:\n            r -= 1\n    return best`,
          explain: `<p>Every step discards the shorter wall, which can't be part of any better container. n − 1 steps: O(n) time, O(1) space. The argument for <i>why</i> it's safe to skip is what interviewers want to hear you explain.</p>`,
          tests: `
def ref(h):
    best = 0
    for i in range(len(h)):
        for j in range(i + 1, len(h)):
            best = max(best, min(h[i], h[j]) * (j - i))
    return best
for h in [[1, 8, 6, 2, 5, 4, 8, 3, 7], [1, 1], [4, 3, 2, 1, 4], [1, 2, 1], [5], [], [2, 3, 10, 5, 7, 8, 9], [0, 0, 0]]:
    got = max_area(list(h))
    exp = ref(h)
    assert got == exp, f"max_area({h}) should be {exp}, but got {got}"
import time
big = [(i * 7919) % 10000 for i in range(5000)]
t = time.perf_counter()
r = max_area(big)
el = time.perf_counter() - t
assert el < 0.3, f"Too slow: {el:.2f} s for 5,000 walls. Use the two-pointer squeeze."
`,
        },
        {
          id: "m16-l4-e3",
          title: "3Sum closest",
          prompt: `<p>Write <code>three_sum_closest(nums, target)</code> that returns the <b>sum</b> of three numbers (at different positions) that is closest to target. nums has at least 3 numbers, and there's exactly one closest sum.</p><pre class="expected">three_sum_closest([-1, 2, 1, -4], 1)  →  2   (-1 + 2 + 1)
three_sum_closest([0, 0, 0], 1)       →  0</pre>`,
          starter: `def three_sum_closest(nums, target):\n    pass\n`,
          hints: ["Same skeleton as 3Sum: sort, fix i, two pointers on the rest.", "Keep <code>best = sum of the first three</code>. Each time, if <code>abs(s - target) < abs(best - target)</code>, update best.", "Move left if s is too small, right if too big, and return s immediately if it equals the target."],
          solution: `def three_sum_closest(nums, target):\n    nums = sorted(nums)\n    best = nums[0] + nums[1] + nums[2]\n    for i in range(len(nums) - 2):\n        left, right = i + 1, len(nums) - 1\n        while left < right:\n            s = nums[i] + nums[left] + nums[right]\n            if abs(s - target) < abs(best - target):\n                best = s\n            if s < target:\n                left += 1\n            elif s > target:\n                right -= 1\n            else:\n                return s\n    return best`,
          explain: `<p>The squeeze still works because, on sorted data, moving left raises the sum and moving right lowers it, so we always move towards the target. O(n²). Adapting a template to a variation like this is exactly the skill interviews test.</p>`,
          tests: `
from itertools import combinations
cases = [([-1, 2, 1, -4], 1), ([0, 0, 0], 1), ([1, 1, 1, 0], -100), ([1, 1, 1, 0], 100), ([-3, -2, -5, 3, -4], -1), ([4, 0, 5, -5, 3, 3, 0, -4, -5], -2), ([10, 20, 30, 40], 75)]
for nums, t in cases:
    sums = sorted({sum(c) for c in combinations(nums, 3)}, key=lambda s: abs(s - t))
    got = three_sum_closest(list(nums), t)
    assert abs(got - t) == abs(sums[0] - t), f"three_sum_closest({nums}, {t}) should be {sums[0]}, but got {got}"
`,
        },
        {
          id: "m16-l4-e4",
          title: "Fix the bug: count pairs below a target",
          prompt: `<p><code>count_pairs_less(nums, target)</code> should count pairs (i &lt; j) with <code>nums[i] + nums[j] &lt; target</code>. It sorts, then squeezes. But the count is too small. Fix it.</p><pre class="expected">count_pairs_less([-1, 1, 2, 3, 1], 2)  →  3   ((-1,1), (-1,1), (-1,2))
count_pairs_less([1, 2, 3], 10)        →  3</pre>`,
          starter: `def count_pairs_less(nums, target):\n    nums = sorted(nums)\n    left, right = 0, len(nums) - 1\n    count = 0\n    while left < right:\n        if nums[left] + nums[right] < target:\n            count += 1\n            left += 1\n        else:\n            right -= 1\n    return count\n`,
          hints: ["When <code>nums[left] + nums[right] < target</code>, what about nums[left] + nums[right - 1]? And right - 2?", "Because the list is sorted, nums[left] works with <b>every</b> index from left + 1 up to right.", "That's <code>right - left</code> pairs at once: <code>count += right - left</code>."],
          solution: `def count_pairs_less(nums, target):\n    nums = sorted(nums)\n    left, right = 0, len(nums) - 1\n    count = 0\n    while left < right:\n        if nums[left] + nums[right] < target:\n            count += right - left\n            left += 1\n        else:\n            right -= 1\n    return count`,
          explain: `<p>Counting a whole block of pairs in one step is what keeps it O(n) after sorting (O(n log n) total) instead of O(n²). The original only counted one pair when it had proven <code>right − left</code> of them.</p>`,
          tests: `
from itertools import combinations
for nums, t in [([-1, 1, 2, 3, 1], 2), ([1, 2, 3], 10), ([], 5), ([4], 5), ([5, 5, 5], 10), ([-6, 2, 5, -2, -7, -1, 3], -2), ([0, 0, 0, 0], 1)]:
    exp = sum(1 for a, b in combinations(nums, 2) if a + b < t)
    got = count_pairs_less(list(nums), t)
    assert got == exp, f"count_pairs_less({nums}, {t}) should be {exp}, but got {got}"
`,
        },
      ],
      recap: [
        "3Sum = sort + fix one value + two-pointer pair search: O(n²).",
        "On sorted data, skip duplicates by comparing with the previous value.",
        "Container: measure, then move the shorter wall; the shorter wall can never be part of a better answer.",
        "When a[l] + a[r] works, a[l] also works with everything between: count r − l at once.",
      ],
    },

    // ───────────────────────────────────────────── L5
    {
      id: "m16-l5",
      title: "Fixed-size sliding window",
      minutes: 22,
      intro: "Slide a window of exactly k items: add the one entering, remove the one leaving.",
      body: [
        { t: "text", html: `<p>A <b>window</b> is a contiguous stretch of a list or string: positions <code>left .. right</code>. When the window size is fixed at k, moving it one place to the right means exactly one item <b>enters</b> (on the right) and one item <b>leaves</b> (on the left). So instead of recomputing the whole window (O(k) each time), update the answer in <b>O(1)</b>.</p>
<p><b>How to recognise it:</b> "every subarray / substring of length k", "average / sum / maximum over k consecutive days", "does any window of size k contain…", "all anagrams of p inside s" (the window is the length of p).</p>` },
        { t: "analogy", html: `A train passing a level crossing, seen through a window that fits exactly 3 carriages. Each moment one new carriage appears on the right and one disappears on the left. To count passengers in view, you don't recount everyone; you add the new carriage and subtract the one that left.` },
        { t: "code", code: `# TEMPLATE: fixed-size window of k
def max_sum_k(nums, k):
    window = sum(nums[:k])          # first window
    best = window
    for right in range(k, len(nums)):
        window += nums[right]       # item entering
        window -= nums[right - k]   # item leaving
        best = max(best, window)
    return best

print(max_sum_k([2, 1, 5, 1, 3, 2], 3))`, run: true },
        { t: "table", head: ["window", "items", "update", "sum", "best"], rows: [
          ["0..2", "2 1 5", "first window", "8", "8"],
          ["1..3", "1 5 1", "+1 (enter) −2 (leave)", "7", "8"],
          ["2..4", "5 1 3", "+3 −1", "9", "9"],
          ["3..5", "1 3 2", "+2 −5", "6", "9"],
        ], caption: "max_sum_k([2, 1, 5, 1, 3, 2], 3) = 9" },
        { t: "text", html: `<h3>Windows that hold counts</h3><p>The window's "summary" doesn't have to be a sum. For <b>anagrams</b>, keep a dict of letter counts for the window; for <b>vowels</b>, a vowel count. Same rhythm: add what enters, remove what leaves, check the summary.</p>` },
        { t: "code", code: `from collections import Counter

def find_anagrams(s, p):
    k = len(p)
    need = Counter(p)
    window = Counter(s[:k])
    result = [0] if window == need else []
    for right in range(k, len(s)):
        window[s[right]] += 1           # enters
        left_char = s[right - k]
        window[left_char] -= 1          # leaves
        if window[left_char] == 0:
            del window[left_char]       # keep the dict clean so == works
        if window == need:
            result.append(right - k + 1)
    return result

print(find_anagrams("cbaebabacd", "abc"))`, run: true },
        { t: "warn", html: `Counter comparison treats a key with count 0 differently from a missing key in some Python versions, so delete keys that reach 0. Also: the window's <b>start</b> index is <code>right − k + 1</code>, an easy place for an off-by-one.` },
        { t: "predict", code: `nums = [2, 1, 5, 1, 3, 2]
k = 3
window = sum(nums[:k])
print(window)
for right in range(k, len(nums)):
    window += nums[right] - nums[right - k]
    print(window)`, answer: "8\n7\n9\n6", explain: "The four window sums from the trace table. Each line after the first costs O(1), no matter how big k is." },
        { t: "predict", code: `s = "abciiidef"
k = 3
vowels = set("aeiou")
count = sum(1 for ch in s[:k] if ch in vowels)
best = count
for i in range(k, len(s)):
    count += (s[i] in vowels) - (s[i - k] in vowels)
    best = max(best, count)
print(best)`, answer: "3", explain: "True counts as 1 and False as 0, so <code>(entering is vowel) − (leaving is vowel)</code> updates the count. The window \"iii\" has 3 vowels." },
        { t: "parsons", q: "Arrange the fixed-window maximum sum.", lines: [
          "def max_sum_k(nums, k):",
          "    window = sum(nums[:k])",
          "    best = window",
          "    for right in range(k, len(nums)):",
          "        window += nums[right] - nums[right - k]",
          "        best = max(best, window)",
          "    return best",
          "print(max_sum_k([1, 4, 2, 10, 2, 3, 1, 0, 20], 4))",
        ], output: "24", explain: "Build the first window, then slide: add the entering item, subtract the leaving one, update best. The best window is [3, 1, 0, 20] = 24." },
        { t: "quiz", label: "Which pattern?", q: "A sensor logs a temperature every minute. Find the <b>highest average over any 60 consecutive minutes</b>.", options: ["Fixed-size sliding window (k = 60)", "Two pointers from both ends", "Binary search", "Backtracking"], answer: 0, explain: "\"Consecutive\" + a fixed length is the fixed-window signal. Slide a running sum; the average is sum / 60." },
        { t: "quiz", label: "Complexity check", q: "Brute force recomputes <code>sum(nums[i:i+k])</code> for every window. With the sliding window, the cost goes from…", options: ["O(n) to O(log n)", "O(n × k) to O(n)", "O(n²) to O(n log n)", "O(k) to O(1) overall"], answer: 1, explain: "There are about n windows. Brute force spends O(k) on each; sliding spends O(1) on each after the first." },
      ],
      simpler: `<p>Imagine a magnifying glass that shows exactly 3 numbers. Slide it one step right: one number appears, one disappears. Keep a running total: add the new number, subtract the old one. You never need to add up all 3 again.</p>`,
      exercises: [
        {
          id: "m16-l5-e1",
          title: "Make it fast: best sum of k in a row",
          prompt: `<p><code>max_sum_k(nums, k)</code> returns the largest sum of any k consecutive numbers (1 ≤ k ≤ len(nums)). The starter re-adds every window: O(n × k). Slide it in O(n).</p><pre class="expected">max_sum_k([2, 1, 5, 1, 3, 2], 3)   →  9
max_sum_k([-1, -2, -3], 2)         →  -3</pre><p>The checker uses 20,000 numbers with k = 10,000 and needs under 0.3 seconds.</p>`,
          starter: `def max_sum_k(nums, k):\n    best = None\n    for i in range(len(nums) - k + 1):\n        total = 0\n        for j in range(i, i + k):\n            total += nums[j]\n        if best is None or total > best:\n            best = total\n    return best\n`,
          hints: ["Compute the first window once: <code>window = sum(nums[:k])</code>.", "For <code>right</code> from k to the end: add nums[right], subtract nums[right - k].", "Start best as the first window (not 0, because all numbers might be negative)."],
          solution: `def max_sum_k(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for right in range(k, len(nums)):\n        window += nums[right] - nums[right - k]\n        best = max(best, window)\n    return best`,
          explain: `<p>O(n) time, O(1) space. Starting <code>best</code> at the first window instead of 0 handles all-negative inputs: a small detail that separates careful code from almost-right code.</p>`,
          tests: `
def ref(nums, k):
    return max(sum(nums[i:i + k]) for i in range(len(nums) - k + 1))
for nums, k in [([2, 1, 5, 1, 3, 2], 3), ([-1, -2, -3], 2), ([5], 1), ([1, 2, 3], 3), ([4, -1, 2, -7, 8, 1], 2), ([0, 0, 0, 1], 1)]:
    got = max_sum_k(list(nums), k)
    exp = ref(nums, k)
    assert got == exp, f"max_sum_k({nums}, {k}) should be {exp}, but got {got}"
import time
big = [(i * 37) % 101 - 50 for i in range(20000)]
t = time.perf_counter()
r = max_sum_k(big, 10000)
el = time.perf_counter() - t
assert r == ref(big, 10000), "Wrong answer on the big test"
assert el < 0.3, f"Correct, but too slow: {el:.2f} s. Slide the window instead of re-adding it."
`,
        },
        {
          id: "m16-l5-e2",
          title: "Find all anagrams",
          prompt: `<p>Write <code>find_anagrams(s, p)</code> that returns the start indices of every substring of s that is an anagram of p (same letters, any order), in increasing order. Use a sliding window of counts.</p><pre class="expected">find_anagrams("cbaebabacd", "abc")  →  [0, 6]
find_anagrams("abab", "ab")         →  [0, 1, 2]
find_anagrams("a", "ab")            →  []</pre>`,
          starter: `def find_anagrams(s, p):\n    pass\n`,
          hints: ["If p is longer than s, return []. Count p's letters into a dict (or <code>Counter</code>).", "Count the first len(p) letters of s. Then slide: add the entering letter, subtract the leaving one (delete it when it hits 0).", "Whenever the window's counts equal p's counts, record <code>right - k + 1</code> (or 0 for the first window)."],
          solution: `from collections import Counter\n\ndef find_anagrams(s, p):\n    k = len(p)\n    if k > len(s):\n        return []\n    need = Counter(p)\n    window = Counter(s[:k])\n    result = [0] if window == need else []\n    for right in range(k, len(s)):\n        window[s[right]] += 1\n        out = s[right - k]\n        window[out] -= 1\n        if window[out] == 0:\n            del window[out]\n        if window == need:\n            result.append(right - k + 1)\n    return result`,
          explain: `<p>Each slide is O(1) to update, plus a comparison of at most 26 letter counts, so O(n) overall. Re-sorting every window would be O(n · k log k).</p>`,
          tests: `
def ref(s, p):
    k = len(p)
    return [i for i in range(len(s) - k + 1) if sorted(s[i:i + k]) == sorted(p)]
for s, p in [("cbaebabacd", "abc"), ("abab", "ab"), ("a", "ab"), ("", "a"), ("aaaa", "aa"), ("hariraha", "ahr"), ("xyz", "xyz"), ("baa", "aa")]:
    got = find_anagrams(s, p)
    exp = ref(s, p)
    assert got == exp, f"find_anagrams({s!r}, {p!r}) should be {exp}, but got {got}"
import time
big = "ab" * 50000
t = time.perf_counter()
r = find_anagrams(big, "ba" * 20)
el = time.perf_counter() - t
assert len(r) == len(big) - 40 + 1, "Wrong answer on the big test"
assert el < 2.0, f"Too slow: {el:.2f} s. Update the counts as the window slides instead of recounting."
`,
        },
        {
          id: "m16-l5-e3",
          title: "Most vowels in a window",
          prompt: `<p>Write <code>max_vowels(s, k)</code> that returns the largest number of vowels (a, e, i, o, u, lowercase) in any substring of length k (1 ≤ k ≤ len(s)).</p><pre class="expected">max_vowels("abciiidef", 3)  →  3
max_vowels("aeiou", 2)      →  2
max_vowels("leetcode", 3)   →  2</pre>`,
          starter: `def max_vowels(s, k):\n    pass\n`,
          hints: ["Count vowels in <code>s[:k]</code>.", "Slide: if the entering char is a vowel, +1; if the leaving char <code>s[i - k]</code> is a vowel, −1.", "Track the best count."],
          solution: `def max_vowels(s, k):\n    vowels = set("aeiou")\n    count = sum(1 for ch in s[:k] if ch in vowels)\n    best = count\n    for i in range(k, len(s)):\n        if s[i] in vowels:\n            count += 1\n        if s[i - k] in vowels:\n            count -= 1\n        best = max(best, count)\n    return best`,
          explain: `<p>Same template, a different summary (a count instead of a sum). Once you've seen the rhythm (enter, leave, check), you can apply it to any "every window of size k" problem.</p>`,
          tests: `
def ref(s, k):
    return max(sum(c in "aeiou" for c in s[i:i + k]) for i in range(len(s) - k + 1))
for s, k in [("abciiidef", 3), ("aeiou", 2), ("leetcode", 3), ("rhythms", 4), ("a", 1), ("tryhard", 7), ("novowelsxyzaei", 3)]:
    got = max_vowels(s, k)
    exp = ref(s, k)
    assert got == exp, f"max_vowels({s!r}, {k}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m16-l5-e4",
          title: "Fix the bug: moving averages",
          prompt: `<p><code>window_averages(nums, k)</code> should return the average of <b>every</b> window of k consecutive numbers, in order. A list of length n has n − k + 1 windows.</p><pre class="expected">window_averages([1, 3, 2, 6, -1, 4, 1, 8, 2], 5)
→  [2.2, 2.8, 2.4, 3.6, 2.8]</pre><p>The code runs but returns one average too few. Fix it.</p>`,
          starter: `def window_averages(nums, k):\n    result = []\n    window = sum(nums[:k])\n    result.append(window / k)\n    for i in range(k, len(nums) - 1):\n        window += nums[i] - nums[i - k]\n        result.append(window / k)\n    return result\n`,
          hints: ["How many windows should 9 numbers with k = 5 give? How many does it give?", "Look at where the loop stops.", "<code>range(k, len(nums))</code> visits every entering index."],
          solution: `def window_averages(nums, k):\n    result = []\n    window = sum(nums[:k])\n    result.append(window / k)\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]\n        result.append(window / k)\n    return result`,
          explain: `<p><code>range</code> already stops <i>before</i> its end value, so the extra <code>− 1</code> skipped the last window. A good habit: check the count of results against a formula (n − k + 1) whenever you write a loop over windows.</p>`,
          tests: `
def ref(nums, k):
    return [sum(nums[i:i + k]) / k for i in range(len(nums) - k + 1)]
for nums, k in [([1, 3, 2, 6, -1, 4, 1, 8, 2], 5), ([1, 2], 2), ([4], 1), ([1, 2, 3, 4], 1), ([5, 5, 5, 5], 2), ([-2, 4, 0, 6], 3)]:
    got = window_averages(list(nums), k)
    exp = ref(nums, k)
    assert len(got) == len(exp), f"window_averages({nums}, {k}) should give {len(exp)} averages, but gave {len(got)}: {got}"
    assert all(abs(a - b) < 1e-9 for a, b in zip(got, exp)), f"window_averages({nums}, {k}) should be {exp}, but got {got}"
`,
        },
      ],
      recap: [
        "Fixed window of k: build the first window, then add the entering item and remove the leaving one: O(n).",
        "Signals: \"k consecutive\", \"every substring of length k\", \"anagram of p inside s\".",
        "The window's summary can be a sum, a count, or a dict of counts.",
        "There are n − k + 1 windows, and window start = <code>right − k + 1</code>.",
      ],
    },

    // ───────────────────────────────────────────── L6
    {
      id: "m16-l6",
      title: "Variable-size sliding window",
      minutes: 25,
      intro: "Grow the window on the right, shrink it on the left whenever it breaks the rule.",
      body: [
        { t: "text", html: `<p>Often the window size isn't given; you're asked for the <b>longest</b> or <b>shortest</b> stretch that satisfies a rule. The window then breathes:</p>
<ul><li><b>Expand:</b> move <code>right</code> forward every step, adding the new item.</li>
<li><b>Shrink:</b> <code>while</code> the window breaks the rule (or, for "shortest", while it still satisfies it), remove <code>s[left]</code> and move <code>left</code> forward.</li>
<li><b>Record</b> the answer at the right moment: for "longest valid", after shrinking; for "shortest valid", inside the shrink loop.</li></ul>
<p>Both pointers only ever move forward, so each item enters once and leaves once: <b>O(n)</b>, even though there's a loop inside a loop.</p>
<p><b>How to recognise it:</b> "longest / shortest <b>substring</b> or <b>subarray</b> such that…", "at most k distinct", "no repeating characters", "sum at least target" (with non-negative numbers).</p>` },
        { t: "analogy", html: `A caterpillar crawling along a branch. Its head (right) reaches forward to eat the next leaf. If it has eaten something it can't handle, its tail (left) pulls in until it feels fine again. The caterpillar is never longer than it needs to be, and it never goes backwards.` },
        { t: "code", code: `# TEMPLATE: longest window that satisfies a rule
#   left = 0
#   for right in range(len(s)):
#       add s[right] to the window
#       while the window is invalid:
#           remove s[left] from the window
#           left += 1
#       best = max(best, right - left + 1)

def longest_unique(s):
    window = set()
    left = 0
    best = 0
    for right in range(len(s)):
        while s[right] in window:      # adding it would create a repeat
            window.remove(s[left])
            left += 1
        window.add(s[right])
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"))
print(longest_unique("pwwkew"))`, run: true },
        { t: "table", head: ["right", "char", "shrink?", "window", "length", "best"], rows: [
          ["0", "a", "–", "a", "1", "1"],
          ["1", "b", "–", "ab", "2", "2"],
          ["2", "c", "–", "abc", "3", "3"],
          ["3", "a", "remove a", "bca", "3", "3"],
          ["4", "b", "remove b", "cab", "3", "3"],
          ["5", "c", "remove c", "abc", "3", "3"],
          ["6", "b", "remove a, b", "cb", "2", "3"],
          ["7", "b", "remove c, b", "b", "1", "3"],
        ], caption: "longest_unique(\"abcabcbb\") = 3" },
        { t: "text", html: `<h3>Shortest window: record while shrinking</h3><p>For "shortest subarray with sum ≥ target" (non-negative numbers), expand until the sum is big enough, then shrink as much as possible while it <i>stays</i> big enough, recording the length each time.</p>` },
        { t: "code", code: `def min_subarray_len(target, nums):
    left = 0
    total = 0
    best = float("inf")
    for right in range(len(nums)):
        total += nums[right]
        while total >= target:             # valid: try to shrink
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best == float("inf") else best

print(min_subarray_len(7, [2, 3, 1, 2, 4, 3]))
print(min_subarray_len(100, [1, 2, 3]))`, run: true },
        { t: "tip", html: `Sliding windows on sums need <b>non-negative</b> numbers: adding must never make the sum smaller. With negatives, use prefix sums + a dict instead (DSA Foundations, lesson 5).` },
        { t: "predict", code: `s = "abba"
last = {}
left = 0
best = 0
for right, ch in enumerate(s):
    if ch in last and last[ch] >= left:
        left = last[ch] + 1
    last[ch] = right
    best = max(best, right - left + 1)
    print(right, left, best)`, answer: "0 0 1\n1 0 2\n2 2 2\n3 2 2", explain: "This version jumps <code>left</code> straight past the previous copy. At right = 3, the earlier \"a\" is at index 0, which is <i>before</i> left = 2, so it isn't in the window anymore and left must not move back. That's why the <code>last[ch] >= left</code> check matters." },
        { t: "predict", code: `nums = [2, 3, 1, 2, 4, 3]
target = 7
left = 0
total = 0
best = len(nums) + 1
for right in range(len(nums)):
    total += nums[right]
    while total >= target:
        best = min(best, right - left + 1)
        total -= nums[left]
        left += 1
print(best)`, answer: "2", explain: "The windows that reach 7 are [2,3,1,2] (4), [3,1,2,4] → shrinks to [1,2,4] (3), then [2,4,3] → [4,3] (2). The shortest is [4, 3]." },
        { t: "parsons", q: "Arrange the longest-unique-substring function.", lines: [
          "def longest_unique(s):",
          "    window = set()",
          "    left = best = 0",
          "    for ch in s:",
          "        while ch in window:",
          "            window.remove(s[left])",
          "            left += 1",
          "        window.add(ch)",
          "        best = max(best, len(window))",
          "    return best",
          "print(longest_unique('abcabcbb'))",
        ], output: "3", explain: "Shrink first (while the new char would repeat), then add it, then record. If you recorded before adding, you'd be one short every time." },
        { t: "quiz", label: "Which pattern?", q: "Find the longest stretch of a playlist that contains <b>at most 2 different artists</b>.", options: ["Variable-size sliding window with a count dict", "Fixed-size window", "Binary search", "Heap"], answer: 0, explain: "\"Longest contiguous stretch with at most k distinct\": expand right, and shrink left while the dict has more than k keys." },
        { t: "quiz", label: "Which pattern?", q: "Shortest subarray with sum ≥ target, where numbers can be <b>negative</b>.", options: ["Simple sliding window still works", "Needs a different tool (prefix sums + monotonic deque)", "Two pointers from both ends", "Sorting"], answer: 1, explain: "With negatives, shrinking can make the sum go <i>up</i>, so the window rule breaks. That variant needs a more advanced technique." },
        { t: "quiz", label: "Complexity check", q: "The variable window has a <code>while</code> loop inside a <code>for</code> loop. Its time complexity is…", options: ["O(n²) because of the nested loops", "O(n) because left and right each move forward at most n times", "O(n log n)", "O(k)"], answer: 1, explain: "Count total moves instead of nesting: right moves n times, left moves at most n times in total. 2n steps = O(n)." },
      ],
      simpler: `<p>Think of a stretchy elastic band over the letters. Stretch the right end one letter at a time. If the stretch now covers something not allowed (like a repeated letter), pull the left end forward until it's fine again. Measure the band each time and remember the longest. Both ends only ever move forward.</p>`,
      exercises: [
        {
          id: "m16-l6-e1",
          title: "Longest substring without repeats",
          prompt: `<p>Write <code>longest_unique(s)</code> that returns the length of the longest substring with no repeated characters. Use the variable sliding window.</p><pre class="expected">longest_unique("abcabcbb")  →  3   ("abc")
longest_unique("bbbbb")     →  1
longest_unique("pwwkew")    →  3   ("wke")
longest_unique("")          →  0</pre>`,
          starter: `def longest_unique(s):\n    pass\n`,
          hints: ["Keep a set for the window and <code>left = 0</code>.", "For each right: while <code>s[right]</code> is in the set, remove <code>s[left]</code> and move left.", "Then add <code>s[right]</code> and update <code>best = max(best, right - left + 1)</code>."],
          solution: `def longest_unique(s):\n    window = set()\n    left = 0\n    best = 0\n    for right in range(len(s)):\n        while s[right] in window:\n            window.remove(s[left])\n            left += 1\n        window.add(s[right])\n        best = max(best, right - left + 1)\n    return best`,
          explain: `<p>O(n): each character enters and leaves the set at most once. This is one of the top-5 most asked interview questions, and you now know the template behind it.</p>`,
          tests: `
def ref(s):
    best = 0
    for i in range(len(s)):
        seen = set()
        for j in range(i, len(s)):
            if s[j] in seen:
                break
            seen.add(s[j])
            best = max(best, j - i + 1)
    return best
for s in ["abcabcbb", "bbbbb", "pwwkew", "", " ", "au", "dvdf", "abba", "tmmzuxt", "Hari loves code"]:
    got = longest_unique(s)
    exp = ref(s)
    assert got == exp, f"longest_unique({s!r}) should be {exp}, but got {got}"
import time
big = "abcdefghijklmnopqrstuvwxyz" * 8000
t = time.perf_counter()
r = longest_unique(big)
el = time.perf_counter() - t
assert r == 26, f"Big test: expected 26, got {r}"
assert el < 1.5, f"Too slow: {el:.2f} s. Make sure left only moves forward."
`,
        },
        {
          id: "m16-l6-e2",
          title: "Make it fast: shortest subarray with a big enough sum",
          prompt: `<p><code>min_subarray_len(target, nums)</code>: all numbers are positive. Return the length of the shortest contiguous subarray whose sum is ≥ target, or 0 if none exists. The starter tries every start: O(n²). Make it O(n) with a variable window.</p><pre class="expected">min_subarray_len(7, [2, 3, 1, 2, 4, 3])  →  2
min_subarray_len(4, [1, 4, 4])           →  1
min_subarray_len(11, [1, 1, 1, 1])       →  0</pre><p>The checker uses 13,000 numbers and needs under 0.3 seconds.</p>`,
          starter: `def min_subarray_len(target, nums):\n    best = 0\n    for i in range(len(nums)):\n        total = 0\n        for j in range(i, len(nums)):\n            total += nums[j]\n            if total >= target:\n                if best == 0 or j - i + 1 < best:\n                    best = j - i + 1\n                break\n    return best\n`,
          hints: ["Keep <code>left = 0</code>, <code>total = 0</code>, <code>best = infinity</code>.", "Add nums[right] to total. Then <code>while total >= target</code>: record the length, subtract nums[left], move left.", "At the end, return 0 if best is still infinity."],
          solution: `def min_subarray_len(target, nums):\n    left = 0\n    total = 0\n    best = float("inf")\n    for right in range(len(nums)):\n        total += nums[right]\n        while total >= target:\n            best = min(best, right - left + 1)\n            total -= nums[left]\n            left += 1\n    return 0 if best == float("inf") else best`,
          explain: `<p>For "shortest", record <i>inside</i> the shrink loop, because that's when the window is valid. O(n) time, O(1) space. Using <code>float("inf")</code> as the "nothing found yet" value is a handy idiom.</p>`,
          tests: `
def ref(t, nums):
    best = 0
    for i in range(len(nums)):
        s = 0
        for j in range(i, len(nums)):
            s += nums[j]
            if s >= t:
                best = j - i + 1 if best == 0 else min(best, j - i + 1)
                break
    return best
for t, nums in [(7, [2, 3, 1, 2, 4, 3]), (4, [1, 4, 4]), (11, [1, 1, 1, 1]), (5, []), (3, [3]), (15, [1, 2, 3, 4, 5]), (6, [10, 2, 3]), (8, [1, 7, 1, 1, 6, 2])]:
    got = min_subarray_len(t, list(nums))
    exp = ref(t, nums)
    assert got == exp, f"min_subarray_len({t}, {nums}) should be {exp}, but got {got}"
import time
big = [1] * 13000
t0 = time.perf_counter()
r = min_subarray_len(10 ** 9, big)
el = time.perf_counter() - t0
assert r == 0, f"Big test: expected 0, got {r}"
assert el < 0.3, f"Correct, but too slow: {el:.2f} s. Use a window that grows on the right and shrinks on the left."
`,
        },
        {
          id: "m16-l6-e3",
          title: "Longest with at most k distinct",
          prompt: `<p>Write <code>longest_k_distinct(s, k)</code> that returns the length of the longest substring containing <b>at most k different characters</b> (k ≥ 0).</p><pre class="expected">longest_k_distinct("eceba", 2)    →  3   ("ece")
longest_k_distinct("aa", 1)       →  2
longest_k_distinct("abcadcacacaca", 3) → 11
longest_k_distinct("abc", 0)      →  0</pre>`,
          starter: `def longest_k_distinct(s, k):\n    pass\n`,
          hints: ["Use a dict <code>counts</code> of characters in the window.", "Add s[right]. While <code>len(counts) > k</code>: decrease counts[s[left]], delete it if it reaches 0, move left.", "Record <code>right - left + 1</code> after shrinking."],
          solution: `def longest_k_distinct(s, k):\n    counts = {}\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        counts[ch] = counts.get(ch, 0) + 1\n        while len(counts) > k:\n            out = s[left]\n            counts[out] -= 1\n            if counts[out] == 0:\n                del counts[out]\n            left += 1\n        best = max(best, right - left + 1)\n    return best`,
          explain: `<p>The number of keys in the dict is the number of distinct characters in the window. Deleting keys at 0 keeps that true. O(n) time, O(k) space. When k = 0, the while loop empties every window, so the answer is 0.</p>`,
          tests: `
def ref(s, k):
    best = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            if len(set(s[i:j + 1])) <= k:
                best = max(best, j - i + 1)
    return best
for s, k in [("eceba", 2), ("aa", 1), ("abcadcacacaca", 3), ("abc", 0), ("", 2), ("a", 5), ("abaccc", 2), ("aabbcc", 1), ("hariharan", 3)]:
    got = longest_k_distinct(s, k)
    exp = ref(s, k)
    assert got == exp, f"longest_k_distinct({s!r}, {k}) should be {exp}, but got {got}"
`,
        },
        {
          id: "m16-l6-e4",
          title: "Fix the bug: longest run of ones",
          prompt: `<p><code>longest_ones(nums, k)</code>: nums holds 0s and 1s. You may flip at most k zeros into ones. Return the length of the longest run of 1s you can get. In other words: the longest window containing at most k zeros.</p><pre class="expected">longest_ones([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2)  →  6
longest_ones([0, 0, 1, 1], 0)                      →  2</pre><p>The window logic is right, but every answer is one too small. Fix it.</p>`,
          starter: `def longest_ones(nums, k):\n    left = 0\n    zeros = 0\n    best = 0\n    for right in range(len(nums)):\n        if nums[right] == 0:\n            zeros += 1\n        while zeros > k:\n            if nums[left] == 0:\n                zeros -= 1\n            left += 1\n        best = max(best, right - left)\n    return best\n`,
          hints: ["A window from index 2 to index 4 contains how many items?", "Indices left..right inclusive contain <code>right - left + 1</code> items.", "Fix the length calculation."],
          solution: `def longest_ones(nums, k):\n    left = 0\n    zeros = 0\n    best = 0\n    for right in range(len(nums)):\n        if nums[right] == 0:\n            zeros += 1\n        while zeros > k:\n            if nums[left] == 0:\n                zeros -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best`,
          explain: `<p>An inclusive window <code>left..right</code> has <code>right − left + 1</code> items. Memorise that formula; it appears in every sliding-window problem. Reframing "flip at most k zeros" as "a window with at most k zeros" is the real insight here.</p>`,
          tests: `
def ref(nums, k):
    best = 0
    for i in range(len(nums)):
        z = 0
        for j in range(i, len(nums)):
            z += nums[j] == 0
            if z > k:
                break
            best = max(best, j - i + 1)
    return best
for nums, k in [([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2), ([0, 0, 1, 1], 0), ([], 1), ([0], 0), ([0], 1), ([1, 1, 1], 0), ([0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], 3)]:
    got = longest_ones(list(nums), k)
    exp = ref(nums, k)
    assert got == exp, f"longest_ones({nums}, {k}) should be {exp}, but got {got}"
`,
        },
      ],
      recap: [
        "Variable window: expand right every step; shrink left while the rule is broken (or while still valid, for \"shortest\").",
        "Record \"longest\" after shrinking, \"shortest\" inside the shrink loop.",
        "Both pointers only move forward, so the nested loops are O(n) in total.",
        "Window length = <code>right − left + 1</code>. Sum windows need non-negative numbers.",
      ],
    },
  ],
});

// ── Enrichment: extra explanations, real-life context, common mistakes ──
(function () {
  const M = COURSE.modules.find(m => m.id === "m16");
  const L = id => M.lessons.find(l => l.id === id);
  const E = id => M.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const add = (id, ...blocks) => { const b = L(id).body; let i = b.findIndex(x => x.t === "quiz"); if (i < 0) i = b.length; b.splice(i, 0, ...blocks); };
  const walk = (id, html) => { E(id).explain += html; };
  const hint = (id, h) => E(id).hints.push(h);

  // ── l1: both ends ──
  add("m16-l1",
    { t: "text", html: `<h3>Why moving one pointer is safe</h3><p>In a <b>sorted</b> list, the two-pointer trick works because every move throws away options we've <i>proved</i> are useless. Say the list is <code>[1, 3, 4, 6, 9]</code> and we want a pair adding to 10. Start with 1 + 9 = 10: found. But imagine the target was 12: 1 + 9 = 10 is too small. Could 1 pair with anything to make 12? Its biggest possible partner is 9, and that's already too small, so 1 is hopeless: move <code>left</code> forward. Each step rules out a whole row of pairs, which is why we need only n steps instead of n² comparisons.</p>` },
    { t: "mistake", html: `<p>Using <code>while left <= right</code> for pair problems:</p><pre class="code">while left <= right:   # when left == right, you'd pair an item with itself</pre><p><b>Fix:</b> for "two different items" use <code>while left < right</code>. And remember the trick only works on <b>sorted</b> data; on an unsorted list the "too small, so move left" logic is simply wrong.</p>` },
    { t: "fun", html: `<p>Two pointers from both ends show up in DNA tools that check whether a genetic sequence reads the same both ways (a biological palindrome), and in dating or ride-matching apps that pair people from two sorted lists by price or distance.</p>` },
  );
  walk("m16-l1-e1", `<p><b>Line by line:</b> <code>left</code> and <code>right</code> start at the two ends. If the left character isn't a letter or digit (<code>isalnum()</code> is False), skip it by moving <code>left</code>; same for the right side. When both sides are real characters, compare them in lowercase: different means not a palindrome, so return False. Same means move both inwards. If the pointers meet without a mismatch, return True.</p>`);
  walk("m16-l1-e2", `<p><b>Line by line:</b> start with the smallest and biggest numbers. Their sum <code>s</code> tells us which way to move: equal to the target means we found the indexes; too small means we need a bigger number, so move <code>left</code> right; too big means move <code>right</code> left. Each step removes one candidate for good, so the loop runs at most n times: O(n), compared with O(n²) for checking every pair.</p>`);
  walk("m16-l1-e3", `<p><b>Line by line:</b> strings can't be changed, so we turn <code>s</code> into a list of characters. Each pointer skips non-vowels on its side. When both point at vowels, we swap them and move both inwards. At the end, <code>"".join(chars)</code> glues the list back into a string. Using a set for <code>vowels</code> keeps each check O(1).</p>`);

  // ── l2: read / write ──
  add("m16-l2",
    { t: "text", html: `<h3>Two fingers on one list</h3><p>Think of <code>read</code> as a finger that visits every item, and <code>write</code> as a finger that marks "the next slot where a <i>kept</i> item belongs". The read finger always moves; the write finger moves only when we keep something. Because <code>write</code> never gets ahead of <code>read</code>, we never overwrite an item we haven't looked at yet. That's the whole reason in-place filtering is safe.</p><p>Trace <code>remove_element([3, 2, 2, 3], 3)</code>: read 3 (skip), read 2 (write it at 0, write=1), read 2 (write at 1, write=2), read 3 (skip). The first 2 slots now hold <code>[2, 2]</code> and we return 2.</p>` },
    { t: "mistake", html: `<p>Removing from a list while looping over it:</p><pre class="code">for x in nums:\n    if x == val:\n        nums.remove(x)   # the loop skips the item that slides into this spot!</pre><p>Python's loop moves to the next index, but the list just shifted left, so one item is never checked. <b>Fix:</b> use the read/write pointers, or build a new list with a comprehension when "in place" isn't required.</p>` },
    { t: "fun", html: `<p>Read/write pointers are how databases "compact" storage after deleting rows, and how video games remove defeated enemies from a big array every frame without creating new lists (which would make the game stutter).</p>` },
  );
  walk("m16-l2-e1", `<p><b>Line by line:</b> an empty list has 0 unique values. Otherwise the first item is always kept, so <code>write</code> starts at 1. <code>read</code> visits the rest. Because the list is sorted, a new value is one that differs from the last <b>kept</b> value, <code>nums[write - 1]</code>. When it differs, copy it to <code>nums[write]</code> and move <code>write</code>. At the end, <code>write</code> is how many unique values sit at the front.</p>`);
  walk("m16-l2-e2", `<p><b>Line by line:</b> <code>write = 0</code> is the next free slot for a kept value. <code>read</code> visits every index. Whenever <code>nums[read]</code> is not the value to remove, copy it to <code>nums[write]</code> and step <code>write</code> forward. Values equal to <code>val</code> are simply skipped. The function returns <code>write</code>, which equals how many values were kept, and those kept values now fill the start of the list in their original order.</p>`);
  walk("m16-l2-e3", `<p><b>Line by line:</b> we fill <code>nums1</code> from the <b>back</b>, because the end of <code>nums1</code> is empty space, so nothing useful gets overwritten. <code>i</code> and <code>j</code> point at the last real items of each list; <code>write</code> at the last slot. The bigger of the two goes into <code>nums1[write]</code>. When <code>nums2</code> is used up (<code>j < 0</code>), the rest of <code>nums1</code> is already in place.</p>`);

  // ── l3: fast & slow ──
  add("m16-l3",
    { t: "mistake", html: `<p>Detecting a loop by storing every value forever, then forgetting the stopping condition:</p><pre class="code">while n != 1:\n    n = digit_square_sum(n)   # loops forever for unhappy numbers like 2</pre><p>Unhappy numbers never reach 1; they cycle. <b>Fix:</b> either remember seen values in a set and stop when one repeats, or use fast and slow pointers: if they ever meet at something that isn't 1, there's a cycle.</p>` },
    { t: "fun", html: `<p>Floyd's "tortoise and hare" cycle detection is used in random-number-generator testing, in detecting infinite loops in linked data, and even in cryptography (Pollard's rho algorithm for breaking certain codes uses it).</p>` },
  );
  L("m16-l3").simpler += `<p>Imagine two friends jogging on a track, one twice as fast as the other. If the track is a straight road, the fast one just reaches the end. If it's a loop, the fast one eventually laps the slow one and they meet. Meeting = there's a loop.</p>`;
  walk("m16-l3-e1", `<p><b>Line by line:</b> <code>total = 0</code> collects the answer. <code>n % 10</code> gives the last digit (for 82 that's 2); we add its square. <code>n //= 10</code> chops that digit off (82 becomes 8). The loop repeats until no digits are left (<code>n == 0</code>). For 82: 2² + 8² = 4 + 64 = 68.</p>`);
  hint("m16-l3-e1", `The shape is:<br><code>total = 0</code><br><code>while n > 0:</code> take <code>d = n % 10</code>, add <code>d * d</code> to total, then <code>n //= 10</code><br><code>return total</code>`);

  // ── l4: 3Sum & container ──
  add("m16-l4",
    { t: "text", html: `<h3>3Sum = one loop + the two-pointer trick</h3><p>3Sum asks for triples that add to zero. The brute force tries every triple: O(n³). The smart idea is to <b>fix one number</b> and then solve "two numbers that add to minus that number", which is exactly the sorted two-pointer problem from lesson 1. Sorting costs O(n log n), and for each of n fixed numbers the two-pointer scan is O(n), giving O(n²) overall.</p><p>Worked example on <code>[-1, 0, 1, 2, -1, -4]</code>: sorted it's <code>[-4, -1, -1, 0, 1, 2]</code>. Fix -4: we need a pair making 4; the biggest pair is 1 + 2 = 3, too small, so nothing. Fix -1: we need 1; pointers find <code>(-1, 2)</code> and <code>(0, 1)</code>. The next -1 is the same value, so we skip it to avoid duplicate triples.</p><h3>Container: why move the shorter side?</h3><p>The water held is <code>min(height) × width</code>. If we move the <i>taller</i> side inwards, the width shrinks and the height is still limited by the short side, so the area can only get worse. Moving the shorter side is the only move that could possibly help.</p>` },
    { t: "mistake", html: `<p>Forgetting to skip duplicates in 3Sum:</p><pre class="code">for i in range(len(nums) - 2):\n    # no duplicate check -> [-1, 0, 1] appears twice</pre><p><b>Fix:</b> after sorting, <code>if i > 0 and nums[i] == nums[i - 1]: continue</code>, and after finding a triple, move <code>left</code> past equal values too.</p>` },
    { t: "fun", html: `<p>"Find items that combine to an exact amount" is a real business problem: matching invoices to payments in accounting software, or finding three ingredients that hit a calorie target in meal-planning apps.</p>` },
  );
  walk("m16-l4-e1", `<p><b>Line by line:</b> sort first so equal values sit together and two pointers work. The outer loop fixes <code>nums[i]</code> (skipping repeats). <code>left</code> and <code>right</code> scan the rest: a sum below 0 needs a bigger number (left moves right), above 0 needs a smaller one (right moves left). On a hit we record the triple, move both pointers, and skip any repeated <code>left</code> values so the same triple isn't added again.</p>`);
  walk("m16-l4-e2", `<p><b>Line by line:</b> <code>l</code> and <code>r</code> start at the widest possible container. Each round we compute the water: the shorter wall times the distance <code>r - l</code>, and keep the best. Then we move the pointer at the <b>shorter</b> wall inwards, since only a taller wall could beat the current area. One pass, so O(n).</p>`);
  walk("m16-l4-e4", `<p><b>Line by line:</b> after sorting, if <code>nums[left] + nums[right]</code> is below the target, then <code>nums[left]</code> plus <i>anything</i> between left and right is also below the target (those numbers are smaller than <code>nums[right]</code>). That's <code>right - left</code> pairs counted at once, then <code>left</code> moves on. Otherwise the sum is too big, so <code>right</code> moves left.</p>`);

  // ── l5: fixed window ──
  add("m16-l5",
    { t: "text", html: `<h3>Slide, don't recompute</h3><p>A window of size k over a list is like a k-carriage train moving along a track one step at a time. When it moves, one carriage enters at the front and one leaves at the back. Everything in the middle stays the same. So instead of re-adding all k numbers (O(k) per step, O(n·k) total), we do <code>window += entering - leaving</code>: O(1) per step and O(n) total.</p><p>Worked example, best sum of 3 in <code>[2, 1, 5, 1, 3, 2]</code>:</p><ul><li>First window [2, 1, 5] = 8, best = 8.</li><li>Slide: +1, −2 → [1, 5, 1] = 7.</li><li>Slide: +3, −1 → [5, 1, 3] = 9, best = 9.</li><li>Slide: +2, −5 → [1, 3, 2] = 6. Answer: 9.</li></ul><p>The same "add the newcomer, remove the leaver" idea works for counting vowels or letter frequencies, as long as you can update your summary in O(1).</p>` },
    { t: "mistake", html: `<p>Removing the wrong element when sliding:</p><pre class="code">for right in range(k, len(nums)):\n    window += nums[right] - nums[right - k + 1]   # removes the wrong one!</pre><p>The item leaving is the one exactly k places behind the newcomer: <code>nums[right - k]</code>. <b>Fix:</b> trace the first slide by hand: with k = 3 and right = 3, the item leaving must be index 0.</p>` },
    { t: "fun", html: `<p>Fixed windows are everywhere in data: "7-day average" COVID charts, a fitness tracker's "steps in the last hour", and network monitors that count requests per minute to spot attacks all slide a window forward instead of recounting.</p>` },
  );
  L("m16-l5").simpler += `<p>Think of a magnifying glass sliding over a row of numbers, always showing exactly k of them. Each time it slides one step, one number appears on the right and one disappears on the left. Just update your total with those two changes instead of adding everything again.</p>`;
  walk("m16-l5-e1", `<p><b>Line by line:</b> <code>window = sum(nums[:k])</code> adds up the first k numbers once. <code>best</code> starts as that total. For each new index <code>right</code>, the newcomer <code>nums[right]</code> joins and <code>nums[right - k]</code> leaves, so one line updates the total. We keep the largest total in <code>best</code>. That's O(n), compared with O(n·k) for summing every window from scratch.</p>`);
  walk("m16-l5-e2", `<p><b>Line by line:</b> an anagram of <code>p</code> is any window of length <code>k</code> with the same letter counts. <code>need</code> counts <code>p</code>; <code>window</code> counts the first k letters of <code>s</code>. Each step adds the new letter, subtracts the leaving letter (deleting it when its count hits 0, so the Counters compare cleanly), and records the window's start index <code>right - k + 1</code> whenever the counts match.</p>`);
  walk("m16-l5-e3", `<p><b>Line by line:</b> count the vowels in the first k characters. Then slide: if the new character <code>s[i]</code> is a vowel, add 1; if the leaving character <code>s[i - k]</code> is a vowel, subtract 1. After each slide we keep the highest count in <code>best</code>. Each step is O(1) because only two characters change.</p>`);
  walk("m16-l5-e4", `<p><b>Line by line:</b> sum the first window and record its average. For every later index <code>i</code>, add the newcomer <code>nums[i]</code> and remove the leaver <code>nums[i - k]</code>, then append <code>window / k</code>. There are <code>len(nums) - k + 1</code> windows in total, the first plus one per slide.</p>`);

  // ── l6: variable window ──
  add("m16-l6",
    { t: "text", html: `<h3>Stretch and shrink</h3><p>A variable window is like a caterpillar: the front (<code>right</code>) always moves forward one step, and the back (<code>left</code>) catches up only when the window breaks a rule. The rule depends on the problem: "no repeated letters", "sum at least target", "at most k zeros". Because <code>left</code> and <code>right</code> each move forward at most n times, the total work is O(n), even though there's a <code>while</code> inside the <code>for</code>.</p><p>Worked example, longest substring without repeats in <code>"abcabcbb"</code>:</p><ul><li>right adds a, b, c → window "abc", best = 3.</li><li>right adds a: "a" is already inside, so shrink: remove a from the left → "bca", best still 3.</li><li>right adds b: repeat, shrink → "cab". And so on; the best stays 3.</li></ul><p>The template is always: <b>expand</b> with right, <b>while broken: shrink</b> with left, then <b>record</b> the answer.</p>` },
    { t: "mistake", html: `<p>Using <code>if</code> instead of <code>while</code> to shrink:</p><pre class="code">if s[right] in window:     # shrinks only ONE step\n    window.remove(s[left])\n    left += 1</pre><p>Sometimes the window has to shrink several steps before it's valid again. <b>Fix:</b> use <code>while</code> so it keeps shrinking until the rule holds. And the window length is <code>right - left + 1</code>; forgetting the +1 is the other classic bug.</p>` },
    { t: "fun", html: `<p>Variable windows power "longest streak" features (Duolingo, GitHub contributions), and video streaming apps use a similar idea to decide how much video to buffer: grow the buffer while the connection is good, shrink it when it's struggling.</p>` },
  );
  L("m16-l6").simpler += `<p>In short: move the right edge every step, and whenever the window breaks the rule, pull the left edge in until it's fine again. Measure the window each time and keep the best. Two fingers, both only ever moving forward.</p>`;
  walk("m16-l6-e1", `<p><b>Line by line:</b> <code>window</code> is a set of the characters currently inside. For each new character at <code>right</code>, while it's already in the window we remove characters from the left and move <code>left</code> forward. Then we add the new character and measure the window, <code>right - left + 1</code>, keeping the longest in <code>best</code>. Each character enters and leaves at most once: O(n).</p>`);
  walk("m16-l6-e2", `<p><b>Line by line:</b> <code>total</code> is the window's sum. Every step adds <code>nums[right]</code>. While the sum is big enough, the window is a valid answer: record its length, then try to shrink it from the left to find something shorter. <code>best</code> starts at infinity so any real length beats it, and if it's still infinity at the end, no window worked, so we return 0.</p>`);
  walk("m16-l6-e4", `<p><b>Line by line:</b> <code>zeros</code> counts zeros inside the window, because we're allowed to flip at most k of them. Each new zero increases the count. While there are too many zeros, shrink from the left, decreasing the count when a zero leaves. The window is then valid, so measure it with <code>right - left + 1</code> (the +1 was the bug) and keep the longest.</p>`);
})();
