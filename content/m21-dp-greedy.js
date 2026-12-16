COURSE.add({
  id: "m21",
  title: "Dynamic Programming & Greedy",
  tagline: "Remember answers instead of recomputing them, and know when the obvious choice is safe.",
  lessons: [
    {
      id: "m21-l1",
      title: "The DP mindset: recursion, memo, table",
      minutes: 22,
      intro: "Dynamic programming sounds scary. It's really just: don't solve the same small problem twice.",
      body: [
        { t: "text", html: `<p><b>Dynamic programming (DP)</b> is a way of solving problems that break into smaller versions of themselves, where the <i>same</i> smaller versions keep coming up again and again. Instead of recomputing them, you solve each one once and write the answer down.</p>
<p>A problem is a good fit for DP when it has two properties:</p>
<ul><li><b>Overlapping subproblems:</b> the same smaller question gets asked many times.</li>
<li><b>Optimal substructure:</b> the best answer for the big problem can be built from the best answers to smaller problems.</li></ul>
<h3>How to recognise a DP problem</h3>
<ul><li>The question asks to <b>count the ways</b>, find the <b>minimum / maximum</b>, or decide <b>if something is possible</b>.</li>
<li>At each step you make a <b>choice</b> (take it or skip it, step 1 or step 2...).</li>
<li>The answer for size <code>n</code> can be described using answers for smaller sizes, like <code>n - 1</code> and <code>n - 2</code>.</li></ul>` },
        { t: "analogy", html: `Imagine your teacher asks "what's 37 × 48?" ten times in one lesson. The first time you work it out. After that you'd just look at your notebook. DP is keeping that notebook.` },
        { t: "text", html: `<h3>Step 1: the plain recursive version</h3><p>Fibonacci numbers: each one is the sum of the two before it (0, 1, 1, 2, 3, 5, 8...). The recursive definition is beautiful, but watch how many calls it makes:</p>` },
        { t: "code", run: true, code: `calls = 0

def fib(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(20), "took", calls, "calls")` },
        { t: "text", html: `<p>Over 20,000 calls for <code>fib(20)</code>! That's because <code>fib(18)</code> is computed twice, <code>fib(17)</code> three times, <code>fib(16)</code> five times... The work roughly doubles every time <code>n</code> goes up by one: that's <b>O(2<sup>n</sup>)</b>.</p>
<h3>Step 2: top-down with a memo</h3><p>"Memo" is short for memorandum: a note. Before computing, check the note. After computing, write it down. Python can even do this for you with <code>lru_cache</code>:</p>` },
        { t: "code", run: true, code: `from functools import lru_cache

@lru_cache(maxsize=None)      # remembers every answer
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(80))` },
        { t: "predict", code: `memo = {}

def f(n):
    if n in memo:
        return memo[n]
    print("computing", n)
    if n <= 1:
        result = n
    else:
        result = f(n - 1) + f(n - 2)
    memo[n] = result
    return result

print(f(4))`, answer: "computing 4\ncomputing 3\ncomputing 2\ncomputing 1\ncomputing 0\n3", explain: `f(4) calls f(3), which calls f(2), which calls f(1) and f(0). Each of those is computed once and saved. When f(3) later needs f(1), and f(4) needs f(2), they're already in the memo, so nothing is printed. Every value from 0 to 4 is computed exactly once.` },
        { t: "text", html: `<h3>Step 3: bottom-up with a table</h3><p>Instead of starting at the top and recursing down, start at the smallest cases and build upwards in a list. No recursion at all. This is called <b>tabulation</b>.</p>` },
        { t: "steps", title: "The DP recipe (use it for every problem in this module)", items: [
          "<b>State:</b> decide what <code>dp[i]</code> means, in words. E.g. \"dp[i] = number of ways to reach step i\".",
          "<b>Recurrence:</b> how does <code>dp[i]</code> come from smaller entries? E.g. <code>dp[i] = dp[i-1] + dp[i-2]</code>.",
          "<b>Base cases:</b> the smallest answers you know without thinking. E.g. <code>dp[0] = 0, dp[1] = 1</code>.",
          "<b>Order:</b> fill the table so every entry you need is ready before you use it (usually left to right).",
          "<b>Answer:</b> which entry is the final answer? Usually <code>dp[n]</code>.",
        ]},
        { t: "code", run: true, code: `# Template: bottom-up DP
def fib(n):
    if n < 2:
        return n
    dp = [0] * (n + 1)     # 1. state: dp[i] = i-th Fibonacci number
    dp[1] = 1              # 3. base cases
    for i in range(2, n + 1):              # 4. order: small to big
        dp[i] = dp[i - 1] + dp[i - 2]      # 2. recurrence
    return dp[n]           # 5. answer

print(fib(10))` },
        { t: "table", head: ["i", "0", "1", "2", "3", "4", "5", "6", "7"], rows: [["dp[i]", "0", "1", "1", "2", "3", "5", "8", "13"], ["how", "base", "base", "1+0", "1+1", "2+1", "3+2", "5+3", "8+5"]], caption: "Filling the Fibonacci table left to right. Each cell only needs the two cells before it." },
        { t: "text", html: `<h3>Climbing stairs, revisited</h3><p>You can climb 1 or 2 steps at a time. How many different ways are there to reach step <code>n</code>? Think about your <b>last move</b>: you arrived at step <code>n</code> either from step <code>n-1</code> (a 1-step) or from step <code>n-2</code> (a 2-step). So <code>ways(n) = ways(n-1) + ways(n-2)</code>. It's Fibonacci in disguise!</p>` },
        { t: "table", head: ["step n", "1", "2", "3", "4", "5", "6"], rows: [["ways(n)", "1", "2", "3", "5", "8", "13"]], caption: "ways(1) = 1 (just 1), ways(2) = 2 (1+1 or 2). Then each is the sum of the two before." },
        { t: "predict", code: `dp = [1, 1]
for i in range(2, 6):
    dp.append(dp[i - 1] + dp[i - 2])
print(dp)`, answer: "[1, 1, 2, 3, 5, 8]", explain: `Start with [1, 1]. i=2: 1+1=2. i=3: 2+1=3. i=4: 3+2=5. i=5: 5+3=8. The loop stops before 6.` },
        { t: "parsons", q: "Put this bottom-up \"climbing stairs\" solution in order. It should print 8.", lines: [
          "def climb(n):",
          "    if n <= 2:",
          "        return n",
          "    dp = [0] * (n + 1)",
          "    dp[1], dp[2] = 1, 2",
          "    for i in range(3, n + 1):",
          "        dp[i] = dp[i - 1] + dp[i - 2]",
          "    return dp[n]",
          "print(climb(5))",
        ], output: "8", explain: `Handle tiny cases first, create the table, fill in the base cases, then the loop fills the rest using the recurrence. Finally return the last cell.` },
        { t: "tip", html: `<b>Space trick:</b> if <code>dp[i]</code> only needs the last two entries, you don't need the whole list. Keep two variables: <code>a, b = b, a + b</code>. Same speed, almost no memory.` },
        { t: "quiz", label: "Which pattern?", q: "Count how many different ways you can climb a staircase of n steps if you may take 1, 2 or 3 steps at a time.", options: ["Two pointers", "Dynamic programming", "Binary search", "Sliding window"], answer: 1, explain: `It asks to <b>count ways</b>, each step is a <b>choice</b>, and ways(n) = ways(n-1) + ways(n-2) + ways(n-3) uses smaller answers. Those are the three DP signals.` },
        { t: "quiz", label: "Complexity check", q: "With memoisation, how long does <code>fib(n)</code> take?", options: ["O(2<sup>n</sup>)", "O(n)", "O(n<sup>2</sup>)", "O(log n)"], answer: 1, explain: `Each value from 0 to n is computed once, and each computation does a constant amount of work (one addition). n values × constant work = O(n). The memo turned an exponential algorithm into a linear one.` },
      ],
      simpler: `<p>Think of a big jigsaw where the same little piece-groups appear again and again. Plain recursion rebuilds each little group from scratch every single time. DP builds each little group <b>once</b>, puts it on the side, and reuses it.</p>
<p>Two ways to do that: <b>memo</b> (start from the big question, and save answers as you go) or <b>table</b> (start from the tiniest questions and work upwards in a list). Both give the same answer; the table one has no recursion.</p>`,
      exercises: [
        {
          id: "m21-l1-e1",
          title: "Climbing stairs, the table way",
          prompt: `<p>Write <code>climb(n)</code> that returns the number of ways to climb <code>n</code> steps taking 1 or 2 steps at a time. Use a bottom-up table (or two variables).</p><pre class="expected">climb(1) -> 1\nclimb(2) -> 2\nclimb(5) -> 8\nclimb(40) -> 165580141</pre><p><code>climb(0)</code> should return 1 (there's one way to climb no stairs: do nothing).</p>`,
          starter: `def climb(n):
    pass
`,
          hints: ["Think about the last move: you came from n-1 or from n-2.", "Base cases: <code>climb(0) = 1</code> and <code>climb(1) = 1</code>.", "Loop from 2 up to n, keeping the last two answers: <code>a, b = b, a + b</code>."],
          solution: `def climb(n):
    a, b = 1, 1          # ways to reach step 0 and step 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b if n > 0 else 1`,
          explain: `<p><code>a</code> and <code>b</code> hold the ways to reach the previous two steps. Each loop moves one step up: the new count is the sum of the previous two. This is the table idea with only the last two cells kept, so it's O(n) time and O(1) memory.</p>`,
          tests: `
import time
def ref(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a
assert callable(globals().get("climb")), "I can't find a function called climb."
for n in [0, 1, 2, 3, 4, 5, 6, 10, 15]:
    got = climb(n)
    assert got == ref(n), "climb(" + str(n) + ") should be " + str(ref(n)) + ", but your function returned " + repr(got)
t = time.perf_counter()
got = climb(40)
assert time.perf_counter() - t < 0.5, "climb(40) is too slow. Use a table instead of plain recursion."
assert got == ref(40), "climb(40) should be " + str(ref(40)) + ", got " + repr(got)
assert climb(90) == ref(90), "climb(90) is wrong."
`,
        },
        {
          id: "m21-l1-e2",
          title: "Make it fast: tribonacci",
          prompt: `<p>Tribonacci numbers are like Fibonacci, but each is the sum of the <b>three</b> before it: <code>T(0)=0, T(1)=1, T(2)=1</code>, then <code>T(n) = T(n-1) + T(n-2) + T(n-3)</code>.</p><p>The starter code is <b>correct but very slow</b>. Make <code>trib(n)</code> fast, using a memo or a table. <code>trib(30)</code> must finish in a blink.</p><pre class="expected">trib(4) -> 4\ntrib(10) -> 149\ntrib(30) -> 29249425</pre>`,
          starter: `def trib(n):
    if n == 0:
        return 0
    if n < 3:
        return 1
    return trib(n - 1) + trib(n - 2) + trib(n - 3)
`,
          hints: ["Press Check first and see the speed message. The answer is right, it's just slow, because the same trib values are computed over and over.", "Quickest fix: add <code>from functools import lru_cache</code> and put <code>@lru_cache(maxsize=None)</code> above the def.", "Or bottom-up: keep three variables <code>a, b, c = 0, 1, 1</code> and shift them: <code>a, b, c = b, c, a + b + c</code>."],
          solution: `def trib(n):
    a, b, c = 0, 1, 1
    for _ in range(n):
        a, b, c = b, c, a + b + c
    return a`,
          explain: `<p>The slow version calls itself three times per call, so the work grows like 1.8<sup>n</sup>. The table version walks up once, remembering just the last three values: O(n) time. Each loop shifts the window of three forward by one.</p>`,
          tests: `
import time
def ref(n):
    a, b, c = 0, 1, 1
    for _ in range(n):
        a, b, c = b, c, a + b + c
    return a
assert callable(globals().get("trib")), "I can't find a function called trib."
for n in [0, 1, 2, 3, 4, 5, 10, 15]:
    got = trib(n)
    assert got == ref(n), "trib(" + str(n) + ") should be " + str(ref(n)) + ", but you returned " + repr(got)
t = time.perf_counter()
got = trib(30)
el = time.perf_counter() - t
assert el < 0.15, "Correct answers, but trib(30) took " + str(round(el, 2)) + " seconds. Remember answers you've already computed (memo or table)."
assert got == ref(30), "trib(30) should be " + str(ref(30)) + ", got " + repr(got)
assert trib(100) == ref(100), "trib(100) is wrong."
`,
        },
        {
          id: "m21-l1-e3",
          title: "Fix the bug: 1, 2 or 3 steps",
          prompt: `<p>This function counts the ways to climb <code>n</code> stairs taking 1, 2 or 3 steps at a time. It <b>looks</b> right and works for most <code>n</code>, but it gives a wrong answer for one small case. Find and fix it.</p><pre class="expected">ways(1) -> 1\nways(2) -> 2\nways(3) -> 4\nways(4) -> 7</pre>`,
          starter: `def ways(n):
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(1, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2] + dp[i - 3]
    return dp[n]

for n in range(1, 6):
    print(n, ways(n))
`,
          hints: ["Run it and compare with the expected output. Which n is wrong?", "When i is 1, what is <code>dp[i - 2]</code>? It's <code>dp[-1]</code>... and in Python, negative indexes count from the <b>end</b> of the list!", "Only add <code>dp[i - 2]</code> when <code>i >= 2</code>, and <code>dp[i - 3]</code> when <code>i >= 3</code>."],
          solution: `def ways(n):
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(1, n + 1):
        dp[i] = dp[i - 1]
        if i >= 2:
            dp[i] += dp[i - 2]
        if i >= 3:
            dp[i] += dp[i - 3]
    return dp[n]

for n in range(1, 6):
    print(n, ways(n))`,
          explain: `<p>For <code>n = 1</code> the list is <code>[1, 0]</code>. At i = 1, <code>dp[-1]</code> is the last cell (0) but <code>dp[-2]</code> wraps around to <code>dp[0]</code> = 1, so it counted an imaginary way. Negative indexes never raise an error in Python, which is why this bug is sneaky. Always guard the edges of your table.</p>`,
          tests: `
def ref(n):
    dp = [1] + [0] * n
    for i in range(1, n + 1):
        dp[i] = sum(dp[i - k] for k in (1, 2, 3) if i - k >= 0)
    return dp[n]
assert callable(globals().get("ways")), "I can't find the ways function."
for n in range(0, 15):
    got = ways(n)
    assert got == ref(n), "ways(" + str(n) + ") should be " + str(ref(n)) + ", but it returned " + repr(got)
`,
        },
      ],
      recap: [
        "DP = solve each small subproblem once and reuse the answer.",
        "Signals: count ways / min / max / is it possible, with a choice at each step.",
        "Top-down = recursion + memo (<code>lru_cache</code>); bottom-up = fill a table from the base cases.",
        "Recipe: state, recurrence, base cases, order, answer.",
        "Watch the table edges: negative indexes silently wrap around in Python.",
      ],
    },

    {
      id: "m21-l2",
      title: "1D DP: robbers, stairs and coins",
      minutes: 22,
      intro: "Three classics where the answer is built along a line, one position at a time.",
      body: [
        { t: "text", html: `<p>In <b>1D DP</b>, the table is a single list. Usually <code>dp[i]</code> means "the best answer using only the first i things" or "the best answer for amount i".</p>
<h3>How to recognise it</h3><ul><li>The input is a <b>line</b> of things (houses, steps, days) or a single number (an amount of money).</li>
<li>At each position you choose between a few options (take it or skip it; which coin to use).</li>
<li>The question is a min, max, or count.</li></ul>
<h3>Problem 1: House robber</h3><p>Houses along a street have some money each. You can't rob two <b>neighbouring</b> houses (the alarm goes off). What's the most money you can get?</p>
<p>At house <code>i</code> you have two choices: <b>skip it</b> (keep the best so far, <code>dp[i-1]</code>), or <b>take it</b> (its money plus the best up to two houses back, <code>dp[i-2] + nums[i]</code>). So:</p>
<pre class="code">dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])</pre>` },
        { t: "analogy", html: `It's like picking chocolates from a row of jars where taking from one jar locks the jar next to it. At each jar you ask: "Am I better off with what I had, or with this jar plus what I had two jars ago?"` },
        { t: "code", run: true, code: `# Template: take-or-skip along a line, keeping only two values
def rob(nums):
    prev2, prev1 = 0, 0        # best up to i-2, best up to i-1
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1

print(rob([2, 7, 9, 3, 1]))` },
        { t: "table", head: ["x", "take = prev2 + x", "skip = prev1", "new best"], rows: [["2", "0 + 2 = 2", "0", "2"], ["7", "0 + 7 = 7", "2", "7"], ["9", "2 + 9 = 11", "7", "11"], ["3", "7 + 3 = 10", "11", "11"], ["1", "11 + 1 = 12", "11", "12"]], caption: "Dry run for [2, 7, 9, 3, 1]. The best plan is 2 + 9 + 1 = 12." },
        { t: "predict", code: `nums = [5, 1, 1, 5]
prev2, prev1 = 0, 0
for x in nums:
    prev2, prev1 = prev1, max(prev1, prev2 + x)
print(prev1)`, answer: "10", explain: `x=5: best 5. x=1: max(5, 0+1) = 5. x=1: max(5, 5+1) = 6. x=5: max(6, 5+5) = 10. Taking the first and last house (5 + 5) beats everything else.` },
        { t: "text", html: `<h3>Problem 2: Min cost climbing stairs</h3><p>Each step has a cost to stand on it. You may start on step 0 or step 1, and climb 1 or 2 steps at a time. The top is just past the last step. Cheapest way up?</p><p>State: <code>dp[i]</code> = cheapest total cost to stand on step i. Recurrence: <code>dp[i] = cost[i] + min(dp[i-1], dp[i-2])</code>. Answer: <code>min(dp[-1], dp[-2])</code>, since you can jump to the top from either of the last two steps.</p>
<h3>Problem 3: Coin change (fewest coins)</h3><p>Given coin values and an amount, what's the fewest coins that add up to the amount? Return -1 if it's impossible.</p><p>State: <code>dp[a]</code> = fewest coins to make amount <code>a</code>. For each coin <code>c</code>, you could finish with that coin: <code>dp[a] = min(dp[a], dp[a - c] + 1)</code>. Base case: <code>dp[0] = 0</code>.</p>` },
        { t: "code", run: true, code: `# Template: "fewest items to reach an amount"
def coin_change(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount         # dp[a] = fewest coins for amount a
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return dp[amount] if dp[amount] != INF else -1

print(coin_change([1, 2, 5], 11))   # 5 + 5 + 1
print(coin_change([2], 3))          # impossible` },
        { t: "table", head: ["amount a", "0", "1", "2", "3", "4", "5", "6"], rows: [["dp[a]", "0", "1", "2", "1", "1", "2", "2"], ["best last coin", "-", "1", "1", "3", "4", "4 (or 1)", "3"]], caption: "Coins [1, 3, 4]. dp[6] = dp[3] + 1 = 2 (that's 3 + 3)." },
        { t: "warn", html: `<b>Greedy fails here.</b> With coins [1, 3, 4] and amount 6, "always take the biggest coin" gives 4 + 1 + 1 = 3 coins. DP finds 3 + 3 = 2 coins, because it tries <i>every</i> last coin, not just the biggest.` },
        { t: "predict", code: `coins = [2]
amount = 3
INF = float("inf")
dp = [0] + [INF] * amount
for a in range(1, amount + 1):
    for c in coins:
        if c <= a:
            dp[a] = min(dp[a], dp[a - c] + 1)
print(dp)`, answer: "[0, inf, 1, inf]", explain: `Only 2-coins exist. Amount 1: no coin fits, stays inf. Amount 2: dp[0] + 1 = 1. Amount 3: dp[1] + 1 = inf + 1 = inf. Infinity plus one is still infinity, which is exactly why it's a handy "impossible" marker.` },
        { t: "parsons", q: "Arrange this list-based house robber. It should print 4.", lines: [
          "def rob(nums):",
          "    if not nums:",
          "        return 0",
          "    dp = [0] * len(nums)",
          "    dp[0] = nums[0]",
          "    for i in range(1, len(nums)):",
          "        take = nums[i] + (dp[i - 2] if i >= 2 else 0)",
          "        dp[i] = max(dp[i - 1], take)",
          "    return dp[-1]",
          "print(rob([2, 1, 1, 2]))",
        ], output: "4", explain: `Guard the empty list, create the table, set the base case, then for each house compare "take it" with "skip it". For [2, 1, 1, 2], robbing the two 2s gives 4.` },
        { t: "quiz", label: "Which pattern?", q: "A frog hops along stones. From stone i it can hop to stone i+1 or i+2, and landing on each stone costs some energy. Find the cheapest way to reach the last stone.", options: ["Greedy: always hop to the cheaper of the next two stones", "1D dynamic programming", "Binary search", "A stack"], answer: 1, explain: `It's a line, there's a choice at each position, and it asks for a minimum: 1D DP, exactly like min-cost stairs. Greedy can fail: a cheap next stone might lead to a very expensive one after it.` },
        { t: "quiz", label: "Complexity check", q: "Coin change with <code>k</code> coin types and amount <code>A</code>: how much work does the DP table do?", options: ["O(A)", "O(k)", "O(A × k)", "O(k<sup>A</sup>)"], answer: 2, explain: `There are A + 1 cells, and for each cell we try all k coins. A × k. Plain recursion trying every combination would be exponential.` },
      ],
      simpler: `<p>Walk along the houses one at a time carrying a little note: "the most money I could have by now". At each house you only need two numbers from your notes, and you pick the better of <i>skip</i> and <i>take</i>.</p>
<p>For coins, make a list for every amount from 0 up to the target. For each amount, ask "if the last coin were a 1, a 2 or a 5, how many coins would I need?" and keep the smallest.</p>`,
      exercises: [
        {
          id: "m21-l2-e1",
          title: "House robber",
          prompt: `<p>Write <code>rob(nums)</code> that returns the most money you can take from houses in a row without robbing two neighbours.</p><pre class="expected">rob([1, 2, 3, 1]) -> 4\nrob([2, 7, 9, 3, 1]) -> 12\nrob([]) -> 0\nrob([5]) -> 5</pre>`,
          starter: `def rob(nums):
    pass
`,
          hints: ["At each house: skip (best so far) or take (this house + best from two houses back).", "Keep two variables: <code>prev2</code> and <code>prev1</code>, both starting at 0.", "<code>prev2, prev1 = prev1, max(prev1, prev2 + x)</code> for each <code>x</code>."],
          solution: `def rob(nums):
    prev2, prev1 = 0, 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1`,
          explain: `<p><code>prev1</code> is the best total including houses up to the current one; <code>prev2</code> is the best up to the one before. Taking the house means adding it to <code>prev2</code> (skipping the neighbour). One pass, O(n) time, O(1) memory.</p>`,
          tests: `
import random
from itertools import combinations
def ref(nums):
    best = 0
    n = len(nums)
    for mask in range(1 << n):
        if mask & (mask >> 1):
            continue
        best = max(best, sum(nums[i] for i in range(n) if mask >> i & 1))
    return best
assert callable(globals().get("rob")), "I can't find a function called rob."
cases = [[], [5], [1, 2], [2, 1], [1, 2, 3, 1], [2, 7, 9, 3, 1], [5, 1, 1, 5], [0, 0, 0], [10, 1, 1, 10, 1]]
random.seed(4)
cases += [[random.randint(0, 50) for _ in range(random.randint(1, 12))] for _ in range(25)]
for c in cases:
    got = rob(list(c))
    assert got == ref(c), "rob(" + str(c) + ") should be " + str(ref(c)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l2-e2",
          title: "Min cost climbing stairs",
          prompt: `<p>Write <code>min_cost(cost)</code>. You may start on step 0 or 1, climb 1 or 2 steps at a time, and you pay <code>cost[i]</code> whenever you stand on step i. The top is one past the last step. Return the cheapest total. <code>cost</code> always has at least 2 numbers.</p><pre class="expected">min_cost([10, 15, 20]) -> 15\nmin_cost([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]) -> 6</pre>`,
          starter: `def min_cost(cost):
    pass
`,
          hints: ["State: <code>dp[i]</code> = cheapest cost to stand on step i.", "<code>dp[0] = cost[0]</code>, <code>dp[1] = cost[1]</code>, then <code>dp[i] = cost[i] + min(dp[i-1], dp[i-2])</code>.", "You can reach the top from either of the last two steps: return <code>min(dp[-1], dp[-2])</code>."],
          solution: `def min_cost(cost):
    dp = cost[:2]
    for i in range(2, len(cost)):
        dp.append(cost[i] + min(dp[i - 1], dp[i - 2]))
    return min(dp[-1], dp[-2])`,
          explain: `<p>To stand on step i you must have come from i-1 or i-2, so you add this step's cost to the cheaper of those. The top isn't a step, so the answer is the cheaper of the last two. For [10, 15, 20]: start on 15, jump two to the top: 15.</p>`,
          tests: `
import random
from functools import lru_cache
def ref(cost):
    n = len(cost)
    @lru_cache(maxsize=None)
    def go(i):
        if i >= n:
            return 0
        return cost[i] + min(go(i + 1), go(i + 2))
    return min(go(0), go(1))
assert callable(globals().get("min_cost")), "I can't find a function called min_cost."
cases = [[10, 15, 20], [1, 100, 1, 1, 1, 100, 1, 1, 100, 1], [0, 0], [5, 3], [3, 5], [0, 1, 2, 2]]
random.seed(9)
cases += [[random.randint(0, 30) for _ in range(random.randint(2, 15))] for _ in range(25)]
for c in cases:
    got = min_cost(list(c))
    assert got == ref(c), "min_cost(" + str(c) + ") should be " + str(ref(c)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l2-e3",
          title: "Fix the bug: fewest coins",
          prompt: `<p>This coin-change function uses <code>amount</code> as its "impossible" marker. It's right most of the time, but on some inputs it returns a number when it should return <b>-1</b>. Find the bug and fix it.</p><pre class="expected">coin_change([1, 2, 5], 11) -> 3\ncoin_change([2], 3) -> -1\ncoin_change([1], 0) -> 0</pre>`,
          starter: `def coin_change(coins, amount):
    dp = [0] + [amount] * amount      # amount means "impossible"
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] <= amount else -1

print(coin_change([1, 2, 5], 11))
print(coin_change([2], 3))
`,
          hints: ["Run it: <code>coin_change([2], 3)</code> prints 3, not -1.", "Can a real answer ever equal <code>amount</code>? Yes: amount 5 with only 1-coins needs exactly 5 coins. So <code>amount</code> can't mean \"impossible\".", "Use a value no real answer can reach, like <code>amount + 1</code> (or <code>float('inf')</code>), and check against that."],
          solution: `def coin_change(coins, amount):
    impossible = amount + 1
    dp = [0] + [impossible] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] < impossible else -1

print(coin_change([1, 2, 5], 11))
print(coin_change([2], 3))`,
          explain: `<p>The most coins any real answer can use is <code>amount</code> (all 1-coins). So <code>amount</code> is a <i>possible</i> answer and can't double as "impossible". <code>amount + 1</code> can never be a real answer, so it's a safe marker. Choosing sentinel values carefully is a classic source of bugs.</p>`,
          tests: `
import random
def ref(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != INF else -1
assert callable(globals().get("coin_change")), "I can't find coin_change."
cases = [([1, 2, 5], 11), ([2], 3), ([1], 0), ([1], 5), ([2], 1), ([3, 7], 5), ([1, 3, 4], 6), ([5, 10], 3), ([2, 5], 3), ([4], 4)]
random.seed(2)
for _ in range(30):
    cases.append((random.sample(range(2, 12), random.randint(1, 3)), random.randint(0, 40)))
for coins, amount in cases:
    got = coin_change(list(coins), amount)
    assert got == ref(coins, amount), "coin_change(" + str(coins) + ", " + str(amount) + ") should be " + str(ref(coins, amount)) + ", but you returned " + repr(got)
`,
        },
      ],
      recap: [
        "1D DP: one list, <code>dp[i]</code> = best answer for the first i items (or amount i).",
        "House robber: <code>max(skip, take)</code> = <code>max(dp[i-1], dp[i-2] + x)</code>.",
        "Coin change: try every coin as the last coin, keep the minimum.",
        "Use a safe \"impossible\" marker (<code>float('inf')</code> or <code>amount + 1</code>).",
        "Greedy (biggest coin first) can be wrong; DP checks every option.",
      ],
    },

    {
      id: "m21-l3",
      title: "More 1D DP: counting ways, LIS, words, codes",
      minutes: 25,
      intro: "Four problems that all use a one-dimensional table, each with a little twist.",
      body: [
        { t: "text", html: `<h3>Counting instead of minimising</h3><p>Same coins, new question: <b>how many different ways</b> can you make the amount? When you count, you replace <code>min</code> with <code>+</code>: every way to make <code>a - c</code> becomes a way to make <code>a</code> by adding coin <code>c</code>.</p>
<p>There's one subtle detail: <b>the order of the loops</b>. If coins are in the <i>outer</i> loop, each <b>combination</b> is counted once (1+2 and 2+1 are the same). If amounts are in the outer loop, each <b>ordering</b> is counted separately.</p>` },
        { t: "code", run: true, code: `# Template: count combinations
def count_ways(coins, amount):
    dp = [1] + [0] * amount   # 1 way to make 0: use no coins
    for c in coins:           # coins OUTSIDE -> combinations
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]

print(count_ways([1, 2, 5], 5))   # 5, 2+2+1, 2+1+1+1, 1+1+1+1+1` },
        { t: "table", head: ["after coin", "dp[0]", "dp[1]", "dp[2]", "dp[3]", "dp[4]"], rows: [["start", "1", "0", "0", "0", "0"], ["1", "1", "1", "1", "1", "1"], ["2", "1", "1", "2", "2", "3"]], caption: "Coins [1, 2], amount 4. After adding coin 2: dp[2] += dp[0], dp[3] += dp[1], dp[4] += dp[2]. Three ways: 1+1+1+1, 1+1+2, 2+2." },
        { t: "predict", code: `coins = [1, 2]
amount = 3
dp = [1] + [0] * amount
for a in range(1, amount + 1):      # amounts OUTSIDE this time
    for c in coins:
        if c <= a:
            dp[a] += dp[a - c]
print(dp[amount])`, answer: "3", explain: `With amounts outside, orderings count separately: 1+1+1, 1+2 and 2+1. That's 3. With coins outside it would be 2 (1+1+1 and 1+2). Loop order changes the meaning!` },
        { t: "text", html: `<h3>Longest increasing subsequence (LIS)</h3><p>A <b>subsequence</b> keeps the order but may skip elements. In <code>[10, 9, 2, 5, 3, 7, 101, 18]</code>, one longest increasing subsequence is <code>2, 3, 7, 18</code>: length 4.</p>
<p>State: <code>dp[i]</code> = length of the longest increasing subsequence that <b>ends at index i</b>. To extend it, look at every earlier <code>j</code> with a smaller value: <code>dp[i] = 1 + max(dp[j])</code>. The answer is the biggest <code>dp[i]</code> anywhere.</p>` },
        { t: "table", head: ["i", "0", "1", "2", "3", "4", "5", "6", "7"], rows: [["nums[i]", "10", "9", "2", "5", "3", "7", "101", "18"], ["dp[i]", "1", "1", "1", "2", "2", "3", "4", "4"], ["extends", "-", "-", "-", "2", "2", "5 or 3", "7", "7"]], caption: "Answer = max(dp) = 4." },
        { t: "parsons", q: "Order this O(n²) LIS. It should print 3.", lines: [
          "def lis(nums):",
          "    dp = [1] * len(nums)",
          "    for i in range(len(nums)):",
          "        for j in range(i):",
          "            if nums[j] < nums[i]:",
          "                dp[i] = max(dp[i], dp[j] + 1)",
          "    return max(dp) if dp else 0",
          "print(lis([3, 1, 2, 5, 4]))",
        ], output: "3", explain: `Every element alone is a subsequence of length 1. For each i, look back at every smaller earlier element and extend the best one. [3, 1, 2, 5, 4] has 1, 2, 5 (or 1, 2, 4): length 3.` },
        { t: "text", html: `<h3>Word break</h3><p>Can the string be split into words from a dictionary? <code>"applepenapple"</code> with words {apple, pen}: yes.</p>
<p>State: <code>dp[i]</code> = True if the first i letters can be split. <code>dp[0] = True</code> (the empty prefix). Then <code>dp[i]</code> is True if there's some <code>j &lt; i</code> where <code>dp[j]</code> is True <b>and</b> <code>s[j:i]</code> is a word.</p>` },
        { t: "predict", code: `s = "catsdog"
words = {"cat", "cats", "dog"}
dp = [True] + [False] * len(s)
for i in range(1, len(s) + 1):
    for j in range(i):
        if dp[j] and s[j:i] in words:
            dp[i] = True
            break
print([i for i in range(len(s) + 1) if dp[i]])`, answer: "[0, 3, 4, 7]", explain: `dp[3] is True ("cat"), dp[4] is True ("cats"), and dp[7] is True because dp[4] is True and s[4:7] is "dog". Position 7 is the full string, so it can be split.` },
        { t: "text", html: `<h3>Decode ways</h3><p>Letters are encoded as numbers: A=1, B=2, ..., Z=26. How many ways can a digit string be decoded? <code>"226"</code> could be 2-2-6, 22-6 or 2-26: 3 ways.</p>
<p>State: <code>dp[i]</code> = ways to decode the first i digits. The last piece is either one digit (allowed if it's not '0') or two digits (allowed if they form 10..26):</p>
<pre class="code">dp[i] = (dp[i-1] if s[i-1] != "0") + (dp[i-2] if 10 <= int(s[i-2:i]) <= 26)</pre>
<p>It's climbing stairs again, with rules about which steps are allowed!</p>` },
        { t: "analogy", html: `All four problems are like walking along a path and asking at each spot: "which earlier spots could I have come from, and what do I know about them?" The table is your trail of breadcrumbs.` },
        { t: "tip", html: `LIS can be done in O(n log n) using binary search over the "smallest tail of each length". It's a beautiful trick to look up once you're comfortable with the O(n²) version.` },
        { t: "quiz", label: "Which pattern?", q: "Given a string and a dictionary, decide whether the string can be split into dictionary words.", options: ["Sliding window", "DP over prefixes", "Two pointers from both ends", "A heap"], answer: 1, explain: `"Can the first i letters be split?" depends on shorter prefixes: classic DP over prefixes. A sliding window can't handle choices like "cat" vs "cats".` },
        { t: "quiz", label: "Complexity check", q: "What's the time complexity of the double-loop LIS above for a list of n numbers?", options: ["O(n)", "O(n log n)", "O(n²)", "O(2<sup>n</sup>)"], answer: 2, explain: `For each i, the inner loop looks at every j &lt; i. That's about n²/2 steps: O(n²). Trying every subsequence would be O(2<sup>n</sup>).` },
      ],
      simpler: `<p>Every problem here is "fill in a list from left to right". For each position, you look back at earlier positions you've already filled in and combine them: add them up (counting ways), take the best one plus one (LIS), or check if any of them works (word break).</p>`,
      exercises: [
        {
          id: "m21-l3-e1",
          title: "Count coin combinations",
          prompt: `<p>Write <code>count_ways(coins, amount)</code> that returns how many different <b>combinations</b> of coins make the amount (order doesn't matter, each coin can be used many times).</p><pre class="expected">count_ways([1, 2, 5], 5) -> 4\ncount_ways([2], 3) -> 0\ncount_ways([10], 10) -> 1\ncount_ways([1, 2, 3], 0) -> 1</pre>`,
          starter: `def count_ways(coins, amount):
    pass
`,
          hints: ["Start with <code>dp = [1] + [0] * amount</code>.", "Put the <b>coins</b> loop outside, amounts inside.", "<code>dp[a] += dp[a - c]</code> for <code>a</code> from <code>c</code> to <code>amount</code>."],
          solution: `def count_ways(coins, amount):
    dp = [1] + [0] * amount
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]`,
          explain: `<p>Processing one coin type at a time means each combination is built in a fixed coin order, so it's counted once. <code>dp[0] = 1</code> because there's exactly one way to make nothing.</p>`,
          tests: `
import random
from functools import lru_cache
def ref(coins, amount):
    coins = sorted(coins)
    @lru_cache(maxsize=None)
    def go(i, a):
        if a == 0:
            return 1
        if i == len(coins) or a < 0:
            return 0
        return go(i, a - coins[i]) + go(i + 1, a)
    return go(0, amount)
assert callable(globals().get("count_ways")), "I can't find count_ways."
cases = [([1, 2, 5], 5), ([2], 3), ([10], 10), ([1, 2, 3], 0), ([1, 2], 4), ([3, 5, 7], 20), ([5], 1)]
random.seed(11)
for _ in range(25):
    cases.append((random.sample(range(1, 10), random.randint(1, 4)), random.randint(0, 50)))
for coins, amount in cases:
    got = count_ways(list(coins), amount)
    assert got == ref(coins, amount), "count_ways(" + str(coins) + ", " + str(amount) + ") should be " + str(ref(coins, amount)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l3-e2",
          title: "Longest increasing subsequence",
          prompt: `<p>Write <code>lis(nums)</code> that returns the length of the longest <b>strictly</b> increasing subsequence.</p><pre class="expected">lis([10, 9, 2, 5, 3, 7, 101, 18]) -> 4\nlis([0, 1, 0, 3, 2, 3]) -> 4\nlis([7, 7, 7]) -> 1\nlis([]) -> 0</pre>`,
          starter: `def lis(nums):
    pass
`,
          hints: ["<code>dp[i]</code> = longest increasing subsequence ending exactly at i. Start every entry at 1.", "For each i, check every j before it: if <code>nums[j] < nums[i]</code>, try <code>dp[j] + 1</code>.", "Return <code>max(dp)</code>, but be careful with an empty list."],
          solution: `def lis(nums):
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp) if dp else 0`,
          explain: `<p>"Ending at i" is the key choice of state: it lets you extend from any earlier, smaller element. The longest overall could end anywhere, which is why the answer is <code>max(dp)</code> rather than <code>dp[-1]</code>.</p>`,
          tests: `
import random, bisect
def ref(nums):
    tails = []
    for x in nums:
        k = bisect.bisect_left(tails, x)
        if k == len(tails):
            tails.append(x)
        else:
            tails[k] = x
    return len(tails)
assert callable(globals().get("lis")), "I can't find lis."
cases = [[10, 9, 2, 5, 3, 7, 101, 18], [0, 1, 0, 3, 2, 3], [7, 7, 7], [], [5], [1, 2, 3, 4], [4, 3, 2, 1], [3, 10, 2, 1, 20]]
random.seed(5)
cases += [[random.randint(0, 20) for _ in range(random.randint(0, 25))] for _ in range(30)]
for c in cases:
    got = lis(list(c))
    assert got == ref(c), "lis(" + str(c) + ") should be " + str(ref(c)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l3-e3",
          title: "Word break",
          prompt: `<p>Write <code>word_break(s, words)</code> that returns <code>True</code> if <code>s</code> can be split into a sequence of words from the list <code>words</code> (words can be reused).</p><pre class="expected">word_break("applepenapple", ["apple", "pen"]) -> True\nword_break("catsandog", ["cats", "dog", "sand", "and", "cat"]) -> False\nword_break("", ["a"]) -> True</pre>`,
          starter: `def word_break(s, words):
    pass
`,
          hints: ["Turn <code>words</code> into a set for fast lookups.", "<code>dp = [True] + [False] * len(s)</code>; <code>dp[i]</code> means the first i letters can be split.", "For each i, look for a j with <code>dp[j]</code> True and <code>s[j:i]</code> in the set."],
          solution: `def word_break(s, words):
    words = set(words)
    dp = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]`,
          explain: `<p>Each prefix asks: "is there a split point j where everything before j already works and the piece after j is a word?" Once one is found we <code>break</code>. "catsandog" fails because no split makes the final "og" a word.</p>`,
          tests: `
from functools import lru_cache
def ref(s, words):
    ws = set(words)
    @lru_cache(maxsize=None)
    def go(i):
        if i == len(s):
            return True
        return any(s[i:j] in ws and go(j) for j in range(i + 1, len(s) + 1))
    return go(0)
assert callable(globals().get("word_break")), "I can't find word_break."
cases = [("applepenapple", ["apple", "pen"]), ("catsandog", ["cats", "dog", "sand", "and", "cat"]), ("", ["a"]), ("leetcode", ["leet", "code"]), ("aaaaaaa", ["aaaa", "aaa"]), ("ab", ["a"]), ("cars", ["car", "ca", "rs"]), ("abcd", ["a", "abc", "b", "cd"]), ("aaab", ["a", "aa"])]
for s, w in cases:
    got = word_break(s, list(w))
    assert got == ref(s, w), "word_break(" + repr(s) + ", " + str(w) + ") should be " + str(ref(s, w)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l3-e4",
          title: "Make it fast: decode ways",
          prompt: `<p>The starter correctly counts the ways to decode a digit string (A=1 ... Z=26), but it's exponentially slow on strings like <code>"111...1"</code>. Make <code>decode_ways(s)</code> fast.</p><pre class="expected">decode_ways("12") -> 2\ndecode_ways("226") -> 3\ndecode_ways("06") -> 0\ndecode_ways("11106") -> 2</pre>`,
          starter: `def decode_ways(s):
    if s == "":
        return 1
    if s[0] == "0":
        return 0
    total = decode_ways(s[1:])
    if len(s) >= 2 and 10 <= int(s[:2]) <= 26:
        total += decode_ways(s[2:])
    return total
`,
          hints: ["The slow version keeps re-decoding the same suffixes. Each suffix is identified by its start index.", "Bottom-up: <code>dp[0] = 1</code>, and <code>dp[i]</code> = ways to decode <code>s[:i]</code>.", "<code>dp[i] += dp[i-1]</code> if <code>s[i-1] != '0'</code>; <code>dp[i] += dp[i-2]</code> if <code>i >= 2</code> and <code>10 <= int(s[i-2:i]) <= 26</code>."],
          solution: `def decode_ways(s):
    dp = [1] + [0] * len(s)
    for i in range(1, len(s) + 1):
        if s[i - 1] != "0":
            dp[i] += dp[i - 1]
        if i >= 2 and 10 <= int(s[i - 2:i]) <= 26:
            dp[i] += dp[i - 2]
    return dp[len(s)]`,
          explain: `<p>The last piece of a decoding is one digit or two. If the last digit isn't 0, every decoding of the shorter prefix extends by one letter. If the last two digits make 10-26, every decoding of the prefix two shorter extends too. O(n) instead of O(1.6<sup>n</sup>).</p>`,
          tests: `
import time
def ref(s):
    a, b = 1, 0
    dp = [1] + [0] * len(s)
    for i in range(1, len(s) + 1):
        if s[i - 1] != "0":
            dp[i] += dp[i - 1]
        if i >= 2 and 10 <= int(s[i - 2:i]) <= 26:
            dp[i] += dp[i - 2]
    return dp[len(s)]
assert callable(globals().get("decode_ways")), "I can't find decode_ways."
for s in ["12", "226", "06", "11106", "10", "2101", "0", "1", "27", "100", "1201234", "301"]:
    got = decode_ways(s)
    assert got == ref(s), "decode_ways(" + repr(s) + ") should be " + str(ref(s)) + ", but you returned " + repr(got)
big = "1" * 33
t = time.perf_counter()
got = decode_ways(big)
el = time.perf_counter() - t
assert el < 0.15, "Correct, but decode_ways on 33 ones took " + str(round(el, 2)) + " seconds. Store answers in a table."
assert got == ref(big), "Wrong answer for 33 ones."
assert decode_ways("12" * 200) == ref("12" * 200), "Wrong answer for a 400-digit string."
`,
        },
      ],
      recap: [
        "Counting ways: replace <code>min</code> with <code>+</code>; <code>dp[0] = 1</code>.",
        "Coins outside the loop = combinations; amounts outside = orderings.",
        "LIS: <code>dp[i]</code> = best subsequence <b>ending at i</b>; answer is <code>max(dp)</code>.",
        "Word break and decode ways: DP over prefixes. Look at how the last piece could have been made.",
      ],
    },

    {
      id: "m21-l4",
      title: "2D grid DP: paths and costs",
      minutes: 22,
      intro: "When you can only move right or down, each cell's answer comes from the cell above and the cell to the left.",
      body: [
        { t: "text", html: `<h3>How to recognise grid DP</h3><ul><li>A <b>grid</b> (a list of lists).</li><li>Movement is <b>restricted</b>, usually only right and down, so you can never go back to a cell. That means there are no loops, and a table works.</li><li>The question asks to <b>count paths</b> or find the <b>cheapest / most valuable path</b>.</li></ul>
<p>State: <code>dp[r][c]</code> = answer for the path from the start to cell (r, c). Since you arrive from above or from the left:</p>
<pre class="code">dp[r][c] = dp[r-1][c] + dp[r][c-1]          # counting paths
dp[r][c] = grid[r][c] + min(dp[r-1][c], dp[r][c-1])   # cheapest path</pre>` },
        { t: "analogy", html: `Picture walking through city blocks to a cafe, only ever heading east or south. The number of routes to any corner = routes to the corner just north + routes to the corner just west. You fill in the map corner by corner.` },
        { t: "code", run: true, code: `# Template: count paths in a grid
def unique_paths(rows, cols):
    dp = [[1] * cols for _ in range(rows)]   # first row/column: only 1 way
    for r in range(1, rows):
        for c in range(1, cols):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[rows - 1][cols - 1]

print(unique_paths(3, 7))` },
        { t: "table", head: ["", "col 0", "col 1", "col 2", "col 3"], rows: [["row 0", "1", "1", "1", "1"], ["row 1", "1", "2", "3", "4"], ["row 2", "1", "3", "6", "10"]], caption: "unique_paths(3, 4) = 10. Each cell = cell above + cell to the left." },
        { t: "warn", html: `Build grids with <code>[[0] * cols for _ in range(rows)]</code>. Writing <code>[[0] * cols] * rows</code> makes every row <b>the same list</b>, so changing one row changes them all.` },
        { t: "predict", code: `grid = [[0] * 3] * 2
grid[0][0] = 5
print(grid)`, answer: "[[5, 0, 0], [5, 0, 0]]", explain: `<code>* 2</code> copies the <i>reference</i> to one inner list, not the list itself. Both rows are the same object, so setting grid[0][0] also changes grid[1][0].` },
        { t: "text", html: `<h3>With obstacles</h3><p>If a cell is blocked (marked 1), no path can go through it: <code>dp[r][c] = 0</code> there. Careful with the first row and column: once there's an obstacle, every cell <b>after</b> it in that row or column is unreachable too.</p>
<h3>Minimum path sum</h3><p>Each cell has a cost; find the cheapest path from top-left to bottom-right.</p>` },
        { t: "table", head: ["grid", "", "", "→ dp", "", ""], rows: [["1", "3", "1", "1", "4", "5"], ["1", "5", "1", "2", "7", "6"], ["4", "2", "1", "6", "8", "7"]], caption: "Left: costs. Right: cheapest cost to reach each cell. Answer 7 (1→3→1→1→1)." },
        { t: "predict", code: `grid = [[1, 2], [3, 4]]
rows, cols = 2, 2
dp = [[0] * cols for _ in range(rows)]
for r in range(rows):
    for c in range(cols):
        if r == 0 and c == 0:
            dp[r][c] = grid[r][c]
        elif r == 0:
            dp[r][c] = dp[r][c - 1] + grid[r][c]
        elif c == 0:
            dp[r][c] = dp[r - 1][c] + grid[r][c]
        else:
            dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])
print(dp)`, answer: "[[1, 3], [4, 7]]", explain: `Start 1. Right: 1+2 = 3. Down: 1+3 = 4. Bottom-right: 4 + min(3, 4) = 7.` },
        { t: "parsons", q: "Order this \"paths with obstacles\" solution. It should print 2.", lines: [
          "def paths(grid):",
          "    rows, cols = len(grid), len(grid[0])",
          "    dp = [[0] * cols for _ in range(rows)]",
          "    for r in range(rows):",
          "        for c in range(cols):",
          "            if grid[r][c] == 1:",
          "                dp[r][c] = 0",
          "            elif r == 0 and c == 0:",
          "                dp[r][c] = 1",
          "            else:",
          "                dp[r][c] = (dp[r - 1][c] if r > 0 else 0) + (dp[r][c - 1] if c > 0 else 0)",
          "    return dp[-1][-1]",
          "print(paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]))",
        ], output: "2", explain: `Blocked cells get 0, the start gets 1, every other cell adds the cell above and the cell to the left (treating outside the grid as 0). With the middle blocked, only the two outer routes remain.` },
        { t: "quiz", label: "Which pattern?", q: "A robot on a grid moves only right or down and must avoid rocks. How many routes are there from the top-left to the bottom-right?", options: ["BFS shortest path", "2D dynamic programming", "Backtracking that lists every route", "Binary search"], answer: 1, explain: `Restricted moves + counting = grid DP. Backtracking would also get the right count, but it walks every route one by one, which is exponential. DP adds up counts cell by cell in O(rows × cols).` },
        { t: "quiz", label: "Complexity check", q: "How much work is minimum path sum on an R × C grid with DP?", options: ["O(R + C)", "O(R × C)", "O(2<sup>R+C</sup>)", "O((R × C)²)"], answer: 1, explain: `Every cell is filled once, using two neighbours: O(R × C). Trying every path is O(2<sup>R+C</sup>) roughly.` },
        { t: "tip", html: `Counting paths without obstacles has a maths shortcut: you make (R-1) down-moves and (C-1) right-moves in some order, so the answer is <code>math.comb(R + C - 2, R - 1)</code>.` },
      ],
      simpler: `<p>Write the grid on paper. Put a 1 in the top-left corner. Then for every other square, write (number above) + (number to the left). The number in the bottom-right corner is the number of paths. That's all grid DP is: a filled-in table.</p>`,
      exercises: [
        {
          id: "m21-l4-e1",
          title: "Unique paths",
          prompt: `<p>Write <code>unique_paths(rows, cols)</code> that returns how many paths go from the top-left to the bottom-right of a grid, moving only right or down. Use a DP table (not the maths formula).</p><pre class="expected">unique_paths(3, 7) -> 28\nunique_paths(3, 2) -> 3\nunique_paths(1, 1) -> 1</pre>`,
          starter: `def unique_paths(rows, cols):
    pass
`,
          hints: ["Make a grid with a list comprehension: <code>[[1] * cols for _ in range(rows)]</code>.", "The first row and first column are all 1 (only one straight route).", "For other cells: <code>dp[r][c] = dp[r-1][c] + dp[r][c-1]</code>."],
          solution: `def unique_paths(rows, cols):
    dp = [[1] * cols for _ in range(rows)]
    for r in range(1, rows):
        for c in range(1, cols):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[rows - 1][cols - 1]`,
          explain: `<p>Cells on the top edge can only be reached by going right; cells on the left edge only by going down. Every other cell is reached from above or from the left, so its count is the sum.</p>`,
          tests: `
import math
assert callable(globals().get("unique_paths")), "I can't find unique_paths."
for r, c in [(3, 7), (3, 2), (1, 1), (1, 5), (5, 1), (2, 2), (7, 3), (10, 10), (15, 12)]:
    want = math.comb(r + c - 2, r - 1)
    got = unique_paths(r, c)
    assert got == want, "unique_paths(" + str(r) + ", " + str(c) + ") should be " + str(want) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l4-e2",
          title: "Fix the bug: obstacles on the edge",
          prompt: `<p>This function counts paths in a grid with obstacles (1 = blocked). It's correct when obstacles are in the middle, but wrong when an obstacle is in the <b>first row or first column</b>. Fix it.</p><pre class="expected">count_paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]) -> 2\ncount_paths([[0, 1, 0], [0, 0, 0]]) -> 1\ncount_paths([[1]]) -> 0</pre>`,
          starter: `def count_paths(grid):
    rows, cols = len(grid), len(grid[0])
    dp = [[0] * cols for _ in range(rows)]
    for c in range(cols):
        dp[0][c] = 0 if grid[0][c] == 1 else 1
    for r in range(rows):
        dp[r][0] = 0 if grid[r][0] == 1 else 1
    for r in range(1, rows):
        for c in range(1, cols):
            if grid[r][c] == 1:
                dp[r][c] = 0
            else:
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[-1][-1]

print(count_paths([[0, 1, 0], [0, 0, 0]]))
`,
          hints: ["Try <code>[[0, 1, 0], [0, 0, 0]]</code> by hand. Can you reach the top-right cell?", "In the first row, a cell after an obstacle is unreachable, but the code still gives it 1.", "A first-row cell should copy the cell to its left (or be 0 if blocked). Simplest: use one loop for every cell, treating outside the grid as 0."],
          solution: `def count_paths(grid):
    rows, cols = len(grid), len(grid[0])
    dp = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                dp[r][c] = 0
            elif r == 0 and c == 0:
                dp[r][c] = 1
            else:
                up = dp[r - 1][c] if r > 0 else 0
                left = dp[r][c - 1] if c > 0 else 0
                dp[r][c] = up + left
    return dp[-1][-1]

print(count_paths([[0, 1, 0], [0, 0, 0]]))`,
          explain: `<p>The edge loops assumed "only one straight route, so 1", but an obstacle cuts that route. Treating every cell the same way (above + left, with 0 outside the grid) removes the special cases, and the bug with them.</p>`,
          tests: `
import random
from functools import lru_cache
def ref(grid):
    R, C = len(grid), len(grid[0])
    @lru_cache(maxsize=None)
    def go(r, c):
        if r >= R or c >= C or grid[r][c] == 1:
            return 0
        if r == R - 1 and c == C - 1:
            return 1
        return go(r + 1, c) + go(r, c + 1)
    return go(0, 0)
assert callable(globals().get("count_paths")), "I can't find count_paths."
cases = [[[0, 0, 0], [0, 1, 0], [0, 0, 0]], [[0, 1, 0], [0, 0, 0]], [[1]], [[0]], [[0, 0], [1, 0]], [[0], [1], [0]], [[0, 0, 0, 1, 0]], [[0, 0], [0, 1]]]
random.seed(3)
for _ in range(30):
    R, C = random.randint(1, 6), random.randint(1, 6)
    cases.append([[1 if random.random() < 0.25 else 0 for _ in range(C)] for _ in range(R)])
for g in cases:
    got = count_paths([row[:] for row in g])
    assert got == ref(g), "count_paths(" + str(g) + ") should be " + str(ref(g)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l4-e3",
          title: "Make it fast: minimum path sum",
          prompt: `<p>The starter finds the cheapest path (right/down moves only) correctly, by trying every route recursively. On a 13×13 grid that's millions of routes. Make <code>min_path_sum(grid)</code> fast with a DP table.</p><pre class="expected">min_path_sum([[1, 3, 1], [1, 5, 1], [4, 2, 1]]) -> 7\nmin_path_sum([[1, 2, 3], [4, 5, 6]]) -> 12\nmin_path_sum([[5]]) -> 5</pre>`,
          starter: `def min_path_sum(grid):
    def best(r, c):
        if r == 0 and c == 0:
            return grid[0][0]
        options = []
        if r > 0:
            options.append(best(r - 1, c))
        if c > 0:
            options.append(best(r, c - 1))
        return grid[r][c] + min(options)
    return best(len(grid) - 1, len(grid[0]) - 1)
`,
          hints: ["<code>best(r, c)</code> gets called with the same (r, c) many times. Remember the answers.", "Table: <code>dp[r][c]</code> = cheapest cost to reach (r, c). Fill row by row.", "First row: add from the left. First column: add from above. Others: <code>grid[r][c] + min(above, left)</code>."],
          solution: `def min_path_sum(grid):
    rows, cols = len(grid), len(grid[0])
    dp = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if r == 0 and c == 0:
                dp[r][c] = grid[r][c]
            elif r == 0:
                dp[r][c] = dp[r][c - 1] + grid[r][c]
            elif c == 0:
                dp[r][c] = dp[r - 1][c] + grid[r][c]
            else:
                dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])
    return dp[-1][-1]`,
          explain: `<p>The recursive version recomputes <code>best(r, c)</code> once for every route that passes through it. The table computes each cell once: O(rows × cols). Adding <code>@lru_cache</code> to <code>best</code> would also work: same idea, top-down.</p>`,
          tests: `
import random, time
def ref(grid):
    R, C = len(grid), len(grid[0])
    dp = [[0] * C for _ in range(R)]
    for r in range(R):
        for c in range(C):
            opts = []
            if r > 0:
                opts.append(dp[r - 1][c])
            if c > 0:
                opts.append(dp[r][c - 1])
            dp[r][c] = grid[r][c] + (min(opts) if opts else 0)
    return dp[-1][-1]
assert callable(globals().get("min_path_sum")), "I can't find min_path_sum."
cases = [[[1, 3, 1], [1, 5, 1], [4, 2, 1]], [[1, 2, 3], [4, 5, 6]], [[5]], [[1, 2, 3]], [[1], [2], [3]]]
random.seed(8)
cases += [[[random.randint(0, 9) for _ in range(random.randint(1, 5))]] * 1 for _ in range(3)]
for _ in range(15):
    R, C = random.randint(1, 6), random.randint(1, 6)
    cases.append([[random.randint(0, 9) for _ in range(C)] for _ in range(R)])
for g in cases:
    got = min_path_sum(g)
    assert got == ref(g), "min_path_sum(" + str(g) + ") should be " + str(ref(g)) + ", but you returned " + repr(got)
big = [[(r * 7 + c * 3) % 10 for c in range(13)] for r in range(13)]
t = time.perf_counter()
got = min_path_sum(big)
el = time.perf_counter() - t
assert el < 0.15, "Correct answers, but a 13x13 grid took " + str(round(el, 2)) + " seconds. Fill a table so each cell is computed once."
assert got == ref(big), "Wrong answer on the 13x13 grid."
huge = [[(r * c) % 7 for c in range(120)] for r in range(120)]
assert min_path_sum(huge) == ref(huge), "Wrong answer on a 120x120 grid."
`,
        },
      ],
      recap: [
        "Grid DP: moves only right/down mean each cell depends on the cell above and the cell to the left.",
        "Count paths: add; cheapest path: cost + min.",
        "Obstacles: 0 at blocked cells, and remember they also cut off the edges.",
        "Build grids with a comprehension, never <code>[[0] * c] * r</code>.",
      ],
    },

    {
      id: "m21-l5",
      title: "String DP: LCS and edit distance",
      minutes: 25,
      intro: "Comparing two strings? Build a table where rows are one string and columns are the other.",
      body: [
        { t: "text", html: `<h3>How to recognise two-string DP</h3><ul><li><b>Two</b> strings (or lists), and a question about how they <b>match up</b>: longest common part, fewest edits, can one be made from the other.</li><li>The natural state is <code>dp[i][j]</code> = answer for the first <code>i</code> characters of <code>a</code> and the first <code>j</code> characters of <code>b</code>.</li><li>The table has an extra row and column for the <b>empty prefix</b>, so it's <code>(len(a) + 1) × (len(b) + 1)</code>.</li></ul>
<h3>Longest common subsequence (LCS)</h3><p>The longest sequence of characters that appears in both strings in the same order (not necessarily touching). LCS of "abcde" and "ace" is "ace": length 3.</p>
<p>Look at the last characters, <code>a[i-1]</code> and <code>b[j-1]</code>:</p><ul><li>If they're <b>equal</b>, they can be matched: <code>dp[i][j] = dp[i-1][j-1] + 1</code>.</li><li>If not, drop one of them and take the better result: <code>dp[i][j] = max(dp[i-1][j], dp[i][j-1])</code>.</li></ul>` },
        { t: "analogy", html: `Two friends read their strings left to right, side by side. When both point at the same letter, they high-five (+1) and both move on. When they don't match, one of them skips a letter. The table remembers the best result for every pair of positions.` },
        { t: "code", run: true, code: `# Template: two-string DP
def lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[len(a)][len(b)]

print(lcs("abcde", "ace"))` },
        { t: "table", head: ["", "\"\"", "a", "b", "c", "d", "e"], rows: [["\"\"", "0", "0", "0", "0", "0", "0"], ["a", "0", "<b>1</b>", "1", "1", "1", "1"], ["c", "0", "1", "1", "<b>2</b>", "2", "2"], ["e", "0", "1", "1", "2", "2", "<b>3</b>"]], caption: "Rows: \"ace\", columns: \"abcde\". Bold cells are matches (diagonal + 1). Answer in the bottom-right: 3." },
        { t: "predict", code: `a, b = "dog", "god"
dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
print(dp[-1])`, answer: "[0, 1, 1, 1]", explain: `"dog" and "god" share letters, but in a different order. Any one letter is a common subsequence, but no two letters appear in the same order in both. So the last row is [0, 1, 1, 1] and the LCS is 1.` },
        { t: "text", html: `<h3>Edit distance</h3><p>The fewest single-character <b>inserts, deletes or replacements</b> to turn <code>a</code> into <code>b</code>. Spell-checkers and DNA tools use it. "horse" → "ros" takes 3 edits.</p>
<ul><li>Base cases: turning the first <code>i</code> letters into nothing takes <code>i</code> deletes, so <code>dp[i][0] = i</code>. Similarly <code>dp[0][j] = j</code>.</li>
<li>If the last letters match: no edit needed, <code>dp[i][j] = dp[i-1][j-1]</code>.</li>
<li>Otherwise, 1 + the best of: delete (<code>dp[i-1][j]</code>), insert (<code>dp[i][j-1]</code>), replace (<code>dp[i-1][j-1]</code>).</li></ul>` },
        { t: "table", head: ["", "\"\"", "r", "o", "s"], rows: [["\"\"", "0", "1", "2", "3"], ["h", "1", "1", "2", "3"], ["o", "2", "2", "1", "2"], ["r", "3", "2", "2", "2"], ["s", "4", "3", "3", "2"], ["e", "5", "4", "4", "<b>3</b>"]], caption: "Edit distance from \"horse\" (rows) to \"ros\" (columns). Answer: 3 (replace h→r, delete r, delete e)." },
        { t: "predict", code: `a, b = "", "abc"
dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for j in range(len(b) + 1):
    dp[0][j] = j
print(dp[0])`, answer: "[0, 1, 2, 3]", explain: `This is the base row: turning the empty string into "a", "ab", "abc" takes 1, 2, 3 inserts.` },
        { t: "parsons", q: "Order this edit-distance function. It should print 3 (kitten → sitting).", lines: [
          "def edit(a, b):",
          "    m, n = len(a), len(b)",
          "    dp = [[i + j if i == 0 or j == 0 else 0 for j in range(n + 1)] for i in range(m + 1)]",
          "    for i in range(1, m + 1):",
          "        for j in range(1, n + 1):",
          "            if a[i - 1] == b[j - 1]:",
          "                dp[i][j] = dp[i - 1][j - 1]",
          "            else:",
          "                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])",
          "    return dp[m][n]",
          "print(edit('kitten', 'sitting'))",
        ], output: "3", explain: `The comprehension fills the base row and column (i + j is i when j = 0 and j when i = 0). The double loop fills the rest. kitten → sitten (replace) → sittin (replace) → sitting (insert).` },
        { t: "quiz", label: "Which pattern?", q: "A spell-checker wants to suggest the dictionary word that needs the fewest letter changes (insert, delete, replace) to match what the user typed.", options: ["Edit distance (two-string DP)", "Binary search", "Sliding window", "A stack"], answer: 0, explain: `"Fewest edits between two strings" is exactly edit distance. You'd compute it against candidate words and pick the smallest.` },
        { t: "quiz", label: "Complexity check", q: "LCS of a string of length m and one of length n with the table above:", options: ["O(m + n)", "O(m × n)", "O(2<sup>m+n</sup>)", "O(m × n × min(m, n))"], answer: 1, explain: `The table has (m+1)(n+1) cells and each one is filled in constant time: O(m × n).` },
        { t: "tip", html: `Palindrome trick: the longest palindromic subsequence of <code>s</code> is the LCS of <code>s</code> and <code>s[::-1]</code>. Many string problems reduce to LCS or edit distance.` },
      ],
      simpler: `<p>Draw a grid with one word along the top and the other down the side. Each square answers "how do the first few letters of the side word compare with the first few letters of the top word?" Fill it row by row. Each square only looks at the square above, the square to the left, and the one diagonally up-left. The bottom-right square is the answer for the full words.</p>`,
      exercises: [
        {
          id: "m21-l5-e1",
          title: "Longest common subsequence",
          prompt: `<p>Write <code>lcs(a, b)</code> that returns the <b>length</b> of the longest common subsequence.</p><pre class="expected">lcs("abcde", "ace") -> 3\nlcs("abc", "def") -> 0\nlcs("", "abc") -> 0\nlcs("AGGTAB", "GXTXAYB") -> 4</pre>`,
          starter: `def lcs(a, b):
    pass
`,
          hints: ["Table size: <code>(len(a) + 1)</code> rows by <code>(len(b) + 1)</code> columns, all 0.", "If <code>a[i-1] == b[j-1]</code>: diagonal + 1.", "Otherwise: <code>max(dp[i-1][j], dp[i][j-1])</code>."],
          solution: `def lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[len(a)][len(b)]`,
          explain: `<p>Indexes are shifted by one because row 0 and column 0 stand for empty prefixes. That's why we compare <code>a[i-1]</code> with <code>b[j-1]</code>.</p>`,
          tests: `
import random
from functools import lru_cache
def ref(a, b):
    @lru_cache(maxsize=None)
    def go(i, j):
        if i == len(a) or j == len(b):
            return 0
        if a[i] == b[j]:
            return 1 + go(i + 1, j + 1)
        return max(go(i + 1, j), go(i, j + 1))
    return go(0, 0)
assert callable(globals().get("lcs")), "I can't find lcs."
cases = [("abcde", "ace"), ("abc", "def"), ("", "abc"), ("abc", ""), ("AGGTAB", "GXTXAYB"), ("aaaa", "aa"), ("abc", "abc"), ("dog", "god")]
random.seed(6)
for _ in range(25):
    cases.append(("".join(random.choice("abc") for _ in range(random.randint(0, 10))), "".join(random.choice("abc") for _ in range(random.randint(0, 10)))))
for a, b in cases:
    got = lcs(a, b)
    assert got == ref(a, b), "lcs(" + repr(a) + ", " + repr(b) + ") should be " + str(ref(a, b)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l5-e2",
          title: "Edit distance",
          prompt: `<p>Write <code>edit_distance(a, b)</code>: the fewest inserts, deletes or single-character replacements to turn <code>a</code> into <code>b</code>.</p><pre class="expected">edit_distance("horse", "ros") -> 3\nedit_distance("intention", "execution") -> 5\nedit_distance("", "abc") -> 3\nedit_distance("same", "same") -> 0</pre>`,
          starter: `def edit_distance(a, b):
    pass
`,
          hints: ["Base row and column: <code>dp[i][0] = i</code>, <code>dp[0][j] = j</code>.", "Same last letter: copy the diagonal <code>dp[i-1][j-1]</code>.", "Different: <code>1 + min(delete, insert, replace)</code> = <code>1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])</code>."],
          solution: `def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]`,
          explain: `<p>Each of the three neighbours is one kind of edit: from above = delete a letter of <code>a</code>, from the left = insert a letter of <code>b</code>, diagonal = replace. A match costs nothing and just carries the diagonal value.</p>`,
          tests: `
import random
from functools import lru_cache
def ref(a, b):
    @lru_cache(maxsize=None)
    def go(i, j):
        if i == len(a):
            return len(b) - j
        if j == len(b):
            return len(a) - i
        if a[i] == b[j]:
            return go(i + 1, j + 1)
        return 1 + min(go(i + 1, j), go(i, j + 1), go(i + 1, j + 1))
    return go(0, 0)
assert callable(globals().get("edit_distance")), "I can't find edit_distance."
cases = [("horse", "ros"), ("intention", "execution"), ("", "abc"), ("abc", ""), ("same", "same"), ("kitten", "sitting"), ("a", "b"), ("", "")]
random.seed(7)
for _ in range(25):
    cases.append(("".join(random.choice("abcd") for _ in range(random.randint(0, 9))), "".join(random.choice("abcd") for _ in range(random.randint(0, 9)))))
for a, b in cases:
    got = edit_distance(a, b)
    assert got == ref(a, b), "edit_distance(" + repr(a) + ", " + repr(b) + ") should be " + str(ref(a, b)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l5-e3",
          title: "Make it fast: LCS without the explosion",
          prompt: `<p>The starter computes LCS length correctly by recursion on slices, but when the strings share few letters it tries an enormous number of combinations. Make <code>lcs_len(a, b)</code> fast (a table, or a memo on positions).</p><pre class="expected">lcs_len("abcde", "ace") -> 3\nlcs_len("abcdefghijklm", "nopqrstuvwxyz") -> 0  (instantly!)</pre>`,
          starter: `def lcs_len(a, b):
    if a == "" or b == "":
        return 0
    if a[0] == b[0]:
        return 1 + lcs_len(a[1:], b[1:])
    return max(lcs_len(a[1:], b), lcs_len(a, b[1:]))
`,
          hints: ["Each recursive call is really about two positions: how much of <code>a</code> and of <code>b</code> is left. There are only len(a) × len(b) such pairs.", "Option 1: write an inner function <code>go(i, j)</code> using indexes and decorate it with <code>@lru_cache(maxsize=None)</code>.", "Option 2: the bottom-up table from the lesson."],
          solution: `def lcs_len(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[-1][-1]`,
          explain: `<p>With no matching letters, the slow version branches in two at every step, so its work is roughly C(26, 13) = 10 million calls for 13-letter strings. The table has only 14 × 14 = 196 cells.</p>`,
          tests: `
import time, random
def ref(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            dp[i][j] = dp[i - 1][j - 1] + 1 if a[i - 1] == b[j - 1] else max(dp[i - 1][j], dp[i][j - 1])
    return dp[-1][-1]
assert callable(globals().get("lcs_len")), "I can't find lcs_len."
for a, b in [("abcde", "ace"), ("", "x"), ("abc", "abc"), ("abc", "cba"), ("aab", "azb")]:
    got = lcs_len(a, b)
    assert got == ref(a, b), "lcs_len(" + repr(a) + ", " + repr(b) + ") should be " + str(ref(a, b)) + ", but you returned " + repr(got)
t = time.perf_counter()
got = lcs_len("abcdefghijklm", "nopqrstuvwxyz")
el = time.perf_counter() - t
assert el < 0.15, "Correct, but two 13-letter strings took " + str(round(el, 2)) + " seconds. Remember answers for each (i, j) pair."
assert got == 0, "lcs_len of two strings with no common letters should be 0."
random.seed(1)
a = "".join(random.choice("abcdef") for _ in range(300))
b = "".join(random.choice("abcdef") for _ in range(300))
assert lcs_len(a, b) == ref(a, b), "Wrong answer for two 300-letter strings."
`,
        },
        {
          id: "m21-l5-e4",
          title: "Longest palindromic subsequence",
          prompt: `<p>Write <code>longest_pal_subseq(s)</code> that returns the length of the longest subsequence of <code>s</code> that reads the same forwards and backwards.</p><pre class="expected">longest_pal_subseq("bbbab") -> 4   ("bbbb")\nlongest_pal_subseq("cbbd") -> 2    ("bb")\nlongest_pal_subseq("a") -> 1\nlongest_pal_subseq("") -> 0</pre>`,
          starter: `def longest_pal_subseq(s):
    pass
`,
          hints: ["A palindrome reads the same in both directions...", "...so it's a common subsequence of <code>s</code> and <code>s[::-1]</code>.", "Reuse your LCS table on <code>s</code> and its reverse."],
          solution: `def longest_pal_subseq(s):
    t = s[::-1]
    n = len(s)
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            if s[i - 1] == t[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[n][n]`,
          explain: `<p>Reducing a new problem to one you already know is one of the most powerful skills in DSA. The longest palindromic subsequence is exactly the LCS of a string with its own reverse.</p>`,
          tests: `
import random
from functools import lru_cache
def ref(s):
    @lru_cache(maxsize=None)
    def go(i, j):
        if i > j:
            return 0
        if i == j:
            return 1
        if s[i] == s[j]:
            return 2 + go(i + 1, j - 1)
        return max(go(i + 1, j), go(i, j - 1))
    return go(0, len(s) - 1)
assert callable(globals().get("longest_pal_subseq")), "I can't find longest_pal_subseq."
cases = ["bbbab", "cbbd", "a", "", "abcba", "abcd", "aaaa", "character"]
random.seed(12)
cases += ["".join(random.choice("abc") for _ in range(random.randint(0, 14))) for _ in range(25)]
for s in cases:
    got = longest_pal_subseq(s)
    assert got == ref(s), "longest_pal_subseq(" + repr(s) + ") should be " + str(ref(s)) + ", but you returned " + repr(got)
`,
        },
      ],
      recap: [
        "Two strings → <code>dp[i][j]</code> for prefixes of each, with an extra row/column for \"empty\".",
        "LCS: match → diagonal + 1; no match → max(up, left).",
        "Edit distance: match → diagonal; no match → 1 + min(up, left, diagonal).",
        "Reduce new problems to known ones (palindrome = LCS with the reverse).",
      ],
    },

    {
      id: "m21-l6",
      title: "The knapsack family",
      minutes: 25,
      intro: "Choosing a subset of items under a limit is one of the most common DP shapes in interviews.",
      body: [
        { t: "text", html: `<h3>How to recognise knapsack</h3><ul><li>A list of <b>items</b>, each with a size/weight (and maybe a value).</li><li>A <b>limit</b> (capacity, target sum, budget).</li><li>Each item is used <b>at most once</b> (that's "0/1 knapsack": take it = 1, leave it = 0).</li><li>The question: the best total value under the limit, whether a target can be hit exactly, or how many subsets hit it.</li></ul>
<p>State: <code>dp[i][c]</code> = best value using only the first <code>i</code> items with capacity <code>c</code>. For item <code>i</code> with weight <code>w</code> and value <code>v</code>:</p>
<pre class="code">dp[i][c] = max(dp[i-1][c],             # skip the item
               dp[i-1][c - w] + v)      # take it (only if w <= c)</pre>` },
        { t: "analogy", html: `You're packing a suitcase with a 20 kg limit, and every souvenir has a weight and a "how happy it makes me" score. For each souvenir you ask: "am I happier leaving it, or taking it and having less room for the rest?" The table remembers the best happiness for every possible amount of room.` },
        { t: "code", run: true, code: `# Template: 0/1 knapsack (2D table)
def knapsack(weights, values, cap):
    n = len(weights)
    dp = [[0] * (cap + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        w, v = weights[i - 1], values[i - 1]
        for c in range(cap + 1):
            dp[i][c] = dp[i - 1][c]                        # skip
            if w <= c:
                dp[i][c] = max(dp[i][c], dp[i - 1][c - w] + v)   # take
    return dp[n][cap]

print(knapsack([1, 3, 4], [15, 20, 30], 4))` },
        { t: "table", head: ["items used", "cap 0", "1", "2", "3", "4"], rows: [["none", "0", "0", "0", "0", "0"], ["+ (w1, v15)", "0", "15", "15", "15", "15"], ["+ (w3, v20)", "0", "15", "15", "20", "35"], ["+ (w4, v30)", "0", "15", "15", "20", "35"]], caption: "Best value 35: take the 1 kg and the 3 kg items. The 4 kg item alone is only worth 30." },
        { t: "text", html: `<h3>The 1D trick (and its trap)</h3><p>Each row only uses the row above, so you can keep one list and update it in place. But you must loop the capacity <b>backwards</b>. If you go forwards, an item you just took is still "available" for bigger capacities, so it gets taken twice.</p>` },
        { t: "predict", code: `w, v = 2, 10
dp = [0] * 7
for c in range(w, 7):          # forwards!
    dp[c] = max(dp[c], dp[c - w] + v)
print(dp)`, answer: "[0, 0, 10, 10, 20, 20, 30]", explain: `Going forwards, dp[4] uses dp[2], which already includes this item, so the item is used twice (and three times at 6). That's the <i>unbounded</i> knapsack, not 0/1.` },
        { t: "predict", code: `w, v = 2, 10
dp = [0] * 7
for c in range(6, w - 1, -1):  # backwards
    dp[c] = max(dp[c], dp[c - w] + v)
print(dp)`, answer: "[0, 0, 10, 10, 10, 10, 10]", explain: `Backwards, dp[c - w] is still the old value (before this item), so the item is counted at most once. Exactly right for 0/1 knapsack.` },
        { t: "text", html: `<h3>Subset sum and partition</h3><p>Without values, knapsack becomes: "can some subset of these numbers add up to exactly <code>target</code>?" <code>dp[s]</code> = True if sum <code>s</code> is reachable. Partition into two equal halves is subset sum with <code>target = total / 2</code> (only possible if the total is even).</p>` },
        { t: "code", run: true, code: `# A neat version using a set of reachable sums
def can_make(nums, target):
    reachable = {0}
    for x in nums:
        reachable |= {s + x for s in reachable if s + x <= target}
    return target in reachable

print(can_make([3, 34, 4, 12, 5, 2], 9))   # 4 + 5
print(can_make([3, 34, 4, 12, 5, 2], 30))` },
        { t: "parsons", q: "Order this boolean subset-sum. It should print False.", lines: [
          "def subset_sum(nums, target):",
          "    dp = [False] * (target + 1)",
          "    dp[0] = True",
          "    for x in nums:",
          "        for s in range(target, x - 1, -1):",
          "            if dp[s - x]:",
          "                dp[s] = True",
          "    return dp[target]",
          "print(subset_sum([2, 4, 6], 5))",
        ], output: "False", explain: `Sum 0 is always reachable (take nothing). Each number can extend any reachable sum, looping backwards so each number is used once. 2, 4 and 6 are all even, so 5 is impossible.` },
        { t: "warn", html: `<b>Greedy fails for 0/1 knapsack.</b> Capacity 50, items (weight 10, value 60), (20, 100), (30, 120). Taking the best value-per-kg first gives 10 + 20 → 160. The best is 20 + 30 → 220.` },
        { t: "quiz", label: "Which pattern?", q: "You have a budget of £100 and a list of courses, each with a price and a usefulness score. Each course can be bought once. Maximise total usefulness.", options: ["Greedy by usefulness per pound", "0/1 knapsack DP", "Sliding window", "BFS"], answer: 1, explain: `Items with a cost and a value, a limit, each used at most once: textbook 0/1 knapsack. Greedy by ratio can miss the best combination, as in the suitcase example.` },
        { t: "quiz", label: "Complexity check", q: "0/1 knapsack with n items and capacity C:", options: ["O(n + C)", "O(n × C)", "O(2<sup>n</sup>) always", "O(C<sup>2</sup>)"], answer: 1, explain: `The table is (n+1) × (C+1), constant work per cell: O(n × C). Note it depends on the <i>value</i> of C, not just the number of items, so a capacity of a billion would be too big for this table.` },
      ],
      simpler: `<p>Go through the items one at a time. Keep a list where position c says "the best I can do with c kg of room". For each new item, ask for every amount of room: is it better to leave this item, or take it and use the best answer for the room that's left? To use each item only once in a single list, go through the room sizes from biggest to smallest.</p>`,
      exercises: [
        {
          id: "m21-l6-e1",
          title: "0/1 knapsack",
          prompt: `<p>Write <code>knapsack(weights, values, cap)</code> that returns the highest total value you can carry without going over <code>cap</code>. Each item can be taken at most once.</p><pre class="expected">knapsack([1, 3, 4], [15, 20, 30], 4) -> 35\nknapsack([10, 20, 30], [60, 100, 120], 50) -> 220\nknapsack([5], [10], 4) -> 0\nknapsack([], [], 10) -> 0</pre>`,
          starter: `def knapsack(weights, values, cap):
    pass
`,
          hints: ["2D: <code>dp[i][c]</code> = best value with the first i items and capacity c.", "Skip: <code>dp[i-1][c]</code>. Take (if it fits): <code>dp[i-1][c-w] + v</code>.", "1D alternative: <code>dp = [0] * (cap + 1)</code>, and for each item loop <code>c</code> from <code>cap</code> down to <code>w</code>."],
          solution: `def knapsack(weights, values, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(weights, values):
        for c in range(cap, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]`,
          explain: `<p>The 1D version keeps only one row. Looping capacity from high to low guarantees that <code>dp[c - w]</code> still describes the situation <i>before</i> this item, so no item is used twice. O(n × cap) time, O(cap) memory.</p>`,
          tests: `
import random
from itertools import combinations
def ref(ws, vs, cap):
    best = 0
    n = len(ws)
    for mask in range(1 << n):
        w = sum(ws[i] for i in range(n) if mask >> i & 1)
        if w <= cap:
            best = max(best, sum(vs[i] for i in range(n) if mask >> i & 1))
    return best
assert callable(globals().get("knapsack")), "I can't find knapsack."
cases = [([1, 3, 4], [15, 20, 30], 4), ([10, 20, 30], [60, 100, 120], 50), ([5], [10], 4), ([], [], 10), ([2, 2, 2], [3, 3, 3], 4), ([1, 1, 1], [1, 2, 3], 0)]
random.seed(10)
for _ in range(25):
    n = random.randint(0, 10)
    cases.append(([random.randint(1, 10) for _ in range(n)], [random.randint(0, 30) for _ in range(n)], random.randint(0, 30)))
for ws, vs, cap in cases:
    got = knapsack(list(ws), list(vs), cap)
    assert got == ref(ws, vs, cap), "knapsack(" + str(ws) + ", " + str(vs) + ", " + str(cap) + ") should be " + str(ref(ws, vs, cap)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l6-e2",
          title: "Partition into two equal halves",
          prompt: `<p>Write <code>can_partition(nums)</code> that returns <code>True</code> if the list of positive numbers can be split into two groups with equal sums.</p><pre class="expected">can_partition([1, 5, 11, 5]) -> True    (11 and 1+5+5)\ncan_partition([1, 2, 3, 5]) -> False\ncan_partition([2, 2]) -> True</pre>`,
          starter: `def can_partition(nums):
    pass
`,
          hints: ["If the total is odd, it's impossible.", "Otherwise: can some subset add up to <code>total // 2</code>? That's subset sum.", "<code>dp = [True] + [False] * half</code>, and for each x loop s from half down to x: <code>dp[s] = dp[s] or dp[s - x]</code>."],
          solution: `def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    half = total // 2
    dp = [True] + [False] * half
    for x in nums:
        for s in range(half, x - 1, -1):
            dp[s] = dp[s] or dp[s - x]
    return dp[half]`,
          explain: `<p>If one group adds up to half the total, the rest automatically adds up to the other half. So the whole question becomes "can I hit total / 2?", which is subset sum.</p>`,
          tests: `
import random
def ref(nums):
    t = sum(nums)
    if t % 2:
        return False
    r = {0}
    for x in nums:
        r |= {s + x for s in r}
    return t // 2 in r
assert callable(globals().get("can_partition")), "I can't find can_partition."
cases = [[1, 5, 11, 5], [1, 2, 3, 5], [2, 2], [1], [1, 1], [3, 3, 3, 4, 5], [100], [1, 2, 5]]
random.seed(13)
cases += [[random.randint(1, 15) for _ in range(random.randint(1, 12))] for _ in range(30)]
for c in cases:
    got = can_partition(list(c))
    assert got == ref(c), "can_partition(" + str(c) + ") should be " + str(ref(c)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l6-e3",
          title: "Fix the bug: each item only once",
          prompt: `<p>This 1D knapsack is supposed to use each item <b>at most once</b>, but sometimes it reports a value that's only possible by taking an item twice. Fix it.</p><pre class="expected">best_value([2], [10], 6) -> 10\nbest_value([1, 3, 4], [15, 20, 30], 4) -> 35</pre>`,
          starter: `def best_value(weights, values, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(weights, values):
        for c in range(w, cap + 1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]

print(best_value([2], [10], 6))
`,
          hints: ["Run it: one item worth 10 gives 30. That item was used three times!", "When <code>c</code> goes upwards, <code>dp[c - w]</code> may already include the current item.", "Loop capacity from high to low: <code>range(cap, w - 1, -1)</code>."],
          solution: `def best_value(weights, values, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(weights, values):
        for c in range(cap, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]

print(best_value([2], [10], 6))`,
          explain: `<p>Direction is everything with a 1D table. Forwards = unbounded (items reusable). Backwards = 0/1 (each item once). Same code, one tiny change, a completely different problem.</p>`,
          tests: `
import random
def ref(ws, vs, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(ws, vs):
        for c in range(cap, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]
assert callable(globals().get("best_value")), "I can't find best_value."
cases = [([2], [10], 6), ([1, 3, 4], [15, 20, 30], 4), ([1], [5], 3), ([3, 4], [5, 6], 8)]
random.seed(14)
for _ in range(25):
    n = random.randint(1, 8)
    cases.append(([random.randint(1, 8) for _ in range(n)], [random.randint(1, 20) for _ in range(n)], random.randint(0, 25)))
for ws, vs, cap in cases:
    got = best_value(list(ws), list(vs), cap)
    assert got == ref(ws, vs, cap), "best_value(" + str(ws) + ", " + str(vs) + ", " + str(cap) + ") should be " + str(ref(ws, vs, cap)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l6-e4",
          title: "Make it fast: count subsets with a target sum",
          prompt: `<p>The starter correctly counts how many subsets of <code>nums</code> (positive numbers) add up to <code>target</code>, by trying all 2<sup>n</sup> subsets. With 24 numbers that's 16 million. Make <code>count_subsets(nums, target)</code> fast.</p><pre class="expected">count_subsets([1, 2, 3, 3], 6) -> 3\ncount_subsets([1, 1, 1], 2) -> 3\ncount_subsets([5], 3) -> 0\ncount_subsets([2, 4], 0) -> 1   (the empty subset)</pre>`,
          starter: `def count_subsets(nums, target):
    def go(i, remaining):
        if i == len(nums):
            return 1 if remaining == 0 else 0
        return go(i + 1, remaining) + go(i + 1, remaining - nums[i])
    return go(0, target)
`,
          hints: ["Like subset sum, but count instead of True/False.", "<code>dp = [1] + [0] * target</code>: one way to make 0.", "For each x, loop s from target down to x: <code>dp[s] += dp[s - x]</code>."],
          solution: `def count_subsets(nums, target):
    dp = [1] + [0] * target
    for x in nums:
        for s in range(target, x - 1, -1):
            dp[s] += dp[s - x]
    return dp[target]`,
          explain: `<p>The slow version explores every subset even though many reach the same (index, remaining) state. The table merges them: <code>dp[s]</code> = number of subsets so far summing to s. Counting = adding ways, and backwards = each number used once. O(n × target).</p>`,
          tests: `
import time, random
def ref(nums, target):
    dp = [1] + [0] * target
    for x in nums:
        for s in range(target, x - 1, -1):
            dp[s] += dp[s - x]
    return dp[target]
assert callable(globals().get("count_subsets")), "I can't find count_subsets."
for nums, t in [([1, 2, 3, 3], 6), ([1, 1, 1], 2), ([5], 3), ([2, 4], 0), ([1, 2, 3, 4, 5], 5), ([], 0), ([], 3)]:
    got = count_subsets(list(nums), t)
    assert got == ref(nums, t), "count_subsets(" + str(nums) + ", " + str(t) + ") should be " + str(ref(nums, t)) + ", but you returned " + repr(got)
big = list(range(1, 25))
t0 = time.perf_counter()
got = count_subsets(big, 50)
el = time.perf_counter() - t0
assert el < 0.15, "Correct, but 24 numbers took " + str(round(el, 2)) + " seconds. Count with a table indexed by sum."
assert got == ref(big, 50), "Wrong count for range(1, 25) with target 50."
random.seed(15)
huge = [random.randint(1, 30) for _ in range(80)]
assert count_subsets(huge, 300) == ref(huge, 300), "Wrong count for 80 numbers."
`,
        },
      ],
      recap: [
        "Knapsack = items + a limit + each item at most once.",
        "<code>dp[i][c] = max(skip, take)</code> = <code>max(dp[i-1][c], dp[i-1][c-w] + v)</code>.",
        "1D table: loop capacity <b>backwards</b> for 0/1, forwards for unlimited reuse.",
        "Subset sum / partition / counting subsets are knapsack without values.",
        "Greedy by ratio doesn't work for 0/1 knapsack.",
      ],
    },

    {
      id: "m21-l7",
      title: "Greedy: when the obvious choice is right",
      minutes: 22,
      intro: "Sometimes you don't need a table: just make the best choice right now, every time. The skill is knowing when that's safe.",
      body: [
        { t: "text", html: `<p>A <b>greedy algorithm</b> makes the choice that looks best <i>right now</i> and never goes back. DP considers every option; greedy commits to one. When greedy works it's usually simpler and faster, often just a sort and one loop.</p>
<h3>How to recognise a greedy problem</h3><ul><li>There's a natural "best next move" (earliest finishing, biggest, smallest, cheapest).</li>
<li>You can argue that taking that move <b>never hurts</b>: any good solution could be changed to include it without getting worse. (This is called an <i>exchange argument</i>.)</li>
<li>Intervals, scheduling, and "how far can I reach" questions are frequent greedy cases.</li></ul>
<p>The danger: greedy often <i>feels</i> right when it isn't. Always try to break it with a small counter-example before trusting it.</p>` },
        { t: "predict", code: `def greedy_coins(coins, amount):
    used = []
    for c in sorted(coins, reverse=True):
        while amount >= c:
            amount -= c
            used.append(c)
    return used

print(greedy_coins([1, 3, 4], 6))
print(greedy_coins([1, 5, 10, 25], 63))`, answer: "[4, 1, 1]\n[25, 25, 10, 1, 1, 1]", explain: `With [1, 3, 4] greedy grabs 4 then two 1s: 3 coins, but 3 + 3 is only 2 coins, so greedy is <b>wrong</b> here. With real-world coins [1, 5, 10, 25] greedy happens to be optimal. Same algorithm, different coin systems, different correctness.` },
        { t: "analogy", html: `Greedy is like always taking the shortest-looking queue at the supermarket. Often it works. But sometimes the short queue has someone with a full trolley and a chequebook. You need a reason, not just a feeling, to trust it.` },
        { t: "text", html: `<h3>Activity selection (most meetings in one room)</h3><p>Given meetings with start and end times, attend as many as possible (no overlaps). The greedy rule: <b>always pick the meeting that ends earliest</b>. Finishing early leaves the most room for everything else.</p>` },
        { t: "code", run: true, code: `# Template: interval scheduling
def max_meetings(meetings):
    count, last_end = 0, float("-inf")
    for start, end in sorted(meetings, key=lambda m: m[1]):   # earliest end first
        if start >= last_end:          # doesn't overlap the last one we picked
            count += 1
            last_end = end
    return count

print(max_meetings([(1, 3), (2, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]))` },
        { t: "table", head: ["meeting (sorted by end)", "start >= last_end?", "picked?", "last_end"], rows: [["(1, 3)", "1 >= -inf yes", "✓", "3"], ["(2, 4)", "2 >= 3 no", "", "3"], ["(3, 5)", "3 >= 3 yes", "✓", "5"], ["(0, 6)", "0 >= 5 no", "", "5"], ["(5, 7)", "5 >= 5 yes", "✓", "7"], ["(8, 9)", "8 >= 7 yes", "✓", "9"], ["(5, 9)", "5 >= 9 no", "", "9"]], caption: "4 meetings. Sorting by start time instead would pick (0, 6) first and get only 2." },
        { t: "text", html: `<h3>Jump game</h3><p>Each number says how far you may jump from that spot. Can you reach the end? Greedy: walk forward keeping track of the <b>farthest</b> index reachable so far. If you ever stand somewhere beyond that, you're stuck.</p>` },
        { t: "predict", code: `nums = [3, 2, 1, 0, 4]
far = 0
for i, step in enumerate(nums):
    if i > far:
        print("stuck at", i)
        break
    far = max(far, i + step)
else:
    print("can reach the end")`, answer: "stuck at 4", explain: `From index 0 you can reach 3. Index 1 reaches 3, index 2 reaches 3, index 3 (a 0) reaches 3. Index 4 is beyond 3, so it's unreachable. (The for/else prints its message only if the loop never breaks.)` },
        { t: "text", html: `<h3>Assign cookies</h3><p>Each child has a greed level; each cookie a size. A child is happy with a cookie at least as big as their greed. Maximise happy children. Greedy: sort both, and give each cookie (smallest first) to the least greedy child it can satisfy. It's two pointers on two sorted lists.</p>` },
        { t: "parsons", q: "Order this interval-scheduling function. It should print 2.", lines: [
          "def max_meetings(meetings):",
          "    count, last_end = 0, float('-inf')",
          "    for start, end in sorted(meetings, key=lambda m: m[1]):",
          "        if start >= last_end:",
          "            count, last_end = count + 1, end",
          "    return count",
          "print(max_meetings([(1, 3), (2, 4), (3, 5)]))",
        ], output: "2", explain: `Sort by end time, then take every meeting that starts after the last chosen one ends. (1, 3) and (3, 5) fit; (2, 4) overlaps (1, 3).` },
        { t: "quiz", label: "Which pattern?", q: "A conference has many talks with start and end times. You want to attend the maximum number of complete talks.", options: ["Greedy: sort by end time", "Greedy: sort by start time", "Greedy: shortest talks first", "Binary search"], answer: 0, explain: `Earliest-end-first is the proven rule. Earliest-start fails (a long early talk blocks everything), and shortest-first can fail too: a short talk can overlap two others that would both fit.` },
        { t: "quiz", label: "Complexity check", q: "What dominates the running time of activity selection on n meetings?", options: ["The loop: O(n)", "The sort: O(n log n)", "O(n²) comparisons", "O(1)"], answer: 1, explain: `The loop is O(n), but sorting first costs O(n log n), which is bigger. Many greedy algorithms are "sort, then one pass", so O(n log n).` },
        { t: "quiz", label: "Greedy or DP?", q: "Coins are [1, 7, 10] and the amount is 14. Should you trust greedy (biggest coin first)?", options: ["Yes, it's always optimal", "No: greedy gives 10+1+1+1+1 (5 coins), but 7+7 uses 2. Use DP", "Yes, because 10 is the biggest coin", "It doesn't matter"], answer: 1, explain: `One small counter-example is enough to reject greedy. When in doubt, DP is the safe choice for coin change.` },
      ],
      simpler: `<p>Greedy means: "take the best-looking option now and don't look back". For meetings, the best-looking option is the one that frees the room soonest. It's fast and simple, but only trust it after trying to find a small example where it goes wrong. If you find one, switch to DP.</p>`,
      exercises: [
        {
          id: "m21-l7-e1",
          title: "Fix the bug: the wrong greedy rule",
          prompt: `<p>This function should return the maximum number of non-overlapping meetings (a meeting may start exactly when another ends). It sorts by <b>start</b> time, which fails on some inputs. Fix it.</p><pre class="expected">max_meetings([(0, 10), (1, 2), (3, 4)]) -> 2\nmax_meetings([(1, 3), (2, 4), (3, 5)]) -> 2\nmax_meetings([]) -> 0</pre>`,
          starter: `def max_meetings(meetings):
    count, last_end = 0, float("-inf")
    for start, end in sorted(meetings):      # sorts by start time
        if start >= last_end:
            count += 1
            last_end = end
    return count

print(max_meetings([(0, 10), (1, 2), (3, 4)]))
`,
          hints: ["Trace <code>[(0, 10), (1, 2), (3, 4)]</code>: which meeting gets picked first, and what does it block?", "The meeting that <b>ends</b> earliest leaves the most room.", "<code>sorted(meetings, key=lambda m: m[1])</code>."],
          solution: `def max_meetings(meetings):
    count, last_end = 0, float("-inf")
    for start, end in sorted(meetings, key=lambda m: m[1]):
        if start >= last_end:
            count += 1
            last_end = end
    return count

print(max_meetings([(0, 10), (1, 2), (3, 4)]))`,
          explain: `<p>Sorting by start picks (0, 10) first, which blocks the whole day. Sorting by end picks (1, 2) and then (3, 4). The exchange argument: whatever meeting an optimal plan starts with, swapping it for the earliest-ending one never causes a clash.</p>`,
          tests: `
import random
def ref(ms):
    best = 0
    n = len(ms)
    for mask in range(1 << n):
        chosen = sorted(ms[i] for i in range(n) if mask >> i & 1)
        if all(chosen[k][1] <= chosen[k + 1][0] for k in range(len(chosen) - 1)):
            best = max(best, len(chosen))
    return best
assert callable(globals().get("max_meetings")), "I can't find max_meetings."
cases = [[(0, 10), (1, 2), (3, 4)], [(1, 3), (2, 4), (3, 5)], [], [(1, 2)], [(1, 2), (2, 3), (3, 4)], [(5, 6), (1, 9), (2, 3)]]
random.seed(16)
for _ in range(30):
    ms = []
    for _ in range(random.randint(0, 9)):
        s = random.randint(0, 15)
        ms.append((s, s + random.randint(1, 6)))
    cases.append(ms)
for ms in cases:
    got = max_meetings(list(ms))
    assert got == ref(ms), "max_meetings(" + str(ms) + ") should be " + str(ref(ms)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l7-e2",
          title: "Jump game",
          prompt: `<p>Write <code>can_jump(nums)</code>. You start at index 0; <code>nums[i]</code> is the <b>maximum</b> jump length from index i. Return <code>True</code> if you can reach the last index.</p><pre class="expected">can_jump([2, 3, 1, 1, 4]) -> True\ncan_jump([3, 2, 1, 0, 4]) -> False\ncan_jump([0]) -> True</pre>`,
          starter: `def can_jump(nums):
    pass
`,
          hints: ["Keep <code>far</code> = the farthest index you can reach so far.", "If the current index is bigger than <code>far</code>, you can't get here: return False.", "Otherwise update <code>far = max(far, i + nums[i])</code>."],
          solution: `def can_jump(nums):
    far = 0
    for i, step in enumerate(nums):
        if i > far:
            return False
        far = max(far, i + step)
    return True`,
          explain: `<p>Every index up to <code>far</code> is reachable, so we only need the farthest point, not the exact route. One pass, O(n), no table. A DP solution would work too, but it would be O(n²).</p>`,
          tests: `
import random
def ref(nums):
    n = len(nums)
    ok = [False] * n
    ok[0] = True
    for i in range(n):
        if ok[i]:
            for j in range(i + 1, min(n, i + nums[i] + 1)):
                ok[j] = True
    return ok[-1]
assert callable(globals().get("can_jump")), "I can't find can_jump."
cases = [[2, 3, 1, 1, 4], [3, 2, 1, 0, 4], [0], [1, 0], [0, 1], [2, 0, 0], [1, 1, 0, 1]]
random.seed(17)
cases += [[random.randint(0, 3) for _ in range(random.randint(1, 15))] for _ in range(40)]
for c in cases:
    got = can_jump(list(c))
    assert got == ref(c), "can_jump(" + str(c) + ") should be " + str(ref(c)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l7-e3",
          title: "Assign cookies",
          prompt: `<p>Write <code>content_children(greed, cookies)</code>. Child i is happy with a cookie of size at least <code>greed[i]</code>; each child gets at most one cookie and each cookie goes to at most one child. Return the maximum number of happy children.</p><pre class="expected">content_children([1, 2, 3], [1, 1]) -> 1\ncontent_children([1, 2], [1, 2, 3]) -> 2\ncontent_children([5], []) -> 0</pre>`,
          starter: `def content_children(greed, cookies):
    pass
`,
          hints: ["Sort both lists.", "Use two pointers: <code>child</code> and <code>cookie</code>, both starting at 0.", "If the current cookie satisfies the current child, both move on (count +1). Otherwise the cookie is too small for anyone left: move to the next cookie."],
          solution: `def content_children(greed, cookies):
    greed, cookies = sorted(greed), sorted(cookies)
    child = 0
    for size in cookies:
        if child < len(greed) and size >= greed[child]:
            child += 1
    return child`,
          explain: `<p>The least greedy child is the easiest to please, so give them the smallest cookie that works. A cookie too small for the least greedy remaining child is too small for everyone, so it's skipped. Sorting makes this O(n log n).</p>`,
          tests: `
import random
from itertools import permutations
def ref(g, c):
    g, c = sorted(g), sorted(c)
    i = 0
    for s in c:
        if i < len(g) and s >= g[i]:
            i += 1
    return i
def brute(g, c):
    def go(i, used):
        if i == len(g):
            return 0
        best = go(i + 1, used)
        for k in range(len(c)):
            if not used >> k & 1 and c[k] >= g[i]:
                best = max(best, 1 + go(i + 1, used | 1 << k))
        return best
    return go(0, 0)
assert callable(globals().get("content_children")), "I can't find content_children."
cases = [([1, 2, 3], [1, 1]), ([1, 2], [1, 2, 3]), ([5], []), ([], [1, 2]), ([3, 1], [2, 2]), ([10, 9, 8], [5, 6, 7])]
random.seed(18)
for _ in range(25):
    cases.append(([random.randint(1, 6) for _ in range(random.randint(0, 5))], [random.randint(1, 6) for _ in range(random.randint(0, 5))]))
for g, c in cases:
    want = brute(g, c)
    got = content_children(list(g), list(c))
    assert got == want, "content_children(" + str(g) + ", " + str(c) + ") should be " + str(want) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l7-e4",
          title: "Fewest jumps",
          prompt: `<p>Same jumping rules as the jump game, but now the end is always reachable. Write <code>min_jumps(nums)</code> that returns the <b>fewest jumps</b> to reach the last index, in O(n).</p><pre class="expected">min_jumps([2, 3, 1, 1, 4]) -> 2   (0 → 1 → 4)\nmin_jumps([2, 3, 0, 1, 4]) -> 2\nmin_jumps([0]) -> 0</pre>`,
          starter: `def min_jumps(nums):
    pass
`,
          hints: ["Think in \"levels\" like BFS: all indexes reachable with 1 jump, then with 2 jumps, and so on.", "Track <code>end</code> = the last index of the current level, and <code>far</code> = the farthest index reachable from this level.", "Walk i from 0 to n-2. Update far. When <code>i == end</code>, you must jump: <code>jumps += 1</code> and <code>end = far</code>."],
          solution: `def min_jumps(nums):
    jumps, end, far = 0, 0, 0
    for i in range(len(nums) - 1):
        far = max(far, i + nums[i])
        if i == end:
            jumps += 1
            end = far
    return jumps`,
          explain: `<p>Indexes 0..end are reachable using <code>jumps</code> jumps. While scanning them we learn how far the next jump could get (<code>far</code>). When we finish the current level, we spend one jump and the next level ends at <code>far</code>. This is greedy BFS without a queue: O(n).</p>`,
          tests: `
import random, time
def ref(nums):
    n = len(nums)
    INF = float("inf")
    dp = [INF] * n
    dp[0] = 0
    for i in range(n):
        for j in range(i + 1, min(n, i + nums[i] + 1)):
            dp[j] = min(dp[j], dp[i] + 1)
    return dp[-1]
assert callable(globals().get("min_jumps")), "I can't find min_jumps."
cases = [[2, 3, 1, 1, 4], [2, 3, 0, 1, 4], [0], [1, 1, 1, 1], [5, 1, 1, 1, 1], [1, 2, 1, 1, 1]]
random.seed(19)
while len(cases) < 40:
    c = [random.randint(1, 4) for _ in range(random.randint(1, 15))]
    cases.append(c)
for c in cases:
    got = min_jumps(list(c))
    assert got == ref(c), "min_jumps(" + str(c) + ") should be " + str(ref(c)) + ", but you returned " + repr(got)
big = [1] * 200000
t = time.perf_counter()
got = min_jumps(big)
assert time.perf_counter() - t < 1.0, "Too slow for 200,000 elements. Aim for one pass."
assert got == 199999, "min_jumps of 200,000 ones should be 199999."
`,
        },
      ],
      recap: [
        "Greedy: make the locally best choice and never undo it.",
        "Trust it only with a reason (an exchange argument), and test it against small counter-examples.",
        "Intervals: sort by end time. Reachability: track the farthest point.",
        "Coin change with odd coin systems breaks greedy; use DP there.",
        "Typical cost: O(n log n) for the sort plus O(n) for the pass.",
      ],
    },

    {
      id: "m21-l8",
      title: "Capstone: spot the pattern",
      minutes: 30,
      intro: "The hardest part of a DSA problem is often not the code but knowing which tool to reach for. Here's a checklist, then a mixed set of problems.",
      body: [
        { t: "text", html: `<p>Problems in interviews (and real life) never say "this is a sliding window problem". You have to spot it. Good programmers have a mental map from <b>signals in the problem</b> to <b>patterns that solve it</b>.</p>` },
        { t: "table", head: ["If the problem has...", "Reach for"], rows: [
          ["\"Have I seen this before?\", pairs that add up, counting duplicates", "<b>Hashing</b> (dict / set)"],
          ["A sorted array, pairs or triples, comparing both ends", "<b>Two pointers</b>"],
          ["A contiguous subarray or substring that is longest / shortest with some condition", "<b>Sliding window</b>"],
          ["Sorted data, or \"smallest value that works\" where bigger always works too", "<b>Binary search</b> (on the data or on the answer)"],
          ["Matching brackets, \"next greater element\", undo", "<b>Stack</b> (often a monotonic stack)"],
          ["Top k, kth largest, always take the smallest next", "<b>Heap</b> (<code>heapq</code>)"],
          ["List <i>all</i> combinations, permutations, arrangements", "<b>Backtracking</b>"],
          ["Shortest path in an unweighted grid or graph, \"minimum moves\"", "<b>BFS</b>"],
          ["Connected regions, explore everything reachable", "<b>DFS</b> (or BFS)"],
          ["Count ways / min / max with choices that overlap", "<b>Dynamic programming</b>"],
          ["A provably safe \"best next move\", intervals", "<b>Greedy</b>"],
        ]},
        { t: "steps", title: "The pattern-spotting checklist", items: [
          "<b>Input shape:</b> sorted? a string? a grid? a graph? intervals?",
          "<b>What's asked:</b> one answer or all answers? a count? the best? does it exist?",
          "<b>Constraints:</b> how big can n be? That tells you how fast you need to be (table below).",
          "<b>Brute force first:</b> describe the slowest correct idea. Then find the repeated or wasted work.",
          "<b>Match the signals</b> to the table above, and remove the waste with that pattern.",
        ]},
        { t: "table", head: ["n up to about", "Allowed complexity", "Typical pattern"], rows: [["10", "O(n!)", "try all permutations"], ["20", "O(2<sup>n</sup>)", "backtracking / subsets"], ["500", "O(n³)", "triple loops, some DP"], ["5,000", "O(n²)", "double loops, 2D DP"], ["1,000,000", "O(n log n) or O(n)", "sort, heap, binary search, two pointers, hashing, window"]], caption: "A rough guide to what fits in about a second." },
        { t: "code", run: true, note: "Pattern skeletons: copy these shapes", code: `# Hashing: "have I seen what I need?"
seen = set()
for x in [3, 8, 5]:
    if 10 - x in seen:
        print("pair:", 10 - x, x)
    seen.add(x)

# Sliding window: grow right, shrink left while the window breaks the rule
s, left, best, counts = "aabcbb", 0, 0, {}
for right, ch in enumerate(s):
    counts[ch] = counts.get(ch, 0) + 1
    while counts[ch] > 1:              # rule: no repeats
        counts[s[left]] -= 1
        left += 1
    best = max(best, right - left + 1)
print("longest window:", best)

# Binary search on the answer: smallest k where ok(k) is True
def ok(k):
    return k * k >= 50
lo, hi = 0, 50
while lo < hi:
    mid = (lo + hi) // 2
    if ok(mid):
        hi = mid
    else:
        lo = mid + 1
print("smallest k with k*k >= 50:", lo)` },
        { t: "analogy", html: `It's like a doctor reading symptoms. A fever and a rash suggest one thing; a cough and a sore throat suggest another. "Contiguous" + "longest" is a symptom of sliding window; "minimum moves" on a grid is a symptom of BFS.` },
        { t: "quiz", label: "Which pattern?", q: "Find the length of the longest substring with no repeated characters.", options: ["Sliding window", "Binary search", "Heap", "Backtracking"], answer: 0, explain: `"Longest" + "substring" (contiguous) + a condition on what's inside = sliding window: grow the right edge, shrink the left when a repeat appears.` },
        { t: "quiz", label: "Which pattern?", q: "Return the k most frequent words in a huge list.", options: ["Two pointers", "Counting with a dict, then a heap (or sort)", "DP", "BFS"], answer: 1, explain: `Count with a dict (hashing), then pick the top k with <code>heapq.nlargest</code>, which is O(n log k).` },
        { t: "quiz", label: "Which pattern?", q: "A knight is on a chessboard. What's the minimum number of moves to reach a target square?", options: ["DFS", "BFS", "Greedy: always move closer", "Sorting"], answer: 1, explain: `"Minimum number of moves" with every move costing the same = BFS. It explores all squares 1 move away, then 2 moves away, and so on, so the first time it reaches the target is the shortest.` },
        { t: "quiz", label: "Which pattern?", q: "Generate every valid arrangement of n pairs of brackets, like (()) and ()().", options: ["Backtracking", "Binary search", "Sliding window", "Heap"], answer: 0, explain: `"Every" arrangement means you have to build them all: backtracking. Add "(" or ")" when allowed, recurse, undo.` },
        { t: "quiz", label: "Which pattern?", q: "Bananas in piles; you eat at speed k per hour. What's the smallest k that finishes all piles within h hours?", options: ["DP", "Binary search on the answer", "Stack", "Greedy by biggest pile"], answer: 1, explain: `If speed k works, any faster speed also works. That "yes from some point on" shape means you can binary search on k between 1 and the biggest pile.` },
        { t: "predict", code: `import heapq
nums = [5, 1, 8, 3, 9, 2]
print(heapq.nlargest(3, nums))
h = []
for x in nums:
    heapq.heappush(h, x)
    if len(h) > 3:
        heapq.heappop(h)
print(sorted(h))`, answer: "[9, 8, 5]\n[5, 8, 9]", explain: `nlargest gives the top 3 biggest first. The manual version keeps a min-heap of size 3: whenever it grows to 4, the smallest is thrown out, so the 3 largest survive.` },
        { t: "predict", code: `from collections import deque
graph = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"], "D": ["F"], "E": ["F"], "F": []}
dist = {"A": 0}
q = deque(["A"])
while q:
    node = q.popleft()
    for nxt in graph[node]:
        if nxt not in dist:
            dist[nxt] = dist[node] + 1
            q.append(nxt)
print(dist["F"], len(dist))`, answer: "3 6", explain: `BFS visits level by level: A (0), then B and C (1), then D and E (2), then F (3). All 6 nodes get a distance. D is reached first via B, so reaching it again via C is ignored.` },
        { t: "parsons", q: "Order this sliding-window solution for \"longest substring without repeats\". It should print 3.", lines: [
          "def longest_unique(s):",
          "    seen, left, best = {}, 0, 0",
          "    for right, ch in enumerate(s):",
          "        if ch in seen and seen[ch] >= left:",
          "            left = seen[ch] + 1",
          "        seen[ch], best = right, max(best, right - left + 1)",
          "    return best",
          "print(longest_unique('abcabcbb'))",
        ], output: "3", explain: `The window is s[left..right]. When ch already appears inside the window, jump left past its previous position. Then record where ch was seen and update the best window length. "abc" is the longest: 3.` },
        { t: "quiz", label: "Complexity check", q: "n can be up to 200,000. Which solution is fast enough?", options: ["Check every pair: O(n²)", "Sort, then one pass: O(n log n)", "Try every subset: O(2<sup>n</sup>)", "All of them"], answer: 1, explain: `200,000² is 40 billion steps: far too slow. O(n log n) is about 3.5 million: comfortable. Constraints tell you which patterns are even allowed.` },
      ],
      simpler: `<p>Before coding, ask three questions: <b>What does the input look like?</b> (sorted list, string, grid, graph). <b>What do they want?</b> (best, count, all, yes/no). <b>How big is it?</b> Then match those answers to the table. "Longest piece of a string" → window. "All arrangements" → backtracking. "Fewest moves" → BFS. "Count/min/max with choices" → DP.</p>`,
      exercises: [
        {
          id: "m21-l8-e1",
          title: "Problem A: pairs that add up",
          prompt: `<p>Write <code>count_pairs(nums, target)</code> that returns how many index pairs <code>i &lt; j</code> have <code>nums[i] + nums[j] == target</code>. Lists can have 3,000+ numbers, so checking every pair is too slow.</p><pre class="expected">count_pairs([1, 5, 7, -1, 5], 6) -> 3\ncount_pairs([1, 1, 1, 1], 2) -> 6\ncount_pairs([], 4) -> 0</pre><p><i>Which pattern is it? Decide before you code.</i></p>`,
          starter: `def count_pairs(nums, target):
    pass
`,
          hints: ["Signal: \"pairs that add up\" → have I seen the number I need before?", "Walk through the list once with a dict that counts how many times each value has appeared so far.", "For each x, add <code>seen.get(target - x, 0)</code> to the answer, then record x."],
          solution: `def count_pairs(nums, target):
    seen = {}
    count = 0
    for x in nums:
        count += seen.get(target - x, 0)
        seen[x] = seen.get(x, 0) + 1
    return count`,
          explain: `<p><b>Hashing.</b> Every earlier number equal to <code>target - x</code> forms a pair with x. The dict answers "how many of those have I seen?" in O(1), so the whole thing is O(n) instead of O(n²).</p>`,
          tests: `
import random, time
def ref(nums, t):
    return sum(1 for i in range(len(nums)) for j in range(i + 1, len(nums)) if nums[i] + nums[j] == t)
assert callable(globals().get("count_pairs")), "I can't find count_pairs."
cases = [([1, 5, 7, -1, 5], 6), ([1, 1, 1, 1], 2), ([], 4), ([3], 6), ([3, 3], 6), ([0, 0, 0], 0), ([2, 4, 6, 8], 10)]
random.seed(20)
for _ in range(25):
    cases.append(([random.randint(-5, 5) for _ in range(random.randint(0, 20))], random.randint(-6, 6)))
for nums, t in cases:
    got = count_pairs(list(nums), t)
    assert got == ref(nums, t), "count_pairs(" + str(nums) + ", " + str(t) + ") should be " + str(ref(nums, t)) + ", but you returned " + repr(got)
big = [random.randint(1, 10 ** 6) for _ in range(3000)]
t0 = time.perf_counter()
count_pairs(big, 777777)
el = time.perf_counter() - t0
assert el < 0.1, "Correct, but 3,000 numbers took " + str(round(el, 2)) + " seconds. Avoid checking every pair."
`,
        },
        {
          id: "m21-l8-e2",
          title: "Problem B: shortest subarray reaching a sum",
          prompt: `<p>Given a list of <b>positive</b> numbers and a target, write <code>min_len(nums, target)</code> that returns the length of the shortest <b>contiguous</b> piece whose sum is at least <code>target</code>, or 0 if there's none.</p><pre class="expected">min_len([2, 3, 1, 2, 4, 3], 7) -> 2   ([4, 3])\nmin_len([1, 4, 4], 4) -> 1\nmin_len([1, 1, 1], 5) -> 0</pre>`,
          starter: `def min_len(nums, target):
    pass
`,
          hints: ["Signals: contiguous + shortest + all numbers positive → sliding window.", "Grow the window by moving <code>right</code> and adding to a running sum.", "While the sum is at least the target, record the length and shrink from the left (subtract <code>nums[left]</code>, then <code>left += 1</code>)."],
          solution: `def min_len(nums, target):
    left = total = 0
    best = float("inf")
    for right, x in enumerate(nums):
        total += x
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best == float("inf") else best`,
          explain: `<p><b>Sliding window.</b> Because all numbers are positive, adding makes the sum bigger and removing makes it smaller, so the window can expand and shrink without missing anything. Each index enters and leaves at most once: O(n).</p>`,
          tests: `
import random
def ref(nums, t):
    best = 0
    for i in range(len(nums)):
        s = 0
        for j in range(i, len(nums)):
            s += nums[j]
            if s >= t:
                if best == 0 or j - i + 1 < best:
                    best = j - i + 1
                break
    return best
assert callable(globals().get("min_len")), "I can't find min_len."
cases = [([2, 3, 1, 2, 4, 3], 7), ([1, 4, 4], 4), ([1, 1, 1], 5), ([], 3), ([10], 5), ([1, 2, 3, 4, 5], 11), ([5, 1, 3, 5, 10, 7, 4, 9, 2, 8], 15)]
random.seed(21)
for _ in range(30):
    cases.append(([random.randint(1, 9) for _ in range(random.randint(0, 15))], random.randint(1, 30)))
for nums, t in cases:
    got = min_len(list(nums), t)
    assert got == ref(nums, t), "min_len(" + str(nums) + ", " + str(t) + ") should be " + str(ref(nums, t)) + ", but you returned " + repr(got)
`,
        },
        {
          id: "m21-l8-e3",
          title: "Problem C: days until a warmer day",
          prompt: `<p>Given daily temperatures, write <code>days_to_warmer(temps)</code> that returns a list where position i says how many days you wait after day i for a <b>warmer</b> temperature (0 if never). It must handle 5,000+ days quickly.</p><pre class="expected">days_to_warmer([73, 74, 75, 71, 69, 72, 76, 73]) -> [1, 1, 4, 2, 1, 1, 0, 0]\ndays_to_warmer([30, 30]) -> [0, 0]</pre>`,
          starter: `def days_to_warmer(temps):
    pass
`,
          hints: ["Signal: \"next greater element\" → a stack.", "Keep a stack of <b>indexes</b> of days still waiting for a warmer day. Their temperatures go down from bottom to top.", "For each day i: while the stack isn't empty and <code>temps[i]</code> is warmer than the day on top, pop it and set <code>answer[popped] = i - popped</code>. Then push i."],
          solution: `def days_to_warmer(temps):
    answer = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer`,
          explain: `<p><b>Monotonic stack.</b> The stack holds days that haven't found a warmer day yet. A warm day "answers" every colder day on top of the stack. Each index is pushed and popped at most once, so it's O(n), not O(n²).</p>`,
          tests: `
import random, time
def ref(t):
    out = []
    for i in range(len(t)):
        d = 0
        for j in range(i + 1, len(t)):
            if t[j] > t[i]:
                d = j - i
                break
        out.append(d)
    return out
assert callable(globals().get("days_to_warmer")), "I can't find days_to_warmer."
cases = [[73, 74, 75, 71, 69, 72, 76, 73], [30, 30], [], [50], [30, 40, 50, 60], [60, 50, 40, 30], [30, 60, 90]]
random.seed(22)
cases += [[random.randint(30, 40) for _ in range(random.randint(0, 20))] for _ in range(25)]
for c in cases:
    got = days_to_warmer(list(c))
    assert got == ref(c), "days_to_warmer(" + str(c) + ") should be " + str(ref(c)) + ", but you returned " + repr(got)
big = list(range(5000, 0, -1))
t0 = time.perf_counter()
got = days_to_warmer(big)
el = time.perf_counter() - t0
assert el < 0.15, "Correct, but 5,000 cooling days took " + str(round(el, 2)) + " seconds. Use a stack so each day is handled once."
assert got == [0] * 5000, "For steadily falling temperatures every answer should be 0."
`,
        },
        {
          id: "m21-l8-e4",
          title: "Problem D: count the islands",
          prompt: `<p>A map is a grid of 1s (land) and 0s (water). Land cells touching up, down, left or right belong to the same island. Write <code>count_islands(grid)</code> that returns the number of islands. Don't change the grid you're given... or if you do, make a copy first.</p><pre class="expected">count_islands([[1, 1, 0, 0],\n               [1, 0, 0, 1],\n               [0, 0, 1, 1]]) -> 2\ncount_islands([[0]]) -> 0</pre>`,
          starter: `def count_islands(grid):
    pass
`,
          hints: ["Signal: \"connected regions\" → DFS or BFS.", "Loop over every cell. When you find land you haven't visited, that's a new island: count it, then visit all of its land.", "Use a <code>seen</code> set and a stack: pop a cell, push its unvisited land neighbours."],
          solution: `def count_islands(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    seen = set()
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and (r, c) not in seen:
                islands += 1
                stack = [(r, c)]
                seen.add((r, c))
                while stack:
                    cr, cc = stack.pop()
                    for nr, nc in ((cr + 1, cc), (cr - 1, cc), (cr, cc + 1), (cr, cc - 1)):
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                            seen.add((nr, nc))
                            stack.append((nr, nc))
    return islands`,
          explain: `<p><b>DFS</b> with an explicit stack (safer than recursion on big maps). Every time the outer loop finds unvisited land, a new island starts, and the inner loop floods the whole island so it isn't counted again. Each cell is visited once: O(rows × cols).</p>`,
          tests: `
import random
def ref(g):
    if not g:
        return 0
    R, C = len(g), len(g[0])
    parent = {}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                parent[(r, c)] = (r, c)
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                for nr, nc in ((r + 1, c), (r, c + 1)):
                    if nr < R and nc < C and g[nr][nc] == 1:
                        parent[find((r, c))] = find((nr, nc))
    return len({find(k) for k in parent})
assert callable(globals().get("count_islands")), "I can't find count_islands."
cases = [[[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]], [[0]], [[1]], [], [[1, 0, 1, 0, 1]], [[1, 1], [1, 1]], [[1, 0], [0, 1]]]
random.seed(23)
for _ in range(25):
    R, C = random.randint(1, 9), random.randint(1, 9)
    cases.append([[1 if random.random() < 0.45 else 0 for _ in range(C)] for _ in range(R)])
for g in cases:
    copy = [row[:] for row in g]
    got = count_islands(copy)
    assert got == ref(g), "count_islands(" + str(g) + ") should be " + str(ref(g)) + ", but you returned " + repr(got)
big = [[1] * 60 for _ in range(60)]
assert count_islands(big) == 1, "A 60x60 grid of land is one island. (If you used recursion, it may have gone too deep: try a stack.)"
`,
        },
        {
          id: "m21-l8-e5",
          title: "Problem E: eating speed",
          prompt: `<p>There are piles of bananas and <code>h</code> hours. Each hour you pick one pile and eat up to <code>k</code> bananas from it (if the pile has fewer, you finish it and wait for the hour to end). Write <code>min_speed(piles, h)</code> that returns the smallest whole number <code>k</code> that lets you finish everything within <code>h</code> hours. (<code>h</code> is always at least the number of piles.)</p><pre class="expected">min_speed([3, 6, 7, 11], 8) -> 4\nmin_speed([30, 11, 23, 4, 20], 5) -> 30\nmin_speed([30, 11, 23, 4, 20], 6) -> 23</pre>`,
          starter: `def min_speed(piles, h):
    pass
`,
          hints: ["Hours needed at speed k: each pile takes <code>ceil(pile / k)</code> hours, which is <code>(pile + k - 1) // k</code>.", "If speed k works, every faster speed works too. That means: binary search on k.", "Search between <code>lo = 1</code> and <code>hi = max(piles)</code>. If mid works, try lower (<code>hi = mid</code>); otherwise <code>lo = mid + 1</code>."],
          solution: `def min_speed(piles, h):
    def hours(k):
        return sum((p + k - 1) // k for p in piles)
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if hours(mid) <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
          explain: `<p><b>Binary search on the answer.</b> There's no sorted list here; we're searching over possible speeds. The yes/no question "can I finish at speed k?" switches from no to yes at exactly one point, and binary search finds it in O(log(max pile)) checks.</p>`,
          tests: `
import random, time
def ref(piles, h):
    k = 1
    while sum((p + k - 1) // k for p in piles) > h:
        k += 1
    return k
assert callable(globals().get("min_speed")), "I can't find min_speed."
cases = [([3, 6, 7, 11], 8), ([30, 11, 23, 4, 20], 5), ([30, 11, 23, 4, 20], 6), ([1], 1), ([1000], 10), ([5, 5, 5], 15), ([9, 8], 2)]
random.seed(24)
for _ in range(25):
    piles = [random.randint(1, 60) for _ in range(random.randint(1, 8))]
    cases.append((piles, len(piles) + random.randint(0, 20)))
for piles, h in cases:
    got = min_speed(list(piles), h)
    assert got == ref(piles, h), "min_speed(" + str(piles) + ", " + str(h) + ") should be " + str(ref(piles, h)) + ", but you returned " + repr(got)
t0 = time.perf_counter()
got = min_speed([10 ** 9] * 10, 10)
el = time.perf_counter() - t0
assert el < 0.2, "Too slow for huge piles. Don't try every speed one by one."
assert got == 10 ** 9, "min_speed([10**9] * 10, 10) should be 10**9."
`,
        },
      ],
      recap: [
        "Read the signals: input shape, what's asked, and the size limits.",
        "Pairs/seen before → hashing. Sorted + pairs → two pointers. Contiguous longest/shortest → window.",
        "\"Smallest that works\" → binary search on the answer. Next greater → monotonic stack. Top k → heap.",
        "All arrangements → backtracking. Fewest moves → BFS. Regions → DFS. Count/min/max with choices → DP.",
        "Always start from a brute force, then remove the repeated work.",
      ],
    },
  ],
});

// ── ENRICHMENT (depth pass: added explanations; exercises unchanged) ──
(function () {
  const E = {"m21-l1": {"fun": "Spell-checkers, DNA comparison in biology, and the \"smart\" line breaks in documents and e-books all use dynamic programming: solve small pieces once, store them, and build the big answer from them.", "mistake": "Using a memo dictionary as a default argument, <code>def fib(n, memo={})</code>. It quietly survives between separate calls and can mix results. Create it inside a wrapper, or use <code>@functools.lru_cache</code>."}, "m21-l2": {"fun": "Ride-sharing price calculations and vending machines giving change are classic coin-change problems. Streaming services planning which ads to show in a break use similar 1D DP.", "mistake": "Initialising coin-change with 0 instead of infinity: if <code>dp = [0] * (amount + 1)</code>, every <code>min</code> stays 0. Use <code>float(\"inf\")</code> for \"impossible so far\" and <code>dp[0] = 0</code>."}, "m21-l3": {"fun": "Word break is how search engines and phone keyboards split \"icecreamshop\" into \"ice cream shop\". Decode ways is the logic behind old SMS number encodings.", "mistake": "In counting ways, looping in the wrong order. For \"number of combinations\" put the <b>coins on the outer loop</b> and amounts inside; swapping them counts 1+2 and 2+1 separately (that's permutations).", "simpler": "<p>Counting ways is like counting routes up a staircase: the number of ways to reach a step is the ways to reach the step below plus the ways to reach two steps below. You fill a small table from the bottom up, and each number only uses ones you already wrote.</p>"}, "m21-l4": {"why": "<p>Walk through a 3 × 3 grid with no obstacles. The top row and left column are all 1: there's only one way to reach them (straight along the edge). Then each inside cell is <b>above + left</b>: the middle cell is 1 + 1 = 2, the cell to its right is 1 + 2 = 3, and the bottom-right corner is 3 + 3 = 6. Six paths, and we never listed a single one. That's the power of DP: you count by adding up small answers instead of exploring every route.</p>", "fun": "Robots planning paths in warehouses, and image-editing tools that find the cheapest \"seam\" to cut when resizing a photo (seam carving), use 2D grid DP.", "mistake": "Forgetting the first row and column. A cell in the top row can only be reached from the left, so <code>dp[0][j]</code> needs its own rule. With obstacles, once an edge cell is blocked, every cell after it on that edge is 0.", "simpler": "<p>Picture a city grid where you may only walk right or down. The number of ways to reach a corner is the ways to reach the corner above it plus the corner to its left. Fill the grid row by row and the bottom-right cell holds the answer.</p>"}, "m21-l5": {"fun": "Edit distance is behind \"Did you mean…?\" in Google, autocorrect on your phone, and plagiarism checkers. LCS is how <code>git diff</code> shows which lines changed between two versions of code.", "mistake": "Off-by-one in the table: the table is <code>(len(a) + 1) × (len(b) + 1)</code>, and row 0 / column 0 mean \"empty string\". Comparing <code>a[i]</code> instead of <code>a[i - 1]</code> skips the first letter."}, "m21-l6": {"fun": "Choosing which items to pack in a flight's weight limit, picking projects for a budget, and loading delivery trucks are knapsack problems. Investors use the same idea to choose investments under a cash limit.", "mistake": "In the 1D 0/1-knapsack, looping capacity upwards: <code>for w in range(wt, cap + 1)</code> lets the same item be used many times. Loop <b>downwards</b> (<code>range(cap, wt - 1, -1)</code>) so each item is used once."}, "m21-l7": {"fun": "Scheduling the most meetings in one room, Huffman coding (used in ZIP files and JPEG images) and choosing the fewest coins in real currencies are greedy algorithms.", "mistake": "Assuming greedy always works. With coins [1, 3, 4] and amount 6, greedy picks 4 + 1 + 1 (3 coins), but 3 + 3 uses only 2. If you can't explain why the greedy choice is always safe, use DP.", "simpler": "<p>Greedy means: always take the best-looking option right now and never look back. For meetings, always pick the one that ends earliest, because it leaves the most time for others. It's fast and simple, but only safe when you can prove \"best now\" never hurts later.</p>"}, "m21-l8": {"why": "<h3>How to read a problem like a pro</h3><p>In real interviews nobody tells you the pattern. Read the problem twice and underline the <b>signal words</b>. \"Sorted\" hints at binary search or two pointers. \"Contiguous subarray\" or \"substring\" hints at a sliding window or prefix sums. \"Have we seen this before?\" or \"count\" hints at a hash map. \"Next greater\" hints at a monotonic stack. \"Top k\" or \"k-th\" means a heap. \"All combinations\" means backtracking. \"Grid\", \"connected\", \"islands\" or \"network\" means BFS/DFS. \"Minimum number of ways / cost\" with overlapping choices means DP.</p><p>Then do a quick <b>brute-force first</b>: what's the slow, obvious solution and how slow is it? The constraints tell you how fast you must be. With n up to 100,000, O(n²) is too slow, so you need O(n) or O(n log n), which usually means a hash map, sorting, two pointers, a window or a heap.</p><p>Finally, test on a tiny example by hand before coding. If your plan works on [3, 1, 2] in your notebook, it will work in Python too. Pattern spotting is a skill that grows with practice: after 20 problems, you'll start recognising them in the first minute.</p>", "fun": "This is exactly what happens in interviews at Google, Amazon and Microsoft: a story-style question with no hints. Interviewers mostly want to hear you say \"this looks like a sliding window because it asks about a contiguous range\".", "mistake": "Jumping straight into code. If you start typing before you know the pattern, you'll often build a slow brute force and run out of time. Spend the first few minutes naming the pattern, the data structure and the complexity.", "simpler": "<p>Spotting a pattern is like recognising a song from its first few notes. Certain words in a problem are the \"notes\": sorted, window, top k, all combinations, grid. Learn the signals, and the right tool comes to mind quickly.</p>"}};
  const X = {"m21-l2-e1": "<p><b>Line by line:</b></p><ol><li>Set <b>prev2</b> and <b>prev1</b> at the same time to <code>0, 0</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over each item in <code>nums</code>, calling it <code>x</code>. End with <code>:</code>.</li><li>Set <b>prev2</b> and <b>prev1</b> at the same time to <code>prev1, max(prev1, prev2 + x)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Give back (return) <code>prev1</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l3-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>dp</b> and set it to <code>[1] + [0] * amount</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over each item in <code>coins</code>, calling it <code>c</code>. End with <code>:</code>.</li><li>Start a loop where <code>a</code> goes through the numbers from <code>c</code> up to (but not including) <code>amount + 1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>dp[a - c]</code> to <code>dp[a]</code> (use <code>+=</code>). <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Give back (return) <code>dp[amount]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l3-e2": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>dp</b> and set it to <code>[1] * len(nums)</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a loop where <code>i</code> goes through the numbers from 0 up to (but not including) <code>len(nums)</code>. End with <code>:</code>.</li><li>Start a loop where <code>j</code> goes through the numbers from 0 up to (but not including) <code>i</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>nums[j] &lt; nums[i]</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>max(dp[i], dp[j] + 1)</code> in <code>dp</code> at <code>i</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>max(dp) if dp else 0</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l4-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>dp</b> and set it to <code>[[1] * cols for _ in range(rows)]</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a loop where <code>r</code> goes through the numbers from <code>1</code> up to (but not including) <code>rows</code>. End with <code>:</code>.</li><li>Start a loop where <code>c</code> goes through the numbers from <code>1</code> up to (but not including) <code>cols</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>dp[r - 1][c] + dp[r][c - 1]</code> in <code>dp</code> at <code>r][c</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Give back (return) <code>dp[rows - 1][cols - 1]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l4-e2": "<p><b>Line by line:</b></p><ol><li>Otherwise, check if <code>r == 0 and c == 0</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Store <code>1</code> in <code>dp</code> at <code>r][c</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>up</b> and set it to <code>dp[r - 1][c] if r &gt; 0 else 0</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>left</b> and set it to <code>dp[r][c - 1] if c &gt; 0 else 0</code>.</li><li>Store <code>up + left</code> in <code>dp</code> at <code>r][c</code>.</li></ol>", "m21-l4-e3": "<p><b>Line by line:</b></p><ol><li>Set <b>rows</b> and <b>cols</b> at the same time to <code>len(grid), len(grid[0])</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>dp</b> and set it to <code>[[0] * cols for _ in range(rows)]</code>.</li><li>Start a loop where <code>r</code> goes through the numbers from 0 up to (but not including) <code>rows</code>. End with <code>:</code>.</li><li>Start a loop where <code>c</code> goes through the numbers from 0 up to (but not including) <code>cols</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>grid[r][c]</code> in <code>dp</code> at <code>r][c</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise, check if <code>r == 0</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Store <code>dp[r][c - 1] + grid[r][c]</code> in <code>dp</code> at <code>r][c</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise, check if <code>c == 0</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Store <code>dp[r - 1][c] + grid[r][c]</code> in <code>dp</code> at <code>r][c</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise (when nothing above was true): write <code>else:</code> <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Store <code>grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])</code> in <code>dp</code> at <code>r][c</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>dp[-1][-1]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l5-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>dp</b> and set it to <code>[[0] * (len(b) + 1) for _ in range(len(a) + 1)]</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a loop where <code>i</code> goes through the numbers from <code>1</code> up to (but not including) <code>len(a) + 1</code>. End with <code>:</code>.</li><li>Start a loop where <code>j</code> goes through the numbers from <code>1</code> up to (but not including) <code>len(b) + 1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>a[i - 1] == b[j - 1]</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>dp[i - 1][j - 1] + 1</code> in <code>dp</code> at <code>i][j</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise (when nothing above was true): write <code>else:</code> <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Store <code>max(dp[i - 1][j], dp[i][j - 1])</code> in <code>dp</code> at <code>i][j</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>dp[len(a)][len(b)]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l5-e3": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>dp</b> and set it to <code>[[0] * (len(b) + 1) for _ in range(len(a) + 1)]</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a loop where <code>i</code> goes through the numbers from <code>1</code> up to (but not including) <code>len(a) + 1</code>. End with <code>:</code>.</li><li>Start a loop where <code>j</code> goes through the numbers from <code>1</code> up to (but not including) <code>len(b) + 1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>a[i - 1] == b[j - 1]</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>dp[i - 1][j - 1] + 1</code> in <code>dp</code> at <code>i][j</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise (when nothing above was true): write <code>else:</code> <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Store <code>max(dp[i - 1][j], dp[i][j - 1])</code> in <code>dp</code> at <code>i][j</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>dp[-1][-1]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l5-e4": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>t</b> and set it to <code>s[::-1]</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>n</b> and set it to <code>len(s)</code>.</li><li>Make a variable called <b>dp</b> and set it to <code>[[0] * (n + 1) for _ in range(n + 1)]</code>.</li><li>Start a loop where <code>i</code> goes through the numbers from <code>1</code> up to (but not including) <code>n + 1</code>. End with <code>:</code>.</li><li>Start a loop where <code>j</code> goes through the numbers from <code>1</code> up to (but not including) <code>n + 1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>s[i - 1] == t[j - 1]</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>dp[i - 1][j - 1] + 1</code> in <code>dp</code> at <code>i][j</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise (when nothing above was true): write <code>else:</code> <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Store <code>max(dp[i - 1][j], dp[i][j - 1])</code> in <code>dp</code> at <code>i][j</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>dp[n][n]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l6-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>dp</b> and set it to <code>[0] * (cap + 1)</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over <code>weights</code> and <code>values</code> side by side with <code>zip</code>, naming the pair <code>w, v</code>.</li><li>Start a loop where <code>c</code> goes through the numbers from <code>cap</code> towards <code>w - 1</code>, stepping by <code>-1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>max(dp[c], dp[c - w] + v)</code> in <code>dp</code> at <code>c</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Give back (return) <code>dp[cap]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l6-e2": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>total</b> and set it to <code>sum(nums)</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Check if <code>total % 2</code>. End with <code>:</code>.</li><li>Give back (return) <code>False</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>half</b> and set it to <code>total // 2</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>dp</b> and set it to <code>[True] + [False] * half</code>.</li><li>Loop over each item in <code>nums</code>, calling it <code>x</code>. End with <code>:</code>.</li><li>Start a loop where <code>s</code> goes through the numbers from <code>half</code> towards <code>x - 1</code>, stepping by <code>-1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>dp[s] or dp[s - x]</code> in <code>dp</code> at <code>s</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Give back (return) <code>dp[half]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l6-e3": "<p><b>Line by line:</b></p><ol><li>Start a loop where <code>c</code> goes through the numbers from <code>cap</code> towards <code>w - 1</code>, stepping by <code>-1</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li></ol>", "m21-l7-e2": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>far</b> and set it to 0. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over <code>nums</code> with <code>enumerate</code>, so you get the position and the item each time (<code>i, step</code>).</li><li>Check if <code>i &gt; far</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Give back (return) <code>False</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Update <b>far</b> to <code>max(far, i + step)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Give back (return) <code>True</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l8-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>seen</b> and set it to an empty dictionary. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>count</b> and set it to 0.</li><li>Loop over each item in <code>nums</code>, calling it <code>x</code>. End with <code>:</code>.</li><li>Add <code>seen.get(target - x, 0)</code> to <code>count</code> (use <code>+=</code>). <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>seen.get(x, 0) + 1</code> in <code>seen</code> at <code>x</code>.</li><li>Give back (return) <code>count</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l8-e2": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>left</b> and set it to <code>total = 0</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>best</b> and set it to <code>float(&quot;inf&quot;)</code>.</li><li>Loop over <code>nums</code> with <code>enumerate</code>, so you get the position and the item each time (<code>right, x</code>).</li><li>Add <code>x</code> to <code>total</code> (use <code>+=</code>). <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Keep repeating while <code>total &gt;= target</code> is true. End with <code>:</code>.</li><li>Update <b>best</b> to <code>min(best, right - left + 1)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Subtract <code>nums[left]</code> from <code>total</code> (use <code>-=</code>).</li><li>Add <code>1</code> to <code>left</code> (use <code>+=</code>).</li><li>Give back (return) <code>0 if best == float(&quot;inf&quot;) else best</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m21-l8-e3": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>answer</b> and set it to <code>[0] * len(temps)</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>stack</b> and set it to an empty list.</li><li>Loop over <code>temps</code> with <code>enumerate</code>, so you get the position and the item each time (<code>i, t</code>).</li><li>Keep repeating while <code>stack and temps[stack[-1]] &lt; t</code> is true. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Make a variable called <b>j</b> and set it to <code>stack.pop()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>i - j</code> in <code>answer</code> at <code>j</code>.</li><li>Add <code>i</code> to the end of the list <b>stack</b>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Give back (return) <code>answer</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>"};
  const H = {};
  const mod = COURSE.modules.find(m => m.id === "m21");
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
