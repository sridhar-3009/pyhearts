COURSE.add({
  id: "m19",
  title: "Heaps, Recursion & Backtracking",
  tagline: "Always know the smallest item instantly, and explore every possibility without getting lost.",
  lessons: [
    // ───────────────────────────── L1 HEAPS ─────────────────────────────
    {
      id: "m19-l1",
      title: "Heaps: the always-ready smallest item",
      minutes: 22,
      intro: "A heap gives you the smallest value in an instant, and keeps it ready even as values come and go.",
      body: [
        { t: "text", html: `<p>Imagine a list of numbers that keeps changing, and you constantly need the <b>smallest</b> one. Calling <code>min()</code> every time scans the whole list: slow when the list is big. Sorting after every change is even slower.</p>
<p>A <b>heap</b> is a clever arrangement of a list where the smallest item is <i>always</i> at position 0. Adding or removing an item only takes about <b>log n</b> steps, because the heap only fixes one path of a little tree, not the whole thing.</p>` },
        { t: "analogy", html: `A heap is like a hospital waiting room with a triage nurse. Patients arrive in any order, but the nurse always knows who is most urgent and calls them next. She doesn't keep everyone in a perfectly sorted line. She just makes sure the most urgent person is at the front.` },
        { t: "text", html: `<h3>What it looks like</h3><p>A heap is a list, but we <i>picture</i> it as a tree. Position <code>i</code> has children at <code>2i+1</code> and <code>2i+2</code>. The only rule: <b>every parent is smaller than or equal to its children</b>. Here is the list <code>[1, 3, 8, 5]</code> drawn as a tree:</p>` },
        { t: "code", code: `        1          <- position 0: always the smallest
      /   \\\\
     3     8       <- positions 1 and 2
    /
   5               <- position 3 (child of position 1)` },
        { t: "text", html: `<p>Notice it's <b>not fully sorted</b> (8 comes before 5 in the list). It only promises the parent-child rule, which is cheaper to maintain and enough to always find the minimum.</p>
<h3>Python's heapq</h3><p>Python's <code>heapq</code> module turns a normal list into a <b>min-heap</b>:</p>` },
        { t: "table", head: ["Operation", "What it does", "Cost"], rows: [
          ["<code>heapq.heappush(h, x)</code>", "add x, keep the heap rule", "O(log n)"],
          ["<code>heapq.heappop(h)</code>", "remove and return the smallest", "O(log n)"],
          ["<code>h[0]</code>", "peek at the smallest (don't remove)", "O(1)"],
          ["<code>heapq.heapify(h)</code>", "turn an existing list into a heap", "O(n)"],
          ["<code>heapq.nlargest(k, xs)</code> / <code>nsmallest</code>", "k biggest/smallest items", "O(n log k)"],
        ]},
        { t: "text", html: `<p>Let's watch what happens to the list as we push 5, 3, 8, 1. When a new item is smaller than its parent, it "bubbles up" by swapping:</p>` },
        { t: "table", head: ["Step", "Heap list after", "What happened"], rows: [
          ["push 5", "[5]", "first item"],
          ["push 3", "[3, 5]", "3 is added at position 1, it's smaller than parent 5, so they swap"],
          ["push 8", "[3, 5, 8]", "8 is bigger than parent 3, stays"],
          ["push 1", "[1, 3, 8, 5]", "1 lands at position 3, swaps with 5, then swaps with 3: two swaps = log n"],
        ], caption: "Only one path of the tree is touched per push. That's why it's fast."},
        { t: "predict", code: `import heapq\nh = []\nfor x in [5, 3, 8, 1]:\n    heapq.heappush(h, x)\nprint(h)\nprint(h[0])`, answer: "[1, 3, 8, 5]\n1", explain: "Exactly the trace above. The list isn't sorted, but h[0] is always the smallest." },
        { t: "predict", code: `import heapq\nh = [7, 2, 9, 4]\nheapq.heapify(h)\nout = []\nwhile h:\n    out.append(heapq.heappop(h))\nprint(out)`, answer: "[2, 4, 7, 9]", explain: "Each pop gives the current smallest, so popping everything gives sorted order. (This is actually a sorting algorithm called heapsort.)" },
        { t: "tip", html: `Python only has a <b>min</b>-heap. For a <b>max</b>-heap, push <code>-x</code> and flip the sign back when you pop: the biggest number becomes the most negative, so it comes out first.` },
        { t: "predict", code: `import heapq\nh = []\nfor x in [4, 10, 1]:\n    heapq.heappush(h, -x)\nprint(-heapq.heappop(h))`, answer: "10", explain: "We stored -4, -10, -1. The smallest is -10, and flipping it back gives 10: the largest original value." },
        { t: "text", html: `<h3>The pattern: "Top K" with a size-k heap</h3><p><b>How to recognise it:</b> the problem says <i>k largest</i>, <i>k smallest</i>, <i>k most frequent</i>, <i>k closest</i>, or "the kth something". Instead of sorting everything (n log n), keep a heap of only <b>k</b> items. For the k <i>largest</i>, use a <i>min</i>-heap: its top is the weakest of your current top-k, and anything bigger kicks it out.</p>` },
        { t: "code", code: `import heapq\n\n# TEMPLATE: keep the k largest items seen so far\ndef top_k_largest(items, k):\n    heap = []                      # min-heap of size <= k\n    for x in items:\n        heapq.heappush(heap, x)\n        if len(heap) > k:          # too many? throw out the smallest\n            heapq.heappop(heap)\n    return sorted(heap, reverse=True)\n\nprint(top_k_largest([5, 1, 9, 3, 7, 2], 3))`, run: true },
        { t: "parsons", q: "Put these lines in order to find the kth largest number (k=2 should give 5).", lines: [
          "def kth_largest(nums, k):",
          "    heap = []",
          "    for x in nums:",
          "        heapq.heappush(heap, x)",
          "        if len(heap) > k:",
          "            heapq.heappop(heap)",
          "    return heap[0]",
          "import heapq; print(kth_largest([3, 2, 1, 5, 6, 4], 2))",
        ], output: "5", explain: "The heap keeps the 2 largest values {5, 6}. Its top, the smaller of the two, is the 2nd largest: 5." },
        { t: "quiz", label: "Which pattern?", q: "A music app streams millions of plays and must always show the <b>10 most-played songs</b>. Which approach fits best?", options: ["Sort all songs after every play", "A min-heap of size 10 (top-k pattern)", "Binary search", "A stack"], answer: 1, explain: "\"k most / k largest\" is the signal for a size-k heap. It uses O(n log k) time and only k memory, instead of sorting everything over and over." },
        { t: "quiz", label: "Complexity check", q: "Finding the k largest of n numbers with a size-k heap costs…", options: ["O(n)", "O(n log k)", "O(n log n)", "O(k²)"], answer: 1, explain: "Each of the n items does a push (and maybe a pop) on a heap of size k, which costs log k each. So it's O(n log k). When k is small, that's much better than sorting." },
      ],
      simpler: `<p>Think of a heap as a box that always keeps the smallest thing right on top where you can grab it. You can throw things in, in any order, and the box quietly rearranges itself a little so the smallest is always on top.</p>
<p>For "top 3 biggest", keep a box that only fits 3 things. Each time you add something and the box overflows, throw away the smallest. At the end, the box holds the 3 biggest.</p>`,
      exercises: [
        {
          id: "m19-l1-e1",
          title: "kth smallest with a max-heap",
          prompt: `<p>Write <code>kth_smallest(nums, k)</code> that returns the kth smallest number (k=1 means the smallest). Use the top-k pattern, flipped: keep a <b>max-heap of size k</b> by pushing negative numbers.</p><pre class="expected">kth_smallest([7, 10, 4, 3, 20, 15], 3)  ->  7</pre>`,
          starter: `import heapq\n\ndef kth_smallest(nums, k):\n    heap = []\n    # your code here\n    pass\n`,
          hints: ["For each x, push <code>-x</code>. If the heap gets bigger than k, pop.", "The heap now holds the k smallest values (as negatives). The top, <code>heap[0]</code>, is the most negative, meaning the largest of those k.", "Return <code>-heap[0]</code>."],
          solution: `import heapq\n\ndef kth_smallest(nums, k):\n    heap = []\n    for x in nums:\n        heapq.heappush(heap, -x)\n        if len(heap) > k:\n            heapq.heappop(heap)\n    return -heap[0]`,
          explain: `<p>Pushing <code>-x</code> turns the min-heap into a max-heap. When the heap overflows we pop the largest of our candidates, so the heap always holds the k smallest values seen so far. The biggest of those, at the top, is exactly the kth smallest. That's O(n log k).</p>`,
          tests: `
import random
cases = [(([7, 10, 4, 3, 20, 15], 3), 7), (([7], 1), 7), (([5, 5, 5], 2), 5), (([10, -1, 3, 0], 1), -1), (([1, 2, 3, 4, 5], 5), 5), (([9, 8, 7, 6], 2), 7)]
for (nums, k), want in cases:
    got = kth_smallest(list(nums), k)
    assert got == want, f"kth_smallest({nums}, {k}) should be {want}, got {got}"
random.seed(4)
for _ in range(30):
    nums = [random.randint(-50, 50) for _ in range(random.randint(1, 30))]
    k = random.randint(1, len(nums))
    want = sorted(nums)[k - 1]
    got = kth_smallest(list(nums), k)
    assert got == want, f"kth_smallest({nums}, {k}) should be {want}, got {got}"
`,
        },
        {
          id: "m19-l1-e2",
          title: "Fix the bug: top k frequent",
          prompt: `<p><code>top_k_frequent(nums, k)</code> should return the k numbers that appear most often, <b>most frequent first</b>. It runs, but gives wrong answers. Find and fix the bug.</p><pre class="expected">top_k_frequent([1, 1, 1, 2, 2, 3], 2)  ->  [1, 2]</pre>`,
          starter: `import heapq\nfrom collections import Counter\n\ndef top_k_frequent(nums, k):\n    counts = Counter(nums)\n    return heapq.nlargest(k, counts)\n`,
          hints: ["Try it: <code>print(top_k_frequent([1, 1, 1, 2, 2, 3], 2))</code>. What does it return, and why?", "Looping over a Counter gives its <i>keys</i> (the numbers), so nlargest compares the numbers themselves, not how often they appear.", "<code>nlargest</code> accepts <code>key=</code>, just like sorted. Use <code>key=counts.get</code>."],
          solution: `import heapq\nfrom collections import Counter\n\ndef top_k_frequent(nums, k):\n    counts = Counter(nums)\n    return heapq.nlargest(k, counts, key=counts.get)`,
          explain: `<p>The bug was comparing the wrong thing: <code>nlargest(k, counts)</code> picks the biggest <i>numbers</i>. With <code>key=counts.get</code> it ranks each number by its count instead. Counting is O(n), and the heap step is O(m log k) for m distinct numbers.</p>`,
          tests: `
cases = [(([1, 1, 1, 2, 2, 3], 2), [1, 2]), (([4, 4, 9, 9, 9, 1], 1), [9]), (([5], 1), [5]), (([3, 3, 3, 3, 7, 7, 7, 2, 2, 8], 3), [3, 7, 2]), (([10, 20, 20, 30, 30, 30], 3), [30, 20, 10])]
for (nums, k), want in cases:
    got = top_k_frequent(list(nums), k)
    assert list(got) == want, f"top_k_frequent({nums}, {k}) should be {want}, got {got}"
`,
        },
        {
          id: "m19-l1-e3",
          title: "k closest points to the origin",
          prompt: `<p>Write <code>k_closest(points, k)</code>. <code>points</code> is a list of <code>(x, y)</code> tuples. Return the k points closest to <code>(0, 0)</code>, <b>closest first</b>, as a list of tuples.</p><p>Distance squared is <code>x*x + y*y</code>. You don't need a square root to compare distances.</p><pre class="expected">k_closest([(1, 3), (-2, 2), (5, 8), (0, 1)], 2)  ->  [(0, 1), (-2, 2)]</pre>`,
          starter: `import heapq\n\ndef k_closest(points, k):\n    pass\n`,
          hints: ["Ranking by distance? Make a heap of <code>(distance, point)</code> tuples. Tuples compare by their first item.", "Or use <code>heapq.nsmallest(k, points, key=...)</code> with a key that computes distance squared.", "Make sure you return tuples, closest first."],
          solution: `import heapq\n\ndef k_closest(points, k):\n    return heapq.nsmallest(k, points, key=lambda p: p[0] * p[0] + p[1] * p[1])`,
          explain: `<p>"k closest" is top-k again, ranked by distance. <code>nsmallest</code> with a <code>key</code> does the size-k heap for you in O(n log k). Using distance <i>squared</i> avoids slow square roots and gives the same order.</p>`,
          tests: `
cases = [(([(1, 3), (-2, 2), (5, 8), (0, 1)], 2), [(0, 1), (-2, 2)]), (([(3, 3)], 1), [(3, 3)]), (([(1, 0), (0, 2), (3, 0), (0, -4)], 3), [(1, 0), (0, 2), (3, 0)]), (([(10, 10), (-1, -1), (2, -3)], 1), [(-1, -1)])]
for (pts, k), want in cases:
    got = k_closest(list(pts), k)
    assert got is not None, "k_closest returned None. Did you forget return?"
    got = [tuple(p) for p in got]
    assert got == want, f"k_closest({pts}, {k}) should be {want}, got {got}"
`,
        },
        {
          id: "m19-l1-e4",
          title: "Make it fast: k smallest",
          prompt: `<p>This <code>smallest_k(nums, k)</code> returns the k smallest numbers in increasing order. It's correct, but it scans the whole list k times: O(n·k). On 50,000 numbers with k=1000 it's far too slow.</p><p>Rewrite it using a heap so it finishes in well under 0.15 seconds.</p>`,
          starter: `def smallest_k(nums, k):\n    nums = list(nums)\n    result = []\n    for _ in range(k):\n        m = 0\n        for i in range(len(nums)):\n            if nums[i] < nums[m]:\n                m = i\n        result.append(nums.pop(m))\n    return result\n`,
          hints: ["The slow part is finding the minimum again and again by scanning.", "<code>heapq.heapify</code> the list once (O(n)), then pop k times (k·log n).", "Or simply: <code>heapq.nsmallest(k, nums)</code>."],
          solution: `import heapq\n\ndef smallest_k(nums, k):\n    heap = list(nums)\n    heapq.heapify(heap)\n    return [heapq.heappop(heap) for _ in range(k)]`,
          explain: `<p>Heapify costs O(n), then each of k pops costs O(log n): O(n + k log n) in total, instead of O(n·k). For n=50,000 and k=1000 that's roughly 60,000 steps instead of 50 million.</p>`,
          tests: `
import random, time
assert smallest_k([5, 1, 4, 2], 2) == [1, 2], f"smallest_k([5, 1, 4, 2], 2) should be [1, 2], got {smallest_k([5, 1, 4, 2], 2)}"
assert smallest_k([3], 1) == [3], "smallest_k([3], 1) should be [3]"
assert smallest_k([2, 2, 1], 3) == [1, 2, 2], "smallest_k([2, 2, 1], 3) should be [1, 2, 2]"
random.seed(1)
big = [random.randint(1, 10**6) for _ in range(50000)]
t = time.perf_counter()
got = smallest_k(big, 1000)
dt = time.perf_counter() - t
assert got == sorted(big)[:1000], "The answer on the big list is wrong."
assert dt < 0.15, f"Correct, but it took {dt:.2f}s on 50,000 numbers. Aim for under 0.15s: use a heap."
`,
        },
      ],
      recap: [
        "A heap keeps the smallest item at index 0. Push and pop cost O(log n), and peeking costs O(1).",
        "<code>heapq</code> is a min-heap. Push <code>-x</code> to get a max-heap.",
        "Pattern signal: <b>k largest / k smallest / k most frequent / k closest</b>. Use a size-k heap for O(n log k).",
      ],
    },

    // ───────────────────────────── L2 HEAP PATTERNS ─────────────────────────────
    {
      id: "m19-l2",
      title: "Heap patterns: merging, medians, priorities",
      minutes: 24,
      intro: "Three famous heap tricks: k-way merge, two heaps for a running median, and priority queues with fair tie-breaking.",
      body: [
        { t: "text", html: `<h3>Trick 1: tuples in a heap</h3><p>Heaps can hold tuples. Python compares tuples item by item: first items first, and only if they're equal does it look at the second. So <code>(priority, extra info)</code> sorts by priority, then breaks ties with the extra info.</p>` },
        { t: "predict", code: `import heapq\nh = []\nheapq.heappush(h, (2, "b"))\nheapq.heappush(h, (1, "z"))\nheapq.heappush(h, (2, "a"))\nwhile h:\n    print(heapq.heappop(h))`, answer: "(1, 'z')\n(2, 'a')\n(2, 'b')", explain: "Priority 1 comes first. The two priority-2 items tie, so Python compares the second items: 'a' comes before 'b' alphabetically." },
        { t: "warn", html: `Tie-breaking by the second item is sometimes <i>wrong</i> for your problem. If ties should go to whoever arrived first, put an <b>arrival counter</b> in the tuple: <code>(priority, arrival_index, item)</code>. This also avoids errors when the items themselves can't be compared, like two dictionaries.` },
        { t: "text", html: `<h3>Trick 2: k-way merge</h3><p><b>How to recognise it:</b> you have <b>several sorted lists</b> (or sorted streams) and need one combined sorted result, or the kth smallest overall. Put the <i>first</i> item of each list in a heap. Pop the smallest, then push the next item from the <i>same</i> list. The heap only ever holds one item per list.</p>` },
        { t: "code", code: `import heapq\n\n# TEMPLATE: k-way merge\ndef merge_k(lists):\n    heap = []\n    for i, lst in enumerate(lists):\n        if lst:\n            heapq.heappush(heap, (lst[0], i, 0))   # (value, which list, position)\n    out = []\n    while heap:\n        val, i, j = heapq.heappop(heap)\n        out.append(val)\n        if j + 1 < len(lists[i]):                  # that list has more\n            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))\n    return out\n\nprint(merge_k([[1, 4], [2, 5], [3]]))`, run: true },
        { t: "table", head: ["Pop", "Heap before pop", "Push next from same list", "out"], rows: [
          ["1 (list 0)", "(1,0,0) (2,1,0) (3,2,0)", "4 from list 0", "[1]"],
          ["2 (list 1)", "(2,1,0) (3,2,0) (4,0,1)", "5 from list 1", "[1, 2]"],
          ["3 (list 2)", "(3,2,0) (4,0,1) (5,1,1)", "list 2 is empty", "[1, 2, 3]"],
          ["4 (list 0)", "(4,0,1) (5,1,1)", "list 0 is empty", "[1, 2, 3, 4]"],
          ["5 (list 1)", "(5,1,1)", "done", "[1, 2, 3, 4, 5]"],
        ], caption: "With N items in total and k lists, the cost is O(N log k)."},
        { t: "predict", code: `import heapq\nlists = [[1, 4], [2, 5], [3]]\nprint(list(heapq.merge(*lists)))`, answer: "[1, 2, 3, 4, 5]", explain: "Python ships this exact algorithm as heapq.merge. It's good to know how it works inside, because interviews ask you to write it yourself." },
        { t: "text", html: `<h3>Trick 3: two heaps for a running median</h3><p><b>How to recognise it:</b> numbers arrive one at a time and you need the <b>middle</b> value after each one. Keep two heaps:</p>
<ul><li><code>low</code>: a <b>max</b>-heap (store negatives) holding the smaller half.</li><li><code>high</code>: a <b>min</b>-heap holding the larger half.</li></ul>
<p>Keep them balanced, so that <code>low</code> has the same number of items as <code>high</code>, or one more. Then the median is either the top of <code>low</code>, or the average of the two tops.</p>` },
        { t: "code", code: `import heapq\n\n# TEMPLATE: two heaps\nlow, high = [], []          # low = max-heap (negatives), high = min-heap\n\ndef add(x):\n    heapq.heappush(low, -x)                       # 1. add to the low half\n    heapq.heappush(high, -heapq.heappop(low))     # 2. move low's biggest to high\n    if len(high) > len(low):                      # 3. rebalance sizes\n        heapq.heappush(low, -heapq.heappop(high))\n\ndef median():\n    if len(low) > len(high):\n        return -low[0]\n    return (-low[0] + high[0]) / 2\n\nfor x in [5, 15, 1, 3]:\n    add(x)\n    print(x, "-> median", median())`, run: true },
        { t: "analogy", html: `Two heaps are like two teams on either side of a rope. The left team holds the smaller numbers, with its strongest member at the front. The right team holds the bigger numbers, with its weakest member at the front. The two people closest to the middle of the rope tell you the median instantly.` },
        { t: "parsons", q: "Order these lines to process tasks by priority (lower number = more urgent).", lines: [
          "import heapq; heap = []; tasks = [('write', 2), ('email', 1), ('call', 3)]",
          "for name, priority in tasks:",
          "    heapq.heappush(heap, (priority, name))",
          "while heap:",
          "    priority, name = heapq.heappop(heap)",
          "    print(name)",
        ], output: "email\nwrite\ncall", explain: "Push (priority, name) tuples, then pop until empty. The most urgent task always comes out first. (Fine here, because no priorities tie!)" },
        { t: "quiz", label: "Which pattern?", q: "You have log files from 50 servers, each already sorted by time. You must produce one combined timeline. Best approach?", options: ["Concatenate and sort everything", "k-way merge with a heap holding one entry per file", "Two heaps", "Binary search each file"], answer: 1, explain: "Several sorted inputs that need one sorted output is the k-way merge signal. The heap holds 50 items at most, so it's O(N log 50) and memory-friendly." },
        { t: "quiz", label: "Complexity check", q: "Running median with two heaps: each new number costs…", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 1, explain: "A few pushes and pops, each O(log n). Re-sorting after every number would be O(n log n) each time." },
      ],
      simpler: `<p><b>Merging sorted lists:</b> like several queues of people sorted by height. Look only at the front person of each queue, let the shortest one through, and then that queue's next person steps up. Repeat.</p>
<p><b>Running median:</b> keep the small numbers in one pile (biggest on top) and the big numbers in another pile (smallest on top). Keep the piles the same size. The middle is right there on top of the piles.</p>`,
      exercises: [
        {
          id: "m19-l2-e1",
          title: "kth smallest across sorted lists",
          prompt: `<p>Write <code>kth_in_lists(lists, k)</code>. <code>lists</code> is a list of <b>sorted</b> lists (some may be empty). Return the kth smallest value overall (k=1 is the smallest). Use the k-way merge idea: pop from the heap k times.</p><pre class="expected">kth_in_lists([[1, 4, 7], [2, 5], [3, 6, 9]], 4)  ->  4</pre>`,
          starter: `import heapq\n\ndef kth_in_lists(lists, k):\n    pass\n`,
          hints: ["Start the heap with <code>(lst[0], i, 0)</code> for every non-empty list.", "Pop k times. After each pop, push the next item from the same list, if it has one.", "The value of the kth pop is the answer."],
          solution: `import heapq\n\ndef kth_in_lists(lists, k):\n    heap = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]\n    heapq.heapify(heap)\n    for _ in range(k):\n        val, i, j = heapq.heappop(heap)\n        if j + 1 < len(lists[i]):\n            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))\n    return val`,
          explain: `<p>We never build the whole merged list: we just pop k times. Cost: O(k log m) for m lists. That's great when the lists are huge but k is small.</p>`,
          tests: `
import random
cases = [(([[1, 4, 7], [2, 5], [3, 6, 9]], 4), 4), (([[1, 4, 7], [2, 5], [3, 6, 9]], 1), 1), (([[1, 4, 7], [2, 5], [3, 6, 9]], 8), 9), (([[], [5], [1, 2]], 2), 2), (([[3]], 1), 3), (([[1, 1], [1]], 3), 1)]
for (ls, k), want in cases:
    got = kth_in_lists([list(x) for x in ls], k)
    assert got == want, f"kth_in_lists({ls}, {k}) should be {want}, got {got}"
random.seed(2)
for _ in range(25):
    ls = [sorted(random.randint(0, 40) for _ in range(random.randint(0, 6))) for _ in range(random.randint(1, 5))]
    total = sum(len(x) for x in ls)
    if total == 0:
        continue
    k = random.randint(1, total)
    want = sorted(v for x in ls for v in x)[k - 1]
    got = kth_in_lists([list(x) for x in ls], k)
    assert got == want, f"kth_in_lists({ls}, {k}) should be {want}, got {got}"
`,
        },
        {
          id: "m19-l2-e2",
          title: "Fix the bug: fair task order",
          prompt: `<p><code>task_order(tasks)</code> takes <code>(name, priority)</code> pairs and returns names in the order they should run: lower priority number first, and <b>ties in the order the tasks arrived</b>. It runs, but ties come out in the wrong order. Fix it.</p><pre class="expected">task_order([("write", 2), ("email", 1), ("call", 2)])  ->  ["email", "write", "call"]</pre>`,
          starter: `import heapq\n\ndef task_order(tasks):\n    heap = []\n    for name, priority in tasks:\n        heapq.heappush(heap, (priority, name))\n    order = []\n    while heap:\n        priority, name = heapq.heappop(heap)\n        order.append(name)\n    return order\n`,
          hints: ["When two priorities tie, what does Python compare next in the tuple?", "It compares the names alphabetically, so 'call' beats 'write' even though 'write' arrived first.", "Add the arrival index as the second item: <code>(priority, index, name)</code>. Use <code>enumerate</code>."],
          solution: `import heapq\n\ndef task_order(tasks):\n    heap = []\n    for index, (name, priority) in enumerate(tasks):\n        heapq.heappush(heap, (priority, index, name))\n    order = []\n    while heap:\n        priority, index, name = heapq.heappop(heap)\n        order.append(name)\n    return order`,
          explain: `<p>The arrival index makes every tuple unique and breaks ties in arrival order. This "counter in the tuple" trick is standard in real schedulers and in Dijkstra's algorithm.</p>`,
          tests: `
cases = [([("write", 2), ("email", 1), ("call", 2)], ["email", "write", "call"]), ([("z", 1), ("a", 1), ("m", 1)], ["z", "a", "m"]), ([("only", 5)], ["only"]), ([], []), ([("b", 3), ("a", 2), ("d", 3), ("c", 1)], ["c", "a", "b", "d"])]
for tasks, want in cases:
    got = task_order(list(tasks))
    assert got == want, f"task_order({tasks}) should be {want}, got {got}"
`,
        },
        {
          id: "m19-l2-e3",
          title: "Make it fast: running medians",
          prompt: `<p><code>running_medians(nums)</code> returns the median after each number arrives. For an even count, the median is the average of the two middle values. This version re-sorts everything each time, which is far too slow for 8,000 numbers.</p><p>Rewrite it with the <b>two heaps</b> pattern so it runs in under 0.2 seconds.</p><pre class="expected">running_medians([5, 15, 1, 3])  ->  [5, 10.0, 5, 4.0]</pre>`,
          starter: `def running_medians(nums):\n    seen = []\n    result = []\n    for x in nums:\n        seen.append(x)\n        s = sorted(seen)\n        n = len(s)\n        if n % 2 == 1:\n            result.append(s[n // 2])\n        else:\n            result.append((s[n // 2 - 1] + s[n // 2]) / 2)\n    return result\n`,
          hints: ["Use <code>low</code> (a max-heap of negatives) and <code>high</code> (a min-heap), like the template.", "Add each number to low, move low's top to high, then rebalance if high got bigger than low.", "Median: <code>-low[0]</code> if low is bigger, otherwise <code>(-low[0] + high[0]) / 2</code>."],
          solution: `import heapq\n\ndef running_medians(nums):\n    low, high = [], []\n    result = []\n    for x in nums:\n        heapq.heappush(low, -x)\n        heapq.heappush(high, -heapq.heappop(low))\n        if len(high) > len(low):\n            heapq.heappush(low, -heapq.heappop(high))\n        if len(low) > len(high):\n            result.append(-low[0])\n        else:\n            result.append((-low[0] + high[0]) / 2)\n    return result`,
          explain: `<p>Each number costs a few O(log n) heap operations, so the total is O(n log n), instead of O(n² log n) for sorting every time. The two tops always straddle the middle of the data.</p>`,
          tests: `
import random, time
def ref(nums):
    import bisect
    s = []; out = []
    for x in nums:
        bisect.insort(s, x); n = len(s)
        out.append(s[n // 2] if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2)
    return out
for nums in [[5, 15, 1, 3], [1], [2, 2, 2], [1, 2], [10, 1, 9, 2, 8], [-5, -1, -3]]:
    got = running_medians(list(nums))
    assert got == ref(nums), f"running_medians({nums}) should be {ref(nums)}, got {got}"
random.seed(3)
big = [random.randint(1, 10**6) for _ in range(8000)]
t = time.perf_counter()
got = running_medians(big)
dt = time.perf_counter() - t
assert got == ref(big), "Wrong answer on the big input."
assert dt < 0.2, f"Correct, but took {dt:.2f}s on 8,000 numbers. Aim for under 0.2s with two heaps."
`,
        },
      ],
      recap: [
        "Tuples in heaps compare item by item. Add an arrival counter for fair tie-breaking.",
        "<b>k-way merge</b>: keep one entry per sorted list in a heap, for O(N log k).",
        "<b>Two heaps</b>: a max-heap for the low half and a min-heap for the high half give the running median in O(log n) per number.",
      ],
    },

    // ───────────────────────────── L3 RECURSION ─────────────────────────────
    {
      id: "m19-l3",
      title: "Recursion deep dive",
      minutes: 22,
      intro: "How recursion really works on the call stack, and how divide and conquer turns big problems into tiny ones.",
      body: [
        { t: "text", html: `<p>A recursive function solves a problem by calling itself on a <b>smaller version</b> of the same problem. Every recursive function needs two parts:</p>
<ul><li><b>Base case</b>: a version so small you can answer it directly, with no more calls.</li><li><b>Recursive case</b>: shrink the problem, call yourself, and use that answer.</li></ul>
<p><b>How to recognise it:</b> the problem is naturally <i>self-similar</i>. A list is "the first item + a smaller list", a tree is "a node + smaller trees", and a power like x<sup>8</sup> is just x<sup>4</sup> squared.</p>` },
        { t: "code", code: `# TEMPLATE\ndef solve(problem):\n    if problem is tiny:             # base case: answer directly\n        return simple_answer\n    smaller = shrink(problem)        # make progress toward the base case\n    sub_answer = solve(smaller)      # trust that this works!\n    return combine(sub_answer)` },
        { t: "text", html: `<h3>The call stack</h3><p>Each call gets its own little workspace (a <b>stack frame</b>) with its own variables. A new call goes on top of the stack. When it returns, it's removed and the call underneath carries on <i>exactly where it paused</i>.</p>` },
        { t: "code", code: `def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(3))`, run: true },
        { t: "table", head: ["Stack (top at right)", "What's happening"], rows: [
          ["fact(3)", "needs fact(2), so pauses"],
          ["fact(3) → fact(2)", "needs fact(1), so pauses"],
          ["fact(3) → fact(2) → fact(1)", "base case: returns 1"],
          ["fact(3) → fact(2)", "resumes: 2 * 1 = 2, returns 2"],
          ["fact(3)", "resumes: 3 * 2 = 6, returns 6"],
        ], caption: "Going down: calls pile up. Coming back up: each paused call finishes its multiplication."},
        { t: "predict", code: `def f(n):\n    if n == 0:\n        return\n    print(n)\n    f(n - 1)\n    print(n)\n\nf(3)`, answer: "3\n2\n1\n1\n2\n3", explain: "The first print happens on the way <i>down</i> (3, 2, 1). The second print in each call only happens after the deeper call returns, so on the way <i>back up</i>: 1, 2, 3." },
        { t: "predict", code: `def g(s):\n    if s == "":\n        return ""\n    return g(s[1:]) + s[0]\n\nprint(g("abc"))`, answer: "cba", explain: "g('abc') = g('bc') + 'a' = (g('c') + 'b') + 'a' = ((g('') + 'c') + 'b') + 'a' = 'cba'. Each call sticks its first letter at the <i>end</i>." },
        { t: "analogy", html: `Recursion is like Russian nesting dolls. To count the dolls, open one, then count the dolls inside it, which is the same task, just smaller. The smallest doll that doesn't open is your base case.` },
        { t: "text", html: `<h3>Divide and conquer</h3><p>Instead of shrinking by 1, <b>split the problem in half</b>. This often turns O(n) into O(log n), or O(n²) into O(n log n). Example: x<sup>n</sup>. Instead of multiplying n times, compute x<sup>n/2</sup> once and square it.</p>` },
        { t: "code", code: `def fast_power(x, n):\n    if n == 0:\n        return 1\n    half = fast_power(x, n // 2)     # solve HALF the problem once\n    if n % 2 == 0:\n        return half * half\n    return half * half * x           # odd n needs one extra x\n\nprint(fast_power(2, 10))\nprint(fast_power(3, 5))`, run: true },
        { t: "parsons", q: "Order these lines to sum a list recursively.", lines: [
          "def total(nums):",
          "    if not nums:",
          "        return 0",
          "    return nums[0] + total(nums[1:])",
          "print(total([4, 5, 6]))",
        ], output: "15", explain: "Base case: an empty list sums to 0. Recursive case: the first item plus the sum of the rest." },
        { t: "warn", html: `Python allows about 1000 nested calls (the <b>recursion limit</b>). Going deeper raises <code>RecursionError</code>. For long chains like "count down from a million", a loop is better. Recursion shines when the depth is small: halving (log n deep) and trees.` },
        { t: "table", head: ["", "Recursion", "Loop (iteration)"], rows: [
          ["Best for", "trees, nested data, divide and conquer, backtracking", "simple repetition, long sequences"],
          ["Memory", "one stack frame per active call", "constant"],
          ["Risk", "RecursionError if too deep", "infinite loop if the condition is wrong"],
        ]},
        { t: "quiz", label: "Which pattern?", q: "You need to compute 7<sup>1,000,000</sup> mod 1,000,000,007 quickly. Best idea?", options: ["Multiply 7 a million times", "Divide and conquer: square the half power", "Sort the digits", "A heap"], answer: 1, explain: "Halving the exponent each step needs only about 20 multiplications (log₂ of a million), instead of a million." },
        { t: "quiz", label: "Complexity check", q: "fast_power(x, n) makes how many recursive calls, roughly?", options: ["n", "n / 2", "log₂ n", "1"], answer: 2, explain: "n halves on every call: 1,000,000 → 500,000 → … → 1. That's about 20 calls, which is log₂ n." },
      ],
      simpler: `<p>Recursion means: "I don't know the full answer, but I know how to make the problem a little smaller, and I know the answer to the tiniest version."</p>
<p>Like climbing down a ladder: step down one rung (smaller problem) until you touch the ground (base case), then climb back up, carrying the answer with you.</p>`,
      exercises: [
        {
          id: "m19-l3-e1",
          title: "Reverse a string recursively",
          prompt: `<p>Write <code>reverse_str(s)</code> <b>recursively</b>, without slicing tricks like <code>[::-1]</code>, <code>reversed</code> or loops. Your function must call itself.</p><pre class="expected">reverse_str("hello")  ->  "olleh"</pre>`,
          starter: `def reverse_str(s):\n    pass\n`,
          hints: ["Base case: the empty string (or a 1-letter string) is its own reverse.", "Recursive case: reverse everything except the first letter, then put the first letter at the end.", "<code>return reverse_str(s[1:]) + s[0]</code>"],
          solution: `def reverse_str(s):\n    if len(s) <= 1:\n        return s\n    return reverse_str(s[1:]) + s[0]`,
          explain: `<p>The reverse of "hello" is the reverse of "ello" followed by "h". Each call handles one letter and trusts the recursion for the rest.</p>`,
          tests: `
assert "[::-1]" not in _src and "reversed(" not in _src, "No [::-1] or reversed(): solve it with recursion."
assert "for " not in _src and "while " not in _src, "No loops: use recursion."
assert _src.count("reverse_str(") >= 2, "Your function should call itself."
for s in ["hello", "", "a", "ab", "racecar", "Python 3"]:
    got = reverse_str(s)
    assert got == s[::-1], f"reverse_str({s!r}) should be {s[::-1]!r}, got {got!r}"
`,
        },
        {
          id: "m19-l3-e2",
          title: "Fix the bug: digit sum",
          prompt: `<p><code>digit_sum(n)</code> should add up the digits of a non-negative integer: <code>digit_sum(123)</code> is 6. It runs, but gives wrong answers. Fix it.</p>`,
          starter: `def digit_sum(n):\n    if n < 10:\n        return 0\n    return n % 10 + digit_sum(n // 10)\n`,
          hints: ["Trace it by hand: <code>digit_sum(5)</code> gives what?", "When n is a single digit, the sum of its digits is the digit itself, not 0.", "The base case should return <code>n</code>."],
          solution: `def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)`,
          explain: `<p>The recursive case was fine: last digit (<code>n % 10</code>) plus the sum of the rest (<code>n // 10</code>). But the base case threw away the final digit. Off-by-one base cases are the #1 recursion bug, so always test the tiniest input.</p>`,
          tests: `
for n, want in [(123, 6), (5, 5), (0, 0), (10, 1), (9999, 36), (1000001, 2)]:
    got = digit_sum(n)
    assert got == want, f"digit_sum({n}) should be {want}, got {got}"
`,
        },
        {
          id: "m19-l3-e3",
          title: "Make it fast: power mod",
          prompt: `<p><code>power_mod(x, n, m)</code> computes (x<sup>n</sup>) mod m. This loop version is correct but does n multiplications, which is far too slow for n = 40,000,000.</p><p>Rewrite it with <b>divide and conquer</b> (square the half power, taking <code>% m</code> at each step). Don't use Python's built-in <code>pow()</code>. It must finish in under 0.05 s.</p>`,
          starter: `def power_mod(x, n, m):\n    result = 1\n    for _ in range(n):\n        result = (result * x) % m\n    return result\n`,
          hints: ["Base case: n == 0 gives <code>1 % m</code>.", "Compute <code>half = power_mod(x, n // 2, m)</code> once, then use <code>half * half % m</code>.", "If n is odd, multiply by x one more time (and take % m again)."],
          solution: `def power_mod(x, n, m):\n    if n == 0:\n        return 1 % m\n    half = power_mod(x, n // 2, m)\n    result = half * half % m\n    if n % 2 == 1:\n        result = result * x % m\n    return result`,
          explain: `<p>Halving n each call means only about log₂(40,000,000) ≈ 26 calls. Taking <code>% m</code> at every step keeps the numbers small. This is how encryption (RSA) computes enormous powers in milliseconds.</p>`,
          tests: `
import time
assert "pow(" not in _src, "Don't use the built-in pow(): write the divide and conquer yourself."
for x, n, m in [(2, 10, 1000), (3, 0, 7), (5, 3, 13), (7, 1, 100), (10, 5, 1), (2, 31, 1000000007)]:
    got = power_mod(x, n, m)
    want = pow(x, n, m)
    assert got == want, f"power_mod({x}, {n}, {m}) should be {want}, got {got}"
t = time.perf_counter()
got = power_mod(3, 40_000_000, 1_000_000_007)
dt = time.perf_counter() - t
assert got == pow(3, 40_000_000, 1_000_000_007), "Wrong answer for n = 40,000,000."
assert dt < 0.05, f"Correct but took {dt:.2f}s. Halve the exponent each call."
`,
        },
        {
          id: "m19-l3-e4",
          title: "Max by divide and conquer",
          prompt: `<p>Write <code>max_of(nums)</code> using divide and conquer: split the list into two halves, find the max of each half recursively, and return the bigger of the two. Don't use <code>max()</code>, <code>sorted()</code> or <code>.sort()</code>. The list is never empty.</p><pre class="expected">max_of([3, 9, 2, 7])  ->  9</pre>`,
          starter: `def max_of(nums):\n    pass\n`,
          hints: ["Base case: a list with one item. Its max is that item.", "<code>mid = len(nums) // 2</code>, then recurse on <code>nums[:mid]</code> and <code>nums[mid:]</code>.", "Compare the two results with an <code>if</code>."],
          solution: `def max_of(nums):\n    if len(nums) == 1:\n        return nums[0]\n    mid = len(nums) // 2\n    left = max_of(nums[:mid])\n    right = max_of(nums[mid:])\n    if left > right:\n        return left\n    return right`,
          explain: `<p>This is the same shape as merge sort: split, solve both halves, combine. The recursion is only log₂ n deep, so even a list of a million items is just 20 levels deep.</p>`,
          tests: `
import random
assert "max(" not in _src and "sorted(" not in _src and ".sort(" not in _src, "Solve it without max(), sorted() or .sort()."
for nums in [[3, 9, 2, 7], [5], [-3, -9, -1], [1, 2, 3, 4, 5, 6, 7, 8], [8, 7, 6, 5], [4, 4, 4]]:
    got = max_of(list(nums))
    assert got == max(nums), f"max_of({nums}) should be {max(nums)}, got {got}"
random.seed(5)
big = [random.randint(-10**6, 10**6) for _ in range(5000)]
assert max_of(big) == max(big), "Wrong answer on a big list."
`,
        },
      ],
      recap: [
        "Every recursive function needs a <b>base case</b> and a step that makes the problem smaller.",
        "Each call has its own stack frame. Code after the recursive call runs on the way back up.",
        "<b>Divide and conquer</b> splits the problem in half: about log n levels deep, and often much faster.",
        "Python's recursion limit is about 1000. Use loops for very long chains.",
      ],
    },

    // ───────────────────────────── L4 BACKTRACKING ─────────────────────────────
    {
      id: "m19-l4",
      title: "Backtracking: subsets and permutations",
      minutes: 24,
      intro: "Choose, explore, un-choose: the three-step dance that lists every possibility.",
      body: [
        { t: "text", html: `<p><b>Backtracking</b> builds answers one choice at a time. After exploring everything that follows a choice, it <b>undoes</b> the choice and tries the next one. It's recursion that walks through a tree of decisions.</p>
<p><b>How to recognise it:</b> the problem asks for <b>all</b> the possibilities: "all subsets", "all orderings", "all combinations that add up to X", "every way to place…". The answer count is often huge (2<sup>n</sup>, n!), and that's expected.</p>` },
        { t: "code", code: `# TEMPLATE: choose, explore, un-choose\ndef backtrack(path, choices):\n    if path is a complete answer:\n        results.append(path[:])       # save a COPY\n        return\n    for choice in choices:\n        if choice is not allowed:\n            continue\n        path.append(choice)           # 1. choose\n        backtrack(path, next_choices) # 2. explore\n        path.pop()                    # 3. un-choose (backtrack)` },
        { t: "analogy", html: `Backtracking is like exploring a maze with a ball of string. At each fork you pick a path and unroll string. At a dead end, or once you've fully explored, you roll the string back to the last fork and try the next path. The string is your <code>path</code> list.` },
        { t: "predict", code: `def walk(path, n):\n    if len(path) == n:\n        print("".join(path))\n        return\n    for ch in "ab":\n        path.append(ch)\n        walk(path, n)\n        path.pop()\n\nwalk([], 2)`, answer: "aa\nab\nba\nbb", explain: "First choice 'a', then second choice 'a' or 'b' (aa, ab). Then backtrack, so the first choice becomes 'b' (ba, bb). That's 2 × 2 = 4 strings." },
        { t: "text", html: `<h3>Subsets: "include it or not" with a start index</h3><p>For subsets, order doesn't matter: {1, 2} is the same as {2, 1}. To avoid duplicates, only choose items <b>after</b> the last one you chose. Pass along a <code>start</code> index. Every path is a valid subset, so record it on every call.</p>` },
        { t: "code", code: `def subsets_demo(nums):\n    results = []\n    def bt(start, path):\n        results.append(path[:])\n        for i in range(start, len(nums)):\n            path.append(nums[i])\n            bt(i + 1, path)\n            path.pop()\n    bt(0, [])\n    return results\n\nprint(subsets_demo([1, 2]))`, run: true },
        { t: "table", head: ["Call", "path", "Recorded", "Next"], rows: [
          ["bt(0, [])", "[]", "[]", "choose 1"],
          ["bt(1, [1])", "[1]", "[1]", "choose 2"],
          ["bt(2, [1,2])", "[1, 2]", "[1, 2]", "no more items, return, pop 2"],
          ["back in bt(1)", "[1]", "", "loop ends, return, pop 1"],
          ["back in bt(0)", "[]", "", "choose 2"],
          ["bt(2, [2])", "[2]", "[2]", "return, pop 2. Done!"],
        ], caption: "4 subsets for 2 items: 2² = 4."},
        { t: "warn", html: `Always save <code>path[:]</code> (a copy), not <code>path</code>. The path list keeps changing as you backtrack. If you store the list itself, every saved answer is the same list, which ends up empty at the end.` },
        { t: "predict", code: `results = []\npath = []\nfor x in [1, 2]:\n    path.append(x)\n    results.append(path)\nprint(results)`, answer: "[[1, 2], [1, 2]]", explain: "Both entries are the <i>same list object</i>. When path changed, both 'saved answers' changed too. This is why we save path[:]." },
        { t: "text", html: `<h3>Permutations: every ordering</h3><p>For permutations, order <i>does</i> matter, so any unused item can come next. Track which items are already in the path with a <code>used</code> list.</p>` },
        { t: "parsons", q: "Order the lines to generate all permutations of [1, 2, 3].", lines: [
          "def perms(nums, path, used, out):",
          "    if len(path) == len(nums):",
          "        out.append(path[:])",
          "        return",
          "    for i in range(len(nums)):",
          "        if used[i]:",
          "            continue",
          "        used[i] = True; path.append(nums[i])",
          "        perms(nums, path, used, out)",
          "        path.pop(); used[i] = False",
          "result = []; perms([1, 2, 3], [], [False] * 3, result)",
          "print(len(result), result[0])",
        ], output: "6 [1, 2, 3]", explain: "Choose an unused number, mark it used, explore, then unmark and pop it. 3! = 6 orderings." },
        { t: "quiz", label: "Which pattern?", q: "A pizza shop has 6 toppings. List <b>every possible pizza</b> (any number of toppings, order doesn't matter). Which pattern?", options: ["Permutations", "Subsets with backtracking (start index)", "Binary search", "Two heaps"], answer: 1, explain: "\"Any number of items, order doesn't matter\" means subsets: 2⁶ = 64 pizzas, including the plain one." },
        { t: "quiz", label: "Complexity check", q: "How many permutations do 10 distinct items have?", options: ["100", "1,024", "3,628,800", "10"], answer: 2, explain: "10! = 3,628,800. Permutations grow even faster than subsets (2¹⁰ = 1,024). Backtracking is only practical for small n, about 10 or fewer for permutations." },
      ],
      simpler: `<p>Backtracking is trying on outfits. Pick a top. With that top, try every pair of trousers. Then take the top off (un-choose) and try the next top with every pair again. You end up seeing every combination exactly once.</p>`,
      exercises: [
        {
          id: "m19-l4-e1",
          title: "All subsets",
          prompt: `<p>Write <code>subsets(nums)</code> that returns a list of all subsets of <code>nums</code> (the items are distinct). Any order is fine, as long as each subset keeps the items in their original order.</p><pre class="expected">subsets([1, 2, 3])  ->  [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]</pre>`,
          starter: `def subsets(nums):\n    results = []\n    # write a helper bt(start, path) and call it\n    return results\n`,
          hints: ["Inside, define <code>def bt(start, path):</code>", "Record <code>path[:]</code> at the start of every call, then loop <code>for i in range(start, len(nums))</code>.", "Choose (append), explore (<code>bt(i + 1, path)</code>), un-choose (pop). Don't forget to call <code>bt(0, [])</code>."],
          solution: `def subsets(nums):\n    results = []\n    def bt(start, path):\n        results.append(path[:])\n        for i in range(start, len(nums)):\n            path.append(nums[i])\n            bt(i + 1, path)\n            path.pop()\n    bt(0, [])\n    return results`,
          explain: `<p>Each call records the subset it represents. The start index means we only add items after the last one we chose, so no subset appears twice. In total: 2<sup>n</sup> subsets.</p>`,
          tests: `
from itertools import combinations
def ref(nums):
    return sorted(list(c) for r in range(len(nums) + 1) for c in combinations(nums, r))
for nums in [[1, 2, 3], [], [7], [4, 5], [1, 2, 3, 4]]:
    got = subsets(list(nums))
    assert got is not None, "subsets returned None."
    assert sorted(got) == ref(nums), f"subsets({nums}) should contain {ref(nums)}, got {sorted(got)}"
`,
        },
        {
          id: "m19-l4-e2",
          title: "Fix the bug: permutations come back empty",
          prompt: `<p>This <code>all_perms(nums)</code> is supposed to return every ordering of nums, but it returns a list full of empty lists, like <code>[[], [], [], [], [], []]</code>. Fix it.</p>`,
          starter: `def all_perms(nums):\n    out = []\n    path = []\n    used = [False] * len(nums)\n    def bt():\n        if len(path) == len(nums):\n            out.append(path)\n            return\n        for i in range(len(nums)):\n            if used[i]:\n                continue\n            used[i] = True\n            path.append(nums[i])\n            bt()\n            path.pop()\n            used[i] = False\n    bt()\n    return out\n`,
          hints: ["Print <code>out</code> as it's being filled. Are the saved items separate lists, or the same list?", "<code>out.append(path)</code> stores a reference to the one path list, which is empty once all the backtracking is done.", "Save a copy: <code>out.append(path[:])</code>."],
          solution: `def all_perms(nums):\n    out = []\n    path = []\n    used = [False] * len(nums)\n    def bt():\n        if len(path) == len(nums):\n            out.append(path[:])\n            return\n        for i in range(len(nums)):\n            if used[i]:\n                continue\n            used[i] = True\n            path.append(nums[i])\n            bt()\n            path.pop()\n            used[i] = False\n    bt()\n    return out`,
          explain: `<p>One character fixes it: <code>path[:]</code>. This is the most common backtracking bug in interviews. Now you'll recognise it instantly.</p>`,
          tests: `
from itertools import permutations
for nums in [[1, 2, 3], [1], [], [4, 5], [1, 2, 3, 4]]:
    got = all_perms(list(nums))
    want = sorted(list(p) for p in permutations(nums))
    assert sorted(got) == want, f"all_perms({nums}) should give {want}, got {sorted(got)}"
`,
        },
        {
          id: "m19-l4-e3",
          title: "Subsets with duplicates",
          prompt: `<p><code>nums</code> may contain duplicates now. Write <code>subsets_unique(nums)</code> returning all <b>distinct</b> subsets: [1, 2] must not appear twice. Return each subset in sorted order.</p><pre class="expected">subsets_unique([1, 2, 2])  ->  [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]</pre>`,
          starter: `def subsets_unique(nums):\n    pass\n`,
          hints: ["Sort nums first, so that duplicates sit next to each other.", "In the loop, skip an item if it equals the previous one <i>at the same level</i>: <code>if i > start and nums[i] == nums[i - 1]: continue</code>", "Everything else is the normal subsets template."],
          solution: `def subsets_unique(nums):\n    nums = sorted(nums)\n    results = []\n    def bt(start, path):\n        results.append(path[:])\n        for i in range(start, len(nums)):\n            if i > start and nums[i] == nums[i - 1]:\n                continue\n            path.append(nums[i])\n            bt(i + 1, path)\n            path.pop()\n    bt(0, [])\n    return results`,
          explain: `<p>After sorting, equal values are neighbours. At one level of the tree, choosing the first 2 or the second 2 leads to identical subtrees, so we only allow the first one (<code>i > start</code> keeps the very first pick at each level). This "skip duplicates at the same level" trick shows up in many backtracking problems.</p>`,
          tests: `
from itertools import combinations
def ref(nums):
    return sorted(set(tuple(c) for r in range(len(nums) + 1) for c in combinations(sorted(nums), r)))
for nums in [[1, 2, 2], [2, 2, 2], [], [3, 1, 3], [1, 2, 3], [4, 4, 1, 4]]:
    got = subsets_unique(list(nums))
    assert got is not None, "subsets_unique returned None."
    got_t = sorted(tuple(s) for s in got)
    assert len(got_t) == len(set(got_t)), f"subsets_unique({nums}) has duplicates: {sorted(got)}"
    assert got_t == ref(nums), f"subsets_unique({nums}) should be {[list(t) for t in ref(nums)]}, got {sorted(got)}"
`,
        },
        {
          id: "m19-l4-e4",
          title: "Unique permutations",
          prompt: `<p>Write <code>perms_unique(nums)</code>: all <b>distinct</b> orderings of nums, which may contain duplicates. Any order of results is fine.</p><pre class="expected">perms_unique([1, 1, 2])  ->  [[1, 1, 2], [1, 2, 1], [2, 1, 1]]</pre>`,
          starter: `def perms_unique(nums):\n    pass\n`,
          hints: ["Sort nums and use a <code>used</code> list, like normal permutations.", "Skip <code>nums[i]</code> if it equals <code>nums[i - 1]</code> and <code>nums[i - 1]</code> is <b>not</b> currently used.", "That rule means equal values are always placed in their original left-to-right order, so each arrangement is built only once."],
          solution: `def perms_unique(nums):\n    nums = sorted(nums)\n    out, path = [], []\n    used = [False] * len(nums)\n    def bt():\n        if len(path) == len(nums):\n            out.append(path[:])\n            return\n        for i in range(len(nums)):\n            if used[i]:\n                continue\n            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:\n                continue\n            used[i] = True\n            path.append(nums[i])\n            bt()\n            path.pop()\n            used[i] = False\n    bt()\n    return out`,
          explain: `<p>Without the skip rule, [1, 1, 2] would generate each ordering twice: once with the first 1 first, and once with the second 1 first. Forcing equal values to be used left-to-right removes those twins. Using a <code>set</code> of tuples would also work, but it wastes time generating the duplicates first.</p>`,
          tests: `
from itertools import permutations
for nums in [[1, 1, 2], [1, 2, 3], [2, 2, 2], [], [1], [3, 3, 0, 3]]:
    got = perms_unique(list(nums))
    assert got is not None, "perms_unique returned None."
    want = sorted(set(permutations(nums)))
    got_t = sorted(tuple(p) for p in got)
    assert len(got_t) == len(set(got_t)), f"perms_unique({nums}) returned duplicates."
    assert got_t == want, f"perms_unique({nums}) should be {[list(w) for w in want]}, got {sorted(got)}"
`,
        },
      ],
      recap: [
        "Backtracking = <b>choose → explore → un-choose</b>, in a loop over the options.",
        "Subsets use a start index (order doesn't matter). Permutations use a <code>used</code> list (order matters).",
        "Save <code>path[:]</code>, never <code>path</code>.",
        "For duplicates: sort first, then skip equal neighbours at the same level.",
      ],
    },

    // ───────────────────────────── L5 COMBINATIONS ─────────────────────────────
    {
      id: "m19-l5",
      title: "Combinations, sums and generating strings",
      minutes: 24,
      intro: "Classic backtracking problems: choose k items, hit a target sum, build valid brackets, spell phone digits.",
      body: [
        { t: "text", html: `<p>These four problems use the same template, with small twists. Learning to spot the twist is the real skill:</p>
<ul><li><b>Combinations</b>: stop when the path has length k.</li><li><b>Combination sum</b>: stop when the remaining target hits 0, and <b>prune</b> when it goes negative.</li><li><b>Generate parentheses</b>: the choices are "(" or ")", but only when it's still possible to finish validly.</li><li><b>Phone letters</b>: one level per digit, and each digit has its own set of letters.</li></ul>` },
        { t: "predict", code: `def combos(start, n, k, path):\n    if len(path) == k:\n        print(path)\n        return\n    for i in range(start, n + 1):\n        path.append(i)\n        combos(i + 1, n, k, path)\n        path.pop()\n\ncombos(1, 3, 2, [])`, answer: "[1, 2]\n[1, 3]\n[2, 3]", explain: "Choose 2 numbers from 1..3 where order doesn't matter. The start index (i + 1) stops [2, 1] from appearing after [1, 2]." },
        { t: "text", html: `<h3>Pruning: cut off dead branches early</h3><p>In combination sum, if the remaining target is already negative, nothing further down this branch can work, so <code>return</code> immediately. Pruning is what makes backtracking fast enough in practice.</p>` },
        { t: "code", code: `# TEMPLATE with pruning\ndef bt(start, remaining, path):\n    if remaining == 0:          # found an answer\n        results.append(path[:])\n        return\n    if remaining < 0:           # PRUNE: overshot the target\n        return\n    for i in range(start, len(candidates)):\n        path.append(candidates[i])\n        bt(i, remaining - candidates[i], path)   # i, not i+1: reuse allowed\n        path.pop()` },
        { t: "analogy", html: `Pruning is like shopping with a fixed budget. As soon as your basket costs more than you have, you stop adding items down that aisle. There's no point trying even more things.` },
        { t: "text", html: `<h3>Generate parentheses</h3><p>Build a string of n pairs. You may add <code>(</code> if you've used fewer than n, and you may add <code>)</code> only if there are more opens than closes so far. These two rules guarantee every result is valid, so we never even build bad strings.</p>` },
        { t: "table", head: ["path", "open", "close", "Allowed next"], rows: [
          ["", "0", "0", "( only"],
          ["(", "1", "0", "( or )"],
          ["((", "2", "0", ") only (used n=2 opens)"],
          ["(()", "2", "1", ") only"],
          ["(())", "2", "2", "done, record it"],
          ["() (backtracked)", "1", "1", "( only"],
          ["()()", "2", "2", "done, record it"],
        ], caption: "n = 2 gives exactly 2 valid strings."},
        { t: "predict", code: `from itertools import product\nprint(["".join(p) for p in product("ab", "xy")])`, answer: "['ax', 'ay', 'bx', 'by']", explain: "product picks one letter from each group, in every combination. That's exactly the phone-letters problem: one group per digit." },
        { t: "parsons", q: "Order these lines to list every 2-letter combination from 'abcd'.", lines: [
          "def choose(items, k, start, path, out):",
          "    if len(path) == k:",
          "        out.append(''.join(path))",
          "        return",
          "    for i in range(start, len(items)):",
          "        path.append(items[i])",
          "        choose(items, k, i + 1, path, out)",
          "        path.pop()",
          "found = []; choose('abcd', 2, 0, [], found)",
          "print(len(found), found)",
        ], output: "6 ['ab', 'ac', 'ad', 'bc', 'bd', 'cd']", explain: "Choose 2 from 4 = 6 combinations. The start index means each pair is listed only once." },
        { t: "quiz", label: "Which pattern?", q: "Find all ways to make £10 from coins of £1, £2 and £5, where each coin can be used many times and order doesn't matter.", options: ["Permutations", "Combination sum: backtracking with reuse (pass i, not i+1) and pruning", "Two pointers", "Heap"], answer: 1, explain: "Hitting a target, with reuse allowed and order not mattering, is combination sum. Passing i keeps reuse allowed but stops the same combination appearing in a different order." },
        { t: "quiz", label: "Complexity check", q: "Letter combinations for a phone number of 7 digits, each with up to 4 letters, can produce up to…", options: ["28 strings", "7⁴ = 2,401 strings", "4⁷ = 16,384 strings", "7! strings"], answer: 2, explain: "Each of the 7 positions has up to 4 options, so 4 × 4 × … (7 times) = 4⁷ = 16,384." },
      ],
      simpler: `<p>All four problems are "build something one piece at a time, and stop when it's finished". The only differences are <i>which pieces you're allowed to add next</i>, and <i>when it counts as finished</i>. Get those two rules right and the template does the rest.</p>`,
      exercises: [
        {
          id: "m19-l5-e1",
          title: "Combinations of k numbers",
          prompt: `<p>Write <code>combine(n, k)</code> returning all ways to choose k numbers from 1 to n, each as an increasing list.</p><pre class="expected">combine(4, 2)  ->  [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]</pre>`,
          starter: `def combine(n, k):\n    pass\n`,
          hints: ["Helper <code>bt(start, path)</code>: when <code>len(path) == k</code>, save a copy.", "Loop <code>for i in range(start, n + 1)</code> and recurse with <code>i + 1</code>.", "Start with <code>bt(1, [])</code>."],
          solution: `def combine(n, k):\n    results = []\n    def bt(start, path):\n        if len(path) == k:\n            results.append(path[:])\n            return\n        for i in range(start, n + 1):\n            path.append(i)\n            bt(i + 1, path)\n            path.pop()\n    bt(1, [])\n    return results`,
          explain: `<p>The same template as subsets, but we only record when the path reaches length k. There are "n choose k" answers.</p>`,
          tests: `
from itertools import combinations
for n, k in [(4, 2), (3, 3), (5, 1), (1, 1), (5, 3), (3, 0)]:
    got = combine(n, k)
    want = [list(c) for c in combinations(range(1, n + 1), k)]
    assert got is not None, "combine returned None."
    assert sorted(got) == want, f"combine({n}, {k}) should be {want}, got {got}"
`,
        },
        {
          id: "m19-l5-e2",
          title: "Fix the bug: combination sum",
          prompt: `<p><code>combination_sum(candidates, target)</code> should return all combinations that add up to target, where <b>each number may be used any number of times</b>. Each combination should be in non-decreasing order. The candidates are distinct and positive. This version misses answers like [2, 2, 3]. Fix it.</p><pre class="expected">combination_sum([2, 3, 6, 7], 7)  ->  [[2, 2, 3], [7]]</pre>`,
          starter: `def combination_sum(candidates, target):\n    candidates = sorted(candidates)\n    results = []\n    def bt(start, remaining, path):\n        if remaining == 0:\n            results.append(path[:])\n            return\n        if remaining < 0:\n            return\n        for i in range(start, len(candidates)):\n            path.append(candidates[i])\n            bt(i + 1, remaining - candidates[i], path)\n            path.pop()\n    bt(0, target, [])\n    return results\n`,
          hints: ["Trace it: after choosing 2, can the next call choose 2 again?", "<code>bt(i + 1, ...)</code> moves past the current number, so it can never be reused.", "Use <code>bt(i, ...)</code>: stay on the same number to allow reuse."],
          solution: `def combination_sum(candidates, target):\n    candidates = sorted(candidates)\n    results = []\n    def bt(start, remaining, path):\n        if remaining == 0:\n            results.append(path[:])\n            return\n        if remaining < 0:\n            return\n        for i in range(start, len(candidates)):\n            path.append(candidates[i])\n            bt(i, remaining - candidates[i], path)\n            path.pop()\n    bt(0, target, [])\n    return results`,
          explain: `<p><code>i + 1</code> means "each item at most once", and <code>i</code> means "this item can be reused". Never going back to <i>earlier</i> items is what stops [3, 2, 2] from appearing as a separate answer to [2, 2, 3].</p>`,
          tests: `
def ref(c, t):
    c = sorted(c); out = []
    def bt(s, r, p):
        if r == 0: out.append(p[:]); return
        if r < 0: return
        for i in range(s, len(c)):
            p.append(c[i]); bt(i, r - c[i], p); p.pop()
    bt(0, t, []); return sorted(out)
for c, t in [([2, 3, 6, 7], 7), ([2, 3, 5], 8), ([2], 1), ([1], 3), ([3, 4, 5], 0), ([5, 10], 15)]:
    got = combination_sum(list(c), t)
    assert sorted(got) == ref(c, t), f"combination_sum({c}, {t}) should be {ref(c, t)}, got {sorted(got)}"
`,
        },
        {
          id: "m19-l5-e3",
          title: "Generate parentheses",
          prompt: `<p>Write <code>generate_parentheses(n)</code> returning every valid string of n pairs of brackets. Any order is fine.</p><pre class="expected">generate_parentheses(3)  ->  ['((()))', '(()())', '(())()', '()(())', '()()()']</pre>`,
          starter: `def generate_parentheses(n):\n    pass\n`,
          hints: ["Track counts: <code>bt(path, open_count, close_count)</code>.", "Add '(' if <code>open_count &lt; n</code>. Add ')' if <code>close_count &lt; open_count</code>.", "Record when <code>len(path) == 2 * n</code>. Strings are immutable, so you can pass <code>path + '('</code> and there's nothing to pop."],
          solution: `def generate_parentheses(n):\n    out = []\n    def bt(path, open_count, close_count):\n        if len(path) == 2 * n:\n            out.append(path)\n            return\n        if open_count < n:\n            bt(path + "(", open_count + 1, close_count)\n        if close_count < open_count:\n            bt(path + ")", open_count, close_count + 1)\n    bt("", 0, 0)\n    return out`,
          explain: `<p>The two rules only ever allow moves that can still finish validly, so there are no dead ends and no need to check validity at the end. The number of answers grows like the Catalan numbers: 1, 2, 5, 14, 42, …</p>`,
          tests: `
def valid(s):
    bal = 0
    for ch in s:
        bal += 1 if ch == "(" else -1
        if bal < 0: return False
    return bal == 0
counts = {0: 1, 1: 1, 2: 2, 3: 5, 4: 14, 5: 42}
for n, cnt in counts.items():
    got = generate_parentheses(n)
    assert got is not None, "generate_parentheses returned None."
    assert len(got) == len(set(got)), f"generate_parentheses({n}) has duplicates."
    assert all(len(s) == 2 * n and valid(s) for s in got), f"generate_parentheses({n}) includes an invalid string: {got}"
    assert len(got) == cnt, f"generate_parentheses({n}) should produce {cnt} strings, got {len(got)}"
`,
        },
        {
          id: "m19-l5-e4",
          title: "Phone number letters",
          prompt: `<p>On old phones, each digit has letters: 2=abc, 3=def, 4=ghi, 5=jkl, 6=mno, 7=pqrs, 8=tuv, 9=wxyz. Write <code>letter_combinations(digits)</code> returning all possible letter strings. For an empty string, return <code>[]</code>.</p><pre class="expected">letter_combinations("23")  ->  ['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf']</pre>`,
          starter: `KEYS = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}\n\ndef letter_combinations(digits):\n    pass\n`,
          hints: ["Handle the empty input first.", "<code>bt(index, path)</code>: when <code>index == len(digits)</code>, record path.", "Otherwise loop over <code>KEYS[digits[index]]</code> and recurse with <code>index + 1</code>."],
          solution: `KEYS = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}\n\ndef letter_combinations(digits):\n    if not digits:\n        return []\n    out = []\n    def bt(index, path):\n        if index == len(digits):\n            out.append(path)\n            return\n        for ch in KEYS[digits[index]]:\n            bt(index + 1, path + ch)\n    bt(0, "")\n    return out`,
          explain: `<p>Each level of recursion handles one digit, so the depth is the number of digits. The number of answers is the product of the letter counts.</p>`,
          tests: `
from itertools import product
K = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
assert letter_combinations("") == [], "Empty input should give []."
for d in ["23", "2", "79", "234", "9"]:
    got = letter_combinations(d)
    want = sorted("".join(p) for p in product(*[K[c] for c in d]))
    assert sorted(got) == want, f"letter_combinations({d!r}) should be {want}, got {sorted(got)}"
`,
        },
      ],
      recap: [
        "Combinations: record when the length is k, and recurse with <code>i + 1</code>.",
        "Combination sum: recurse with <code>i</code> to allow reuse, and <b>prune</b> when the remaining target is below 0.",
        "Parentheses: only allow moves that keep the string valid.",
        "Phone letters: one recursion level per digit.",
      ],
    },

    // ───────────────────────────── L6 CONSTRAINT BACKTRACKING ─────────────────────────────
    {
      id: "m19-l6",
      title: "Constraint puzzles: N-queens, word search, sudoku rules",
      minutes: 25,
      intro: "Backtracking with rules: only make a choice if it doesn't break the constraints.",
      body: [
        { t: "text", html: `<p>Many puzzles are "fill in choices so that no rule is broken". The pattern: <b>check the constraint before choosing</b>, and give up on a branch the moment a rule breaks. Quick constraint checks, usually with sets, are what make these solvable.</p>
<p><b>How to recognise it:</b> a grid or a board, placements with rules ("no two can attack", "each digit once per row"), or paths through a grid that can't reuse cells.</p>` },
        { t: "text", html: `<h3>N-queens</h3><p>Place n queens on an n×n board so that none attack each other: no two share a row, a column or a diagonal. Place one queen per row. For each column in that row, check if it's safe.</p><p>The diagonal trick: squares on the same <b>↘ diagonal</b> share the value <code>row - col</code>, and squares on the same <b>↙ diagonal</b> share <code>row + col</code>. Keep three sets, and each check becomes O(1).</p>` },
        { t: "predict", code: `r, c = 2, 1\nprint(r - c, r + c)\nfor (a, b) in [(0, 3), (3, 2), (0, 0)]:\n    print((a, b), a - b == r - c or a + b == r + c)`, answer: "1 3\n(0, 3) True\n(3, 2) True\n(0, 0) False", explain: "(0, 3): 0 + 3 = 3 matches r + c, so it's on the same ↙ diagonal. (3, 2): 3 - 2 = 1 matches r - c, so it's on the same ↘ diagonal. (0, 0): 0 and 0 match neither, so it's safe." },
        { t: "code", code: `# TEMPLATE: constraint backtracking with sets\ndef solve(row):\n    if row == n:\n        return 1                       # all rows filled: one solution\n    count = 0\n    for col in range(n):\n        if col in cols or row - col in diag or row + col in anti:\n            continue                   # breaks a rule, so skip\n        cols.add(col); diag.add(row - col); anti.add(row + col)      # choose\n        count += solve(row + 1)                                      # explore\n        cols.remove(col); diag.remove(row - col); anti.remove(row + col)  # un-choose\n    return count` },
        { t: "table", head: ["Row", "Try col", "Safe?", "Result"], rows: [
          ["0", "0", "yes", "place (0,0)"],
          ["1", "0, 1", "no (column, diagonal)", ""],
          ["1", "2", "yes", "place (1,2)"],
          ["2", "0..3", "all attacked", "dead end, so backtrack: remove (1,2)"],
          ["1", "3", "yes", "place (1,3)"],
          ["2", "1", "yes", "place (2,1)"],
          ["3", "0..3", "all attacked", "dead end, so backtrack…"],
          ["…", "", "", "eventually: (0,1) (1,3) (2,0) (3,2) works!"],
        ], caption: "Part of the search for 4 queens. Dead ends get abandoned early."},
        { t: "analogy", html: `It's like seating guests at a wedding where some people can't sit near each other. You seat one table at a time. The moment a seating breaks a rule, you don't finish the rest of the room. You undo the last guest and try another seat.` },
        { t: "text", html: `<h3>Word search in a grid</h3><p>Can a word be traced through neighbouring cells (up, down, left, right) without reusing a cell? Start a DFS from every cell that matches the first letter. Mark a cell as used while it's on the path, and <b>unmark it when you backtrack</b>.</p>` },
        { t: "predict", code: `grid = [["a", "b"], ["c", "d"]]\ndef neighbours(r, c):\n    out = []\n    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < 2 and 0 <= nc < 2:\n            out.append(grid[nr][nc])\n    return out\nprint(neighbours(0, 0))\nprint(neighbours(1, 1))`, answer: "['c', 'b']\n['b', 'c']", explain: "From (0,0): down is 'c', up is off the grid, right is 'b', left is off the grid. From (1,1): down is off, up is 'b', right is off, left is 'c'. The bounds check stops us from falling off the grid." },
        { t: "text", html: `<h3>Sudoku rules</h3><p>Before you can <i>solve</i> sudoku with backtracking, you need a fast <b>validity check</b>. Each row, each column and each 3×3 box must have no repeated digit ('.' means empty). The box index of cell (r, c) is <code>(r // 3) * 3 + c // 3</code>.</p>` },
        { t: "parsons", q: "Order the lines to check that one sudoku row has no repeated digit ('.' = empty).", lines: [
          "def row_ok(row):",
          "    seen = set()",
          "    for ch in row:",
          "        if ch == '.':",
          "            continue",
          "        if ch in seen:",
          "            return False",
          "        seen.add(ch)",
          "    return True",
          "print(row_ok(list('53..7....')), row_ok(list('5.5......')))",
        ], output: "True False", explain: "Skip the empty cells, return False the moment a digit repeats, and return True if we get through the whole row. The same idea, applied with sets per column and per box, checks the whole board." },
        { t: "quiz", label: "Which pattern?", q: "Fill a 9×9 sudoku so that every row, column and box has the digits 1 to 9. Which approach?", options: ["Greedy: always put the smallest digit", "Constraint backtracking: try digits in an empty cell, check the rules, undo on a dead end", "Sorting", "Binary search"], answer: 1, explain: "Place, check, explore, undo. Constraint checks with sets prune almost all of the impossible boards immediately." },
        { t: "quiz", label: "Complexity check", q: "Why does N-queens use sets for columns and diagonals instead of scanning the board?", options: ["Sets use less memory", "Checking 'is this square attacked?' becomes O(1) instead of O(n)", "Sets keep things sorted", "It's required by Python"], answer: 1, explain: "The safety check runs a huge number of times. Making it O(1) speeds up the whole search dramatically." },
      ],
      simpler: `<p>It's like a sudoku on paper with a pencil: write a number in, see if it breaks a rule. If it does, rub it out and try the next number. If you get completely stuck, rub out the previous number too. The rubber is the "un-choose" step.</p>`,
      exercises: [
        {
          id: "m19-l6-e1",
          title: "Valid sudoku board?",
          prompt: `<p>Write <code>is_valid_sudoku(board)</code>. <code>board</code> is 9 lists of 9 strings: digits '1' to '9', or '.' for empty. Return True if no digit repeats in any row, column or 3×3 box. The board doesn't need to be solvable, just rule-abiding.</p>`,
          starter: `def is_valid_sudoku(board):\n    pass\n`,
          hints: ["Make 9 sets for rows, 9 for columns and 9 for boxes: <code>[set() for _ in range(9)]</code>.", "For each cell with a digit, compute <code>box = (r // 3) * 3 + c // 3</code>.", "If the digit is already in rows[r], cols[c] or boxes[box], return False. Otherwise add it to all three."],
          solution: `def is_valid_sudoku(board):\n    rows = [set() for _ in range(9)]\n    cols = [set() for _ in range(9)]\n    boxes = [set() for _ in range(9)]\n    for r in range(9):\n        for c in range(9):\n            d = board[r][c]\n            if d == ".":\n                continue\n            b = (r // 3) * 3 + c // 3\n            if d in rows[r] or d in cols[c] or d in boxes[b]:\n                return False\n            rows[r].add(d)\n            cols[c].add(d)\n            boxes[b].add(d)\n    return True`,
          explain: `<p>One pass over the 81 cells, with O(1) set checks. The box formula groups rows 0-2, 3-5 and 6-8 and columns the same way, giving box numbers 0 to 8.</p>`,
          tests: `
good = ["53..7....","6..195...",".98....6.","8...6...3","4..8.3..1","7...2...6",".6....28.","...419..5","....8..79"]
B = lambda rows: [list(r) for r in rows]
assert is_valid_sudoku(B(good)) is True, "The classic valid board should return True."
bad_row = list(good); bad_row[0] = "53..75..."
assert is_valid_sudoku(B(bad_row)) is False, "Row 0 has two 5s, so it should be False."
bad_col = list(good); bad_col[8] = "5...8..79"
assert is_valid_sudoku(B(bad_col)) is False, "Column 0 has two 5s, so it should be False."
bad_box = list(good); bad_box[1] = "6.3195..."
assert is_valid_sudoku(B(bad_box)) is False, "The top-left box has two 3s, so it should be False."
assert is_valid_sudoku(B(["........."] * 9)) is True, "An empty board is valid."
`,
        },
        {
          id: "m19-l6-e2",
          title: "Word search",
          prompt: `<p>Write <code>exist(board, word)</code>: can <code>word</code> be formed by moving up, down, left or right through the grid, without using any cell twice?</p><pre class="expected">board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]\nexist(board, "ABCCED") -> True\nexist(board, "SEE")    -> True\nexist(board, "ABCB")   -> False</pre>`,
          starter: `def exist(board, word):\n    pass\n`,
          hints: ["Write <code>dfs(r, c, i)</code>: can we match word[i:] starting at cell (r, c)?", "Fail if (r, c) is out of bounds, or board[r][c] != word[i]. Succeed when i == len(word) - 1 and the letter matches.", "Mark the cell, for example <code>board[r][c] = '#'</code>, explore the 4 neighbours with i + 1, then put the letter back."],
          solution: `def exist(board, word):\n    rows, cols = len(board), len(board[0])\n    def dfs(r, c, i):\n        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[i]:\n            return False\n        if i == len(word) - 1:\n            return True\n        saved = board[r][c]\n        board[r][c] = "#"\n        found = (dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or\n                 dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1))\n        board[r][c] = saved\n        return found\n    for r in range(rows):\n        for c in range(cols):\n            if dfs(r, c, 0):\n                return True\n    return False`,
          explain: `<p>Writing '#' into the cell marks it as used, and restoring it is the un-choose step, so other paths can use that cell later. The <code>or</code> chain stops as soon as one direction works.</p>`,
          tests: `
import copy
base = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]
for w, want in [("ABCCED", True), ("SEE", True), ("ABCB", False), ("A", True), ("Z", False), ("ASADFBCCEESE", True), ("ABCESEEEFS", False)]:
    b = copy.deepcopy(base)
    got = exist(b, w)
    assert got == want, f"exist(board, {w!r}) should be {want}, got {got}"
    assert b == base, "Your function should restore the board after searching (un-choose)."
assert exist([["a"]], "aa") is False, "One cell can't be used twice."
`,
        },
        {
          id: "m19-l6-e3",
          title: "Count N-queens solutions",
          prompt: `<p>Write <code>count_queens(n)</code> returning how many ways n queens can be placed on an n×n board with none attacking another.</p><pre class="expected">count_queens(4) -> 2\ncount_queens(8) -> 92</pre>`,
          starter: `def count_queens(n):\n    pass\n`,
          hints: ["One queen per row. Recurse <code>place(row)</code>, and return 1 when <code>row == n</code>.", "Keep three sets: <code>cols</code>, <code>diag</code> (row - col) and <code>anti</code> (row + col).", "Skip unsafe columns. Otherwise add to the sets, add up <code>place(row + 1)</code>, then remove from the sets."],
          solution: `def count_queens(n):\n    cols, diag, anti = set(), set(), set()\n    def place(row):\n        if row == n:\n            return 1\n        count = 0\n        for col in range(n):\n            if col in cols or row - col in diag or row + col in anti:\n                continue\n            cols.add(col); diag.add(row - col); anti.add(row + col)\n            count += place(row + 1)\n            cols.remove(col); diag.remove(row - col); anti.remove(row + col)\n        return count\n    return place(0)`,
          explain: `<p>Placing row by row guarantees one queen per row. The sets check columns and both diagonals in O(1). Abandoning unsafe columns early prunes the search from n<sup>n</sup> boards down to a tiny fraction.</p>`,
          tests: `
known = {1: 1, 2: 0, 3: 0, 4: 2, 5: 10, 6: 4, 7: 40, 8: 92}
for n, want in known.items():
    got = count_queens(n)
    assert got == want, f"count_queens({n}) should be {want}, got {got}"
`,
        },
        {
          id: "m19-l6-e4",
          title: "Make it fast: N-queens with pruning",
          prompt: `<p>This <code>queens_slow(n)</code> tries <b>every</b> permutation of columns and checks the diagonals at the end. It's correct, but it's brute force: for n = 9 that's 362,880 full boards.</p><p>Rewrite it with backtracking and pruning (check safety <i>while</i> placing), so <code>queens_slow(9)</code> returns 352 in under 0.15 s. Keep the function name.</p>`,
          starter: `from itertools import permutations\n\ndef queens_slow(n):\n    count = 0\n    for cols in permutations(range(n)):\n        ok = True\n        for r1 in range(n):\n            for r2 in range(r1 + 1, n):\n                if abs(cols[r1] - cols[r2]) == r2 - r1:\n                    ok = False\n        if ok:\n            count += 1\n    return count\n`,
          hints: ["Brute force wastes time finishing boards that were already broken by row 2.", "Use the constraint backtracking template from this lesson with the three sets.", "Return the count from a recursive <code>place(row)</code>."],
          solution: `def queens_slow(n):\n    cols, diag, anti = set(), set(), set()\n    def place(row):\n        if row == n:\n            return 1\n        total = 0\n        for c in range(n):\n            if c in cols or row - c in diag or row + c in anti:\n                continue\n            cols.add(c); diag.add(row - c); anti.add(row + c)\n            total += place(row + 1)\n            cols.remove(c); diag.remove(row - c); anti.remove(row + c)\n        return total\n    return place(0)`,
          explain: `<p>Brute force checks n! complete boards, each in O(n²). Backtracking stops as soon as a partial board breaks a rule, so most branches die after 2 or 3 rows. That's the power of pruning: same answer, a fraction of the work.</p>`,
          tests: `
import time
for n, want in [(4, 2), (5, 10), (6, 4)]:
    assert queens_slow(n) == want, f"queens_slow({n}) should be {want}, got {queens_slow(n)}"
t = time.perf_counter()
got = queens_slow(9)
dt = time.perf_counter() - t
assert got == 352, f"queens_slow(9) should be 352, got {got}"
assert dt < 0.15, f"Correct, but took {dt:.2f}s. Prune with backtracking so it runs under 0.15s."
`,
        },
      ],
      recap: [
        "Constraint backtracking: <b>check the rules before choosing</b>, and abandon a branch the moment one breaks.",
        "Keep the constraints in sets for O(1) checks. For diagonals, use <code>row - col</code> and <code>row + col</code>.",
        "Grid DFS: check bounds, mark the cell as visited, explore 4 directions, then unmark it.",
        "Sudoku box index: <code>(r // 3) * 3 + c // 3</code>.",
      ],
    },
  ],
});

