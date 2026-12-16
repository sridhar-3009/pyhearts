// Brain Gym, DSA edition: spot the pattern, reason about speed, and trace classic algorithms.
// Same schema as gym.js. Loaded after gym.js, so window.GYM already exists.
window.GYM.push(
  // ── Which pattern / data structure? ────────────────────────────────────────
  { id: "d01", level: 1, kind: "dsa",
    q: "You need to check whether a list of 1 million usernames contains any duplicates. What's the best tool?",
    options: ["Sort and compare every pair", "A set: add each name and check if it's already there", "A stack", "Binary search for each name"], answer: 1,
    explain: "A set answers \"have I seen this before?\" in about O(1). One pass through the list is O(n). Comparing every pair would be O(n<sup>2</sup>): a trillion checks." },
  { id: "d02", level: 1, kind: "dsa",
    q: "A list is <b>sorted</b>. Find two numbers that add up to a target, using no extra memory.",
    options: ["Two pointers, one at each end", "A dictionary", "Recursion", "A heap"], answer: 0,
    explain: "Because it's sorted: if the sum is too small, move the left pointer right (bigger numbers); if too big, move the right pointer left. Each step rules out a whole row of pairs. O(n) time, O(1) memory. A dictionary works too, but uses extra memory." },
  { id: "d03", level: 1, kind: "dsa",
    q: "Decide whether a string of brackets like <code>({[]})</code> is properly matched.",
    options: ["Count the brackets", "A stack", "A queue", "Sorting"], answer: 1,
    explain: "The most recently opened bracket must be closed first: last in, first out. That's exactly a stack. Counting fails for <code>([)]</code>, which has equal counts but is wrong." },
  { id: "d04", level: 1, kind: "dsa",
    q: "Numbers keep arriving one by one. At any moment you must be able to give the 3 smallest seen so far.",
    options: ["Sort the whole list each time", "A heap", "Two pointers", "A set"], answer: 1,
    explain: "A heap keeps the smallest element at the top and updates in O(log n). Keeping a max-heap of size 3 is even better: O(log 3) per number. Re-sorting every time would be O(n log n) each time." },
  { id: "d05", level: 1, kind: "dsa",
    q: "A help desk serves customers in the order they arrived. Which structure fits?",
    options: ["Stack", "Queue (collections.deque)", "Set", "Dictionary"], answer: 1,
    explain: "First come, first served = first in, first out = a queue. <code>deque.popleft()</code> is O(1); <code>list.pop(0)</code> is O(n) because everything shifts." },
  { id: "d06", level: 2, kind: "dsa",
    q: "Daily sales for a year: find the highest total over any 7 <b>consecutive</b> days.",
    options: ["Fixed-size sliding window", "Sort the sales", "Binary search", "Backtracking"], answer: 0,
    explain: "Consecutive + fixed length = fixed sliding window. Add the new day, subtract the day that falls out: each move is O(1), so the whole year is O(n) instead of re-adding 7 numbers every time." },
  { id: "d07", level: 2, kind: "dsa",
    q: "A sorted list has many repeated values. Find the <b>first</b> index where the value 42 appears, quickly.",
    options: ["Scan from the start", "Binary search, but keep going left after a match", "A stack", "Hash the values"], answer: 1,
    explain: "This is a \"lower bound\" binary search: when you find 42, remember it and keep searching the left half. O(log n). Python's <code>bisect.bisect_left</code> does exactly this." },
  { id: "d08", level: 2, kind: "dsa",
    q: "Group words that are anagrams of each other, like eat / tea / ate.",
    options: ["A dictionary keyed by the sorted letters", "Two pointers", "BFS", "A heap"], answer: 0,
    explain: "Anagrams have the same letters, so sorting the letters gives the same key: \"aet\". Put each word in <code>groups[key]</code>. That's hashing with a clever key." },
  { id: "d09", level: 2, kind: "dsa",
    q: "What's the minimum number of moves a knight needs to get from one square to another?",
    options: ["DFS", "BFS", "DP over the rows", "Greedy: always jump closer"], answer: 1,
    explain: "Every move costs the same, and we want the fewest: BFS. It explores all squares 1 move away, then 2, then 3, so the first time it reaches the target is the shortest route. Greedy can get stuck near the target." },
  { id: "d10", level: 2, kind: "dsa",
    q: "You know which pairs of students are friends. How many separate friend groups are there (friends of friends count as the same group)?",
    options: ["Sort the pairs", "DFS/BFS over a graph (or union-find)", "Sliding window", "Binary search"], answer: 1,
    explain: "Students are nodes and friendships are edges. A friend group is a connected component. Start a DFS from every unvisited student and count how many times you start." },
  { id: "d11", level: 2, kind: "dsa",
    q: "List every possible pizza you can make choosing any toppings from 5 options.",
    options: ["Backtracking (or bitmasks)", "BFS", "Binary search", "Greedy"], answer: 0,
    explain: "\"Every possible\" means generating all 2<sup>5</sup> = 32 subsets. Backtracking makes a take/skip choice for each topping, recurses, and undoes. There's no shortcut when you must list everything." },
  { id: "d12", level: 2, kind: "dsa",
    q: "You get 100,000 questions like \"what's the sum of elements from index i to j?\" on the same list.",
    options: ["Loop from i to j each time", "Prefix sums", "A stack", "Sort the list"], answer: 1,
    explain: "Precompute <code>prefix[k]</code> = sum of the first k elements once. Then each question is <code>prefix[j+1] - prefix[i]</code>: O(1). Looping every time could be 100,000 × 100,000 steps." },
  { id: "d13", level: 2, kind: "dsa",
    q: "Detect whether a linked list has a cycle, using O(1) extra memory.",
    options: ["Store visited nodes in a set", "Fast and slow pointers", "Sort the nodes", "Binary search"], answer: 1,
    explain: "The slow pointer moves 1 step, the fast one 2. If there's a loop, fast eventually laps slow and they meet. A set works too, but uses O(n) memory." },
  { id: "d14", level: 2, kind: "dsa",
    q: "Courses have prerequisites (take A before B). Find an order to take all courses.",
    options: ["Topological sort", "Binary search", "Two pointers", "A heap of course names"], answer: 0,
    explain: "Prerequisites form a directed graph. Topological sort repeatedly takes a course with no remaining prerequisites (in-degree 0). If you get stuck before the end, there's a cycle and no valid order." },
  { id: "d15", level: 3, kind: "dsa",
    q: "Packages must ship in order within D days. What's the smallest ship capacity that makes it?",
    options: ["DP over packages", "Binary search on the capacity", "Greedy: biggest package first", "Sliding window"], answer: 1,
    explain: "If capacity C works, any bigger capacity works too. That monotonic yes/no lets you binary search on C. For each guess, a simple greedy pass counts the days needed." },
  { id: "d16", level: 3, kind: "dsa",
    q: "Longest substring containing at most 2 different characters.",
    options: ["Variable-size sliding window with a counter dict", "Binary search", "Backtracking", "Heap"], answer: 0,
    explain: "Contiguous + longest + a condition = variable window. Grow the right edge; while the window has more than 2 distinct letters (tracked in a dict of counts), shrink from the left. O(n)." },
  { id: "d17", level: 3, kind: "dsa",
    q: "Find the cheapest route between two cities on a map where roads have different (positive) costs.",
    options: ["BFS", "Dijkstra's algorithm with a heap", "DFS", "Sort the roads"], answer: 1,
    explain: "BFS only gives the fewest roads, not the cheapest. With different costs, Dijkstra always expands the currently cheapest city, using a heap to find it quickly." },
  { id: "d18", level: 3, kind: "dsa",
    q: "Given daily stock prices, find the best profit from buying once and selling later.",
    options: ["Check every buy/sell pair", "One pass tracking the lowest price so far", "Sort the prices", "Binary search"], answer: 1,
    explain: "For each day, the best sale is today's price minus the cheapest earlier price. Keep the minimum as you go: O(n). Sorting destroys the order, and the order matters (buy before sell)." },
  { id: "d19", level: 3, kind: "dsa",
    q: "How many ways can a digit string like \"226\" be decoded into letters (A=1 ... Z=26)?",
    options: ["Greedy", "Dynamic programming over prefixes", "Two pointers", "Heap"], answer: 1,
    explain: "Counting ways where each step is a choice (take 1 digit or 2) and choices overlap = DP. ways(i) = ways(i-1) [if valid] + ways(i-2) [if the 2-digit number is 10-26]." },
  { id: "d20", level: 3, kind: "dsa",
    q: "Merge overlapping time ranges, like [1,3], [2,6], [8,10] into [1,6], [8,10].",
    options: ["Sort by start, then sweep and merge", "Binary search", "A stack of characters", "DP"], answer: 0,
    explain: "After sorting by start, an interval overlaps the previous one only if it starts before the previous ends. One sweep extends or starts a new range. O(n log n) for the sort." },

  // ── Complexity ─────────────────────────────────────────────────────────────
  { id: "d21", level: 1, kind: "complexity",
    q: "A function loops once over a list of n items, doing a little work for each. Its time complexity is…",
    options: ["O(1)", "O(n)", "O(n<sup>2</sup>)", "O(log n)"], answer: 1,
    explain: "Work grows in a straight line with n: double the list, double the time. That's O(n)." },
  { id: "d22", level: 1, kind: "complexity",
    q: "A function compares every item with every other item using two nested loops over the same list. Complexity?",
    options: ["O(n)", "O(2n)", "O(n<sup>2</sup>)", "O(n log n)"], answer: 2,
    explain: "For each of n items, the inner loop runs about n times: n × n. Doubling the list makes it 4 times slower." },
  { id: "d23", level: 1, kind: "complexity",
    q: "Roughly how many steps does binary search need on a sorted list of 1,000,000 items?",
    options: ["About 20", "About 1,000", "About 500,000", "About 1,000,000"], answer: 0,
    explain: "Each step halves the list. 2<sup>20</sup> is about a million, so about 20 halvings get you down to one item. That's the power of O(log n)." },
  { id: "d24", level: 2, kind: "complexity",
    q: "What's the typical cost of <code>x in my_list</code> versus <code>x in my_set</code>?",
    options: ["Both O(1)", "List O(n), set O(1)", "List O(1), set O(n)", "Both O(n)"], answer: 1,
    explain: "A list is checked item by item. A set uses hashing to jump straight to where x would be. Inside a loop, this one change can turn O(n<sup>2</sup>) into O(n)." },
  { id: "d25", level: 2, kind: "complexity",
    q: "You sort a list and then loop over it once. Overall complexity?",
    options: ["O(n)", "O(n log n)", "O(n<sup>2</sup>)", "O(n + log n)"], answer: 1,
    explain: "Sorting is O(n log n) and the loop is O(n). Add them and keep the biggest: O(n log n)." },
  { id: "d26", level: 2, kind: "complexity",
    q: "<code>while n &gt; 1: n = n // 2</code> runs how many times, in terms of n?",
    options: ["O(n)", "O(n / 2)", "O(log n)", "O(1)"], answer: 2,
    explain: "Halving repeatedly reaches 1 after about log<sub>2</sub>(n) steps. Anything that halves the problem each step is logarithmic." },
  { id: "d27", level: 2, kind: "complexity",
    q: "n can be up to 100,000. Which of these will be too slow (more than a few seconds)?",
    options: ["O(n)", "O(n log n)", "O(n<sup>2</sup>)", "O(log n)"], answer: 2,
    explain: "100,000<sup>2</sup> = 10 billion steps. Python does roughly 10-50 million simple steps per second, so that's minutes. O(n log n) is under 2 million steps: instant." },
  { id: "d28", level: 3, kind: "complexity",
    q: "Counting grid paths with a memo (each cell computed once) on an R × C grid costs…",
    options: ["O(R + C)", "O(R × C)", "O(2<sup>R+C</sup>)", "O((R × C)<sup>2</sup>)"], answer: 1,
    explain: "There are R × C states, and each takes constant work once it's memoised. Without the memo, the same cells are recomputed exponentially many times." },
  { id: "d29", level: 3, kind: "complexity",
    q: "<code>def f(n): return 1 if n == 0 else f(n - 1) + f(n - 1)</code>. How does the running time grow?",
    options: ["O(n)", "O(n<sup>2</sup>)", "O(2<sup>n</sup>)", "O(log n)"], answer: 2,
    explain: "Each call makes two calls of size n-1, so the number of calls doubles at every level: 1, 2, 4, 8... 2<sup>n</sup>. (Storing f(n-1) in a variable and using it twice would make it O(n).)" },
  { id: "d30", level: 3, kind: "complexity",
    q: "Finding the k largest of n numbers with a min-heap that never grows beyond size k costs…",
    options: ["O(n log n)", "O(n log k)", "O(k log n)", "O(n × k)"], answer: 1,
    explain: "Each of the n numbers is pushed (and maybe popped) on a heap of size at most k, which costs O(log k). Total O(n log k), better than sorting everything when k is small." },

  // ── Trace the algorithm ────────────────────────────────────────────────────
  { id: "d31", level: 1, kind: "dsa",
    q: "Two pointers on a sorted list, looking for a pair that sums to 9. What does this print?",
    code: `nums = [1, 2, 4, 7, 11]
l, r = 0, len(nums) - 1
while l < r:
    s = nums[l] + nums[r]
    if s == 9:
        break
    if s < 9:
        l += 1
    else:
        r -= 1
print(l, r)`, output: "1 3",
    explain: "1 + 11 = 12 is too big, so r moves to 7. 1 + 7 = 8 is too small, so l moves to 2. 2 + 7 = 9: found at indexes 1 and 3." },
  { id: "d32", level: 1, kind: "dsa",
    q: "A stack where # means \"backspace\". What's left?",
    code: `stack = []
for ch in "ab#c##d":
    if ch == "#":
        stack.pop()
    else:
        stack.append(ch)
print("".join(stack))`, output: "d",
    explain: "a, b → [a, b]. # removes b. c → [a, c]. # removes c, # removes a. d → [d]." },
  { id: "d33", level: 2, kind: "dsa",
    q: "A fixed sliding window of size 3. What's the best window sum?",
    code: `nums = [2, 1, 5, 1, 3, 2]
k = 3
window = sum(nums[:k])
best = window
for i in range(k, len(nums)):
    window += nums[i] - nums[i - k]
    best = max(best, window)
print(best)`, output: "9",
    explain: "Windows: 2+1+5 = 8, then +1-2 = 7, then +3-1 = 9 (that's 5+1+3), then +2-5 = 6. The best is 9." },
  { id: "d34", level: 2, kind: "dsa",
    q: "Binary search for 11. Which index is found, and after how many steps?",
    code: `nums = [1, 3, 5, 7, 9, 11, 13]
target = 11
lo, hi = 0, len(nums) - 1
steps = 0
while lo <= hi:
    steps += 1
    mid = (lo + hi) // 2
    if nums[mid] == target:
        break
    if nums[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1
print(mid, steps)`, output: "5 2",
    explain: "Step 1: mid = 3, value 7 < 11, so lo = 4. Step 2: mid = (4 + 6) // 2 = 5, value 11. Found in 2 steps." },
  { id: "d35", level: 2, kind: "dsa",
    q: "A heap always pops the smallest. What's printed?",
    code: `import heapq
h = [5, 3, 8, 1]
heapq.heapify(h)
heapq.heappush(h, 2)
out = []
while h:
    out.append(heapq.heappop(h))
print(out[:3], len(out))`, output: "[1, 2, 3] 5",
    explain: "Popping a heap until it's empty gives the values in sorted order: 1, 2, 3, 5, 8. The first three are [1, 2, 3], and there were 5 values in total." },
  { id: "d36", level: 2, kind: "dsa",
    q: "Prefix sums. What does the subtraction give?",
    code: `nums = [3, 1, 4, 1, 5]
prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
print(prefix[4] - prefix[1])`, output: "6",
    explain: "prefix = [0, 3, 4, 8, 9, 14]. prefix[4] - prefix[1] = 9 - 3 = 6, which is nums[1] + nums[2] + nums[3] = 1 + 4 + 1. Any range sum is one subtraction." },
  { id: "d37", level: 2, kind: "dsa",
    q: "BFS on a small grid (# is a wall). How many steps from the top-left to the bottom-right?",
    code: `from collections import deque
grid = ["..#",
        "...",
        "#.."]
start, goal = (0, 0), (2, 2)
dist = {start: 0}
q = deque([start])
while q:
    r, c = q.popleft()
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < 3 and 0 <= nc < 3 and grid[nr][nc] == "." and (nr, nc) not in dist:
            dist[(nr, nc)] = dist[(r, c)] + 1
            q.append((nr, nc))
print(dist[goal])`, output: "4",
    explain: "You need 2 moves down and 2 moves right, so at least 4. The walls don't block every 4-move route: (0,0) → (1,0) → (1,1) → (2,1) → (2,2). BFS finds exactly this shortest distance." },
  { id: "d38", level: 3, kind: "dsa",
    q: "Backtracking builds permutations. How many are there, and which is result[3]?",
    code: `result = []
def build(path, remaining):
    if not remaining:
        result.append("".join(path))
        return
    for i in range(len(remaining)):
        build(path + [remaining[i]], remaining[:i] + remaining[i + 1:])
build([], "abc")
print(len(result), result[3])`, output: "6 bca",
    explain: "It picks the first letter in order a, b, c, then permutes the rest: abc, acb, bac, bca, cab, cba. 3! = 6 permutations; index 3 is bca." },
  { id: "d39", level: 3, kind: "dsa",
    q: "Coin change DP with coins [1, 3, 4] (99 means \"not possible yet\"). What's the table?",
    code: `coins = [1, 3, 4]
dp = [0] + [99] * 6
for a in range(1, 7):
    for c in coins:
        if c <= a:
            dp[a] = min(dp[a], dp[a - c] + 1)
print(dp)`, output: "[0, 1, 2, 1, 1, 2, 2]",
    explain: "dp[3] = 1 (one 3-coin), dp[4] = 1 (one 4), dp[5] = dp[4] + 1 = 2, dp[6] = dp[3] + 1 = 2 (3 + 3). Greedy would have used 4 + 1 + 1 for 6." },
  { id: "d40", level: 3, kind: "dsa",
    q: "A monotonic stack finds the next greater element for each position. What's printed?",
    code: `nums = [2, 7, 3, 5, 4, 6, 8]
ans = [-1] * len(nums)
stack = []
for i, x in enumerate(nums):
    while stack and nums[stack[-1]] < x:
        ans[stack.pop()] = x
    stack.append(i)
print(ans)`, output: "[7, 8, 5, 6, 6, 8, -1]",
    explain: "When a bigger number arrives, it answers every smaller number waiting on the stack. 7 answers 2. 5 answers 3. 6 answers 4 and 5. 8 answers 6 and 7. Nothing is bigger than 8, so it stays -1." }
);

