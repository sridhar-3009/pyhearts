COURSE.add({
  id: "m18",
  title: "Stacks, Queues & Linked Lists",
  tagline: "Last-in-first-out, first-in-first-out, and chains of nodes: the data structures behind undo buttons, browsers and BFS.",
  lessons: [
    {
      id: "m18-l1",
      title: "The stack pattern",
      minutes: 22,
      intro: "Whenever the most recent thing matters most, reach for a stack.",
      body: [
        { t: "text", html: `<p>A <b>stack</b> is a pile where you only touch the top: you <b>push</b> onto the top and <b>pop</b> off the top. The last thing in is the first thing out (<b>LIFO</b>). In Python, a list is a perfect stack: <code>append</code> pushes and <code>pop()</code> pops, both O(1).</p>
<h3>How to recognise a stack problem</h3><ul>
<li><b>Matching pairs</b>: brackets, HTML tags, quotes. The most recent opener must be closed first.</li>
<li><b>Undo / cancel</b>: a backspace cancels the most recent character; ".." in a path cancels the most recent folder.</li>
<li><b>Nesting</b>: anything inside something inside something (expressions, folders, recursion).</li>
<li>You need to remember things and come back to them <b>in reverse order</b>.</li></ul>` },
        { t: "analogy", html: `A stack of plates in a canteen. You put clean plates on top and take plates from the top. You'd never pull one out from the bottom. The browser's Back button works the same way: the page you visited most recently is the first one you go back to.` },
        { t: "code", code: `def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)                  # remember the opener
        elif ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False                  # closer with no matching opener
            stack.pop()                       # matched: forget that opener
    return not stack                          # anything left was never closed

print(is_valid("{[()]}"), is_valid("([)]"), is_valid("(("))`, run: true },
        { t: "table", head: ["char", "action", "stack after"], rows: [
          ["{", "push", "{"],
          ["[", "push", "{ ["],
          ["(", "push", "{ [ ("],
          [")", "top is ( : matches, pop", "{ ["],
          ["]", "top is [ : matches, pop", "{"],
          ["}", "top is { : matches, pop", "(empty)"],
          ["end", "stack empty: valid", ""],
        ], caption: "is_valid(\"{[()]}\")" },
        { t: "text", html: `<p>The same push / pop rhythm solves "cancel the last thing" problems. For a string where <code>#</code> means backspace, push letters and pop on <code>#</code>. For a file path like <code>/home/hari/../docs</code>, push folder names and pop on <code>..</code>.</p>` },
        { t: "predict", code: `stack = []
for word in ["a", "b", "#", "c", "#", "#", "d"]:
    if word == "#":
        if stack:
            stack.pop()
    else:
        stack.append(word)
print(stack)`, answer: "['d']", explain: "Push a, push b, # pops b, push c, # pops c, # pops a, push d. Only d is left. Note the check 'if stack': a # on an empty stack does nothing instead of crashing." },
        { t: "predict", code: `parts = "/home//hari/./docs/../photos/".split("/")
print(parts)`, answer: "['', 'home', '', 'hari', '.', 'docs', '..', 'photos', '']", explain: "split('/') cuts at every slash, so a leading slash, a double slash and a trailing slash all produce empty strings. In simplify_path you'll skip '' and '.', pop on '..', and push everything else." },
        { t: "parsons", q: "Rebuild the backspace processor: '#' deletes the previous character.", lines: [
          "def apply_backspaces(s):",
          "    stack = []",
          "    for ch in s:",
          "        if ch == '#':",
          "            if stack:",
          "                stack.pop()",
          "        else:",
          "            stack.append(ch)",
          "    return ''.join(stack)",
          "print(apply_backspaces('hel#llo##p'))",
        ], output: "help", explain: "Letters are pushed; each # pops the most recent one (if there is one). 'hel#llo##p': h e l, # removes l, then l l o, ## removes o and l, then p. That leaves h e l p." },
        { t: "quiz", label: "Which pattern?", q: "A drawing app needs an Undo button that reverses the most recent action first, then the one before, and so on.", options: ["Queue", "Stack", "Binary search", "Sorting"], answer: 1, explain: "Most recent first is LIFO, which is exactly a stack: push every action, and Undo pops the top." },
        { t: "quiz", label: "Complexity check", q: "What are the time and extra space of is_valid on a string of length n?", options: ["O(1) time, O(1) space", "O(n) time, O(n) space", "O(n²) time, O(1) space", "O(log n) time, O(n) space"], answer: 1, explain: "Each character is pushed or popped at most once: O(n) time. In the worst case (all openers) the stack holds n characters: O(n) space." },
      ],
      simpler: `<p>Think of writing on a whiteboard with an eraser that can only erase the last letter you wrote. Every new letter goes at the end; every "erase" removes the newest letter. That "only the newest one" rule is a stack.</p><p>For brackets: every <code>(</code> waits for its <code>)</code>. The bracket that's been waiting the <i>shortest</i> time must be closed first, so keep the waiting ones on a stack.</p>`,
      exercises: [
        {
          id: "m18-l1-e1",
          title: "Make it fast: a stack that knows its minimum",
          prompt: `<p>Write a class <code>MinStack</code> with <code>push(x)</code>, <code>pop()</code> (removes and returns the top), <code>top()</code> and <code>get_min()</code> (the smallest value currently in the stack). <b>All four must be O(1).</b></p><p>The starter works, but <code>get_min</code> scans the whole stack. The checker pushes 15,000 items and calls get_min 15,000 times: it must take under 0.3 seconds.</p>`,
          starter: `class MinStack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, x):\n        self.items.append(x)\n\n    def pop(self):\n        return self.items.pop()\n\n    def top(self):\n        return self.items[-1]\n\n    def get_min(self):\n        return min(self.items)   # O(n) every time!\n`,
          hints: [
            "Keep a second stack, <code>self.mins</code>, where <code>mins[i]</code> is the minimum of <code>items[0..i]</code>.",
            "On push: append <code>x</code> if mins is empty, otherwise <code>min(x, self.mins[-1])</code>.",
            "On pop: pop from both stacks. Then get_min is just <code>self.mins[-1]</code>.",
          ],
          solution: `class MinStack:\n    def __init__(self):\n        self.items = []\n        self.mins = []\n\n    def push(self, x):\n        self.items.append(x)\n        if self.mins:\n            self.mins.append(min(x, self.mins[-1]))\n        else:\n            self.mins.append(x)\n\n    def pop(self):\n        self.mins.pop()\n        return self.items.pop()\n\n    def top(self):\n        return self.items[-1]\n\n    def get_min(self):\n        return self.mins[-1]`,
          explain: `<p>The trick is to <b>store the answer alongside each item</b>: each level of the stack remembers the minimum of everything at or below it. Popping removes that level's memory too, so the next minimum is already waiting underneath. Trading a little memory for speed is one of the most common moves in DSA.</p>`,
          tests: `
import time, random
s = MinStack()
s.push(5); s.push(3); s.push(7)
assert s.get_min() == 3, f"After pushing 5, 3, 7 the min is 3, got {s.get_min()}"
assert s.top() == 7, f"top() should be 7, got {s.top()}"
assert s.pop() == 7, "pop() should return 7"
s.push(1)
assert s.get_min() == 1, "After pushing 1 the min is 1"
s.pop()
assert s.get_min() == 3, "After popping 1 the min is back to 3"
s.pop()
assert s.get_min() == 5, "After popping 3 the min is 5"
s.push(5)
s.pop()
assert s.get_min() == 5, "Duplicates: push 5 onto [5], pop it, min should still be 5"
rng = random.Random(4)
s = MinStack(); model = []
for _ in range(3000):
    if model and rng.random() < 0.4:
        assert s.pop() == model.pop(), "pop() returned the wrong value"
    else:
        x = rng.randint(-100, 100); s.push(x); model.append(x)
    if model:
        assert s.get_min() == min(model), f"get_min() should be {min(model)}, got {s.get_min()}"
        assert s.top() == model[-1], "top() is wrong"
s = MinStack()
t0 = time.perf_counter()
for i in range(15000):
    s.push(15000 - i)
total = 0
for i in range(15000):
    total += s.get_min()
took = time.perf_counter() - t0
assert total == 15000, "get_min() gave wrong values on the big test"
assert took < 0.3, f"Correct, but it took {took:.2f}s. get_min must be O(1): store the minimum as you push."
`,
        },
        {
          id: "m18-l1-e2",
          title: "Backspace string compare",
          prompt: `<p>In these strings, <code>#</code> means backspace. Write <code>backspace_compare(s, t)</code> that returns True if both strings end up the same after applying the backspaces. A backspace on empty text does nothing.</p><pre class="expected">backspace_compare("ab#c", "ad#c")  ->  True   (both become "ac")\nbackspace_compare("a#c", "b")      ->  False  ("c" vs "b")\nbackspace_compare("a##c", "#a#c")  ->  True   (both become "c")</pre>`,
          starter: `def backspace_compare(s, t):\n    # your code here\n    return False\n`,
          hints: [
            "Write a helper that builds the final text with a stack (like the parsons exercise).",
            "Push normal characters; on <code>#</code>, pop only if the stack isn't empty.",
            "Compare <code>build(s) == build(t)</code>.",
          ],
          solution: `def backspace_compare(s, t):\n    def build(text):\n        stack = []\n        for ch in text:\n            if ch == "#":\n                if stack:\n                    stack.pop()\n            else:\n                stack.append(ch)\n        return "".join(stack)\n    return build(s) == build(t)`,
          explain: `<p>Each <code>#</code> cancels the most recent character, which is exactly what a stack's pop does. Building both results costs O(len(s) + len(t)). (There's also a clever O(1)-memory version that walks both strings from the end, a nice extra challenge.)</p>`,
          tests: `
def ref(s, t):
    def b(x):
        st = []
        for c in x:
            if c == "#":
                if st: st.pop()
            else: st.append(c)
        return st
    return b(s) == b(t)
cases = [("ab#c", "ad#c"), ("ab##", "c#d#"), ("a#c", "b"), ("a##c", "#a#c"), ("", ""), ("#", ""), ("abc", "abc"), ("abc#", "ab"), ("bxj##tw", "bxo#j##tw"), ("y#fo##f", "y#f#o##f"), ("a", "aa#a")]
for s, t in cases:
    got = backspace_compare(s, t)
    assert got == ref(s, t), f"backspace_compare({s!r}, {t!r}) should be {ref(s, t)}, got {got}"
`,
        },
        {
          id: "m18-l1-e3",
          title: "Simplify a file path",
          prompt: `<p>Write <code>simplify_path(path)</code> for absolute Unix-style paths. Rules: <code>.</code> means \"this folder\" (ignore it), <code>..</code> means \"go up one folder\" (does nothing at the root), several slashes in a row count as one, and the result starts with <code>/</code> and has no trailing slash. Any other name, even <code>...</code>, is a normal folder name.</p><pre class="expected">simplify_path("/home/")              ->  "/home"\nsimplify_path("/a/./b/../../c/")     ->  "/c"\nsimplify_path("/../")                ->  "/"\nsimplify_path("/home//hari/docs/..") ->  "/home/hari"</pre>`,
          starter: `def simplify_path(path):\n    # your code here\n    return path\n`,
          hints: [
            "<code>path.split(\"/\")</code> gives the pieces (with some empty strings).",
            "Skip <code>\"\"</code> and <code>\".\"</code>. For <code>\"..\"</code>, pop if the stack isn't empty. Push anything else.",
            "Join the result: <code>\"/\" + \"/\".join(stack)</code>.",
          ],
          solution: `def simplify_path(path):\n    stack = []\n    for part in path.split("/"):\n        if part == "" or part == ".":\n            continue\n        if part == "..":\n            if stack:\n                stack.pop()\n        else:\n            stack.append(part)\n    return "/" + "/".join(stack)`,
          explain: `<p>The stack holds the folders from the root down to where we are. ".." pops the current folder (going up), and a name pushes a new folder (going down). Joining the stack gives the clean path. O(n).</p>`,
          tests: `
import posixpath
cases = ["/home/", "/../", "/home//foo/", "/a/./b/../../c/", "/a/../../b/../c//.//", "/a//b////c/d//././/..", "/.../a/../b", "/", "/home//hari/docs/..", "/x/y/z/../../..", "/..hidden/."]
for p in cases:
    want = posixpath.normpath(p)
    if want.startswith("//"):
        want = want[1:]
    got = simplify_path(p)
    assert got == want, f"simplify_path({p!r}) should be {want!r}, got {got!r}"
`,
        },
        {
          id: "m18-l1-e4",
          title: "Fix the bug: brackets that never close",
          prompt: `<p>This bracket checker passes most tests, but it says <code>\"((\"</code> and <code>\"{[\"</code> are valid. Fix it with the smallest change you can.</p>`,
          starter: `def is_valid(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack[-1] != pairs[ch]:\n                return False\n            stack.pop()\n    return True\n\nprint(is_valid("()[]{}"))   # True, correct\nprint(is_valid("(("))       # says True, but should be False!\n`,
          hints: [
            "What's in the stack at the end for <code>\"((\"</code>?",
            "If any openers are still waiting at the end, they were never closed.",
            "Return <code>not stack</code> (True only if the stack is empty).",
          ],
          solution: `def is_valid(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack[-1] != pairs[ch]:\n                return False\n            stack.pop()\n    return not stack\n\nprint(is_valid("()[]{}"))\nprint(is_valid("(("))`,
          explain: `<p>The loop only catches closers that don't match. Openers that are never closed are still sitting in the stack when the loop ends. <code>return not stack</code> checks that every opener got its partner. "What's left over at the end?" is the second leftover question in this module.</p>`,
          tests: `
import random
def ref(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    st = []
    for c in s:
        if c in "([{": st.append(c)
        elif c in pairs:
            if not st or st[-1] != pairs[c]: return False
            st.pop()
    return not st
cases = ["()", "()[]{}", "(]", "([)]", "{[]}", "((", "{[", "", ")", "(()", "([{}])", "a(b)c"]
rng = random.Random(5)
for _ in range(300):
    cases.append("".join(rng.choice("()[]{}") for _ in range(rng.randint(0, 8))))
for s in cases:
    got = is_valid(s)
    assert got == ref(s), f"is_valid({s!r}) should be {ref(s)}, got {got}"
`,
        },
      ],
      recap: [
        "A stack is LIFO: push and pop at the top. A Python list does both in O(1).",
        "Use it for matching pairs, undo/cancel, nesting, and anything you revisit in reverse order.",
        "Always ask: what if the stack is empty when I pop? And what's left in it at the end?",
        "Storing extra info with each stack item (like the running minimum) can make queries O(1).",
      ],
    },
    {
      id: "m18-l2",
      title: "Monotonic stacks: next greater, warmer days, spans",
      minutes: 25,
      intro: "A stack kept in sorted order turns many O(n²) \"look ahead for the next bigger one\" problems into O(n).",
      body: [
        { t: "text", html: `<p>Problem: for each number in a list, find the <b>next number to its right that's bigger</b>. The obvious way looks ahead from every position: O(n²).</p>
<p>Smarter idea: walk left to right and keep a stack of positions that are <b>still waiting</b> for their answer. When a new number <code>x</code> arrives, every waiting number smaller than <code>x</code> has just found its answer: it's <code>x</code>! Pop them all, record x as their answer, then push x (it starts waiting too).</p>
<p>The stack always stays in <b>decreasing order</b> from bottom to top (that's why it's called <b>monotonic</b>), because anything smaller than a new arrival gets popped.</p>
<h3>How to recognise it</h3><ul><li>"Next greater / next smaller element", "previous greater / smaller".</li><li>"How many days until a warmer day?", "how many days has the price been at most today's?" (stock span).</li><li>"Nearest taller building", "how far can I see?", "largest rectangle".</li><li>A brute force that, for each item, scans forward or backward until something bigger or smaller appears.</li></ul>` },
        { t: "analogy", html: `People queue up facing forward, and each person is waiting to see someone taller than them walk in. When a tall person arrives, everyone shorter who is still waiting can stop and say "found them!". The people still waiting are always in order from tallest (who's been waiting longest) to shortest.` },
        { t: "code", code: `def next_greater(nums):
    answer = [-1] * len(nums)
    stack = []                        # indexes still waiting; their values decrease upward
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            answer[stack.pop()] = x   # x is the next greater value for that index
        stack.append(i)               # now i waits for its own answer
    return answer

print(next_greater([2, 1, 2, 4, 3]))`, run: true },
        { t: "table", head: ["i", "x", "popped (and answered)", "stack (indexes) after", "answer after"], rows: [
          ["0", "2", "-", "[0]", "[-1, -1, -1, -1, -1]"],
          ["1", "1", "- (2 is not < 1)", "[0, 1]", "[-1, -1, -1, -1, -1]"],
          ["2", "2", "index 1 (value 1) gets 2", "[0, 2]", "[-1, 2, -1, -1, -1]"],
          ["3", "4", "index 2 gets 4, index 0 gets 4", "[3]", "[4, 2, 4, -1, -1]"],
          ["4", "3", "- (4 is not < 3)", "[3, 4]", "[4, 2, 4, -1, -1]"],
        ], caption: "Indexes 3 and 4 never get popped: nothing bigger comes after them, so they keep -1." },
        { t: "text", html: `<p><b>Why is it O(n) when there's a loop inside a loop?</b> Every index is pushed exactly once and popped at most once. So across the whole run, the inner <code>while</code> does at most n pops in total. That kind of reasoning, counting total work instead of worst-case per step, is called <i>amortised</i> analysis.</p>
<p>Variations: store <b>indexes</b> (not values) when you need distances, like "how many days until warmer" (<code>i - j</code>). Flip <code>&lt;</code> to <code>&gt;</code> for next <i>smaller</i>. Walk right to left, or look at what's left in the stack, for <i>previous</i> greater.</p>` },
        { t: "predict", code: `temps = [30, 40, 35, 50]
stack = []
for i, t in enumerate(temps):
    while stack and temps[stack[-1]] < t:
        j = stack.pop()
        print(f"day {j} waits {i - j}")
    stack.append(i)
print(stack)`, answer: "day 0 waits 1\nday 2 waits 1\nday 1 waits 2\n[3]", explain: "Day 1 (40) answers day 0. Day 2 (35) isn't warmer than 40, so it waits too. Day 3 (50) pops day 2 first (it's on top), then day 1. Only day 3 is left, still waiting." },
        { t: "predict", code: `nums = [5, 4, 3, 2, 1, 6]
stack = []
pops = 0
for x in nums:
    while stack and stack[-1] < x:
        stack.pop()
        pops += 1
    stack.append(x)
print(pops, stack)`, answer: "5 [6]", explain: "5, 4, 3, 2, 1 are pushed without any pops (each is smaller than the top). Then 6 pops all five. Even in this worst-looking case, the total number of pops is at most n." },
        { t: "parsons", q: "Put the next-greater-element algorithm in order.", lines: [
          "def next_greater(nums):",
          "    answer = [-1] * len(nums)",
          "    stack = []",
          "    for i, x in enumerate(nums):",
          "        while stack and nums[stack[-1]] < x:",
          "            answer[stack.pop()] = x",
          "        stack.append(i)",
          "    return answer",
          "print(next_greater([1, 3, 2]))",
        ], output: "[3, -1, -1]", explain: "Every arriving number first answers all the smaller waiting ones (pop), then starts waiting itself (push). The order of those two steps matters: push first and it would answer itself." },
        { t: "quiz", label: "Which pattern?", q: "For each building in a street, find the nearest building to its LEFT that is taller than it.", options: ["Binary search", "Monotonic stack (previous greater element)", "Sliding window of size 2", "Sort the buildings by height"], answer: 1, explain: "Nearest taller to one side is the previous-greater-element problem. Walk left to right, pop buildings that aren't taller than the current one; whatever is left on top of the stack is the nearest taller one." },
        { t: "quiz", label: "Complexity check", q: "The monotonic stack has a while loop inside a for loop. What's its total running time on n items?", options: ["O(n²) because of the nested loops", "O(n), because each index is pushed once and popped at most once", "O(n log n)", "O(log n)"], answer: 1, explain: "Count the total work: n pushes and at most n pops over the whole run, so O(n). Nested loops don't automatically mean O(n²)." },
      ],
      simpler: `<p>You're looking at a row of people of different heights, and for each person you want to know: who's the next taller person to their right?</p><p>Walk along the row, keeping a list of people still waiting for an answer. Each new person looks at the waiting list from the newest end: "Are you shorter than me? Then I'm your answer, you can go." They keep doing that until they meet someone taller, then they join the waiting list themselves.</p>`,
      exercises: [
        {
          id: "m18-l2-e1",
          title: "Make it fast: daily temperatures",
          prompt: `<p><code>daily_temperatures(temps)</code> returns a list where answer[i] is <b>how many days you have to wait</b> after day i for a warmer temperature, or 0 if there's none.</p><pre class="expected">daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73])\n->  [1, 1, 4, 2, 1, 1, 0, 0]</pre><p>The starter is O(n²). With 14,000 days it must finish in under 0.3 seconds. Use a monotonic stack of indexes.</p>`,
          starter: `def daily_temperatures(temps):\n    answer = [0] * len(temps)\n    for i in range(len(temps)):\n        for j in range(i + 1, len(temps)):\n            if temps[j] > temps[i]:\n                answer[i] = j - i\n                break\n    return answer\n`,
          hints: [
            "Keep a stack of day indexes still waiting for a warmer day.",
            "For each day i, while the day on top of the stack is colder than today, pop it as j and set <code>answer[j] = i - j</code>.",
            "Then push i. Days left in the stack at the end keep 0.",
          ],
          solution: `def daily_temperatures(temps):\n    answer = [0] * len(temps)\n    stack = []\n    for i, t in enumerate(temps):\n        while stack and temps[stack[-1]] < t:\n            j = stack.pop()\n            answer[j] = i - j\n        stack.append(i)\n    return answer`,
          explain: `<p>Storing indexes lets us compute the distance <code>i - j</code> when a waiting day finally meets a warmer one. Each day is pushed once and popped at most once, so the whole thing is O(n) instead of O(n²).</p>`,
          tests: `
import time, random
def ref(T):
    ans = [0] * len(T); st = []
    for i, t in enumerate(T):
        while st and T[st[-1]] < t:
            j = st.pop(); ans[j] = i - j
        st.append(i)
    return ans
cases = [[73, 74, 75, 71, 69, 72, 76, 73], [30, 40, 50, 60], [30, 60, 90], [90, 60, 30], [], [50], [50, 50, 51]]
rng = random.Random(2)
for _ in range(80):
    cases.append([rng.randint(30, 40) for _ in range(rng.randint(0, 15))])
for T in cases:
    got = daily_temperatures(list(T))
    assert list(got) == ref(T), f"daily_temperatures({T}) should be {ref(T)}, got {got}"
big = list(range(14000, 0, -1))
t0 = time.perf_counter()
got = daily_temperatures(big)
took = time.perf_counter() - t0
assert list(got) == [0] * 14000, "Wrong answer on 14,000 days of falling temperatures (all should be 0)"
assert took < 0.3, f"Correct, but it took {took:.2f}s. Use a monotonic stack so each day is pushed and popped only once."
`,
        },
        {
          id: "m18-l2-e2",
          title: "Stock span",
          prompt: `<p>The <b>span</b> of a stock's price on day i is the number of consecutive days, ending today and going backwards, on which the price was <b>less than or equal to</b> today's price. Write <code>stock_span(prices)</code> returning the list of spans.</p><pre class="expected">stock_span([100, 80, 60, 70, 60, 75, 85])  ->  [1, 1, 1, 2, 1, 4, 6]</pre><p>Make it O(n) with a stack.</p>`,
          starter: `def stock_span(prices):\n    # your code here\n    return []\n`,
          hints: [
            "This is a <i>previous greater element</i> problem: the span ends at the nearest earlier day with a strictly higher price.",
            "Keep a stack of indexes. For day i, pop while <code>prices[stack[-1]] &lt;= prices[i]</code>.",
            "If the stack is empty, the span is <code>i + 1</code>; otherwise it's <code>i - stack[-1]</code>. Then push i.",
          ],
          solution: `def stock_span(prices):\n    spans = []\n    stack = []\n    for i, p in enumerate(prices):\n        while stack and prices[stack[-1]] <= p:\n            stack.pop()\n        spans.append(i + 1 if not stack else i - stack[-1])\n        stack.append(i)\n    return spans`,
          explain: `<p>After popping every day that wasn't higher than today, the top of the stack is the nearest earlier day with a <i>higher</i> price, which is where the span stops. Days we popped can never block a future day either, because today's price is at least as high as theirs. O(n) total.</p>`,
          tests: `
import random
def ref(P):
    out = []
    for i in range(len(P)):
        k = i
        while k >= 0 and P[k] <= P[i]: k -= 1
        out.append(i - k)
    return out
cases = [[100, 80, 60, 70, 60, 75, 85], [], [5], [1, 2, 3, 4], [4, 3, 2, 1], [7, 7, 7], [10, 4, 5, 90, 120, 80]]
rng = random.Random(8)
for _ in range(100):
    cases.append([rng.randint(1, 10) for _ in range(rng.randint(0, 15))])
for P in cases:
    got = stock_span(list(P))
    assert list(got) == ref(P), f"stock_span({P}) should be {ref(P)}, got {got}"
`,
        },
        {
          id: "m18-l2-e3",
          title: "Fix the bug: equal neighbours",
          prompt: `<p>This next-greater-element function should give, for each number, the next <b>strictly greater</b> number to its right, or -1. It's correct when all numbers are different, but wrong when there are equal values: <code>next_greater([2, 2])</code> should be <code>[-1, -1]</code>. Fix it.</p>`,
          starter: `def next_greater(nums):\n    answer = [-1] * len(nums)\n    stack = []\n    for i, x in enumerate(nums):\n        while stack and nums[stack[-1]] <= x:\n            answer[stack.pop()] = x\n        stack.append(i)\n    return answer\n\nprint(next_greater([2, 1, 3]))   # [3, 3, -1], correct\nprint(next_greater([2, 2]))      # should be [-1, -1]\n`,
          hints: [
            "Trace <code>[2, 2]</code>: when the second 2 arrives, what does the while condition say about the first 2?",
            "\"Strictly greater\" means equal values must NOT answer each other.",
            "Change <code>&lt;=</code> to <code>&lt;</code>.",
          ],
          solution: `def next_greater(nums):\n    answer = [-1] * len(nums)\n    stack = []\n    for i, x in enumerate(nums):\n        while stack and nums[stack[-1]] < x:\n            answer[stack.pop()] = x\n        stack.append(i)\n    return answer\n\nprint(next_greater([2, 1, 3]))\nprint(next_greater([2, 2]))`,
          explain: `<p>With <code>&lt;=</code>, an equal value pops and "answers" the previous one, even though it isn't greater. Strict vs non-strict comparisons decide how ties behave, and they're the most common bug in monotonic stacks (compare with stock span, where <code>&lt;=</code> was correct!).</p>`,
          tests: `
import random
def ref(nums):
    out = []
    for i, x in enumerate(nums):
        out.append(next((y for y in nums[i + 1:] if y > x), -1))
    return out
cases = [[2, 2], [2, 1, 3], [1, 1, 1], [3, 3, 4], [], [5], [1, 2, 2, 3], [4, 4, 1, 4]]
rng = random.Random(7)
for _ in range(200):
    cases.append([rng.randint(1, 4) for _ in range(rng.randint(0, 10))])
for nums in cases:
    got = next_greater(list(nums))
    assert list(got) == ref(nums), f"next_greater({nums}) should be {ref(nums)}, got {got}"
`,
        },
        {
          id: "m18-l2-e4",
          title: "Challenge: largest rectangle in a histogram",
          prompt: `<p>A famous hard one, so take your time and use the hints. <code>heights</code> are the heights of bars of width 1 standing side by side. Return the area of the largest rectangle that fits inside the bars.</p><pre class="expected">largest_rectangle([2, 1, 5, 6, 2, 3])  ->  10   (heights 5 and 6, width 2, height 5)</pre><p>It must be O(n): the checker uses 100,000 bars.</p>`,
          starter: `def largest_rectangle(heights):\n    # your code here\n    return 0\n`,
          hints: [
            "For each bar, the biggest rectangle using its full height stretches left and right until a SHORTER bar. Those edges are the previous smaller and next smaller elements.",
            "Keep a stack of indexes with increasing heights. When a bar shorter than the top arrives, pop the top: the current index is its right edge, and the new top of the stack is its left edge.",
            "Width = <code>i - stack[-1] - 1</code>, or <code>i</code> if the stack is empty after popping. Add a 0-height bar at the end so every bar gets popped.",
          ],
          solution: `def largest_rectangle(heights):\n    best = 0\n    stack = []\n    bars = list(heights) + [0]\n    for i, h in enumerate(bars):\n        while stack and bars[stack[-1]] > h:\n            height = bars[stack.pop()]\n            width = i if not stack else i - stack[-1] - 1\n            best = max(best, height * width)\n        stack.append(i)\n    return best`,
          explain: `<p>When a bar gets popped, we know both of its edges at once: the current bar is the first shorter one to the right, and the bar beneath it in the stack is the first shorter one to the left. So its widest rectangle is computed exactly once. The extra 0 at the end flushes everything out. Every bar is pushed and popped once: O(n). If you solved this, you can do serious interview problems.</p>`,
          tests: `
import random, time
def ref(H):
    best = 0
    for i in range(len(H)):
        m = H[i]
        for j in range(i, len(H)):
            m = min(m, H[j]); best = max(best, m * (j - i + 1))
    return best
cases = [[2, 1, 5, 6, 2, 3], [2, 4], [], [5], [1, 1, 1, 1], [6, 2, 5, 4, 5, 1, 6], [0, 0], [3, 2, 1], [1, 2, 3]]
rng = random.Random(1)
for _ in range(150):
    cases.append([rng.randint(0, 8) for _ in range(rng.randint(0, 12))])
for H in cases:
    got = largest_rectangle(list(H))
    assert got == ref(H), f"largest_rectangle({H}) should be {ref(H)}, got {got}"
big = [rng.randint(1, 10000) for _ in range(100000)]
t0 = time.perf_counter()
got = largest_rectangle(big)
took = time.perf_counter() - t0
st, best = [], 0
bb = big + [0]
for i, h in enumerate(bb):
    while st and bb[st[-1]] > h:
        hh = bb[st.pop()]; w = i if not st else i - st[-1] - 1; best = max(best, hh * w)
    st.append(i)
assert got == best, f"Wrong answer on 100,000 bars: expected {best}, got {got}"
assert took < 1.5, f"Correct, but it took {took:.2f}s on 100,000 bars. It needs to be O(n)."
`,
        },
      ],
      recap: [
        "Monotonic stack: keep waiting items in sorted order; each new item pops (and answers) the ones it beats.",
        "Next greater uses <code>&lt;</code> in the while; decide carefully whether ties should pop (<code>&lt;=</code>) or not.",
        "Store indexes when you need distances or widths.",
        "Each item is pushed once and popped once, so it's O(n) even with a while inside a for.",
      ],
    },
    {
      id: "m18-l3",
      title: "Queues and deques",
      minutes: 22,
      intro: "First in, first out: the structure behind waiting lines, BFS and sliding windows.",
      body: [
        { t: "text", html: `<p>A <b>queue</b> is a line: items join at the back and leave from the front, so the first one in is the first one out (<b>FIFO</b>).</p>
<p>A Python list is a bad queue: <code>list.pop(0)</code> has to shift every other item one place left, which is O(n). Use <code>collections.deque</code> (say "deck", a double-ended queue): <code>append</code>, <code>appendleft</code>, <code>pop</code> and <code>popleft</code> are all O(1).</p>
<h3>How to recognise a queue / deque problem</h3><ul>
<li>Process things <b>in the order they arrived</b> (tasks, requests, customers).</li>
<li><b>Breadth-first search</b>: explore level by level, nearest first, which gives shortest paths in unweighted graphs and grids.</li>
<li>"In the last k seconds / last k items": old items fall off the front as new ones arrive at the back.</li>
<li><b>Sliding window maximum/minimum</b>: you need to add at one end and remove from both ends.</li></ul>` },
        { t: "analogy", html: `A queue at a coffee shop: new customers join at the back, the barista serves the front. A deque is a queue where people may also leave from the back (someone gives up waiting) or skip to the front.` },
        { t: "code", code: `from collections import deque

def bfs_order(graph, start):
    seen = {start}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()          # the oldest waiting node first
        order.append(node)
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt)           # mark when ADDED, so it's never added twice
                queue.append(nxt)
    return order

graph = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"], "D": [], "E": []}
print(bfs_order(graph, "A"))`, run: true },
        { t: "table", head: ["popped", "neighbours added", "queue after", "order so far"], rows: [
          ["A", "B, C", "B C", "A"],
          ["B", "D", "C D", "A B"],
          ["C", "E (D already seen)", "D E", "A B C"],
          ["D", "-", "E", "A B C D"],
          ["E", "-", "(empty)", "A B C D E"],
        ], caption: "BFS visits everything 1 step away (B, C) before anything 2 steps away (D, E)." },
        { t: "text", html: `<h3>The sliding window maximum idea</h3><p>To know the maximum of every window of size k, keep a deque of <b>indexes</b> whose values are in <b>decreasing</b> order (a monotonic deque!):</p>` },
        { t: "steps", title: "For each new index i", items: [
          "Pop from the <b>back</b> every index whose value is smaller than <code>nums[i]</code>: they can never be a maximum again while <code>nums[i]</code> is in the window.",
          "Append <code>i</code> to the back.",
          "If the index at the <b>front</b> has fallen out of the window (<code>front &lt;= i - k</code>), pop it from the front.",
          "Once <code>i &gt;= k - 1</code>, the front of the deque is the maximum of the current window.",
        ]},
        { t: "predict", code: `from collections import deque
q = deque([1, 2, 3])
q.append(4)
q.appendleft(0)
q.popleft()
q.pop()
print(list(q), len(q))`, answer: "[1, 2, 3] 3", explain: "After append(4) and appendleft(0) it's [0, 1, 2, 3, 4]. popleft removes 0 and pop removes 4, leaving [1, 2, 3]." },
        { t: "predict", code: `from collections import deque
window = deque()
for t in [1, 100, 3001, 3002]:
    window.append(t)
    while window[0] < t - 3000:
        window.popleft()
    print(len(window))`, answer: "1\n2\n3\n3", explain: "We keep times in [t - 3000, t]. At t = 3001 the limit is 1, and 1 is not &lt; 1, so it stays: 3 items. At t = 3002 the limit is 2, so time 1 falls off the front: still 3 items." },
        { t: "parsons", q: "Rebuild BFS. Remember: mark nodes as seen when you add them to the queue.", lines: [
          "from collections import deque",
          "def bfs_order(graph, start):",
          "    seen = {start}",
          "    queue = deque([start])",
          "    order = []",
          "    while queue:",
          "        node = queue.popleft()",
          "        order.append(node)",
          "        for nxt in graph[node]:",
          "            if nxt not in seen:",
          "                seen.add(nxt)",
          "                queue.append(nxt)",
          "    return order",
          "print(bfs_order({1: [2, 3], 2: [4], 3: [4], 4: []}, 1))",
        ], output: "[1, 2, 3, 4]", explain: "Import first, set up seen, queue and order, then loop: take the oldest node, record it, and add unseen neighbours to the back." },
        { t: "quiz", label: "Which pattern?", q: "On a chessboard, find the fewest moves a knight needs to get from one square to another.", options: ["Stack (depth-first)", "Queue (breadth-first search)", "Binary search", "Sorting"], answer: 1, explain: "Every move costs the same, and BFS explores all squares 1 move away, then 2 moves away, and so on. The first time it reaches the target is the shortest number of moves." },
        { t: "quiz", label: "Complexity check", q: "You use a plain list as a queue and call list.pop(0) n times on a list of n items. Roughly how much work is that?", options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"], answer: 2, explain: "Each pop(0) shifts the remaining items: (n-1) + (n-2) + … ≈ n²/2. deque.popleft() is O(1) each, so O(n) total." },
      ],
      simpler: `<p>A stack is a pile of plates (take from the top). A queue is a line at the bus stop (whoever came first gets on first). A deque is a line where you're allowed to join or leave at either end.</p><p>In Python, always use <code>deque</code> from <code>collections</code> for queues; it's built for fast removal from the front.</p>`,
      exercises: [
        {
          id: "m18-l3-e1",
          title: "How far is everyone? (BFS levels)",
          prompt: `<p><code>graph</code> is a dict mapping each node to a list of neighbours. Write <code>bfs_levels(graph, start)</code> that returns a dict mapping every node <b>reachable</b> from start to its distance (number of edges on the shortest path). <code>start</code> has distance 0.</p><pre class="expected">g = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": ["E"], "E": [], "Z": ["A"]}\nbfs_levels(g, "A")  ->  {"A": 0, "B": 1, "C": 1, "D": 2, "E": 3}</pre>`,
          starter: `from collections import deque\n\ndef bfs_levels(graph, start):\n    # your code here\n    return {}\n`,
          hints: [
            "Use the BFS template, but instead of a <code>seen</code> set, use a dict <code>dist = {start: 0}</code>.",
            "\"Not seen\" becomes <code>nxt not in dist</code>.",
            "When you add a neighbour: <code>dist[nxt] = dist[node] + 1</code>.",
          ],
          solution: `from collections import deque\n\ndef bfs_levels(graph, start):\n    dist = {start: 0}\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        for nxt in graph.get(node, []):\n            if nxt not in dist:\n                dist[nxt] = dist[node] + 1\n                queue.append(nxt)\n    return dist`,
          explain: `<p>BFS reaches nodes in order of distance, so the first time we see a node is along a shortest path, and its distance is its parent's plus one. The dict does double duty: it records distances and acts as the "seen" set. O(nodes + edges).</p>`,
          tests: `
from collections import deque
def ref(g, s):
    d = {s: 0}; q = deque([s])
    while q:
        u = q.popleft()
        for v in g.get(u, []):
            if v not in d: d[v] = d[u] + 1; q.append(v)
    return d
g1 = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": ["E"], "E": [], "Z": ["A"]}
g2 = {1: [2], 2: [3], 3: [1], 4: []}
g3 = {0: [1, 2, 3], 1: [4], 2: [4], 3: [5], 4: [6], 5: [6], 6: []}
g4 = {"x": []}
for g, s in [(g1, "A"), (g1, "Z"), (g1, "E"), (g2, 1), (g2, 4), (g3, 0), (g4, "x")]:
    got = bfs_levels(g, s)
    assert dict(got) == ref(g, s), f"bfs_levels(graph, {s!r}) should be {ref(g, s)}, got {got}"
grid = {}
for r in range(30):
    for c in range(30):
        grid[(r, c)] = [(r + dr, c + dc) for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)] if 0 <= r + dr < 30 and 0 <= c + dc < 30]
got = bfs_levels(grid, (0, 0))
assert got.get((29, 29)) == 58, f"On a 30x30 grid, (29, 29) is 58 steps from (0, 0), got {got.get((29, 29))}"
`,
        },
        {
          id: "m18-l3-e2",
          title: "Fix the bug: the recent counter",
          prompt: `<p><code>RecentCounter.ping(t)</code> records a request at time t (milliseconds, always increasing) and returns how many requests happened in the <b>inclusive</b> range <code>[t - 3000, t]</code>.</p><p>The counter below is off by one at the edge of the window. For pings at 1, 100, 3001, 3002 it should return 1, 2, 3, 3. Fix it.</p>`,
          starter: `from collections import deque\n\nclass RecentCounter:\n    def __init__(self):\n        self.pings = deque()\n\n    def ping(self, t):\n        self.pings.append(t)\n        while self.pings[0] <= t - 3000:\n            self.pings.popleft()\n        return len(self.pings)\n\nrc = RecentCounter()\nprint([rc.ping(t) for t in [1, 100, 3001, 3002]])   # should be [1, 2, 3, 3]\n`,
          hints: [
            "At t = 3001, the window is [1, 3001]. Should the ping at time 1 be kept?",
            "The condition removes pings equal to <code>t - 3000</code>, but the range is inclusive.",
            "Only remove pings strictly older than the window: <code>self.pings[0] &lt; t - 3000</code>.",
          ],
          solution: `from collections import deque\n\nclass RecentCounter:\n    def __init__(self):\n        self.pings = deque()\n\n    def ping(self, t):\n        self.pings.append(t)\n        while self.pings[0] < t - 3000:\n            self.pings.popleft()\n        return len(self.pings)\n\nrc = RecentCounter()\nprint([rc.ping(t) for t in [1, 100, 3001, 3002]])`,
          explain: `<p>"Inclusive" means the boundary value t - 3000 still counts. With <code>&lt;=</code> the oldest allowed ping gets thrown out. Off-by-one bugs at window edges are extremely common; always test the exact boundary value.</p>`,
          tests: `
import random
def ref(ts):
    out = []
    for i, t in enumerate(ts):
        out.append(sum(1 for x in ts[:i + 1] if t - 3000 <= x <= t))
    return out
cases = [[1, 100, 3001, 3002], [1], [1, 3001], [1, 3002], [5, 5, 5], [0, 3000, 6000, 6001]]
rng = random.Random(3)
for _ in range(50):
    t = 0; ts = []
    for _ in range(rng.randint(1, 15)):
        t += rng.choice([0, 1, 500, 1000, 2999, 3000, 3001])
        ts.append(t)
    cases.append(ts)
for ts in cases:
    rc = RecentCounter()
    got = [rc.ping(t) for t in ts]
    assert got == ref(ts), f"Pings at {ts} should return {ref(ts)}, got {got}"
`,
        },
        {
          id: "m18-l3-e3",
          title: "Make it fast: sliding window maximum",
          prompt: `<p><code>max_sliding_window(nums, k)</code> returns the maximum of every window of k consecutive numbers (1 &lt;= k &lt;= len(nums)).</p><pre class="expected">max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3)  ->  [3, 3, 5, 5, 6, 7]</pre><p>The starter takes the max of every slice: O(n × k). With 30,000 numbers and k = 10,000 it must take under 0.3 seconds. Use the monotonic deque from the lesson.</p>`,
          starter: `def max_sliding_window(nums, k):\n    return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]\n`,
          hints: [
            "Keep a deque of indexes whose values are decreasing from front to back.",
            "For each i: pop from the back while <code>nums[dq[-1]] &lt; nums[i]</code>, then append i. If <code>dq[0] &lt;= i - k</code>, popleft.",
            "When <code>i &gt;= k - 1</code>, append <code>nums[dq[0]]</code> to the result.",
          ],
          solution: `from collections import deque\n\ndef max_sliding_window(nums, k):\n    dq = deque()\n    result = []\n    for i, x in enumerate(nums):\n        while dq and nums[dq[-1]] < x:\n            dq.pop()\n        dq.append(i)\n        if dq[0] <= i - k:\n            dq.popleft()\n        if i >= k - 1:\n            result.append(nums[dq[0]])\n    return result`,
          explain: `<p>A smaller number that arrived earlier than a bigger one can never be the maximum again, so it's thrown away from the back. The front is always the biggest value still inside the window, and indexes let us notice when it slides out. Each index enters and leaves the deque once: O(n).</p>`,
          tests: `
import time, random
def ref(nums, k):
    return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]
cases = [([1, 3, -1, -3, 5, 3, 6, 7], 3), ([1], 1), ([1, -1], 1), ([9, 11], 2), ([4, -2], 2), ([7, 2, 4], 2), ([1, 3, 1, 2, 0, 5], 3), ([5, 5, 5, 5], 2)]
rng = random.Random(6)
for _ in range(120):
    nums = [rng.randint(-10, 10) for _ in range(rng.randint(1, 15))]
    cases.append((nums, rng.randint(1, len(nums))))
for nums, k in cases:
    got = max_sliding_window(list(nums), k)
    assert list(got) == ref(nums, k), f"max_sliding_window({nums}, {k}) should be {ref(nums, k)}, got {got}"
big = list(range(30000))
rng.shuffle(big)
want_last = max(big[-10000:])
t0 = time.perf_counter()
got = max_sliding_window(big, 10000)
took = time.perf_counter() - t0
assert len(got) == 20001 and got[-1] == want_last and got[0] == max(big[:10000]), "Wrong result on the big test"
assert took < 0.3, f"Correct, but it took {took:.2f}s. Use a deque so each index is added and removed only once."
`,
        },
        {
          id: "m18-l3-e4",
          title: "Hot potato",
          prompt: `<p>Children stand in a circle passing a potato. It starts with <code>names[0]</code>. Each round, the potato is passed <code>k</code> times (each pass goes to the next child), and whoever then holds it is out; the potato goes to the next child after them. Write <code>hot_potato(names, k)</code> that returns the names <b>in the order they're eliminated</b>, with the last child left (the winner) at the end.</p><pre class="expected">hot_potato(["A", "B", "C", "D"], 1)  ->  ["B", "D", "C", "A"]</pre>`,
          starter: `from collections import deque\n\ndef hot_potato(names, k):\n    # your code here\n    return []\n`,
          hints: [
            "Put the names in a deque with the potato holder at the front.",
            "Passing the potato k times is <code>q.rotate(-k)</code> (the front moves to the back k times).",
            "Then <code>q.popleft()</code> is the child who's out. When one is left, add them too.",
          ],
          solution: `from collections import deque\n\ndef hot_potato(names, k):\n    q = deque(names)\n    out = []\n    while len(q) > 1:\n        q.rotate(-k)\n        out.append(q.popleft())\n    if q:\n        out.append(q[0])\n    return out`,
          explain: `<p>A deque models a circle nicely: the front is whoever holds the potato, and rotating moves people from the front to the back. Each elimination is one rotate and one popleft. This is the classic Josephus problem.</p>`,
          tests: `
def ref(names, k):
    people = list(names); out = []; pos = 0
    while len(people) > 1:
        pos = (pos + k) % len(people)
        out.append(people.pop(pos))
        pos %= len(people)
    return out + people
cases = [(["A", "B", "C", "D"], 1), (["A", "B", "C", "D"], 0), ([], 3), (["solo"], 5), (["A", "B", "C", "D", "E", "F", "G"], 3), (["x", "y"], 7)]
for n in range(1, 9):
    for k in range(0, 6):
        cases.append(([chr(65 + i) for i in range(n)], k))
for names, k in cases:
    got = hot_potato(list(names), k)
    assert list(got) == ref(names, k), f"hot_potato({names}, {k}) should be {ref(names, k)}, got {got}"
`,
        },
      ],
      recap: [
        "Queue = FIFO. Use <code>collections.deque</code>: O(1) append / popleft (list.pop(0) is O(n)).",
        "BFS uses a queue and explores level by level, so it finds shortest paths when every step costs the same.",
        "Mark nodes as seen when you add them to the queue, not when you pop them.",
        "A monotonic deque of indexes gives every sliding-window maximum in O(n).",
      ],
    },
    {
      id: "m18-l4",
      title: "Linked lists: nodes and pointers",
      minutes: 22,
      intro: "A chain of little boxes, each pointing to the next. Simple idea, and the source of many classic interview questions.",
      body: [
        { t: "text", html: `<p>A Python list keeps its items side by side in memory, so <code>nums[500]</code> is instant. A <b>linked list</b> is different: each item lives in its own <b>node</b>, and each node stores a value plus a pointer (<code>next</code>) to the following node. The list is just a reference to the first node, the <b>head</b>. The last node points to <code>None</code>.</p>
<pre class="code">head -> [3 | •] -> [1 | •] -> [4 | None]</pre>
<ul><li><b>Good at:</b> adding or removing at the front, or next to a node you already have: O(1), nothing needs shifting.</li>
<li><b>Bad at:</b> "give me item 500": you must walk from the head, O(n).</li></ul>
<h3>How to recognise linked list problems</h3><p>You're given a <code>head</code> node; the task says "in place" or "O(1) extra space"; or it talks about reversing, merging, reordering, or finding the middle or a cycle. The skill being tested is careful <b>pointer handling</b>.</p>` },
        { t: "analogy", html: `A treasure hunt: each clue tells you where the next clue is hidden. To find clue number 10, you have to follow clues 1 to 9. But adding a new clue in the middle is easy: change one clue to point to the new one, and the new one to point onward.` },
        { t: "code", code: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for v in reversed(values):    # build from the back, so each new node points forward
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    node = head
    while node:                   # walk until we fall off the end (None)
        out.append(node.val)
        node = node.next
    return out

head = build([3, 1, 4])
print(head.val, head.next.val, head.next.next.val, head.next.next.next)
print(to_list(head))`, run: true },
        { t: "table", head: ["node", "node.val", "out after", "node.next"], rows: [
          ["first node", "3", "[3]", "second node"],
          ["second node", "1", "[3, 1]", "third node"],
          ["third node", "4", "[3, 1, 4]", "None"],
          ["None", "-", "loop stops", ""],
        ], caption: "to_list walks the chain one pointer at a time." },
        { t: "text", html: `<h3>The two golden rules</h3><ul><li><b>Never lose the rest of the list.</b> Before changing <code>node.next</code>, make sure something else still points to the old next node, or it's gone forever.</li>
<li><b>Check for None.</b> Before reading <code>node.next.val</code>, make sure <code>node.next</code> isn't None. The empty list (<code>head is None</code>) and a single node are the edge cases to test every time.</li></ul>
<p>To <b>insert</b> after node <code>a</code>: <code>new.next = a.next</code>, then <code>a.next = new</code> (in that order!). To <b>delete</b> the node after <code>a</code>: <code>a.next = a.next.next</code>. Deleting the head is special: just return <code>head.next</code>.</p>` },
        { t: "predict", code: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

c = ListNode("c")
b = ListNode("b", c)
a = ListNode("a", b)
b.next = None
node = a
while node:
    print(node.val)
    node = node.next`, answer: "a\nb", explain: "The chain was a -> b -> c, but b.next = None cuts it after b. Node c still exists, but nothing in the chain points to it any more." },
        { t: "predict", code: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

head = ListNode(2, ListNode(3))
head = ListNode(1, head)
head.next.next.next = ListNode(4)
vals = []
node = head
while node:
    vals.append(node.val)
    node = node.next
print(vals)`, answer: "[1, 2, 3, 4]", explain: "We start with 2 -> 3, then put 1 in front (an O(1) insert at the head). head.next.next is the node with 3, and setting its next adds 4 at the end." },
        { t: "parsons", q: "Rebuild to_list, which turns a linked list into a Python list.", lines: [
          "def to_list(head):",
          "    out = []",
          "    node = head",
          "    while node:",
          "        out.append(node.val)",
          "        node = node.next",
          "    return out",
        ], explain: "Start at the head and keep following next until you reach None, collecting values on the way." },
        { t: "quiz", label: "Which pattern?", q: "A program constantly adds new items at the very FRONT of a sequence (millions of times) and only ever reads the items in order from the front. Which structure fits best?", options: ["A Python list with insert(0, x)", "A linked list (or a deque)", "A sorted list with binary search", "A set"], answer: 1, explain: "list.insert(0, x) shifts every item, O(n) each time. Adding a new head node to a linked list (or appendleft on a deque) is O(1)." },
        { t: "quiz", label: "Complexity check", q: "How long does it take to read the 1,000th value of a linked list?", options: ["O(1)", "O(log n)", "O(n): you must follow the pointers from the head", "It's impossible"], answer: 2, explain: "There's no way to jump to the middle; you follow next 999 times. That's the price of cheap inserts." },
      ],
      simpler: `<p>Picture a conga line where each person holds the shoulders of the person in front. To find the 5th person, you count from the front. To let someone join after the 2nd person, the newcomer holds the 3rd person's shoulders, and the 2nd person now holds the newcomer's. Nobody else has to move.</p><p>In code, "holding shoulders" is <code>node.next</code>, and the person at the front is <code>head</code>.</p>`,
      exercises: [
        {
          id: "m18-l4-e1",
          title: "Walk the list",
          prompt: `<p>The starter has <code>ListNode</code>, <code>build</code> and <code>to_list</code>. Write two functions:</p><ul><li><code>list_length(head)</code>: the number of nodes (0 for an empty list).</li><li><code>get_value(head, index)</code>: the value at position index (0 = head), or <code>None</code> if index is out of range.</li></ul><p>Don't convert to a Python list; walk the nodes.</p>`,
          starter: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef list_length(head):\n    # your code here\n    return 0\n\ndef get_value(head, index):\n    # your code here\n    return None\n`,
          hints: [
            "Use <code>node = head</code> and a <code>while node:</code> loop, moving with <code>node = node.next</code>.",
            "For length, count each step.",
            "For get_value, step <code>index</code> times; if you hit None on the way (or index is negative), return None.",
          ],
          solution: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef list_length(head):\n    count = 0\n    node = head\n    while node:\n        count += 1\n        node = node.next\n    return count\n\ndef get_value(head, index):\n    if index < 0:\n        return None\n    node = head\n    for _ in range(index):\n        if node is None:\n            return None\n        node = node.next\n    return node.val if node else None`,
          explain: `<p>Both are the basic walk: start at the head and follow <code>next</code>. get_value must check for None at every step so that an index past the end returns None instead of crashing. O(n) time, O(1) extra space.</p>`,
          tests: `
assert "to_list(" not in _src.split("def list_length")[1], "Walk the nodes yourself instead of calling to_list."
def mk(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
for vals in [[], [7], [1, 2, 3], list(range(50))]:
    got = list_length(mk(vals))
    assert got == len(vals), f"list_length of {vals[:10]} should be {len(vals)}, got {got}"
vals = [10, 20, 30]
for i, want in [(0, 10), (1, 20), (2, 30), (3, None), (10, None), (-1, None)]:
    got = get_value(mk(vals), i)
    assert got == want, f"get_value({vals}, {i}) should be {want}, got {got}"
assert get_value(None, 0) is None, "get_value(None, 0) should be None"
assert get_value(mk([0]), 0) == 0, "get_value([0], 0) should be 0 (careful: 0 is a real value!)"
`,
        },
        {
          id: "m18-l4-e2",
          title: "Insert at a position",
          prompt: `<p>Write <code>insert_at(head, index, value)</code> that inserts a new node with <code>value</code> so that it ends up at position <code>index</code>, and returns the (possibly new) head. Index 0 means a new head; index equal to the length means \"add at the end\". You can assume <code>0 &lt;= index &lt;= length</code>.</p><pre class="expected">to_list(insert_at(build([1, 2, 4]), 2, 3))  ->  [1, 2, 3, 4]\nto_list(insert_at(build([5]), 0, 9))        ->  [9, 5]</pre>`,
          starter: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef insert_at(head, index, value):\n    # your code here\n    return head\n`,
          hints: [
            "Index 0 is special: return <code>ListNode(value, head)</code>.",
            "Otherwise walk to the node just BEFORE the position: that's <code>index - 1</code> steps from the head.",
            "Then <code>prev.next = ListNode(value, prev.next)</code>, and return the original head.",
          ],
          solution: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef insert_at(head, index, value):\n    if index == 0:\n        return ListNode(value, head)\n    prev = head\n    for _ in range(index - 1):\n        prev = prev.next\n    prev.next = ListNode(value, prev.next)\n    return head`,
          explain: `<p>To insert at a position you need the node <i>before</i> it, because that's the pointer that has to change. <code>ListNode(value, prev.next)</code> first points the new node at the rest of the list (so nothing is lost), and then <code>prev.next</code> points at the new node.</p>`,
          tests: `
def mk(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
def tl(h):
    out = []
    while h:
        out.append(h.val); h = h.next
    return out
for vals in [[], [5], [1, 2, 4], [1, 2, 3, 4, 5]]:
    for idx in range(len(vals) + 1):
        want = vals[:idx] + [99] + vals[idx:]
        got = tl(insert_at(mk(vals), idx, 99))
        assert got == want, f"insert_at({vals}, {idx}, 99) should give {want}, got {got}"
h = mk([1, 2, 3])
second = h.next
r = insert_at(h, 3, 4)
assert r is h and h.next is second, "Insert in place: return the same head and keep the existing nodes"
`,
        },
        {
          id: "m18-l4-e3",
          title: "Fix the bug: deleting the first node",
          prompt: `<p><code>delete_value(head, value)</code> should remove the <b>first</b> node whose value equals <code>value</code> (if any) and return the head of the resulting list. It works for values in the middle or at the end, but deleting the <b>first</b> node does nothing. Fix it.</p>`,
          starter: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef delete_value(head, value):\n    node = head\n    while node and node.next:\n        if node.next.val == value:\n            node.next = node.next.next\n            return head\n        node = node.next\n    return head\n\nprint(to_list(delete_value(build([1, 2, 3]), 2)))   # [1, 3], correct\nprint(to_list(delete_value(build([1, 2, 3]), 1)))   # should be [2, 3]\n`,
          hints: [
            "The loop always looks at <code>node.next</code>. Which node is never anyone's <code>next</code>?",
            "The head has no node before it, so it needs its own check.",
            "Add at the start: <code>if head and head.val == value: return head.next</code>. (Or use a dummy node before the head.)",
          ],
          solution: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef delete_value(head, value):\n    if head and head.val == value:\n        return head.next\n    node = head\n    while node and node.next:\n        if node.next.val == value:\n            node.next = node.next.next\n            return head\n        node = node.next\n    return head\n\nprint(to_list(delete_value(build([1, 2, 3]), 2)))\nprint(to_list(delete_value(build([1, 2, 3]), 1)))`,
          explain: `<p>Deleting means changing the previous node's <code>next</code>, and the head has no previous node. So the head is a special case: the new head is simply <code>head.next</code>. In the next lesson you'll meet the <b>dummy node</b> trick, which removes this special case entirely.</p>`,
          tests: `
def mk(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
def tl(h):
    out = []
    while h:
        out.append(h.val); h = h.next
    return out
cases = [([1, 2, 3], 2), ([1, 2, 3], 1), ([1, 2, 3], 3), ([1, 2, 3], 9), ([], 1), ([5], 5), ([5], 6), ([2, 2, 2], 2), ([1, 2, 1], 1)]
for vals, v in cases:
    want = list(vals)
    if v in want: want.remove(v)
    got = tl(delete_value(mk(vals), v))
    assert got == want, f"delete_value({vals}, {v}) should give {want}, got {got}"
`,
        },
        {
          id: "m18-l4-e4",
          title: "Remove duplicates from a sorted list",
          prompt: `<p>The linked list is sorted. Write <code>remove_duplicates(head)</code> that deletes nodes so every value appears only once, <b>in place</b> (reuse the existing nodes), and returns the head.</p><pre class="expected">to_list(remove_duplicates(build([1, 1, 2, 3, 3, 3])))  ->  [1, 2, 3]</pre>`,
          starter: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef remove_duplicates(head):\n    # your code here\n    return head\n`,
          hints: [
            "Because it's sorted, duplicates are always next to each other.",
            "Walk with <code>node</code>. If <code>node.next</code> has the same value, skip it: <code>node.next = node.next.next</code> (and don't move yet).",
            "Only move <code>node = node.next</code> when the next value is different.",
          ],
          solution: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef remove_duplicates(head):\n    node = head\n    while node and node.next:\n        if node.next.val == node.val:\n            node.next = node.next.next\n        else:\n            node = node.next\n    return head`,
          explain: `<p>Staying on the same node after a deletion matters: there might be a third copy right behind the second. Only when the next value differs do we move on. One pass, O(n), and no new nodes are created.</p>`,
          tests: `
def mk(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
def tl(h):
    out = []
    while h:
        out.append(h.val); h = h.next
    return out
cases = [[1, 1, 2, 3, 3, 3], [], [1], [1, 1, 1, 1], [1, 2, 3], [-2, -2, 0, 0, 5]]
for vals in cases:
    want = sorted(set(vals))
    h = mk(vals)
    ids = set()
    n = h
    while n:
        ids.add(id(n)); n = n.next
    r = remove_duplicates(h)
    got = tl(r)
    assert got == want, f"remove_duplicates({vals}) should give {want}, got {got}"
    n = r
    while n:
        assert id(n) in ids, "Reuse the existing nodes instead of creating new ones"
        n = n.next
`,
        },
      ],
      recap: [
        "A linked list is a chain of nodes (<code>val</code> + <code>next</code>); the head is the first node, the last points to None.",
        "O(1) insert/delete next to a node you have; O(n) to reach position i.",
        "Never lose the rest of the list: set the new node's next before redirecting the old pointer.",
        "Always test: empty list, one node, the head, the tail.",
      ],
    },
    {
      id: "m18-l5",
      title: "Linked list techniques: reverse, fast/slow, dummy nodes",
      minutes: 25,
      intro: "Four pointer tricks that solve almost every linked list interview question.",
      body: [
        { t: "text", html: `<p>Linked list problems look different on the surface, but nearly all of them use one of these four techniques:</p>
<ol><li><b>Re-pointing (reverse):</b> walk the list with <code>prev</code> and <code>cur</code>, turning each arrow around.</li>
<li><b>Fast and slow pointers:</b> one moves 2 steps, the other 1. When fast reaches the end, slow is in the <b>middle</b>. If there's a <b>cycle</b>, fast eventually laps slow and they meet.</li>
<li><b>A gap between two pointers:</b> move one pointer n steps ahead, then move both. When the front one hits the end, the back one is n from the end.</li>
<li><b>Dummy node:</b> put a fake node before the head so deleting or building the head works like any other node.</li></ol>
<h3>How to recognise which one</h3><ul><li>"Reverse", "palindrome", "reorder" → re-pointing (often combined with finding the middle).</li><li>"Middle", "cycle", "loop", "O(1) memory" → fast and slow.</li><li>"k-th / n-th from the end" → a gap of n.</li><li>"Remove", "merge", "build a new list", any special case for the head → dummy node.</li></ul>` },
        { t: "analogy", html: `Fast and slow pointers are two runners on a track. If the track is a straight road, the fast runner reaches the end first, and the slow one is exactly halfway. If the track is a loop, the fast runner keeps lapping around and eventually catches up with the slow one from behind.` },
        { t: "text", html: `<h3>Reversing: turning every arrow around</h3><p>At each step: remember the next node, point the current node backwards, then move both pointers forward.</p>` },
        { t: "table", head: ["step", "nxt", "change", "prev", "cur", "reversed part"], rows: [
          ["start", "-", "-", "None", "1", "(none)"],
          ["1", "2", "1.next = None", "1", "2", "1"],
          ["2", "3", "2.next = 1", "2", "3", "2 -> 1"],
          ["3", "None", "3.next = 2", "3", "None", "3 -> 2 -> 1"],
        ], caption: "Reversing 1 -> 2 -> 3. When cur is None, prev is the new head." },
        { t: "text", html: `<h3>The dummy node and the gap: remove the n-th node from the end</h3>` },
        { t: "code", code: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)       # fake node before head: removing the head is no longer special
    fast = slow = dummy
    for _ in range(n):              # 1. move fast n steps ahead
        fast = fast.next
    while fast.next:                # 2. move both until fast is on the last node
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next      # 3. slow is just before the node to remove
    return dummy.next

print(to_list(remove_nth_from_end(build([1, 2, 3, 4, 5]), 2)))
print(to_list(remove_nth_from_end(build([7]), 1)))`, run: true },
        { t: "text", html: `<p>Notice the second call: removing the only node (the head) needs no special case, because the dummy node sits in front of it. At the end we return <code>dummy.next</code>, the real head.</p>
<p><b>Putting techniques together:</b> to check if a linked list is a <b>palindrome</b> in O(1) memory, find the middle (fast/slow), reverse the second half (re-pointing), then compare the two halves node by node.</p>` },
        { t: "predict", code: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

head = None
for v in [6, 5, 4, 3, 2, 1]:
    head = ListNode(v, head)       # builds 1 -> 2 -> 3 -> 4 -> 5 -> 6
slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
print(slow.val)`, answer: "4", explain: "Inserting at the front in the order 6, 5, ..., 1 builds 1 -> 2 -> ... -> 6. Then slow goes 1, 2, 3, 4 while fast goes 1, 3, 5, then None. For an even length, this loop stops slow at the SECOND of the two middle nodes (3 and 4)." },
        { t: "predict", code: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

a, b, c, d = ListNode(1), ListNode(2), ListNode(3), ListNode(4)
a.next, b.next, c.next, d.next = b, c, d, b   # d points back to b: a cycle!
slow = fast = a
steps = 0
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    steps += 1
    if slow is fast:
        break
print(steps, slow.val)`, answer: "3 4", explain: "Step 1: slow = b, fast = c. Step 2: slow = c, fast = b (c -> d -> back to b). Step 3: slow = d, fast = d. They meet on the node with value 4 after 3 steps, which proves there's a cycle." },
        { t: "parsons", q: "Rebuild remove_nth_from_end with a dummy node and a gap of n.", lines: [
          "def remove_nth_from_end(head, n):",
          "    dummy = ListNode(0, head)",
          "    fast = slow = dummy",
          "    for _ in range(n):",
          "        fast = fast.next   # open a gap of n",
          "    while fast.next:",
          "        fast = fast.next",
          "        slow = slow.next",
          "    slow.next = slow.next.next",
          "    return dummy.next",
        ], explain: "Create the dummy, open a gap of n between fast and slow, slide both until fast is on the last node, then unlink the node after slow. Return dummy.next, because the head itself might have been removed." },
        { t: "warn", html: `When comparing nodes, use <code>is</code> (same node object), not <code>==</code>. Two different nodes can hold the same value; cycle detection is about meeting on the very same node.` },
        { t: "quiz", label: "Which pattern?", q: "Decide whether following next pointers ever loops back forever, using only O(1) extra memory.", options: ["Store every visited node in a set", "Fast and slow pointers (Floyd's cycle detection)", "Reverse the list", "Binary search"], answer: 1, explain: "A set works but uses O(n) memory. Fast and slow pointers need just two variables: if there's a loop, the fast one must eventually land on the slow one." },
        { t: "quiz", label: "Complexity check", q: "What are the time and extra space of reversing a linked list with prev / cur pointers?", options: ["O(n) time, O(n) space", "O(n) time, O(1) space", "O(n²) time, O(1) space", "O(log n) time, O(1) space"], answer: 1, explain: "One pass over the nodes, and only a few pointer variables no matter how long the list is. (The recursive version is also O(n) time, but uses O(n) call-stack space.)" },
      ],
      simpler: `<p><b>Reverse:</b> walk along the conga line and get every person to turn around and hold the shoulders of the person who was behind them.</p><p><b>Middle:</b> send two friends walking from the front, one taking two steps for every one step of the other. When the fast one reaches the end, the slow one is in the middle.</p><p><b>Dummy node:</b> put a pretend person at the front of the line, so the real first person is never "special".</p>`,
      exercises: [
        {
          id: "m18-l5-e1",
          title: "Reverse a linked list",
          prompt: `<p>Write <code>reverse_list(head)</code> that reverses the list <b>in place</b> (don't create new nodes) and returns the new head. Do it iteratively with <code>prev</code> and <code>cur</code>.</p><pre class="expected">to_list(reverse_list(build([1, 2, 3])))  ->  [3, 2, 1]</pre>`,
          starter: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef reverse_list(head):\n    # your code here\n    return head\n`,
          hints: [
            "Start with <code>prev = None</code> and <code>cur = head</code>.",
            "In the loop: <code>nxt = cur.next</code>, then <code>cur.next = prev</code>, then <code>prev = cur</code>, then <code>cur = nxt</code>.",
            "When <code>cur</code> becomes None, <code>prev</code> is the new head.",
          ],
          solution: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef reverse_list(head):\n    prev = None\n    cur = head\n    while cur:\n        nxt = cur.next\n        cur.next = prev\n        prev = cur\n        cur = nxt\n    return prev`,
          explain: `<p>Saving <code>nxt</code> first is the "never lose the rest of the list" rule: once <code>cur.next</code> points backwards, nxt is the only way to reach the remaining nodes. The four lines always come in this order. O(n) time, O(1) space.</p>`,
          tests: `
def mk(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
def nodes(h):
    out = []
    while h:
        out.append(h); h = h.next
    return out
for vals in [[1, 2, 3], [], [7], [1, 2], list(range(3000))]:
    h = mk(vals)
    before = nodes(h)
    r = reverse_list(h)
    after = nodes(r)
    got = [n.val for n in after]
    assert got == vals[::-1], f"reverse_list({vals[:8]}{'...' if len(vals) > 8 else ''}) gave {got[:8]}..., expected {vals[::-1][:8]}..."
    assert [id(n) for n in after] == [id(n) for n in before[::-1]], "Reverse in place: reuse the same nodes instead of creating new ones"
`,
        },
        {
          id: "m18-l5-e2",
          title: "Fix the bug: the middle node",
          prompt: `<p><code>middle_node(head)</code> should return the middle <b>node</b>. For an even number of nodes, return the <b>second</b> of the two middle nodes; for an empty list, return None.</p><p>This code works for odd lengths, but returns the wrong node for even lengths and crashes on an empty list. Fix it.</p>`,
          starter: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef middle_node(head):\n    slow = fast = head\n    while fast.next and fast.next.next:\n        slow = slow.next\n        fast = fast.next.next\n    return slow\n\nprint(middle_node(build([1, 2, 3, 4, 5])).val)   # 3, correct\nprint(middle_node(build([1, 2, 3, 4, 5, 6])).val)   # should be 4\n`,
          hints: [
            "Trace the even case 1..6: where does fast stop, and where is slow?",
            "For an empty list, <code>fast</code> is None, so <code>fast.next</code> crashes. The loop condition has to check fast itself first.",
            "Use <code>while fast and fast.next:</code>, the condition from the predict example.",
          ],
          solution: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef middle_node(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    return slow\n\nprint(middle_node(build([1, 2, 3, 4, 5])).val)\nprint(middle_node(build([1, 2, 3, 4, 5, 6])).val)`,
          explain: `<p><code>while fast and fast.next</code> lets fast run all the way to the end (or one past it), so for even lengths slow takes one more step, onto the second middle node. Checking <code>fast</code> first also makes the empty list safe. The buggy version stopped fast one step early, which suits the FIRST middle instead.</p>`,
          tests: `
def mk(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
assert middle_node(None) is None, "middle_node of an empty list (None) should be None"
for n in range(1, 12):
    vals = list(range(1, n + 1))
    h = mk(vals)
    nodes = []
    x = h
    while x:
        nodes.append(x); x = x.next
    got = middle_node(h)
    assert got is nodes[n // 2], f"For {vals} the middle node has value {vals[n // 2]}, but you returned {getattr(got, 'val', got)}"
`,
        },
        {
          id: "m18-l5-e3",
          title: "Does it have a cycle?",
          prompt: `<p>Write <code>has_cycle(head)</code> that returns True if following <code>next</code> pointers loops forever, and False if it reaches None. Use fast and slow pointers (O(1) extra memory).</p>`,
          starter: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef has_cycle(head):\n    # your code here\n    return False\n`,
          hints: [
            "Start both pointers at the head. Move slow one step and fast two steps each round.",
            "Loop while <code>fast and fast.next</code>. If the loop ends, fast fell off the end: no cycle.",
            "Inside the loop, if <code>slow is fast</code>, they met: return True.",
          ],
          solution: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef has_cycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast:\n            return True\n    return False`,
          explain: `<p>Without a cycle, fast reaches the end and the loop stops. With a cycle, both end up going round the loop; each round the gap between them shrinks by one, so fast must land on slow. That's Floyd's "tortoise and hare" algorithm: O(n) time, O(1) memory.</p>`,
          tests: `
def mk_cycle(n, pos):
    nodes = [ListNode(i) for i in range(n)]
    for i in range(n - 1):
        nodes[i].next = nodes[i + 1]
    if n and pos is not None:
        nodes[-1].next = nodes[pos]
    return nodes[0] if nodes else None
assert has_cycle(None) is False, "An empty list has no cycle"
for n in range(1, 10):
    assert has_cycle(mk_cycle(n, None)) is False, f"A straight list of {n} nodes has no cycle"
    for pos in range(n):
        assert has_cycle(mk_cycle(n, pos)) is True, f"A list of {n} nodes whose last node points back to node {pos} has a cycle"
assert has_cycle(mk_cycle(100000, None)) is False, "Long straight list: no cycle"
assert has_cycle(mk_cycle(100000, 50000)) is True, "Long list with a cycle in the middle: should be True"
`,
        },
        {
          id: "m18-l5-e4",
          title: "Merge two sorted lists",
          prompt: `<p><code>a</code> and <code>b</code> are sorted linked lists. Write <code>merge_two_lists(a, b)</code> that splices their nodes together into one sorted list and returns its head. Reuse the existing nodes. A dummy node makes this much easier.</p><pre class="expected">to_list(merge_two_lists(build([1, 2, 4]), build([1, 3, 4])))  ->  [1, 1, 2, 3, 4, 4]</pre>`,
          starter: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef merge_two_lists(a, b):\n    # your code here\n    return a\n`,
          hints: [
            "Make <code>dummy = ListNode(0)</code> and <code>tail = dummy</code>. tail is the last node of the merged list so far.",
            "While both a and b exist: attach the smaller one (<code>tail.next = a</code>, then <code>a = a.next</code>), then <code>tail = tail.next</code>.",
            "When one runs out, attach the rest of the other in one go: <code>tail.next = a or b</code>. Return <code>dummy.next</code>.",
          ],
          solution: `class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef build(values):\n    head = None\n    for v in reversed(values):\n        head = ListNode(v, head)\n    return head\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\ndef merge_two_lists(a, b):\n    dummy = ListNode(0)\n    tail = dummy\n    while a and b:\n        if a.val <= b.val:\n            tail.next = a\n            a = a.next\n        else:\n            tail.next = b\n            b = b.next\n        tail = tail.next\n    tail.next = a if a else b\n    return dummy.next`,
          explain: `<p>It's the merge step of merge sort, done with pointers. The dummy node means we never have to ask "is this the first node?": we always attach to <code>tail</code>. And just like the array version, the leftovers of one list are already sorted, so they're attached all at once. O(len(a) + len(b)), O(1) extra space.</p>`,
          tests: `
import random
def mk(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
def nodes(h):
    out = []
    while h:
        out.append(h); h = h.next
    return out
rng = random.Random(4)
cases = [([1, 2, 4], [1, 3, 4]), ([], []), ([], [0]), ([5], []), ([1, 1, 1], [1, 1]), ([-3, 0, 9], [-5, 10])]
for _ in range(100):
    cases.append((sorted(rng.randint(-9, 9) for _ in range(rng.randint(0, 6))), sorted(rng.randint(-9, 9) for _ in range(rng.randint(0, 6)))))
for x, y in cases:
    ha, hb = mk(x), mk(y)
    ids = {id(n) for n in nodes(ha) + nodes(hb)}
    r = merge_two_lists(ha, hb)
    got_nodes = nodes(r)
    got = [n.val for n in got_nodes]
    assert got == sorted(x + y), f"merge_two_lists({x}, {y}) should give {sorted(x + y)}, got {got}"
    assert {id(n) for n in got_nodes} == ids, "Reuse the existing nodes: the merged list should contain exactly the original nodes"
`,
        },
      ],
      recap: [
        "Reverse: <code>nxt = cur.next; cur.next = prev; prev = cur; cur = nxt</code>; prev is the new head.",
        "Fast/slow: <code>while fast and fast.next</code>. Slow ends in the middle; meeting means a cycle.",
        "A gap of n between two pointers finds the n-th node from the end.",
        "A dummy node before the head removes the special cases for the head; return <code>dummy.next</code>.",
        "Combine them: palindrome check = find middle + reverse second half + compare.",
      ],
    },
  ],
});

// ── ENRICHMENT (depth pass: added explanations; exercises unchanged) ──
(function () {
  const E = {"m18-l1": {"why": "<h3>Why a stack works here</h3><p>A stack is a pile where you can only touch the <b>top</b>. That sounds limiting, but it matches a huge family of problems: anything where <i>the most recent thing is the first thing you need to deal with</i>. An opening bracket must be closed before the brackets opened before it. A backspace deletes the character you typed most recently. Going <code>..</code> in a path leaves the folder you entered most recently.</p><p>Here's the recognition test: read the problem and ask, \"when something new arrives, do I compare it with the <b>latest</b> unfinished thing?\" If yes, push unfinished things onto a stack and pop them when they get finished. Each item is pushed once and popped at most once, so the whole algorithm is O(n), even though there's a loop inside a loop sometimes.</p><p>In Python a plain list is a perfect stack: <code>append</code> pushes onto the top and <code>pop()</code> removes from the top, both O(1). Always check <code>if stack:</code> before popping, because popping an empty list raises an IndexError.</p>", "fun": "Every <b>Undo</b> button you've ever pressed is a stack. Each action you do in Word, Photoshop or Google Docs is pushed on top; Ctrl+Z pops the latest one off. Your browser's <b>Back</b> button is a stack of pages too, and Python itself uses a stack (the \"call stack\") to remember which function to return to.", "mistake": "Popping without checking: <pre class=\"code\">for ch in s:\n    if ch == \")\":\n        stack.pop()   # crashes on \")(\" because the stack is empty</pre><p>Fix: <code>if not stack: return False</code> before popping, and remember to check <code>len(stack) == 0</code> at the very end too, or <code>\"((\"</code> would wrongly pass.</p>"}, "m18-l2": {"why": "<p>The magic of a monotonic stack is that every element is pushed exactly once and popped at most once. So even though there's a <code>while</code> inside a <code>for</code>, the total work is O(n): the inner loop can't pop more items than were ever pushed.</p>", "fun": "Stock market apps compute the <b>stock span</b> (how many days in a row the price was lower) with exactly this pattern, and weather apps answer \"how many days until it's warmer?\" the same way.", "mistake": "Storing values instead of indexes. If the stack holds temperatures, you can't work out <i>how many days</i> apart two days are. Push the index <code>i</code>, and look up the value with <code>temps[stack[-1]]</code>."}, "m18-l3": {"why": "<p>A queue is the opposite of a stack: first in, first out. Use it when things must be handled <b>in arrival order</b>, or when you explore outward step by step (BFS). Always use <code>collections.deque</code>: <code>popleft()</code> is O(1), while <code>list.pop(0)</code> shifts every element and is O(n).</p>", "fun": "Printer queues, WhatsApp message delivery, Netflix video buffering and the \"you are number 4 in the queue\" on customer-support chats are all queues. Your computer's processor schedules programs with queues too.", "mistake": "Using a list as a queue: <code>q.pop(0)</code> works, but on 100,000 items it gets painfully slow because every remaining item moves one place left. Swap to <code>from collections import deque</code> and <code>q.popleft()</code>.", "simpler": "<p>Picture the queue at a coffee shop. New people join at the back (<code>append</code>), and the barista serves the person at the front (<code>popleft</code>). Nobody jumps the line. If you ever need \"who arrived first?\", you need a queue.</p>"}, "m18-l4": {"why": "<p>A linked list trades fast indexing for fast rearranging. Getting item 500 means walking 500 steps, but inserting or removing a node, once you're standing next to it, only means changing one or two arrows. That's why every linked-list problem is really a question of <b>which arrows to change, and in what order</b>.</p>", "fun": "Music playlists with \"next song\" and \"previous song\", the history in your browser, and the blocks of a blockchain are all chains of nodes pointing to the next one, just like a linked list.", "mistake": "Walking with <code>head</code> itself: <code>while head: head = head.next</code> leaves you with nothing at the end, so you lose the start of the list. Copy it first: <code>node = head</code>, then move <code>node</code>."}, "m18-l5": {"fun": "Detecting a cycle with fast and slow pointers (Floyd's algorithm) is used to find loops in random-number generators and in memory-checking tools that spot circular references.", "mistake": "Changing <code>cur.next</code> before saving it. After <code>cur.next = prev</code>, the rest of the list is unreachable. Always write <code>nxt = cur.next</code> first, then rewire."}};
  const X = {"m18-l1-e2": "<p><b>Line by line:</b></p><ol><li>Start a function called <b>build</b> that takes <code>text</code>. The line ends with a colon <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>stack</b> and set it to an empty list. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over each item in <code>text</code>, calling it <code>ch</code>. End with <code>:</code>.</li><li>Check if <code>ch == &quot;#&quot;</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>stack</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Remove the last item from <b>stack</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise (when nothing above was true): write <code>else:</code> <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>ch</code> to the end of the list <b>stack</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>&quot;&quot;.join(stack)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Give back (return) <code>build(s) == build(t)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m18-l1-e3": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>stack</b> and set it to an empty list. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over each item in <code>path.split(&quot;/&quot;)</code>, calling it <code>part</code>. End with <code>:</code>.</li><li>Check if <code>part == &quot;&quot; or part == &quot;.&quot;</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Skip to the next round of the loop with <code>continue</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>part == &quot;..&quot;</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Check if <code>stack</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Remove the last item from <b>stack</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise (when nothing above was true): write <code>else:</code> <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>part</code> to the end of the list <b>stack</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>&quot;/&quot; + &quot;/&quot;.join(stack)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m18-l2-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>stack</b> and set it to an empty list.</li><li>Loop over <code>temps</code> with <code>enumerate</code>, so you get the position and the item each time (<code>i, t</code>).</li><li>Keep repeating while <code>stack and temps[stack[-1]] &lt; t</code> is true. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Make a variable called <b>j</b> and set it to <code>stack.pop()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>i - j</code> in <code>answer</code> at <code>j</code>.</li><li>Add <code>i</code> to the end of the list <b>stack</b>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li></ol>", "m18-l3-e2": "<p><b>Line by line:</b></p><ol><li>Keep repeating while <code>self.pings[0] &lt; t - 3000</code> is true. End with <code>:</code>.</li><li>Print <code>[rc.ping(t) for t in [1, 100, 3001, 3002]]</code>.</li></ol>", "m18-l3-e4": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>q</b> and set it to <code>deque(names)</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>out</b> and set it to an empty list.</li><li>Keep repeating while <code>len(q) &gt; 1</code> is true. End with <code>:</code>.</li><li>Call the method <code>.rotate()</code> on <code>q</code> with <code>-k</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>q.popleft()</code> to the end of the list <b>out</b>.</li><li>Check if <code>q</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Add <code>q[0]</code> to the end of the list <b>out</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>out</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m18-l4-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>count</b> and set it to 0. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>node</b> and set it to <code>head</code>.</li><li>Keep repeating while <code>node</code> is true. End with <code>:</code>.</li><li>Add <code>1</code> to <code>count</code> (use <code>+=</code>). <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Update <b>node</b> to <code>node.next</code>.</li><li>Give back (return) <code>count</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Check if <code>index &lt; 0</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Update <b>node</b> to <code>head</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Start a loop where <code>_</code> goes through the numbers from 0 up to (but not including) <code>index</code>. End with <code>:</code>.</li><li>Check if <code>node is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Update <b>node</b> to <code>node.next</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Give back (return) <code>node.val if node else None</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m18-l4-e4": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>node</b> and set it to <code>head</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Keep repeating while <code>node and node.next</code> is true. End with <code>:</code>.</li><li>Check if <code>node.next.val == node.val</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Set the <code>next</code> attribute of <code>node</code> to <code>node.next.next</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise (when nothing above was true): write <code>else:</code> <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Update <b>node</b> to <code>node.next</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m18-l5-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>prev</b> and set it to <code>None</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>cur</b> and set it to <code>head</code>.</li><li>Keep repeating while <code>cur</code> is true. End with <code>:</code>.</li><li>Make a variable called <b>nxt</b> and set it to <code>cur.next</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Set the <code>next</code> attribute of <code>cur</code> to <code>prev</code>.</li><li>Update <b>prev</b> to <code>cur</code>.</li><li>Update <b>cur</b> to <code>nxt</code>.</li><li>Give back (return) <code>prev</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>"};
  const H = {};
  const mod = COURSE.modules.find(m => m.id === "m18");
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