// ── ENRICHMENT (depth pass: added explanations; exercises unchanged) ──
(function () {
  const E = {"m19-l1": {"fun": "Your phone's notification system, hospital emergency triage and Uber matching the nearest driver all use priority queues, which are heaps underneath: they always serve the most urgent item first.", "mistake": "Expecting <code>heapq</code> to be a max-heap. It's always a <b>min</b>-heap: <code>heappop</code> gives the smallest. For the largest, push negatives (<code>heappush(h, -x)</code>) and flip the sign when you pop."}, "m19-l2": {"why": "<p>The trick in all heap patterns is to keep the heap <b>small</b>. To find the k largest numbers out of a million, you only keep k numbers in a min-heap: whenever it grows past k, pop the smallest. Each push or pop costs O(log k), so the total is O(n log k), much faster than sorting everything when k is small.</p>", "fun": "Spotify's \"top 10 songs this week\", Twitter trending topics and leaderboards in games are all \"top k\" problems solved with a small heap.", "mistake": "Pushing tuples with values that can't be compared. If two items have the same priority, Python compares the second element, and comparing two ListNodes crashes. Add a tie-breaker: <code>heappush(h, (val, i, node))</code>."}, "m19-l3": {"why": "<p>Every recursive function needs two things. A <b>base case</b>: a version of the problem so small you just know the answer (an empty list has sum 0). And a <b>recursive case</b>: a way to shrink the problem a little and trust the function to solve the smaller version. \"Trust\" is the key word: don't try to follow every call in your head, just check that each call moves closer to the base case.</p>", "fun": "Folders inside folders on your laptop are a recursive structure: to find a file, you search a folder, and inside it you search each sub-folder the same way. The \"zoom forever\" Mandelbrot pictures are drawn with recursion too.", "mistake": "Forgetting the base case or never reaching it: <pre class=\"code\">def count_down(n):\n    print(n)\n    count_down(n - 1)   # never stops</pre><p>This crashes with RecursionError. Add <code>if n == 0: return</code> at the top.</p>", "simpler": "<p>Recursion is like Russian nesting dolls. To count the dolls, open one and ask \"how many dolls are inside this smaller doll?\" Keep going until you reach the tiny doll that doesn't open: that's the base case. Then add 1 on the way back out.</p>"}, "m19-l4": {"why": "<h3>Why backtracking works</h3><p>Backtracking explores a <b>decision tree</b>. At each step you make one choice (include this number or not; put this letter next), explore everything that follows from it, and then <b>undo</b> the choice so you can try the next one. The three-line heart of it is always: <code>path.append(x)</code> (choose), <code>backtrack(...)</code> (explore), <code>path.pop()</code> (un-choose).</p><p>Walk through subsets of [1, 2]: start with []. Choose 1 → [1]; choose 2 → [1, 2] (record it); undo 2 → [1]; undo 1 → []. Choose 2 → [2]; undo → []. Recorded: [], [1], [1, 2], [2]. Every path through the tree is visited exactly once.</p><p>The number of answers is often huge (2<sup>n</sup> subsets, n! permutations), so backtracking is the right tool when the problem literally asks for <b>all</b> combinations, arrangements or ways.</p>", "fun": "Puzzle solvers for Sudoku, crosswords and escape-room apps use backtracking, and so does the GPS when it explores possible routes before settling on one.", "mistake": "Saving the path itself instead of a copy: <code>result.append(path)</code>. Since you keep changing <code>path</code>, every saved answer ends up as the same (empty) list. Save a snapshot: <code>result.append(path[:])</code>.", "simpler": "<p>Imagine choosing outfits. Pick a top, then try each skirt with it. When you've tried them all, take the top off (undo) and try the next top. Backtracking is just \"try, look, undo, try the next one\" until every combination has been tried once.</p>"}, "m19-l5": {"why": "<h3>Pruning: stop early when a path can't work</h3><p>Combinations, combination sum and generating parentheses all use the same choose-explore-undo template, with one superpower added: <b>pruning</b>. If a path already breaks a rule, don't explore it further. In combination sum, if the running total is bigger than the target, return immediately: adding more positive numbers can only make it bigger. In generate parentheses, never add a <code>)</code> unless there's an unmatched <code>(</code>.</p><p>To avoid duplicates like [2, 3] and [3, 2], pass a <code>start</code> index and only pick numbers from <code>start</code> onwards. That forces every combination to be built in increasing order, so each one appears exactly once.</p><p>Walk-through for combine(4, 2): start at 1 → [1,2], [1,3], [1,4]; then start at 2 → [2,3], [2,4]; then [3,4]. Six combinations, no repeats, because each path only looks forward.</p>", "fun": "Password-strength tools estimate how many combinations an attacker must try, and phone keypads (T9 \"texting\") generated letter combinations exactly like the phone-letters exercise.", "mistake": "Starting every loop from 0 in combinations: <code>for i in range(len(nums))</code> gives both [2, 3] and [3, 2]. Use <code>for i in range(start, len(nums))</code> and recurse with <code>i + 1</code> (or <code>i</code> if a number can be reused).", "simpler": "<p>Think of building a team of 2 from 4 friends. Always pick friends in order of their seat number: once you've picked seat 2, you only look at seats after it. That way you never count the same team twice, and you skip any team you already know won't work.</p>"}, "m19-l6": {"why": "<p>Constraint puzzles add a <b>validity check</b> before each choice. In N-queens you only place a queen if no other queen shares its column or diagonal. Keeping sets of used columns and diagonals makes each check O(1), which prunes enormous parts of the search tree.</p>", "fun": "Timetable generators for schools, airline crew scheduling and Sudoku apps are constraint solvers: they try values, check the rules, and backtrack when a rule breaks.", "mistake": "Forgetting to un-mark a cell in word search. If you set <code>board[r][c] = \"#\"</code> to avoid reusing it, you must restore the letter after exploring, or later searches will fail on cells that should be free.", "simpler": "<p>It's like seating guests at a wedding where some people can't sit together. Seat one guest, check the rules, then seat the next. If someone has nowhere valid to sit, go back and move the previous guest. Checking the rules early saves you from trying hopeless seating plans.</p>"}};
  const X = {"m19-l1-e2": "<p><b>Line by line:</b></p><ol><li>Give back (return) <code>heapq.nlargest(k, counts, key=counts.get)</code>.</li></ol>", "m19-l1-e3": "<p><b>Line by line:</b></p><ol><li>Give back (return) <code>heapq.nsmallest(k, points, key=lambda p: p[0] * p[0] + p[1] * p[1])</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li></ol>", "m19-l1-e4": "<p><b>Line by line:</b></p><ol><li>Import <code>heapq</code> so you can use it.</li><li>Make a variable called <b>heap</b> and set it to <code>list(nums)</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Call the method <code>.heapify()</code> on <code>heapq</code> with <code>heap</code>.</li><li>Give back (return) <code>[heapq.heappop(heap) for _ in range(k)]</code>.</li></ol>", "m19-l2-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>heap</b> and set it to <code>[(lst[0], i, 0) for i, lst in enumerate(lists) if lst]</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Call the method <code>.heapify()</code> on <code>heapq</code> with <code>heap</code>.</li><li>Start a loop where <code>_</code> goes through the numbers from 0 up to (but not including) <code>k</code>. End with <code>:</code>.</li><li>Set <b>val</b> and <b>i</b> and <b>j</b> at the same time to <code>heapq.heappop(heap)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>j + 1 &lt; len(lists[i])</code>. End with <code>:</code>.</li><li>Call the method <code>.heappush()</code> on <code>heapq</code> with <code>heap, (lists[i][j + 1], i, j + 1)</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>val</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m19-l2-e2": "<p><b>Line by line:</b></p><ol><li>Loop over <code>tasks</code> with <code>enumerate</code>, so you get the position and the item each time (<code>index, (name, priority)</code>).</li><li>Call the method <code>.heappush()</code> on <code>heapq</code> with <code>heap, (priority, index, name)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Set <b>priority</b> and <b>index</b> and <b>name</b> at the same time to <code>heapq.heappop(heap)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li></ol>", "m19-l2-e3": "<p><b>Line by line:</b></p><ol><li>Import <code>heapq</code> so you can use it.</li><li>Set <b>low</b> and <b>high</b> at the same time to <code>[], []</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Call the method <code>.heappush()</code> on <code>heapq</code> with <code>low, -x</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Call the method <code>.heappush()</code> on <code>heapq</code> with <code>high, -heapq.heappop(low)</code>.</li><li>Check if <code>len(high) &gt; len(low)</code>. End with <code>:</code>.</li><li>Call the method <code>.heappush()</code> on <code>heapq</code> with <code>low, -heapq.heappop(high)</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>len(low) &gt; len(high)</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>-low[0]</code> to the end of the list <b>result</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Add <code>(-low[0] + high[0]) / 2</code> to the end of the list <b>result</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m19-l3-e1": "<p><b>Line by line:</b></p><ol><li>Check if <code>len(s) &lt;= 1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>s</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>reverse_str(s[1:]) + s[0]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m19-l3-e3": "<p><b>Line by line:</b></p><ol><li>Check if <code>n == 0</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>1 % m</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>half</b> and set it to <code>power_mod(x, n // 2, m)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>result</b> and set it to <code>half * half % m</code>.</li><li>Check if <code>n % 2 == 1</code>. End with <code>:</code>.</li><li>Update <b>result</b> to <code>result * x % m</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m19-l3-e4": "<p><b>Line by line:</b></p><ol><li>Check if <code>len(nums) == 1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>nums[0]</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>mid</b> and set it to <code>len(nums) // 2</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>left</b> and set it to <code>max_of(nums[:mid])</code>.</li><li>Make a variable called <b>right</b> and set it to <code>max_of(nums[mid:])</code>.</li><li>Check if <code>left &gt; right</code>. End with <code>:</code>.</li><li>Give back (return) <code>left</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>right</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m19-l4-e1": "<p><b>Line by line:</b></p><ol><li>Start a function called <b>bt</b> that takes <code>start</code>, <code>path</code>. The line ends with a colon <code>:</code>.</li><li>Add <code>path[:]</code> to the end of the list <b>results</b>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a loop where <code>i</code> goes through the numbers from <code>start</code> up to (but not including) <code>len(nums)</code>. End with <code>:</code>.</li><li>Add <code>nums[i]</code> to the end of the list <b>path</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Call <code>bt()</code> with <code>i + 1, path</code>.</li><li>Remove the last item from <b>path</b>.</li><li>Call <code>bt()</code> with <code>0, []</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m19-l4-e2": "<p><b>Line by line:</b></p><ol><li>Add <code>path[:]</code> to the end of the list <b>out</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m19-l5-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>results</b> and set it to an empty list. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a function called <b>bt</b> that takes <code>start</code>, <code>path</code>. The line ends with a colon <code>:</code>.</li><li>Check if <code>len(path) == k</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Add <code>path[:]</code> to the end of the list <b>results</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Stop the function here with <code>return</code>.</li><li>Start a loop where <code>i</code> goes through the numbers from <code>start</code> up to (but not including) <code>n + 1</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>i</code> to the end of the list <b>path</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Call <code>bt()</code> with <code>i + 1, path</code>.</li><li>Remove the last item from <b>path</b>.</li><li>Call <code>bt()</code> with <code>1, []</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Give back (return) <code>results</code>.</li></ol>", "m19-l5-e2": "<p><b>Line by line:</b></p><ol><li>Call <code>bt()</code> with <code>i, remaining - candidates[i], path</code>.</li></ol>", "m19-l5-e4": "<p><b>Line by line:</b></p><ol><li>Check if <code>not digits</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>[]</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>out</b> and set it to an empty list. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Start a function called <b>bt</b> that takes <code>index</code>, <code>path</code>. The line ends with a colon <code>:</code>.</li><li>Check if <code>index == len(digits)</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Add <code>path</code> to the end of the list <b>out</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Stop the function here with <code>return</code>.</li><li>Loop over each item in <code>KEYS[digits[index]]</code>, calling it <code>ch</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Call <code>bt()</code> with <code>index + 1, path + ch</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Call <code>bt()</code> with <code>0, &quot;&quot;</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Give back (return) <code>out</code>.</li></ol>", "m19-l6-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>rows</b> and set it to <code>[set() for _ in range(9)]</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>cols</b> and set it to <code>[set() for _ in range(9)]</code>.</li><li>Make a variable called <b>boxes</b> and set it to <code>[set() for _ in range(9)]</code>.</li><li>Start a loop where <code>r</code> goes through the numbers from 0 up to (but not including) <code>9</code>. End with <code>:</code>.</li><li>Start a loop where <code>c</code> goes through the numbers from 0 up to (but not including) <code>9</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Make a variable called <b>d</b> and set it to <code>board[r][c]</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>d == &quot;.&quot;</code>. End with <code>:</code>.</li><li>Skip to the next round of the loop with <code>continue</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>b</b> and set it to <code>(r // 3) * 3 + c // 3</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Check if <code>d in rows[r] or d in cols[c] or d in boxes[b]</code>. End with <code>:</code>.</li><li>Give back (return) <code>False</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Add <code>d</code> to the set <b>rows[r]</b>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>d</code> to the set <b>cols[c]</b>.</li><li>Add <code>d</code> to the set <b>boxes[b]</b>.</li></ol>", "m19-l6-e2": "<p><b>Line by line:</b></p><ol><li>Set <b>rows</b> and <b>cols</b> at the same time to <code>len(board), len(board[0])</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a function called <b>dfs</b> that takes <code>r</code>, <code>c</code>, <code>i</code>. The line ends with a colon <code>:</code>.</li><li>Check if <code>r &lt; 0 or r &gt;= rows or c &lt; 0 or c &gt;= cols or board[r][c] != word[i]</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>False</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>i == len(word) - 1</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Give back (return) <code>True</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>saved</b> and set it to <code>board[r][c]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Store <code>&quot;#&quot;</code> in <code>board</code> at <code>r][c</code>.</li><li>Make a variable called <b>found</b> and set it to <code>(dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or\n                 dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1))</code>.</li><li>Store <code>saved</code> in <code>board</code> at <code>r][c</code>.</li><li>Give back (return) <code>found</code>.</li><li>Start a loop where <code>r</code> goes through the numbers from 0 up to (but not including) <code>rows</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Start a loop where <code>c</code> goes through the numbers from 0 up to (but not including) <code>cols</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>dfs(r, c, 0)</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li></ol>", "m19-l6-e3": "<p><b>Line by line:</b></p><ol><li>Set <b>cols</b> and <b>diag</b> and <b>anti</b> at the same time to <code>set(), set(), set()</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a function called <b>place</b> that takes <code>row</code>. The line ends with a colon <code>:</code>.</li><li>Check if <code>row == n</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>1</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>count</b> and set it to 0. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Start a loop where <code>col</code> goes through the numbers from 0 up to (but not including) <code>n</code>. End with <code>:</code>.</li><li>Check if <code>col in cols or row - col in diag or row + col in anti</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Skip to the next round of the loop with <code>continue</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Add <code>col); diag.add(row - col); anti.add(row + col</code> to the set <b>cols</b>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>place(row + 1)</code> to <code>count</code> (use <code>+=</code>).</li><li>Remove the value <code>col); diag.remove(row - col); anti.remove(row + col</code> from <b>cols</b>.</li><li>Give back (return) <code>count</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Give back (return) <code>place(0)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>"};
  const H = {};
  const mod = COURSE.modules.find(m => m.id === "m19");
  for (const l of mod.lessons) {
    const e = E[l.id];
    if (e) {
      const b = l.body;
      if (e.why) { let i = b.findIndex(x => x.t === "code"); b.splice(i < 0 ? 1 : i + 1, 0, { t: "text", html: e.why }); }
      if (e.fun) { let i = b.findIndex(x => x.t === "analogy"); b.splice(i < 0 ? 1 : i + 1, 0, { t: "fun", html: e.fun }); }
      if (e.mistake) { let i = b.findIndex(x => x.t === "quiz"); b.splice(i < 0 ? b.length : i, 0, { t: "mistake", html: e.mistake }); }
      if (e.simpler) l.simpler += e.simpler;
    }
    for (const ex of l.exercises) {
      if (X[ex.id]) ex.explain += X[ex.id];
      if (H[ex.id]) ex.hints.push(H[ex.id]);
    }
  }
})();