// ── ENRICHMENT (depth pass: added explanations; exercises unchanged) ──
(function () {
  const G = {"d05": "The key phrase is \"in the order they arrived\": first come, first served. That's first in, first out, which is exactly a queue. In Python use collections.deque: append to join the line, popleft() to serve, both O(1). A list's pop(0) is O(n) because everything shifts.", "d21": "Count the work: one pass over n items, a small fixed amount of work each. 10 items is about 10 steps, 1,000 items about 1,000 steps. The work grows in a straight line with n, so double the list, double the time: O(n).", "d22": "For each of the n items, the inner loop runs over all n items again. That's n groups of n steps: n × n = n². With 10 items that's 100 comparisons; with 1,000 items, a million. Doubling the list makes it about 4 times slower: O(n²).", "d25": "Add the costs of the steps. Sorting costs O(n log n) and the single loop costs O(n). When you add complexities, the biggest term wins as n grows, because n log n grows faster than n. So the total is O(n log n).", "d26": "Watch n shrink: 16 → 8 → 4 → 2 → 1. That's 4 steps, and 2 to the power 4 is 16. Each step halves the problem, so the number of steps is how many times you can halve n before reaching 1: log₂(n). Halving each step means O(log n).", "d32": "Trace the stack one character at a time. a → [a]. b → [a, b]. # pops b → [a]. c → [a, c]. # pops c → [a]. # pops a → []. d → [d]. Joining what's left gives \"d\". Each # deletes the most recent character, which is what a stack's pop does.", "d33": "Start with the first window: 2 + 1 + 5 = 8, best = 8. Slide right: add 1, remove 2 → 7. Slide: add 3, remove 1 → 9, best = 9. Slide: add 2, remove 5 → 6. The best window sum is 9 (that's 5 + 1 + 3)."};
  for (const g of window.GYM) if (G[g.id]) g.explain = G[g.id];
})();
