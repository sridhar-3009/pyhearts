(function () {
// TreeNode class used by starters/solutions, and helpers used by checkers.
const TN = "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n";
const TNC = "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\n";
const B = `
def _build(vals):
    if not vals or vals[0] is None:
        return None
    root = TreeNode(vals[0])
    queue = [root]
    qi = 0
    i = 1
    while i < len(vals):
        node = queue[qi]
        qi += 1
        if vals[i] is not None:
            node.left = TreeNode(vals[i])
            queue.append(node.left)
        i += 1
        if i < len(vals) and vals[i] is not None:
            node.right = TreeNode(vals[i])
            queue.append(node.right)
        i += 1
    return root

def _to_list(root):
    out = []
    q = [root]
    qi = 0
    while qi < len(q):
        n = q[qi]
        qi += 1
        if n is None:
            out.append(None)
            continue
        out.append(n.val)
        q.append(n.left)
        q.append(n.right)
    while out and out[-1] is None:
        out.pop()
    return out
`;

COURSE.add({
  id: "m20",
  title: "Trees & Graphs",
  tagline: "Hierarchies and networks: the data structures behind file systems, maps, social networks and the web.",
  lessons: [
    // ───────────────────────────── L1 BINARY TREES ─────────────────────────────
    {
      id: "m20-l1",
      title: "Binary trees and traversals",
      minutes: 22,
      intro: "What a tree is, how to build one in Python, and the three classic ways to walk through it.",
      body: [
        { t: "text", html: `<p>A <b>tree</b> is made of <b>nodes</b>. Each node holds a value and points to its <b>children</b>. In a <b>binary</b> tree, every node has at most two children: <code>left</code> and <code>right</code>. The top node is the <b>root</b>, and nodes with no children are <b>leaves</b>.</p>
<p><b>How to recognise a tree problem:</b> hierarchies (folders, family trees, company org charts, HTML pages), or anything described as "a node with children". The golden rule: <b>a tree is a node plus two smaller trees</b>, so most tree problems are solved with recursion.</p>` },
        { t: "code", code: TN + `# Build this tree by hand:\n#         1\n#        / \\\\\n#       2   3\n#      / \\\\\n#     4   5\nroot = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))\nprint(root.val, root.left.val, root.right.val, root.left.right.val)`, run: true },
        { t: "text", html: `<h3>Trees as lists (level order)</h3><p>Problems often describe a tree as a list, read <b>level by level, left to right</b>, with <code>None</code> for a missing child. The tree above is <code>[1, 2, 3, 4, 5]</code>. The list <code>[1, None, 2, 3]</code> means: root 1, no left child, right child 2, and 2's left child is 3.</p>
<h3>Three depth-first traversals</h3><p>They differ only in <b>when</b> you visit the node itself:</p>` },
        { t: "table", head: ["Traversal", "Order", "For the tree above", "Typical use"], rows: [
          ["Preorder", "node, left, right", "1 2 4 5 3", "copy a tree, print folder structure"],
          ["Inorder", "left, node, right", "4 2 5 1 3", "sorted order of a BST (next lesson)"],
          ["Postorder", "left, right, node", "4 5 2 3 1", "delete a tree, compute sizes bottom-up"],
        ]},
        { t: "code", code: `# TEMPLATE: depth-first traversal\ndef preorder(node, out):\n    if node is None:          # base case: empty tree\n        return\n    out.append(node.val)      # visit (move this line for in/postorder)\n    preorder(node.left, out)\n    preorder(node.right, out)` },
        { t: "predict", code: TNC + `def pre(n):\n    if n is None:\n        return\n    print(n.val, end=" ")\n    pre(n.left)\n    pre(n.right)\n\nroot = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))\npre(root)`, answer: "1 2 4 5 3", explain: "Preorder visits the node first: 1, then the whole left subtree (2, 4, 5), and only then the right subtree (3)." },
        { t: "table", head: ["Call", "Prints", "Then goes to"], rows: [
          ["pre(1)", "1", "left: pre(2)"],
          ["pre(2)", "2", "left: pre(4)"],
          ["pre(4)", "4", "both children None, back to 2"],
          ["pre(2) continues", "", "right: pre(5)"],
          ["pre(5)", "5", "back to 2, done, back to 1"],
          ["pre(1) continues", "", "right: pre(3)"],
          ["pre(3)", "3", "done"],
        ], caption: "The call stack remembers where to come back to."},
        { t: "predict", code: TNC + `def ino(n):\n    if n is None:\n        return []\n    return ino(n.left) + [n.val] + ino(n.right)\n\nroot = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))\nprint(ino(root))`, answer: "[4, 2, 5, 1, 3]", explain: "Inorder means left subtree, then the node, then the right subtree. For node 2 that gives [4, 2, 5]. Then the root, 1. Then [3]." },
        { t: "analogy", html: `Traversals are like reading a family tree aloud. Preorder introduces the parent before the children ("Grandma, then her kids"). Postorder introduces the children first and the parent last, like counting everyone in each family before reporting the family's total.` },
        { t: "parsons", q: "Order the lines for a postorder traversal. Here a tree is a tuple (value, left, right).", lines: [
          "def post(node):",
          "    if node is None:",
          "        return []",
          "    val, left, right = node",
          "    return post(left) + post(right) + [val]",
          "tree = (1, (2, None, None), (3, None, None)); print(post(tree))",
        ], output: "[2, 3, 1]", explain: "Postorder visits both children before the node, so the root 1 comes last." },
        { t: "quiz", label: "Which pattern?", q: "Compute the total size of a folder, including all its subfolders. Which traversal fits naturally?", options: ["Preorder", "Postorder: compute the children's sizes first, then add them up at the parent", "Binary search", "Sliding window"], answer: 1, explain: "A folder's size depends on its children's sizes, so you need the children's answers before the parent's: that's postorder." },
        { t: "quiz", label: "Complexity check", q: "A traversal of a tree with n nodes takes…", options: ["O(log n)", "O(n)", "O(n²)", "O(1)"], answer: 1, explain: "Every node is visited exactly once, so O(n). The memory used by the recursion is O(height)." },
      ],
      simpler: `<p>A tree is like a family tree drawn upside down: one person at the top, their children below, and so on. To "visit everyone", you go to a person and then visit each of their children's families. Preorder, inorder and postorder just decide whether you say hello to the parent before, between, or after their kids.</p>`,
      exercises: [
        {
          id: "m20-l1-e1",
          title: "Preorder traversal",
          prompt: `<p>Write <code>preorder(root)</code> that returns a list of values in preorder (node, left, right). An empty tree gives <code>[]</code>.</p><pre class="expected">tree [1, 2, 3, 4, 5]  ->  [1, 2, 4, 5, 3]</pre>`,
          starter: TN + `def preorder(root):\n    pass\n`,
          hints: ["Base case: <code>if root is None: return []</code>", "Return <code>[root.val]</code> + preorder of the left + preorder of the right."],
          solution: TN + `def preorder(root):\n    if root is None:\n        return []\n    return [root.val] + preorder(root.left) + preorder(root.right)`,
          explain: `<p>The tree definition translates straight into code: the node's value, then the left tree, then the right tree.</p>`,
          tests: B + `
cases = [([1, 2, 3, 4, 5], [1, 2, 4, 5, 3]), ([], []), ([7], [7]), ([1, None, 2, 3], [1, 2, 3]), ([3, 9, 20, None, None, 15, 7], [3, 9, 20, 15, 7])]
for vals, want in cases:
    got = preorder(_build(vals))
    assert got == want, f"preorder of tree {vals} should be {want}, got {got}"
`,
        },
        {
          id: "m20-l1-e2",
          title: "Inorder and postorder",
          prompt: `<p>Write <b>two</b> functions: <code>inorder(root)</code> (left, node, right) and <code>postorder(root)</code> (left, right, node). Each returns a list.</p><pre class="expected">tree [1, 2, 3, 4, 5]\ninorder   -> [4, 2, 5, 1, 3]\npostorder -> [4, 5, 2, 3, 1]</pre>`,
          starter: TN + `def inorder(root):\n    pass\n\ndef postorder(root):\n    pass\n`,
          hints: ["Same shape as preorder. Only the position of <code>[root.val]</code> changes.", "inorder: left + [val] + right. postorder: left + right + [val]."],
          solution: TN + `def inorder(root):\n    if root is None:\n        return []\n    return inorder(root.left) + [root.val] + inorder(root.right)\n\ndef postorder(root):\n    if root is None:\n        return []\n    return postorder(root.left) + postorder(root.right) + [root.val]`,
          explain: `<p>All three traversals share one skeleton. Remembering that "pre/in/post" refers to where the <i>node</i> goes makes them easy to write.</p>`,
          tests: B + `
cases = [([1, 2, 3, 4, 5], [4, 2, 5, 1, 3], [4, 5, 2, 3, 1]), ([], [], []), ([1], [1], [1]), ([1, None, 2, 3], [1, 3, 2], [3, 2, 1]), ([4, 2, 6, 1, 3, 5, 7], [1, 2, 3, 4, 5, 6, 7], [1, 3, 2, 5, 7, 6, 4])]
for vals, w_in, w_post in cases:
    g = inorder(_build(vals))
    assert g == w_in, f"inorder of {vals} should be {w_in}, got {g}"
    g = postorder(_build(vals))
    assert g == w_post, f"postorder of {vals} should be {w_post}, got {g}"
`,
        },
        {
          id: "m20-l1-e3",
          title: "Build a tree from a level-order list",
          prompt: `<p>Write <code>build_tree(vals)</code> that turns a level-order list (with <code>None</code> for gaps) into a tree of TreeNodes, and returns the root (or <code>None</code> for an empty list).</p><p>Idea: keep a queue of nodes that are waiting for children. Take the next node from the queue, and give it the next two values as its left and right children.</p>`,
          starter: TN + `def build_tree(vals):\n    pass\n`,
          hints: ["If the list is empty or starts with None, return None.", "<code>root = TreeNode(vals[0])</code>, <code>queue = [root]</code>, and an index <code>i = 1</code> into vals.", "While i < len(vals): take the next node from the queue. If vals[i] isn't None, attach it as left and add it to the queue. Move i on. Then do the same for the right child (check i is still in range)."],
          solution: TN + `from collections import deque\n\ndef build_tree(vals):\n    if not vals or vals[0] is None:\n        return None\n    root = TreeNode(vals[0])\n    queue = deque([root])\n    i = 1\n    while i < len(vals):\n        node = queue.popleft()\n        if vals[i] is not None:\n            node.left = TreeNode(vals[i])\n            queue.append(node.left)\n        i += 1\n        if i < len(vals) and vals[i] is not None:\n            node.right = TreeNode(vals[i])\n            queue.append(node.right)\n        i += 1\n    return root`,
          explain: `<p>Level order means "parents in the order they appear, each taking the next two values". A queue gives us exactly that order. This is also a preview of BFS, which you'll meet in lesson 4.</p>`,
          tests: B + `
for vals in [[1, 2, 3, 4, 5], [1], [1, None, 2, 3], [3, 9, 20, None, None, 15, 7], [1, 2, None, 3, None, 4], [5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1]]:
    got = _to_list(build_tree(list(vals)))
    assert got == vals, f"build_tree({vals}) produced a tree that reads back as {got}"
assert build_tree([]) is None, "build_tree([]) should return None."
`,
        },
        {
          id: "m20-l1-e4",
          title: "Fix the bug: count the nodes",
          prompt: `<p><code>count_nodes(root)</code> should return how many nodes are in the tree. It runs, but undercounts on most trees. Fix it.</p>`,
          starter: TN + `def count_nodes(root):\n    if root is None:\n        return 0\n    return 1 + count_nodes(root.left)\n`,
          hints: ["Try the tree [1, 2, 3]. What does it return?", "It never looks at the right subtree.", "Add <code>+ count_nodes(root.right)</code>."],
          solution: TN + `def count_nodes(root):\n    if root is None:\n        return 0\n    return 1 + count_nodes(root.left) + count_nodes(root.right)`,
          explain: `<p>Count = this node + everything on the left + everything on the right. Forgetting one side is a very common slip, so always test a tree that has right children.</p>`,
          tests: B + `
for vals, want in [([1, 2, 3], 3), ([], 0), ([1], 1), ([1, None, 2, None, 3], 3), ([1, 2, 3, 4, 5, 6, 7], 7), ([3, 9, 20, None, None, 15, 7], 5)]:
    got = count_nodes(_build(vals))
    assert got == want, f"count_nodes of {vals} should be {want}, got {got}"
`,
        },
      ],
      recap: [
        "A binary tree node has a value plus left and right children. A tree is a node plus two smaller trees.",
        "Level-order lists use <code>None</code> for missing children.",
        "Preorder visits the node first, inorder visits it between the children, postorder visits it last. Each is O(n).",
      ],
    },

    // ───────────────────────────── L2 TREE RECURSION ─────────────────────────────
    {
      id: "m20-l2",
      title: "Tree recursion: ask your children",
      minutes: 24,
      intro: "Depth, equality, mirror images, path sums and diameter: one pattern solves them all.",
      body: [
        { t: "text", html: `<p>Most tree questions follow one pattern: <b>ask the left child, ask the right child, combine their answers at this node</b>. You only have to decide two things: what an <i>empty</i> tree returns, and how to combine.</p>` },
        { t: "code", code: `# TEMPLATE: "ask your children"\ndef solve(node):\n    if node is None:\n        return BASE_ANSWER            # e.g. 0, True, None\n    left = solve(node.left)\n    right = solve(node.right)\n    return combine(node.val, left, right)\n\n# Example: max depth\ndef max_depth(node):\n    if node is None:\n        return 0\n    return 1 + max(max_depth(node.left), max_depth(node.right))` },
        { t: "table", head: ["Node", "left answer", "right answer", "returns"], rows: [
          ["9 (leaf)", "0", "0", "1"],
          ["15 (leaf)", "0", "0", "1"],
          ["7 (leaf)", "0", "0", "1"],
          ["20", "1 (from 15)", "1 (from 7)", "2"],
          ["3 (root)", "1 (from 9)", "2 (from 20)", "3"],
        ], caption: "max_depth on [3, 9, 20, None, None, 15, 7]. The answers flow up from the leaves."},
        { t: "analogy", html: `Like a manager asking each of her two team leads "how many levels are under you?". Each lead asks their own reports in turn. The manager just takes the bigger answer and adds 1 for herself. Nobody needs to see the whole company.` },
        { t: "predict", code: TNC + `def depth(n):\n    if n is None:\n        return 0\n    return 1 + max(depth(n.left), depth(n.right))\n\nt = TreeNode(1, TreeNode(2, TreeNode(3, TreeNode(4))), TreeNode(5))\nprint(depth(t), depth(t.right), depth(None))`, answer: "4 1 0", explain: "The longest chain is 1-2-3-4, which is 4 nodes. Node 5 alone is a leaf, so its depth is 1. An empty tree has depth 0." },
        { t: "text", html: `<h3>Passing information down</h3><p>Sometimes the node needs info from its <i>parent</i>, not just its children: for example, "how much of the target sum is left?". Pass it down as a parameter: <code>has_path_sum(node.left, target - node.val)</code>.</p>
<h3>When the answer isn't at the root: the global best</h3><p>The <b>diameter</b> (the longest path between any two nodes) might not pass through the root at all. Each node computes its height for its parent, and also updates a shared <code>best</code> with <code>left_height + right_height</code>, the longest path that bends at <i>this</i> node.</p>` },
        { t: "code", code: `def diameter(root):\n    best = 0\n    def height(node):\n        nonlocal best\n        if node is None:\n            return 0\n        lh, rh = height(node.left), height(node.right)\n        best = max(best, lh + rh)        # path bending at this node\n        return 1 + max(lh, rh)           # height for the parent\n    height(root)\n    return best` },
        { t: "predict", code: TNC + `def invert(n):\n    if n is None:\n        return None\n    n.left, n.right = invert(n.right), invert(n.left)\n    return n\n\nt = invert(TreeNode(1, TreeNode(2), TreeNode(3, TreeNode(4))))\nprint(t.left.val, t.right.val, t.left.right.val)`, answer: "3 2 4", explain: "Inverting swaps left and right at every node. 3 moves to the left, and its child 4 (which was on 3's left) moves to 3's right." },
        { t: "parsons", q: "Order the lines: is there a root-to-leaf path adding up to target?", lines: [
          "def has_path_sum(node, target):",
          "    if node is None:",
          "        return False",
          "    if node.left is None and node.right is None:",
          "        return node.val == target",
          "    return has_path_sum(node.left, target - node.val) or has_path_sum(node.right, target - node.val)",
          "from types import SimpleNamespace as N; leaf = lambda v: N(val=v, left=None, right=None); print(has_path_sum(N(val=5, left=leaf(4), right=leaf(8)), 9))",
        ], output: "True", explain: "The None check has to come first: otherwise <code>node.left</code> would crash on an empty node. 5 + 4 = 9, so True." },
        { t: "quiz", label: "Which pattern?", q: "Check whether a tree is a mirror of itself (symmetric). Which approach?", options: ["Sort the values", "Recursion comparing pairs: left.left with right.right, and left.right with right.left", "Heap", "Binary search"], answer: 1, explain: "It's the 'same tree' idea with the children crossed over. Recursive comparison of pairs of nodes solves it in O(n)." },
        { t: "quiz", label: "Complexity check", q: "The diameter solution above visits each node how many times?", options: ["Once: O(n)", "Once per ancestor: O(n log n)", "O(n²)", "O(2ⁿ)"], answer: 0, explain: "Each node computes its height once and updates best along the way. The naive version, which calls a separate height() at every node, can be O(n²)." },
      ],
      simpler: `<p>For any tree question, pretend you're one node. Ask: "if my left child and my right child told me <i>their</i> answers, how would I work out mine?" Write that, plus what an empty spot returns. That's the entire solution.</p>`,
      exercises: [
        {
          id: "m20-l2-e1",
          title: "Maximum depth",
          prompt: `<p>Write <code>max_depth(root)</code>: the number of nodes on the longest root-to-leaf path. An empty tree has depth 0.</p>`,
          starter: TN + `def max_depth(root):\n    pass\n`,
          hints: ["Empty tree: 0.", "Otherwise: 1 + the bigger of the two children's depths."],
          solution: TN + `def max_depth(root):\n    if root is None:\n        return 0\n    return 1 + max(max_depth(root.left), max_depth(root.right))`,
          explain: `<p>The classic "ask your children" problem: O(n) time, with recursion depth equal to the tree's height.</p>`,
          tests: B + `
for vals, want in [([3, 9, 20, None, None, 15, 7], 3), ([], 0), ([1], 1), ([1, 2], 2), ([1, None, 2, None, 3], 3), ([1, 2, 3, 4, None, None, None, 5], 4)]:
    got = max_depth(_build(vals))
    assert got == want, f"max_depth of {vals} should be {want}, got {got}"
`,
        },
        {
          id: "m20-l2-e2",
          title: "Same tree?",
          prompt: `<p>Write <code>is_same_tree(p, q)</code>: True if the two trees have the same shape <b>and</b> the same values.</p>`,
          starter: TN + `def is_same_tree(p, q):\n    pass\n`,
          hints: ["If both are None: True. If only one is None: False.", "If the values differ: False.", "Otherwise both the left pair and the right pair must be the same."],
          solution: TN + `def is_same_tree(p, q):\n    if p is None and q is None:\n        return True\n    if p is None or q is None:\n        return False\n    if p.val != q.val:\n        return False\n    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)`,
          explain: `<p>We walk both trees in step. The base cases handle the shapes, and the value check handles the contents. <code>and</code> stops early at the first difference.</p>`,
          tests: B + `
cases = [([1, 2, 3], [1, 2, 3], True), ([1, 2], [1, None, 2], False), ([1, 2, 1], [1, 1, 2], False), ([], [], True), ([1], [], False), ([5, 4, 8, 11], [5, 4, 8, 11], True), ([5, 4, 8, 11], [5, 4, 8, 12], False)]
for a, b, want in cases:
    got = is_same_tree(_build(a), _build(b))
    assert got == want, f"is_same_tree({a}, {b}) should be {want}, got {got}"
`,
        },
        {
          id: "m20-l2-e3",
          title: "Invert a tree",
          prompt: `<p>Write <code>invert(root)</code> that mirrors the tree (swaps left and right at every node) and returns the root.</p><pre class="expected">[4, 2, 7, 1, 3, 6, 9]  ->  [4, 7, 2, 9, 6, 3, 1]</pre>`,
          starter: TN + `def invert(root):\n    pass\n`,
          hints: ["Empty tree: return None.", "Invert both children, then swap them: <code>root.left, root.right = invert(root.right), invert(root.left)</code>.", "Return root."],
          solution: TN + `def invert(root):\n    if root is None:\n        return None\n    root.left, root.right = invert(root.right), invert(root.left)\n    return root`,
          explain: `<p>Python's tuple assignment evaluates both right-hand sides before assigning, so the swap is safe in one line. This problem became famous when a well-known engineer said he failed it in an interview. Now it's one of your easy ones!</p>`,
          tests: B + `
for vals, want in [([4, 2, 7, 1, 3, 6, 9], [4, 7, 2, 9, 6, 3, 1]), ([2, 1, 3], [2, 3, 1]), ([], []), ([1, 2], [1, None, 2]), ([1], [1])]:
    got = _to_list(invert(_build(vals)))
    assert got == want, f"invert of {vals} should read {want}, got {got}"
`,
        },
        {
          id: "m20-l2-e4",
          title: "Fix the bug: diameter",
          prompt: `<p><code>diameter(root)</code> should return the number of <b>edges</b> on the longest path between any two nodes. This version only measures paths through the root, so it's wrong when the longest path is elsewhere. Fix it using the "global best" idea.</p><pre class="expected">[1, 2, 3, 4, 5]  ->  3      (path 4-2-1-3)\n[1, 2, None, 3, 4, 5, None, None, 6]  ->  4   (path 5-3-2-4-6)</pre>`,
          starter: TN + `def diameter(root):\n    def height(node):\n        if node is None:\n            return 0\n        return 1 + max(height(node.left), height(node.right))\n    if root is None:\n        return 0\n    return height(root.left) + height(root.right)\n`,
          hints: ["Draw [1, 2, None, 3, 4, 5, None, None, 6]. Does the longest path go through 1?", "Every node is a possible 'bend' point. Check <code>left_height + right_height</code> at <i>every</i> node, not just the root.", "Use <code>best = 0</code> and <code>nonlocal best</code> inside height(), and update it before returning the height."],
          solution: TN + `def diameter(root):\n    best = 0\n    def height(node):\n        nonlocal best\n        if node is None:\n            return 0\n        lh = height(node.left)\n        rh = height(node.right)\n        best = max(best, lh + rh)\n        return 1 + max(lh, rh)\n    height(root)\n    return best`,
          explain: `<p>The height function now does double duty: it returns the height to its parent, and records the best bend-path it sees. One O(n) pass, and the answer can come from any node.</p>`,
          tests: B + `
for vals, want in [([1, 2, 3, 4, 5], 3), ([1, 2], 1), ([1], 0), ([], 0), ([1, 2, None, 3, 4, 5, None, None, 6], 4), ([1, 2, 3, 4, 5, None, None, 6, None, None, 7], 4)]:
    got = diameter(_build(vals))
    assert got == want, f"diameter of {vals} should be {want}, got {got}"
`,
        },
      ],
      recap: [
        "Pattern: <b>ask the left, ask the right, combine</b>. Decide what an empty tree returns.",
        "Pass information <i>down</i> as parameters (like the remaining target), and return answers <i>up</i>.",
        "When the best answer could be anywhere, keep a <code>nonlocal best</code> while computing heights.",
      ],
    },

    // ───────────────────────────── L3 BST ─────────────────────────────
    {
      id: "m20-l3",
      title: "Binary search trees",
      minutes: 23,
      intro: "Trees with an ordering rule, so you can find things by going left or right, like binary search.",
      body: [
        { t: "text", html: `<p>A <b>binary search tree (BST)</b> follows one rule at <b>every</b> node: everything in the left subtree is <b>smaller</b>, and everything in the right subtree is <b>larger</b>. So to find a value, you compare and go left or right, throwing away half the tree each step (when it's balanced).</p>
<p><b>How to recognise it:</b> the problem says "BST", or you need sorted data that also supports fast inserts and lookups. Key facts: <b>an inorder traversal of a BST gives sorted order</b>, and search/insert cost O(height): O(log n) if balanced, O(n) if it's a long chain.</p>` },
        { t: "code", code: `#            8\n#          /   \\\\\n#         3     10\n#        / \\\\      \\\\\n#       1   6      14\n#          / \\\\    /\n#         4   7  13\n# level order: [8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]` },
        { t: "table", head: ["At node", "Compare with 6", "Go"], rows: [
          ["8", "6 &lt; 8", "left"],
          ["3", "6 &gt; 3", "right"],
          ["6", "equal", "found! 3 steps, not 9"],
        ], caption: "Searching for 6: each step discards a whole subtree."},
        { t: "code", code: `# TEMPLATE: walk down a BST\ndef bst_find(node, target):\n    while node is not None:\n        if target == node.val:\n            return node\n        node = node.left if target < node.val else node.right\n    return None   # fell off the tree: not there` },
        { t: "analogy", html: `A BST is like a well-organised library where every shelf says "earlier letters to the left, later letters to the right". You never search every book. At each shelf you choose a direction, and the books you skip are ones that can't possibly be the one you want.` },
        { t: "predict", code: TNC + `def ino(n):\n    return ino(n.left) + [n.val] + ino(n.right) if n else []\n\nt = TreeNode(8, TreeNode(3, TreeNode(1), TreeNode(6)), TreeNode(10))\nprint(ino(t))`, answer: "[1, 3, 6, 8, 10]", explain: "Inorder (left, node, right) on a BST always gives sorted order. Remember this fact: many BST problems are really 'do an inorder traversal'." },
        { t: "warn", html: `The classic validation trap: checking only that <code>left.val &lt; node.val &lt; right.val</code> at each node is <b>not enough</b>. In <code>[5, 4, 6, None, None, 3, 7]</code>, every parent-child pair looks fine, but 3 sits in 5's <i>right</i> subtree while being smaller than 5. You need to pass down the allowed range, <code>(low, high)</code>.` },
        { t: "predict", code: TNC + `def local_ok(n):\n    if n is None:\n        return True\n    if n.left and n.left.val >= n.val:\n        return False\n    if n.right and n.right.val <= n.val:\n        return False\n    return local_ok(n.left) and local_ok(n.right)\n\nt = TreeNode(5, TreeNode(4), TreeNode(6, TreeNode(3), TreeNode(7)))\nprint(local_ok(t))`, answer: "True", explain: "The local check says True, but the tree is NOT a valid BST: 3 is in the right subtree of 5. That's exactly the bug you'll fix in an exercise." },
        { t: "parsons", q: "Order the lines for an iterative BST search.", lines: [
          "def bst_search(node, target):",
          "    while node is not None:",
          "        if target == node.val:",
          "            return True",
          "        node = node.left if target < node.val else node.right",
          "    return False",
          "from types import SimpleNamespace as N; t = N(val=8, left=N(val=3, left=None, right=None), right=None); print(bst_search(t, 3), bst_search(t, 9))",
        ], output: "True False", explain: "Compare, then step left or right. Falling off the tree (node becomes None) means the value isn't there." },
        { t: "quiz", label: "Which pattern?", q: "In a BST, find the 3rd smallest value. What's the cleanest approach?", options: ["BFS level order", "Inorder traversal, stopping at the 3rd value visited", "Find the max and subtract", "Sort all values with sorted()"], answer: 1, explain: "Inorder visits a BST in sorted order, so the kth node visited is the kth smallest. You can stop early, without visiting the rest." },
        { t: "quiz", label: "Complexity check", q: "You insert 1, 2, 3, …, 1000 in that order into an empty BST. Searching for 1000 now takes about…", options: ["10 steps (log n)", "1000 steps (n)", "1 step", "500 steps"], answer: 1, explain: "Sorted inserts make every node go right, so the tree becomes a 1000-long chain. A BST is only O(log n) when it's balanced. Real systems use self-balancing trees for this reason." },
      ],
      simpler: `<p>A BST is a "higher or lower?" guessing game built into a tree. At each node: if what you want is smaller, go left. If it's bigger, go right. Reading the tree left-to-right (inorder) gives everything in sorted order.</p>`,
      exercises: [
        {
          id: "m20-l3-e1",
          title: "Insert into a BST",
          prompt: `<p>Write <code>bst_insert(root, val)</code>: insert val into the BST and return the root. If root is None, return a new TreeNode. Values are distinct.</p><pre class="expected">inserting 5, 3, 8, 1, 4 into an empty tree gives  [5, 3, 8, 1, 4]</pre>`,
          starter: TN + `def bst_insert(root, val):\n    pass\n`,
          hints: ["If root is None: <code>return TreeNode(val)</code>", "If val < root.val: <code>root.left = bst_insert(root.left, val)</code>. Otherwise do the same on the right.", "Return root at the end."],
          solution: TN + `def bst_insert(root, val):\n    if root is None:\n        return TreeNode(val)\n    if val < root.val:\n        root.left = bst_insert(root.left, val)\n    else:\n        root.right = bst_insert(root.right, val)\n    return root`,
          explain: `<p>We walk down to the empty spot where val belongs, then hang the new node there. Writing <code>root.left = bst_insert(...)</code> reconnects the subtree on the way back up.</p>`,
          tests: B + `
def ins_all(vals):
    r = None
    for v in vals:
        r = bst_insert(r, v)
    return r
for vals, want in [([5, 3, 8, 1, 4], [5, 3, 8, 1, 4]), ([2], [2]), ([1, 2, 3], [1, None, 2, None, 3]), ([8, 3, 10, 1, 6, 14, 4, 7, 13], [8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13])]:
    got = _to_list(ins_all(vals))
    assert got == want, f"inserting {vals} should give {want}, got {got}"
`,
        },
        {
          id: "m20-l3-e2",
          title: "Fix the bug: validate a BST",
          prompt: `<p><code>is_valid_bst(root)</code> should return True only if the whole tree follows the BST rule (strictly smaller on the left, strictly larger on the right, at every level). It only checks parent-child pairs, so it accepts invalid trees like <code>[5, 4, 6, None, None, 3, 7]</code>. Fix it.</p>`,
          starter: TN + `def is_valid_bst(root):\n    if root is None:\n        return True\n    if root.left and root.left.val >= root.val:\n        return False\n    if root.right and root.right.val <= root.val:\n        return False\n    return is_valid_bst(root.left) and is_valid_bst(root.right)\n`,
          hints: ["Each node must fit in a <b>range</b> set by all its ancestors, not just its parent.", "Write a helper <code>check(node, low, high)</code>. The root's range is (-infinity, +infinity).", "Going left, the high bound becomes node.val. Going right, the low bound becomes node.val. Fail if not <code>low &lt; node.val &lt; high</code>."],
          solution: TN + `def is_valid_bst(root):\n    def check(node, low, high):\n        if node is None:\n            return True\n        if not (low < node.val < high):\n            return False\n        return check(node.left, low, node.val) and check(node.right, node.val, high)\n    return check(root, float("-inf"), float("inf"))`,
          explain: `<p>Ranges carry the constraints of every ancestor down the tree. 3 in the right subtree of 5 gets range (5, 6), and 3 isn't in it, so it's caught. Alternatively: an inorder traversal must be strictly increasing.</p>`,
          tests: B + `
for vals, want in [([2, 1, 3], True), ([5, 1, 4, None, None, 3, 6], False), ([5, 4, 6, None, None, 3, 7], False), ([], True), ([1], True), ([1, 1], False), ([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13], True), ([3, 1, 5, None, 4], False)]:
    got = is_valid_bst(_build(vals))
    assert got == want, f"is_valid_bst of {vals} should be {want}, got {got}"
`,
        },
        {
          id: "m20-l3-e3",
          title: "kth smallest in a BST",
          prompt: `<p>Write <code>kth_smallest(root, k)</code> returning the kth smallest value (k=1 is the smallest). Use the inorder fact.</p>`,
          starter: TN + `def kth_smallest(root, k):\n    pass\n`,
          hints: ["Inorder visits values in sorted order.", "Simple version: build the inorder list and return item k - 1.", "Better version: an iterative inorder with a stack that stops at the kth visit."],
          solution: TN + `def kth_smallest(root, k):\n    stack = []\n    node = root\n    while stack or node:\n        while node:\n            stack.append(node)\n            node = node.left\n        node = stack.pop()\n        k -= 1\n        if k == 0:\n            return node.val\n        node = node.right`,
          explain: `<p>The iterative inorder goes as far left as possible, visits a node, then moves to its right subtree. Stopping at the kth visit costs O(h + k) instead of O(n). The list version is fine too, and simpler.</p>`,
          tests: B + `
t = [8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]
order = [1, 3, 4, 6, 7, 8, 10, 13, 14]
for k in range(1, 10):
    got = kth_smallest(_build(t), k)
    assert got == order[k - 1], f"kth_smallest(tree, {k}) should be {order[k - 1]}, got {got}"
assert kth_smallest(_build([5]), 1) == 5, "A single-node tree with k=1 should give 5."
assert kth_smallest(_build([2, 1, 3]), 3) == 3, "[2, 1, 3] with k=3 should give 3."
`,
        },
        {
          id: "m20-l3-e4",
          title: "Make it fast: BST lookup",
          prompt: `<p><code>bst_contains(root, target)</code> is correct, but it searches the <i>whole</i> tree, ignoring the BST rule. The checker runs 300 lookups on a balanced BST of 20,000 nodes. Make it use the ordering to go only left or right, so all 300 finish in under 0.1 s.</p>`,
          starter: TN + `def bst_contains(root, target):\n    if root is None:\n        return False\n    if root.val == target:\n        return True\n    return bst_contains(root.left, target) or bst_contains(root.right, target)\n`,
          hints: ["At each node you know which side the target must be on.", "Only go left if target < root.val, otherwise only go right.", "Use a loop, like the template, or a single recursive call."],
          solution: TN + `def bst_contains(root, target):\n    node = root\n    while node is not None:\n        if target == node.val:\n            return True\n        node = node.left if target < node.val else node.right\n    return False`,
          explain: `<p>A balanced tree of 20,000 nodes is only about 15 levels deep. Following one path costs about 15 steps per lookup, instead of up to 20,000.</p>`,
          tests: B + `
import random, time
def balanced(lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    return TreeNode(mid * 2, balanced(lo, mid - 1), balanced(mid + 1, hi))
small = balanced(0, 6)
for t, want in [(0, True), (6, True), (12, True), (5, False), (-2, False), (13, False)]:
    got = bst_contains(small, t)
    assert got == want, f"bst_contains(tree of 0,2,..,12, {t}) should be {want}, got {got}"
assert bst_contains(None, 3) is False, "An empty tree contains nothing."
root = balanced(0, 19999)
random.seed(7)
queries = [random.randrange(0, 40000) * 2 + 1 for _ in range(280)] + [random.randrange(0, 20000) * 2 for _ in range(20)]
t0 = time.perf_counter()
res = [bst_contains(root, q) for q in queries]
dt = time.perf_counter() - t0
assert res == [q % 2 == 0 for q in queries], "Some lookups on the big tree were wrong."
assert dt < 0.1, f"Correct, but 300 lookups took {dt:.2f}s. Use the BST ordering to follow just one path."
`,
        },
      ],
      recap: [
        "BST rule: everything on the left is smaller and everything on the right is larger, at every node.",
        "Inorder of a BST is sorted. Use it for kth smallest and for validation.",
        "Search and insert cost O(height): log n if balanced, n if the tree is a chain.",
        "Validate by passing down a <code>(low, high)</code> range, not just by comparing parent and child.",
      ],
    },

    // ───────────────────────────── L4 BFS ON TREES ─────────────────────────────
    {
      id: "m20-l4",
      title: "BFS: level by level",
      minutes: 22,
      intro: "Breadth-first search visits the tree one level at a time, using a queue.",
      body: [
        { t: "text", html: `<p><b>BFS</b> explores <i>all</i> the nodes at depth 1, then all at depth 2, and so on. It uses a <b>queue</b> (first in, first out): take a node from the front, and add its children to the back.</p>
<p><b>How to recognise it:</b> the words <b>level</b>, <b>layer</b>, <b>closest</b>, <b>minimum depth/steps</b>, or "what you see from the side". DFS (recursion) goes deep first, and BFS goes wide first.</p>` },
        { t: "code", code: `from collections import deque\n\n# TEMPLATE: level-by-level BFS\ndef bfs_levels(root):\n    if root is None:\n        return []\n    levels = []\n    queue = deque([root])\n    while queue:\n        level = []\n        for _ in range(len(queue)):      # exactly the nodes of THIS level\n            node = queue.popleft()\n            level.append(node.val)\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        levels.append(level)\n    return levels` },
        { t: "tip", html: `Use <code>collections.deque</code>, not a list. <code>list.pop(0)</code> shifts every element along (O(n)), while <code>deque.popleft()</code> is O(1).` },
        { t: "table", head: ["Round", "Queue at start", "Level recorded", "Queue at end"], rows: [
          ["1", "[3]", "[3]", "[9, 20]"],
          ["2", "[9, 20]", "[9, 20]", "[15, 7]"],
          ["3", "[15, 7]", "[15, 7]", "[] → stop"],
        ], caption: "BFS on [3, 9, 20, None, None, 15, 7]. len(queue) at the start of a round is the size of that level."},
        { t: "predict", code: `from collections import deque\nq = deque([1, 2])\nq.append(3)\nprint(q.popleft(), q.popleft())\nq.append(4)\nprint(list(q))`, answer: "1 2\n[3, 4]", explain: "A queue serves people in arrival order: 1 and 2 leave first, then 3 and 4 remain, with 3 at the front." },
        { t: "analogy", html: `BFS is like ripples from a stone dropped in a pond: the circle closest to the stone first, then the next circle out. DFS is like a person exploring a cave, going as deep as possible down one tunnel before coming back.` },
        { t: "predict", code: TNC + `from collections import deque\nroot = TreeNode(1, TreeNode(2, TreeNode(4)), TreeNode(3))\nq = deque([root])\nwhile q:\n    n = q.popleft()\n    print(n.val, end=" ")\n    for c in (n.left, n.right):\n        if c:\n            q.append(c)`, answer: "1 2 3 4", explain: "Level by level: 1, then 2 and 3, then 4. Compare with preorder, which would give 1 2 4 3." },
        { t: "parsons", q: "Order the lines to compute the sum of each level.", lines: [
          "def level_sums(root):",
          "    sums, queue = [], deque([root])",
          "    while queue:",
          "        total = 0",
          "        for _ in range(len(queue)):",
          "            node = queue.popleft(); total += node.val",
          "            for child in (node.left, node.right):",
          "                if child:",
          "                    queue.append(child)",
          "        sums.append(total)",
          "    return sums",
          "from collections import deque; from types import SimpleNamespace as N; L = lambda v: N(val=v, left=None, right=None); print(level_sums(N(val=1, left=L(2), right=L(3))))",
        ], output: "[1, 5]", explain: "The outer while handles one level per loop, and the inner for processes exactly that level's nodes. Level 1 sums to 1, and level 2 sums to 2 + 3 = 5." },
        { t: "quiz", label: "Which pattern?", q: "Find the minimum depth of a tree, meaning the shallowest leaf. The tree may be very deep on one side. Which is most efficient?", options: ["DFS everything and take the minimum", "BFS: stop at the first leaf you meet", "Sort the nodes", "Two pointers"], answer: 1, explain: "BFS explores shallow levels first, so the first leaf it meets is the shallowest, and it can stop immediately. DFS might wander down a very deep branch first." },
        { t: "quiz", label: "Complexity check", q: "Level-order BFS on a tree with n nodes uses how much time?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"], answer: 1, explain: "Each node enters and leaves the queue once, and deque operations are O(1)." },
      ],
      simpler: `<p>BFS reads the tree like a book, line by line: the top line, then the second line left to right, then the third. A queue is the "next to read" list. Whenever you read a node, put its children at the end of the list.</p>`,
      exercises: [
        {
          id: "m20-l4-e1",
          title: "Level order traversal",
          prompt: `<p>Write <code>level_order(root)</code> returning a list of levels, each a list of values from left to right. An empty tree gives <code>[]</code>.</p><pre class="expected">[3, 9, 20, None, None, 15, 7]  ->  [[3], [9, 20], [15, 7]]</pre>`,
          starter: TN + `from collections import deque\n\ndef level_order(root):\n    pass\n`,
          hints: ["Return [] for an empty tree.", "Inside <code>while queue:</code>, loop <code>for _ in range(len(queue))</code> to process exactly one level.", "Collect that level's values in a list, and append it after the inner loop."],
          solution: TN + `from collections import deque\n\ndef level_order(root):\n    if root is None:\n        return []\n    out = []\n    queue = deque([root])\n    while queue:\n        level = []\n        for _ in range(len(queue)):\n            node = queue.popleft()\n            level.append(node.val)\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        out.append(level)\n    return out`,
          explain: `<p>Taking <code>len(queue)</code> at the start of each round "freezes" the level size, so the children added during the round wait for the next round.</p>`,
          tests: B + `
for vals, want in [([3, 9, 20, None, None, 15, 7], [[3], [9, 20], [15, 7]]), ([], []), ([1], [[1]]), ([1, 2, 3, 4, 5, 6, 7], [[1], [2, 3], [4, 5, 6, 7]]), ([1, None, 2, None, 3], [[1], [2], [3]])]:
    got = level_order(_build(vals))
    assert got == want, f"level_order of {vals} should be {want}, got {got}"
`,
        },
        {
          id: "m20-l4-e2",
          title: "Right side view",
          prompt: `<p>Imagine standing to the right of the tree. Write <code>right_side_view(root)</code> returning the values you can see, from top to bottom: the <b>last</b> node of each level.</p><pre class="expected">[1, 2, 3, None, 5, None, 4]  ->  [1, 3, 4]</pre>`,
          starter: TN + `from collections import deque\n\ndef right_side_view(root):\n    pass\n`,
          hints: ["It's level order, keeping only one value per level.", "The last node popped in each round is the rightmost node of that level."],
          solution: TN + `from collections import deque\n\ndef right_side_view(root):\n    if root is None:\n        return []\n    view = []\n    queue = deque([root])\n    while queue:\n        size = len(queue)\n        for i in range(size):\n            node = queue.popleft()\n            if i == size - 1:\n                view.append(node.val)\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n    return view`,
          explain: `<p>A small tweak to the level-order template: only record the node at index <code>size - 1</code> of each level. Note that a left node can be visible when there's nothing to its right, as in [1, 2].</p>`,
          tests: B + `
for vals, want in [([1, 2, 3, None, 5, None, 4], [1, 3, 4]), ([1, 2], [1, 2]), ([], []), ([1], [1]), ([1, 2, 3, 4], [1, 3, 4]), ([1, None, 3], [1, 3])]:
    got = right_side_view(_build(vals))
    assert got == want, f"right_side_view of {vals} should be {want}, got {got}"
`,
        },
        {
          id: "m20-l4-e3",
          title: "Fix the bug: minimum depth",
          prompt: `<p><code>min_depth(root)</code> should return the number of nodes on the <b>shortest root-to-leaf path</b>. A leaf has no children. On one-sided trees like <code>[2, None, 3, None, 4]</code> it wrongly returns 1. Fix it. You can repair the recursion, or rewrite it with BFS.</p>`,
          starter: TN + `def min_depth(root):\n    if root is None:\n        return 0\n    return 1 + min(min_depth(root.left), min_depth(root.right))\n`,
          hints: ["For node 2 in [2, None, 3, None, 4]: its missing left child returns 0, and min picks it. But a missing child is not a leaf!", "BFS fix: go level by level and return the depth of the first node that has no children.", "Recursive fix: if one child is missing, use the other child's depth."],
          solution: TN + `from collections import deque\n\ndef min_depth(root):\n    if root is None:\n        return 0\n    queue = deque([(root, 1)])\n    while queue:\n        node, depth = queue.popleft()\n        if node.left is None and node.right is None:\n            return depth\n        if node.left:\n            queue.append((node.left, depth + 1))\n        if node.right:\n            queue.append((node.right, depth + 1))`,
          explain: `<p>The bug treated an empty child as a path of length 0. BFS sidesteps this neatly: the first leaf you dequeue is the shallowest, and you can stop right there.</p>`,
          tests: B + `
for vals, want in [([3, 9, 20, None, None, 15, 7], 2), ([2, None, 3, None, 4, None, 5, None, 6], 5), ([], 0), ([1], 1), ([1, 2], 2), ([1, 2, 3, 4], 2)]:
    got = min_depth(_build(vals))
    assert got == want, f"min_depth of {vals} should be {want}, got {got}"
`,
        },
        {
          id: "m20-l4-e4",
          title: "Zigzag level order",
          prompt: `<p>Write <code>zigzag(root)</code>: like level order, but alternate directions. The first level goes left→right, the second right→left, and so on.</p><pre class="expected">[3, 9, 20, None, None, 15, 7]  ->  [[3], [20, 9], [15, 7]]</pre>`,
          starter: TN + `from collections import deque\n\ndef zigzag(root):\n    pass\n`,
          hints: ["Do a normal level order.", "Keep a flag <code>left_to_right</code>, and reverse the level list when it's False.", "Flip the flag after each level."],
          solution: TN + `from collections import deque\n\ndef zigzag(root):\n    if root is None:\n        return []\n    out = []\n    queue = deque([root])\n    left_to_right = True\n    while queue:\n        level = []\n        for _ in range(len(queue)):\n            node = queue.popleft()\n            level.append(node.val)\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        out.append(level if left_to_right else level[::-1])\n        left_to_right = not left_to_right\n    return out`,
          explain: `<p>Keep the BFS itself the same and change only how each level is recorded. Building on a known template like this is the skill interviewers look for.</p>`,
          tests: B + `
for vals, want in [([3, 9, 20, None, None, 15, 7], [[3], [20, 9], [15, 7]]), ([], []), ([1], [[1]]), ([1, 2, 3, 4, 5, 6, 7], [[1], [3, 2], [4, 5, 6, 7]]), ([1, 2, 3, 4, None, None, 5], [[1], [3, 2], [4, 5]])]:
    got = zigzag(_build(vals))
    assert got == want, f"zigzag of {vals} should be {want}, got {got}"
`,
        },
      ],
      recap: [
        "BFS = a queue (<code>deque</code>): pop from the front, push children to the back.",
        "<code>for _ in range(len(queue))</code> processes exactly one level.",
        "Signals: levels, layers, closest, minimum depth/steps.",
      ],
    },

    // ───────────────────────────── L5 GRAPHS ─────────────────────────────
    {
      id: "m20-l5",
      title: "Graphs: DFS, BFS and islands",
      minutes: 25,
      intro: "Networks of connections: friends, roads, web pages. How to store them and explore them.",
      body: [
        { t: "text", html: `<p>A <b>graph</b> is a set of <b>nodes</b> (vertices) joined by <b>edges</b>. Trees are a special kind of graph, but general graphs can have <b>cycles</b> and nodes with many connections. Edges may be <b>directed</b> (one-way, like following someone) or <b>undirected</b> (two-way, like a friendship).</p>
<p><b>How to recognise it:</b> things that are connected to other things: cities and roads, people and friendships, courses and prerequisites, and very often <b>a grid</b>, where every cell is a node connected to its 4 neighbours.</p>
<h3>Storing a graph: the adjacency list</h3><p>A dictionary that maps each node to a list of its neighbours. Problems usually give you a list of edges, so building this dict is step one.</p>` },
        { t: "code", code: `edges = [(0, 1), (0, 2), (1, 3)]\ngraph = {i: [] for i in range(4)}\nfor a, b in edges:\n    graph[a].append(b)\n    graph[b].append(a)      # undirected: add both directions\nprint(graph)`, run: true },
        { t: "predict", code: `edges = [("A", "B"), ("B", "C")]\ngraph = {}\nfor a, b in edges:\n    graph.setdefault(a, []).append(b)\n    graph.setdefault(b, []).append(a)\nprint(graph)`, answer: "{'A': ['B'], 'B': ['A', 'C'], 'C': ['B']}", explain: "setdefault creates the empty list the first time a node is seen. B appears in both edges, so it gets two neighbours." },
        { t: "warn", html: `Unlike trees, graphs can loop back on themselves: A → B → A. Without a <code>visited</code> set, your search goes round in circles forever. <b>Always track visited nodes in a graph.</b>` },
        { t: "code", code: `from collections import deque\n\n# TEMPLATE: graph DFS (recursive)\ndef dfs(node, graph, seen):\n    seen.add(node)\n    for nxt in graph[node]:\n        if nxt not in seen:\n            dfs(nxt, graph, seen)\n\n# TEMPLATE: graph BFS\ndef bfs(start, graph):\n    seen = {start}\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        for nxt in graph[node]:\n            if nxt not in seen:\n                seen.add(nxt)          # mark when you ADD it, not when you pop it\n                queue.append(nxt)\n    return seen` },
        { t: "table", head: ["Pop", "Neighbours", "Newly seen", "Queue after"], rows: [
          ["0", "1, 2", "1, 2", "[1, 2]"],
          ["1", "0, 3", "3 (0 already seen)", "[2, 3]"],
          ["2", "0", "nothing", "[3]"],
          ["3", "1", "nothing", "[] → done"],
        ], caption: "BFS from node 0 on the graph above. Every node is reached exactly once."},
        { t: "text", html: `<h3>Connected components and islands</h3><p>To count separate groups, loop over every node. Whenever you find one that hasn't been seen yet, that's a <b>new group</b>: count it, and DFS/BFS to mark its whole group as seen. On a grid, "islands" of '1' cells work exactly the same way. The neighbours are just up, down, left and right.</p>` },
        { t: "analogy", html: `Counting islands is like being a pilot with a map and a highlighter. Scan the map row by row. When you spot land that isn't highlighted, you've found a new island: count it, then highlight every bit of land connected to it, so you won't count it again.` },
        { t: "predict", code: `grid = ["110", "010", "001"]\nseen = set()\ndef sink(r, c):\n    if r < 0 or r >= 3 or c < 0 or c >= 3 or grid[r][c] != "1" or (r, c) in seen:\n        return\n    seen.add((r, c))\n    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)\ncount = 0\nfor r in range(3):\n    for c in range(3):\n        if grid[r][c] == "1" and (r, c) not in seen:\n            count += 1\n            sink(r, c)\nprint(count, len(seen))`, answer: "2 4", explain: "Cells (0,0), (0,1) and (1,1) touch each other, so they're one island. (2,2) only touches (1,1) diagonally, and diagonals don't count, so it's a second island. 4 land cells in total." },
        { t: "parsons", q: "Order the lines for a BFS that returns the visiting order.", lines: [
          "def bfs_order(graph, start):",
          "    seen, queue, order = {start}, deque([start]), []",
          "    while queue:",
          "        node = queue.popleft(); order.append(node)",
          "        for nxt in graph[node]:",
          "            if nxt not in seen:",
          "                seen.add(nxt); queue.append(nxt)",
          "    return order",
          "from collections import deque; g = {0: [1, 2], 1: [3], 2: [3], 3: []}; print(bfs_order(g, 0))",
        ], output: "[0, 1, 2, 3]", explain: "Node 3 is reachable from both 1 and 2, but it's marked as seen the first time, so it's added to the queue only once." },
        { t: "quiz", label: "Which pattern?", q: "A map grid has 'L' for land and 'W' for water. Count the separate land masses. Which pattern?", options: ["Sorting", "Connected components with DFS/BFS on the grid (islands)", "Heap", "Binary search"], answer: 1, explain: "A grid where touching cells form groups is a graph. Count how many times you start a new search, which is the islands pattern." },
        { t: "quiz", label: "Complexity check", q: "DFS or BFS over a graph with V nodes and E edges costs…", options: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], answer: 2, explain: "Each node is visited once and each edge is looked at once (twice if undirected): O(V + E). On an R×C grid that's O(R × C)." },
      ],
      simpler: `<p>A graph is like a map of friendships: dots for people, lines for "knows each other". Exploring it means: start with one person, meet everyone they know, then everyone <i>those</i> people know. Keep a list of who you've already met, so you don't go in circles.</p>`,
      exercises: [
        {
          id: "m20-l5-e1",
          title: "Build an adjacency list",
          prompt: `<p>Write <code>build_graph(n, edges)</code> for an <b>undirected</b> graph with nodes 0 to n-1. Return a dict mapping every node (even isolated ones) to a <b>sorted</b> list of its neighbours.</p><pre class="expected">build_graph(4, [(0, 1), (0, 2), (1, 3)])  ->  {0: [1, 2], 1: [0, 3], 2: [0], 3: [1]}</pre>`,
          starter: `def build_graph(n, edges):\n    pass\n`,
          hints: ["Start with <code>{i: [] for i in range(n)}</code>, so isolated nodes are included.", "For each edge (a, b), append b to a's list and a to b's list.", "Sort each list at the end."],
          solution: `def build_graph(n, edges):\n    graph = {i: [] for i in range(n)}\n    for a, b in edges:\n        graph[a].append(b)\n        graph[b].append(a)\n    for node in graph:\n        graph[node].sort()\n    return graph`,
          explain: `<p>This is step one of almost every graph problem. Including isolated nodes matters: a node with no edges still counts as its own component.</p>`,
          tests: `
cases = [((4, [(0, 1), (0, 2), (1, 3)]), {0: [1, 2], 1: [0, 3], 2: [0], 3: [1]}), ((3, []), {0: [], 1: [], 2: []}), ((1, []), {0: []}), ((3, [(2, 0), (1, 2)]), {0: [2], 1: [2], 2: [0, 1]})]
for (n, e), want in cases:
    got = build_graph(n, list(e))
    assert got == want, f"build_graph({n}, {e}) should be {want}, got {got}"
`,
        },
        {
          id: "m20-l5-e2",
          title: "Count connected components",
          prompt: `<p>Write <code>count_components(n, edges)</code>: how many separate groups does the undirected graph with nodes 0..n-1 have?</p><pre class="expected">count_components(5, [(0, 1), (1, 2), (3, 4)])  ->  2</pre>`,
          starter: `def count_components(n, edges):\n    pass\n`,
          hints: ["Build the adjacency list first.", "Loop over nodes 0..n-1. If a node isn't seen yet, count += 1 and DFS/BFS from it to mark its whole group.", "Use an iterative stack or a deque so it works for big graphs too."],
          solution: `def count_components(n, edges):\n    graph = {i: [] for i in range(n)}\n    for a, b in edges:\n        graph[a].append(b)\n        graph[b].append(a)\n    seen = set()\n    count = 0\n    for start in range(n):\n        if start in seen:\n            continue\n        count += 1\n        stack = [start]\n        seen.add(start)\n        while stack:\n            node = stack.pop()\n            for nxt in graph[node]:\n                if nxt not in seen:\n                    seen.add(nxt)\n                    stack.append(nxt)\n    return count`,
          explain: `<p>Each new search starts a new component. Using a stack (DFS without recursion) avoids hitting the recursion limit on long chains. Total cost is O(V + E).</p>`,
          tests: `
cases = [((5, [(0, 1), (1, 2), (3, 4)]), 2), ((5, [(0, 1), (1, 2), (2, 3), (3, 4)]), 1), ((4, []), 4), ((1, []), 1), ((6, [(0, 1), (2, 3), (4, 5), (1, 0)]), 3)]
for (n, e), want in cases:
    got = count_components(n, list(e))
    assert got == want, f"count_components({n}, {e}) should be {want}, got {got}"
chain = [(i, i + 1) for i in range(1999)]
assert count_components(2000, chain) == 1, "A chain of 2000 nodes is one component. Use an iterative stack/queue if recursion fails."
`,
        },
        {
          id: "m20-l5-e3",
          title: "Number of islands",
          prompt: `<p>Write <code>num_islands(grid)</code>. <code>grid</code> is a list of strings of '1' (land) and '0' (water). Land cells connect up, down, left and right (not diagonally). Count the islands.</p><pre class="expected">["11000",\n "11000",\n "00100",\n "00011"]  ->  3</pre>`,
          starter: `def num_islands(grid):\n    pass\n`,
          hints: ["Loop over every cell. When you find unseen land, count += 1 and flood-fill its island.", "The flood fill visits the 4 neighbours, skipping anything out of bounds, water, or already seen.", "Use a set of (r, c) for seen, or a stack to avoid deep recursion."],
          solution: `def num_islands(grid):\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    seen = set()\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != "1" or (r, c) in seen:\n                continue\n            count += 1\n            stack = [(r, c)]\n            seen.add((r, c))\n            while stack:\n                cr, cc = stack.pop()\n                for nr, nc in ((cr + 1, cc), (cr - 1, cc), (cr, cc + 1), (cr, cc - 1)):\n                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1" and (nr, nc) not in seen:\n                        seen.add((nr, nc))\n                        stack.append((nr, nc))\n    return count`,
          explain: `<p>A grid is a graph in disguise: each cell is a node and its 4 neighbours are its edges. This is one of the most-asked interview questions, and you now know the template behind it.</p>`,
          tests: `
cases = [(["11000", "11000", "00100", "00011"], 3), (["11110", "11010", "11000", "00000"], 1), (["000", "000"], 0), (["1"], 1), (["101", "010", "101"], 5), ([], 0), (["1111", "1001", "1111"], 1)]
for g, want in cases:
    got = num_islands(list(g))
    assert got == want, f"num_islands({g}) should be {want}, got {got}"
`,
        },
        {
          id: "m20-l5-e4",
          title: "Fix the bug: reachable nodes",
          prompt: `<p><code>reachable(graph, start)</code> should return the set of nodes reachable from start. It's correct the first time you call it, but <b>wrong on later calls</b>. Run it twice with different graphs to see. Fix it.</p><pre class="expected">reachable({0: [1], 1: []}, 0)          ->  {0, 1}\nreachable({0: [2], 1: [], 2: []}, 0)   ->  {0, 2}</pre>`,
          starter: `def reachable(graph, start, seen=set()):\n    seen.add(start)\n    for nxt in graph[start]:\n        if nxt not in seen:\n            reachable(graph, nxt, seen)\n    return seen\n`,
          hints: ["Try: <code>print(reachable({0: [1], 1: []}, 0)); print(reachable({0: [2], 1: [], 2: []}, 0))</code>", "A default value like <code>set()</code> is created <b>once</b>, when the function is defined, and then shared by every call!", "Use <code>seen=None</code>, and inside: <code>if seen is None: seen = set()</code>."],
          solution: `def reachable(graph, start, seen=None):\n    if seen is None:\n        seen = set()\n    seen.add(start)\n    for nxt in graph[start]:\n        if nxt not in seen:\n            reachable(graph, nxt, seen)\n    return seen`,
          explain: `<p>This is Python's famous <b>mutable default argument</b> trap: the same set survives between calls and remembers old nodes. Using None as the default creates a fresh set for each new search. Interviewers love this one.</p>`,
          tests: `
g1 = {0: [1], 1: []}
g2 = {0: [2], 1: [], 2: []}
g3 = {"a": ["b"], "b": ["c"], "c": ["a"], "d": []}
assert reachable(g1, 0) == {0, 1}, f"reachable(g1, 0) should be {{0, 1}}, got {reachable(g1, 0)}"
got = reachable(g2, 0)
assert got == {0, 2}, f"Second call: reachable(g2, 0) should be {{0, 2}}, got {got}. Is something remembered between calls?"
got = reachable(g3, "a")
assert got == {"a", "b", "c"}, f"reachable(g3, 'a') should be {{'a', 'b', 'c'}}, got {got}"
assert reachable(g3, "d") == {"d"}, "reachable(g3, 'd') should be {'d'}"
`,
        },
      ],
      recap: [
        "Store graphs as an adjacency list: <code>{node: [neighbours]}</code>. Undirected means adding both directions.",
        "Graphs can have cycles, so always keep a <code>seen</code> set.",
        "Components and islands: count how many times you start a new search. That's O(V + E).",
        "A grid is a graph: neighbours are up, down, left and right, with a bounds check.",
      ],
    },

    // ───────────────────────────── L6 PATHS, TOPO, UNION-FIND ─────────────────────────────
    {
      id: "m20-l6",
      title: "Shortest steps, dependencies and union-find",
      minutes: 25,
      intro: "Three power tools: BFS for the fewest steps, topological sort for 'what comes first', and union-find for merging groups.",
      body: [
        { t: "text", html: `<h3>1. BFS gives the shortest path (unweighted)</h3><p>When every move costs the same, BFS reaches nodes in order of distance. So the <b>first</b> time BFS reaches the target is the shortest route. Store the distance alongside each queue entry.</p><p><b>Signal:</b> "minimum number of steps/moves" in a grid or graph where all moves cost the same.</p>` },
        { t: "code", code: `from collections import deque\n\n# TEMPLATE: BFS shortest path in a grid (0 = open, 1 = wall)\ndef steps(grid, start, goal):\n    rows, cols = len(grid), len(grid[0])\n    queue = deque([(start, 0)])\n    seen = {start}\n    while queue:\n        (r, c), d = queue.popleft()\n        if (r, c) == goal:\n            return d\n        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                queue.append(((nr, nc), d + 1))\n    return -1` },
        { t: "text", html: `<h3>2. Topological sort: order with dependencies</h3><p><b>Signal:</b> "X must happen before Y": course prerequisites, build steps, recipe steps. Edges point from "before" to "after". <b>Kahn's algorithm</b> repeatedly takes a node with <b>no remaining prerequisites</b> (in-degree 0), outputs it, and removes its outgoing edges. If some nodes never reach in-degree 0, there's a <b>cycle</b> and no valid order exists.</p>` },
        { t: "table", head: ["Step", "Ready (in-degree 0)", "Output", "Effect"], rows: [
          ["start", "[0]", "", "edges: 0→1, 0→2, 1→3, 2→3"],
          ["take 0", "[1, 2]", "0", "1 and 2 lose their only prerequisite"],
          ["take 1", "[2]", "0 1", "3 now needs just 1 more (from 2)"],
          ["take 2", "[3]", "0 1 2", "3 is ready"],
          ["take 3", "[]", "0 1 2 3", "all 4 output, so there's no cycle"],
        ]},
        { t: "predict", code: `edges = [(0, 1), (0, 2), (1, 3), (2, 3)]\nindeg = [0] * 4\nfor a, b in edges:\n    indeg[b] += 1\nprint(indeg)\nprint([i for i in range(4) if indeg[i] == 0])`, answer: "[0, 1, 1, 2]\n[0]", explain: "In-degree means 'how many arrows point into me'. Node 3 has two prerequisites. Only node 0 has none, so it goes first." },
        { t: "text", html: `<h3>3. Union-find (disjoint set union)</h3><p><b>Signal:</b> groups that keep <b>merging</b> ("these two are now connected… are A and C in the same group?"), or counting groups as edges arrive. Each item points to a parent, and the <b>root</b> of a chain names the group. <code>find</code> follows parents up to the root. <code>union</code> links one root under the other. With <b>path compression</b>, each operation is almost O(1).</p>` },
        { t: "code", code: `# TEMPLATE: union-find\nparent = list(range(n))\n\ndef find(x):\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]    # path compression: skip a level\n        x = parent[x]\n    return x\n\ndef union(a, b):\n    ra, rb = find(a), find(b)\n    if ra == rb:\n        return False                     # already in the same group\n    parent[ra] = rb\n    return True` },
        { t: "analogy", html: `Union-find is like company mergers. Every company has a CEO at the top of its chain. To check if two employees work for the same company, follow the chain of bosses up to the CEO. When two companies merge, one CEO simply starts reporting to the other.` },
        { t: "predict", code: `parent = [0, 0, 1, 2]\ndef find(x):\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]\n        x = parent[x]\n    return x\nprint(find(3), parent)`, answer: "0 [0, 0, 1, 1]", explain: "From 3: its parent 2 isn't the root, so 3's parent becomes 2's parent (1) and we jump to 1. Then 1's parent becomes 0 and we jump to 0, which is the root. Afterwards 3 points to 1 instead of 2: the chain got shorter (path compression)." },
        { t: "parsons", q: "Order the lines of find() with path compression.", lines: [
          "def find(parent, x):",
          "    while parent[x] != x:",
          "        parent[x] = parent[parent[x]]",
          "        x = parent[x]",
          "    return x",
          "parent = [0, 0, 1, 2]; print(find(parent, 3), parent)",
        ], output: "0 [0, 0, 1, 1]", explain: "First shorten the link (point x at its grandparent), then move up. Swap those two lines and the compression goes wrong." },
        { t: "quiz", label: "Which pattern?", q: "A build system has 500 tasks, each with a list of tasks that must finish before it. Produce a valid build order, or report that it's impossible.", options: ["BFS shortest path", "Topological sort (Kahn's), where leftover nodes mean a cycle", "Union-find", "Heap of size k"], answer: 1, explain: "'Must happen before' means dependencies, which is topological sort. If the output has fewer than 500 tasks, there's a cycle." },
        { t: "quiz", label: "Complexity check", q: "Kahn's topological sort on V nodes and E edges costs…", options: ["O(V²)", "O(V + E)", "O(E log V)", "O(V!)"], answer: 1, explain: "Each node is output once and each edge reduces one in-degree once." },
      ],
      simpler: `<p><b>BFS steps:</b> ripples spreading out. The ripple that reaches the goal first took the fewest steps.</p><p><b>Topological sort:</b> getting dressed. Socks before shoes, pants before shoes. Always put on something that has nothing left that must come before it.</p><p><b>Union-find:</b> teams that merge. Every team has a captain. To see if two people are on the same team, check whether they have the same captain.</p>`,
      exercises: [
        {
          id: "m20-l6-e1",
          title: "Shortest path in a grid",
          prompt: `<p>Write <code>shortest_path(grid)</code>. <code>grid</code> is a list of lists of 0 (open) and 1 (wall). Return the minimum number of moves (up, down, left, right) from the top-left to the bottom-right, or -1 if it's impossible. If either corner is a wall, return -1. A 1×1 open grid takes 0 moves.</p><pre class="expected">[[0, 0, 0],\n [1, 1, 0],\n [0, 0, 0]]  ->  4</pre>`,
          starter: `from collections import deque\n\ndef shortest_path(grid):\n    pass\n`,
          hints: ["Use the BFS template with <code>(cell, distance)</code> pairs in the queue.", "Check the start and end cells for walls first.", "Return the distance the first time you pop the goal cell."],
          solution: `from collections import deque\n\ndef shortest_path(grid):\n    rows, cols = len(grid), len(grid[0])\n    if grid[0][0] == 1 or grid[rows - 1][cols - 1] == 1:\n        return -1\n    goal = (rows - 1, cols - 1)\n    queue = deque([((0, 0), 0)])\n    seen = {(0, 0)}\n    while queue:\n        (r, c), d = queue.popleft()\n        if (r, c) == goal:\n            return d\n        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                queue.append(((nr, nc), d + 1))\n    return -1`,
          explain: `<p>BFS explores all cells at distance 1, then 2, and so on, so the first time we reach the goal is via a shortest route. Marking cells as seen when they're queued keeps it at O(rows × cols).</p>`,
          tests: `
cases = [([[0, 0, 0], [1, 1, 0], [0, 0, 0]], 4), ([[0]], 0), ([[1]], -1), ([[0, 1], [1, 0]], -1), ([[0, 0], [0, 0]], 2), ([[0, 0, 0, 0], [1, 1, 1, 0], [0, 0, 0, 0], [0, 1, 1, 1], [0, 0, 0, 0]], 13), ([[0, 0], [0, 1]], -1)]
for g, want in cases:
    got = shortest_path([row[:] for row in g])
    assert got == want, f"shortest_path({g}) should be {want}, got {got}"
`,
        },
        {
          id: "m20-l6-e2",
          title: "Can you finish all courses?",
          prompt: `<p>There are <code>n</code> courses (0..n-1). <code>prereqs</code> is a list of pairs <code>[a, b]</code>, meaning "take b before a". Write <code>can_finish(n, prereqs)</code>: True if every course can be completed (no cycle).</p><pre class="expected">can_finish(2, [[1, 0]])          ->  True\ncan_finish(2, [[1, 0], [0, 1]])  ->  False</pre>`,
          starter: `from collections import deque\n\ndef can_finish(n, prereqs):\n    pass\n`,
          hints: ["Edge direction: b → a (b comes first). Count in-degrees for a.", "Start a queue with all courses that have in-degree 0. Pop one, count it as taken, and reduce its neighbours' in-degrees. Add any that reach 0.", "Return whether you took all n courses."],
          solution: `from collections import deque\n\ndef can_finish(n, prereqs):\n    graph = {i: [] for i in range(n)}\n    indeg = [0] * n\n    for a, b in prereqs:\n        graph[b].append(a)\n        indeg[a] += 1\n    queue = deque(i for i in range(n) if indeg[i] == 0)\n    taken = 0\n    while queue:\n        node = queue.popleft()\n        taken += 1\n        for nxt in graph[node]:\n            indeg[nxt] -= 1\n            if indeg[nxt] == 0:\n                queue.append(nxt)\n    return taken == n`,
          explain: `<p>Courses in a cycle always have at least one prerequisite left, so they never reach in-degree 0 and are never taken. <code>taken &lt; n</code> means there's a cycle. That's O(V + E).</p>`,
          tests: `
cases = [((2, [[1, 0]]), True), ((2, [[1, 0], [0, 1]]), False), ((1, []), True), ((3, []), True), ((4, [[1, 0], [2, 1], [3, 2]]), True), ((4, [[1, 0], [2, 1], [3, 2], [1, 3]]), False), ((3, [[0, 0]]), False)]
for (n, p), want in cases:
    got = can_finish(n, [list(x) for x in p])
    assert got == want, f"can_finish({n}, {p}) should be {want}, got {got}"
`,
        },
        {
          id: "m20-l6-e3",
          title: "Produce a valid order",
          prompt: `<p>Write <code>topo_order(n, edges)</code>. Each edge <code>(a, b)</code> means a must come before b. Return a list of all n nodes in a valid order, or <code>[]</code> if there's a cycle. Any valid order is accepted.</p>`,
          starter: `from collections import deque\n\ndef topo_order(n, edges):\n    pass\n`,
          hints: ["It's can_finish, but you record the order instead of just counting.", "Edges go a → b. Increase b's in-degree.", "If the order has fewer than n nodes, return []."],
          solution: `from collections import deque\n\ndef topo_order(n, edges):\n    graph = {i: [] for i in range(n)}\n    indeg = [0] * n\n    for a, b in edges:\n        graph[a].append(b)\n        indeg[b] += 1\n    queue = deque(i for i in range(n) if indeg[i] == 0)\n    order = []\n    while queue:\n        node = queue.popleft()\n        order.append(node)\n        for nxt in graph[node]:\n            indeg[nxt] -= 1\n            if indeg[nxt] == 0:\n                queue.append(nxt)\n    return order if len(order) == n else []`,
          explain: `<p>The order in which nodes leave the queue is a valid topological order: a node only enters once all of its prerequisites have been output.</p>`,
          tests: `
def valid(n, edges, order):
    if sorted(order) != list(range(n)):
        return False
    pos = {v: i for i, v in enumerate(order)}
    return all(pos[a] < pos[b] for a, b in edges)
for n, e in [(4, [(0, 1), (0, 2), (1, 3), (2, 3)]), (3, []), (1, []), (5, [(4, 3), (3, 2), (2, 1), (1, 0)]), (6, [(5, 2), (5, 0), (4, 0), (4, 1), (2, 3), (3, 1)])]:
    got = topo_order(n, list(e))
    assert got is not None and valid(n, e, got), f"topo_order({n}, {e}) returned {got}, which is not a valid order."
for n, e in [(2, [(0, 1), (1, 0)]), (3, [(0, 1), (1, 2), (2, 0)]), (3, [(0, 1), (1, 1)])]:
    got = topo_order(n, list(e))
    assert got == [], f"topo_order({n}, {e}) has a cycle, so it should return [], got {got}"
`,
        },
        {
          id: "m20-l6-e4",
          title: "Make it fast: counting groups",
          prompt: `<p><code>count_groups(n, edges)</code> returns the number of groups after joining every edge. It relabels the <i>entire</i> list on every merge: O(n) per edge. With 10,000 nodes joined into one long chain it's far too slow. Rewrite it with <b>union-find</b> so it runs in under 0.1 s.</p>`,
          starter: `def count_groups(n, edges):\n    label = list(range(n))\n    for a, b in edges:\n        old, new = label[a], label[b]\n        if old != new:\n            for i in range(n):\n                if label[i] == old:\n                    label[i] = new\n    return len(set(label))\n`,
          hints: ["Start with <code>parent = list(range(n))</code> and <code>groups = n</code>.", "Write find(x) with path compression.", "For each edge: if find(a) != find(b), link the roots and do <code>groups -= 1</code>."],
          solution: `def count_groups(n, edges):\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    groups = n\n    for a, b in edges:\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[ra] = rb\n            groups -= 1\n    return groups`,
          explain: `<p>Each merge now just changes one parent pointer, and path compression keeps the chains short. Every successful union reduces the group count by one, so no final scan is needed. That's nearly O(1) per edge, instead of O(n).</p>`,
          tests: `
import random, time
for (n, e), want in [((5, [(0, 1), (1, 2), (3, 4)]), 2), ((4, []), 4), ((3, [(0, 1), (1, 2), (0, 2)]), 1), ((1, []), 1), ((6, [(0, 1), (2, 3), (4, 5), (1, 3)]), 2)]:
    got = count_groups(n, list(e))
    assert got == want, f"count_groups({n}, {e}) should be {want}, got {got}"
random.seed(11)
n = 10000
edges = [(i, i + 1) for i in range(0, n - 1, 2)] + [(i, i + 1) for i in range(1, n - 1, 2)]
random.shuffle(edges)
edges += [(random.randrange(n), random.randrange(n)) for _ in range(500)]
def ref(n, edges):
    p = list(range(n))
    def f(x):
        while p[x] != x:
            p[x] = p[p[x]]; x = p[x]
        return x
    g = n
    for a, b in edges:
        ra, rb = f(a), f(b)
        if ra != rb:
            p[ra] = rb; g -= 1
    return g
t = time.perf_counter()
got = count_groups(n, edges)
dt = time.perf_counter() - t
assert got == ref(n, edges), f"Wrong group count on the big input: expected {ref(n, edges)}, got {got}"
assert dt < 0.1, f"Correct, but took {dt:.2f}s. Use union-find."
`,
        },
      ],
      recap: [
        "Fewest steps with equal-cost moves: <b>BFS</b>. The first arrival is the shortest.",
        "Dependencies: <b>topological sort</b> (Kahn's, with in-degree 0 first). Leftover nodes mean a cycle.",
        "Merging groups: <b>union-find</b> with path compression, nearly O(1) per operation.",
      ],
    },

    // ───────────────────────────── L7 DIJKSTRA ─────────────────────────────
    {
      id: "m20-l7",
      title: "Weighted shortest paths: Dijkstra",
      minutes: 25,
      intro: "When roads have different lengths, BFS isn't enough. Dijkstra's algorithm combines BFS with a heap.",
      body: [
        { t: "text", html: `<p>BFS finds the fewest <i>edges</i>. But if edges have different <b>weights</b> (distances, costs, times), the route with the fewest edges might not be the cheapest. Two short hops (1 + 1 = 2) beat one long hop (5).</p>
<p><b>Dijkstra's algorithm</b> always expands the node with the <b>smallest known distance</b> next, using a min-heap of <code>(distance, node)</code>. Once a node is popped, its distance is final. It needs <b>non-negative</b> weights.</p>
<p><b>Signal:</b> weighted edges + "cheapest / shortest / fastest route", network delay, or the minimum cost through a grid where cells have costs.</p>` },
        { t: "predict", code: `from collections import deque\n# BFS counts edges, not weights\ngraph = {"A": [("B", 5), ("C", 1)], "C": [("B", 1)], "B": []}\nhops = {"A": 0}\nq = deque(["A"])\nwhile q:\n    u = q.popleft()\n    for v, w in graph[u]:\n        if v not in hops:\n            hops[v] = hops[u] + 1\n            q.append(v)\nprint(hops["B"])`, answer: "1", explain: "BFS says B is 1 hop away (the direct edge A-B), but that edge costs 5. Going A→C→B costs 1 + 1 = 2, which is cheaper. BFS can't see weights, which is why we need Dijkstra." },
        { t: "code", code: `import heapq\n\n# TEMPLATE: Dijkstra\ndef dijkstra(graph, src):\n    dist = {src: 0}\n    heap = [(0, src)]\n    while heap:\n        d, node = heapq.heappop(heap)\n        if d > dist[node]:\n            continue                      # stale entry: we already found better\n        for nxt, w in graph[node]:\n            nd = d + w\n            if nd < dist.get(nxt, float("inf")):\n                dist[nxt] = nd            # "relax" the edge\n                heapq.heappush(heap, (nd, nxt))\n    return dist\n\ng = {"A": [("B", 5), ("C", 1)], "C": [("B", 1)], "B": []}\nprint(dijkstra(g, "A"))`, run: true },
        { t: "table", head: ["Pop", "Distances known", "Pushes"], rows: [
          ["(0, A)", "A=0", "(5, B), (1, C)"],
          ["(1, C)", "A=0, C=1, B=5", "B improves to 2: push (2, B)"],
          ["(2, B)", "A=0, C=1, B=2", "nothing new"],
          ["(5, B)", "", "stale (5 > 2), skip"],
        ], caption: "The heap always hands us the closest unfinished node."},
        { t: "analogy", html: `Dijkstra is like water flooding out from a source through pipes of different lengths. The water reaches nearby junctions first. Each junction's arrival time is fixed the moment the water first arrives, because any other route would be longer.` },
        { t: "predict", code: `import heapq\nh = [(4, "x"), (1, "y"), (3, "z")]\nheapq.heapify(h)\nheapq.heappush(h, (2, "y"))\nprint([heapq.heappop(h)[1] for _ in range(4)])`, answer: "['y', 'y', 'z', 'x']", explain: "Pops come out by distance: (1,y), (2,y), (3,z), (4,x). Note 'y' appears twice: one of those is a stale entry. That's why Dijkstra checks <code>d > dist[node]</code>." },
        { t: "parsons", q: "Order the lines of a compact Dijkstra (without the stale check).", lines: [
          "def shortest(graph, src):",
          "    dist, heap = {src: 0}, [(0, src)]",
          "    while heap:",
          "        d, node = heapq.heappop(heap)",
          "        for nxt, w in graph[node]:",
          "            if d + w < dist.get(nxt, float('inf')):",
          "                dist[nxt] = d + w; heapq.heappush(heap, (d + w, nxt))",
          "    return dist",
          "import heapq; g = {'A': [('B', 4), ('C', 1)], 'C': [('B', 2)], 'B': []}; print(shortest(g, 'A'))",
        ], output: "{'A': 0, 'B': 3, 'C': 1}", explain: "B is first found at cost 4, then improved to 3 via C. Without the stale check, the old entry is re-processed, which is still correct, just slower." },
        { t: "quiz", label: "Which pattern?", q: "A delivery app knows the travel time on every road and wants the fastest route from the warehouse to every customer. Which algorithm?", options: ["BFS", "Dijkstra (heap + weighted edges)", "Topological sort", "Union-find"], answer: 1, explain: "Different travel times are weighted edges, and 'fastest from one source to all' is exactly Dijkstra." },
        { t: "quiz", label: "Complexity check", q: "Dijkstra with a binary heap on V nodes and E edges costs about…", options: ["O(V + E)", "O((V + E) log V)", "O(V × E)", "O(E²)"], answer: 1, explain: "Each edge may push to the heap (log V), and each node is popped. That's O((V + E) log V)." },
      ],
      simpler: `<p>Dijkstra is "always deal with the closest place you haven't finished yet". Start at home, at distance 0. Look at the roads from there and note the distances. Then go to the nearest noted place and update the distances from there. Repeat. A heap is just the tool that always tells you which noted place is nearest.</p>`,
      exercises: [
        {
          id: "m20-l7-e1",
          title: "Dijkstra distances",
          prompt: `<p>Write <code>dijkstra(n, edges, src)</code>. Nodes are 0..n-1, and each edge is <code>(u, v, w)</code>: <b>directed</b> from u to v with weight w ≥ 0. Return a list where item i is the shortest distance from src to i, or -1 if i is unreachable.</p><pre class="expected">dijkstra(4, [(0, 1, 5), (0, 2, 1), (2, 1, 1), (1, 3, 2)], 0)  ->  [0, 2, 1, 4]</pre>`,
          starter: `import heapq\n\ndef dijkstra(n, edges, src):\n    pass\n`,
          hints: ["Build <code>graph = {i: [] for i in range(n)}</code> and append (v, w) to graph[u].", "Use <code>dist = [float('inf')] * n</code>, with dist[src] = 0, and a heap [(0, src)]. Skip stale pops.", "At the end, convert inf to -1."],
          solution: `import heapq\n\ndef dijkstra(n, edges, src):\n    graph = {i: [] for i in range(n)}\n    for u, v, w in edges:\n        graph[u].append((v, w))\n    dist = [float("inf")] * n\n    dist[src] = 0\n    heap = [(0, src)]\n    while heap:\n        d, node = heapq.heappop(heap)\n        if d > dist[node]:\n            continue\n        for nxt, w in graph[node]:\n            nd = d + w\n            if nd < dist[nxt]:\n                dist[nxt] = nd\n                heapq.heappush(heap, (nd, nxt))\n    return [d if d != float("inf") else -1 for d in dist]`,
          explain: `<p>This is the full template: adjacency list, a distance array, the heap, the stale-entry skip, and the relax step. You'll reuse this exact shape for many problems.</p>`,
          tests: `
cases = [((4, [(0, 1, 5), (0, 2, 1), (2, 1, 1), (1, 3, 2)], 0), [0, 2, 1, 4]), ((3, [], 1), [-1, 0, -1]), ((1, [], 0), [0]), ((3, [(0, 1, 2), (1, 2, 2), (0, 2, 5)], 0), [0, 2, 4]), ((3, [(1, 0, 1)], 0), [0, -1, -1]), ((5, [(0, 1, 10), (0, 2, 3), (2, 1, 4), (1, 3, 2), (2, 3, 8), (3, 4, 7), (2, 4, 2)], 0), [0, 7, 3, 9, 5])]
for (n, e, s), want in cases:
    got = dijkstra(n, list(e), s)
    assert got == want, f"dijkstra({n}, {e}, {s}) should be {want}, got {got}"
`,
        },
        {
          id: "m20-l7-e2",
          title: "Fix the bug: BFS pretending to be Dijkstra",
          prompt: `<p><code>cheapest(n, edges, src)</code> should return the cheapest cost from src to every node (-1 if unreachable), with directed weighted edges <code>(u, v, w)</code>. It uses a plain BFS queue and fixes each distance on the <i>first</i> visit, so it's wrong when a route with more hops is cheaper. Fix it.</p>`,
          starter: `from collections import deque\n\ndef cheapest(n, edges, src):\n    graph = {i: [] for i in range(n)}\n    for u, v, w in edges:\n        graph[u].append((v, w))\n    dist = [-1] * n\n    dist[src] = 0\n    queue = deque([src])\n    while queue:\n        node = queue.popleft()\n        for nxt, w in graph[node]:\n            if dist[nxt] == -1:\n                dist[nxt] = dist[node] + w\n                queue.append(nxt)\n    return dist\n`,
          hints: ["Try edges [(0, 1, 5), (0, 2, 1), (2, 1, 1)] from 0. What does it give for node 1?", "Weights mean you must always expand the <b>cheapest</b> known node next, so use a heap, not a FIFO queue.", "Also allow a distance to <i>improve</i> later (relaxation), instead of fixing it on first sight."],
          solution: `import heapq\n\ndef cheapest(n, edges, src):\n    graph = {i: [] for i in range(n)}\n    for u, v, w in edges:\n        graph[u].append((v, w))\n    INF = float("inf")\n    dist = [INF] * n\n    dist[src] = 0\n    heap = [(0, src)]\n    while heap:\n        d, node = heapq.heappop(heap)\n        if d > dist[node]:\n            continue\n        for nxt, w in graph[node]:\n            if d + w < dist[nxt]:\n                dist[nxt] = d + w\n                heapq.heappush(heap, (d + w, nxt))\n    return [x if x != INF else -1 for x in dist]`,
          explain: `<p>BFS's "first visit is best" only holds when every edge costs the same. With weights, the heap's "closest first" order restores that guarantee. This is the exact reason Dijkstra exists.</p>`,
          tests: `
cases = [((3, [(0, 1, 5), (0, 2, 1), (2, 1, 1)], 0), [0, 2, 1]), ((4, [(0, 1, 1), (1, 2, 1), (2, 3, 1), (0, 3, 10)], 0), [0, 1, 2, 3]), ((2, [], 0), [0, -1]), ((3, [(0, 1, 2), (0, 2, 2)], 0), [0, 2, 2]), ((4, [(0, 1, 7), (0, 2, 2), (2, 3, 2), (3, 1, 1)], 0), [0, 5, 2, 4])]
for (n, e, s), want in cases:
    got = cheapest(n, list(e), s)
    assert got == want, f"cheapest({n}, {e}, {s}) should be {want}, got {got}"
`,
        },
        {
          id: "m20-l7-e3",
          title: "Network delay time",
          prompt: `<p>A signal starts at node <code>k</code>. <code>times</code> is a list of <code>(u, v, t)</code>: the signal takes t to travel from u to v (directed). Nodes are numbered <b>1 to n</b>. Write <code>network_delay(times, n, k)</code>: how long until <b>all</b> nodes have the signal? Return -1 if some node never gets it.</p><pre class="expected">network_delay([(2, 1, 1), (2, 3, 1), (3, 4, 1)], 4, 2)  ->  2</pre>`,
          starter: `import heapq\n\ndef network_delay(times, n, k):\n    pass\n`,
          hints: ["Run Dijkstra from k. Careful: the nodes are numbered from 1.", "The answer is the <b>largest</b> of the shortest distances.", "If any distance is still infinity, return -1."],
          solution: `import heapq\n\ndef network_delay(times, n, k):\n    graph = {i: [] for i in range(1, n + 1)}\n    for u, v, t in times:\n        graph[u].append((v, t))\n    dist = {k: 0}\n    heap = [(0, k)]\n    while heap:\n        d, node = heapq.heappop(heap)\n        if d > dist[node]:\n            continue\n        for nxt, t in graph[node]:\n            nd = d + t\n            if nd < dist.get(nxt, float("inf")):\n                dist[nxt] = nd\n                heapq.heappush(heap, (nd, nxt))\n    if len(dist) < n:\n        return -1\n    return max(dist.values())`,
          explain: `<p>Every node receives the signal at its shortest distance, so the moment the <i>last</i> one receives it is the maximum of those distances. A node missing from <code>dist</code> was never reached.</p>`,
          tests: `
cases = [(([(2, 1, 1), (2, 3, 1), (3, 4, 1)], 4, 2), 2), (([(1, 2, 1)], 2, 1), 1), (([(1, 2, 1)], 2, 2), -1), (([], 1, 1), 0), (([(1, 2, 4), (1, 3, 1), (3, 2, 1), (2, 4, 1)], 4, 1), 3), (([(1, 2, 1), (2, 1, 3)], 3, 1), -1)]
for (t, n, k), want in cases:
    got = network_delay(list(t), n, k)
    assert got == want, f"network_delay({t}, {n}, {k}) should be {want}, got {got}"
`,
        },
        {
          id: "m20-l7-e4",
          title: "Cheapest walk through a grid",
          prompt: `<p>Each cell of <code>grid</code> has a cost of 1 or more. You start at the top-left and want to reach the bottom-right, moving up, down, left or right. The cost of a walk is the <b>sum of all cells you step on, including the start and the end</b>. Write <code>min_path_cost(grid)</code>.</p><pre class="expected">[[1, 3, 1],\n [1, 5, 1],\n [4, 2, 1]]  ->  7    (1 → 3 → 1 → 1 → 1)</pre>`,
          starter: `import heapq\n\ndef min_path_cost(grid):\n    pass\n`,
          hints: ["Cells are nodes. Moving into a neighbour costs that neighbour's value.", "Start the heap with <code>(grid[0][0], 0, 0)</code>.", "Use the Dijkstra template with a dist dict keyed by (r, c). Return the distance when you pop the bottom-right cell."],
          solution: `import heapq\n\ndef min_path_cost(grid):\n    rows, cols = len(grid), len(grid[0])\n    dist = {(0, 0): grid[0][0]}\n    heap = [(grid[0][0], 0, 0)]\n    while heap:\n        d, r, c = heapq.heappop(heap)\n        if (r, c) == (rows - 1, cols - 1):\n            return d\n        if d > dist[(r, c)]:\n            continue\n        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n            if 0 <= nr < rows and 0 <= nc < cols:\n                nd = d + grid[nr][nc]\n                if nd < dist.get((nr, nc), float("inf")):\n                    dist[(nr, nc)] = nd\n                    heapq.heappush(heap, (nd, nr, nc))`,
          explain: `<p>The grid is a weighted graph: the weight of moving into a cell is that cell's cost. Because moves can go in any of 4 directions, simple "right/down only" dynamic programming doesn't apply, but Dijkstra handles it. We can stop as soon as the target is popped, because its distance is final.</p>`,
          tests: `
cases = [([[1, 3, 1], [1, 5, 1], [4, 2, 1]], 7), ([[5]], 5), ([[1, 2], [3, 4]], 7), ([[1, 1, 1], [9, 9, 1], [1, 1, 1], [1, 9, 9], [1, 1, 1]], 11), ([[1, 9, 1, 1, 1], [1, 9, 1, 9, 1], [1, 1, 1, 9, 1]], 11)]
for g, want in cases:
    got = min_path_cost([row[:] for row in g])
    assert got == want, f"min_path_cost({g}) should be {want}, got {got}"
`,
        },
      ],
      recap: [
        "With weighted edges, use <b>Dijkstra</b>: a min-heap of (distance, node) that always expands the closest node.",
        "Skip stale heap entries with <code>if d > dist[node]: continue</code>.",
        "It needs non-negative weights. The cost is O((V + E) log V).",
        "Grids with cell costs are weighted graphs too.",
      ],
    },
  ],
});
})();

// ── ENRICHMENT (depth pass: added explanations; exercises unchanged) ──
(function () {
  const E = {"m20-l1": {"why": "<h3>Why traversals look so simple</h3><p>A binary tree is defined recursively: a node, plus a left tree, plus a right tree (either can be empty). So almost every tree function has the same shape: handle the empty tree (<code>if root is None</code>), then combine the answers from the two children with the current node. The three traversals differ <b>only</b> in when you visit the node itself:</p><ul><li><b>Preorder</b>: node, left, right. Good for copying a tree.</li><li><b>Inorder</b>: left, node, right. In a BST this gives sorted order.</li><li><b>Postorder</b>: left, right, node. Good when children must be handled first, like deleting folders.</li></ul><p>Walk-through on the tree 1 (left 2, right 3): preorder visits 1, then the whole left side [2], then the right [3] → [1, 2, 3]. Inorder → [2, 1, 3]. Postorder → [2, 3, 1].</p>", "fun": "Your computer's folders are a tree, HTML web pages are a tree (the DOM), and family trees are trees. When you calculate the size of a folder, the computer does a postorder traversal: sizes of sub-folders first, then the total.", "mistake": "Forgetting the base case: calling <code>root.left</code> when <code>root</code> is None raises AttributeError. Start every tree function with <code>if root is None:</code> and decide what an empty tree should return.", "simpler": "<p>Imagine visiting rooms in a house where every room has at most two doors to more rooms. Preorder: say hello in the room, then explore the left door, then the right. Inorder: explore left first, then say hello, then go right. Postorder: explore both doors, and say hello on your way out.</p>"}, "m20-l2": {"why": "<h3>\"Ask your children\" in detail</h3><p>Tree recursion is a conversation. The node asks its left child \"what's your answer?\" and its right child the same question, then combines the two replies with its own value. For maximum depth: the left child says 2, the right says 1, so this node answers 1 + max(2, 1) = 3. The empty tree answers 0, which ends the conversation.</p><p>When you write a tree function, answer three questions: (1) what does an empty tree return? (2) what do I need from each child? (3) how do I combine them with this node? For \"same tree\": empty vs empty is True; I need \"are the left subtrees the same?\" and \"are the right subtrees the same?\"; combine with <code>and</code> plus \"are our values equal?\".</p><p>Some problems need a second value on the side. For diameter, each call returns the height, but updates a running best of <code>left_height + right_height</code> as it goes.</p>", "fun": "Company org charts work like this: to count everyone in a department, each manager asks their direct reports for their team size and adds 1 for themselves. File explorers compute folder sizes the same way.", "mistake": "Returning the wrong thing from the helper. In diameter, the helper must <b>return the height</b> (1 + max of children) but <b>record the diameter</b> (left + right) separately. Returning the diameter from the helper mixes two different numbers and gives wrong answers.", "simpler": "<p>Every node is a manager who only talks to their two direct reports. To find the depth of the company, each manager asks \"how deep does your team go?\", takes the bigger answer and adds 1 for their own level. Nobody needs to see the whole company at once.</p>"}, "m20-l3": {"why": "<h3>Why BSTs are fast</h3><p>A binary search tree keeps one promise at every node: everything in the left subtree is smaller, everything in the right is bigger. So searching is like binary search: compare with the node, and throw away half the tree each step. In a balanced tree of a million nodes, that's only about 20 steps.</p><p>Search for 6 in a BST with root 8: 6 &lt; 8, go left to 3; 6 &gt; 3, go right to 6. Found in three comparisons. Insert uses the same walk and attaches the new value where the walk falls off the tree.</p><p>The promise is about <b>whole subtrees</b>, not just direct children. That's why validating a BST must pass down a range (low, high): every node in the right subtree of 8 must be bigger than 8, even deep down.</p>", "fun": "Databases use cousins of BSTs (B-trees) for their indexes, which is why searching a million customer records by name feels instant. Autocomplete and spell-check dictionaries use sorted tree structures too.", "mistake": "Only comparing a node with its children when validating. The tree 5 → right 7 → left 4 looks fine locally (4 &lt; 7), but 4 is in the right subtree of 5, so it breaks the rule. Pass <code>low</code> and <code>high</code> bounds down the recursion.", "simpler": "<p>A BST is like a \"guess my number\" game where every answer is \"higher\" or \"lower\". Each node tells you which way to go, so you never need to look at the other half. Smaller values live on the left, bigger on the right, everywhere in the tree.</p>"}, "m20-l4": {"why": "<h3>Why BFS goes level by level</h3><p>Breadth-first search uses a <b>queue</b>. You put the root in, then repeatedly take the front node out and put its children at the back. Because children always join the back of the line, every node at depth 1 is processed before any node at depth 2, and so on. The tree is explored in rings, like ripples spreading on water.</p><p>To know where one level ends and the next begins, use the \"size trick\": at the start of each round, <code>size = len(queue)</code> tells you exactly how many nodes belong to the current level. Process that many nodes, adding their children, and you have finished one level.</p><p>Walk-through on 3 → (9, 20), 20 → (15, 7): queue [3] → level [3], queue becomes [9, 20]. Size 2 → level [9, 20], queue becomes [15, 7]. Size 2 → level [15, 7]. Result [[3], [9, 20], [15, 7]].</p><p>Use BFS whenever the question says \"level\", \"closest\", \"minimum number of steps\" or \"nearest\". Depth-first search can find an answer too, but BFS finds the <b>shallowest</b> one first.</p>", "fun": "LinkedIn's \"1st, 2nd, 3rd degree connection\" labels come from BFS: your friends are level 1, their friends level 2. Web crawlers that index the internet for Google also explore pages level by level.", "mistake": "Popping without the size trick: <pre class=\"code\">while queue:\n    node = queue.popleft()\n    level.append(node.val)   # every level ends up in ONE list</pre><p>Without counting <code>size = len(queue)</code> at the start of each round, you can't tell where one level stops and the next begins. Save the size first, then pop exactly that many nodes for the current level.</p>", "simpler": "<p>BFS is like announcing exam results row by row in a hall: the front row first, then the second row, then the third. The queue is the list of people waiting to be called, and new rows join at the back.</p>"}, "m20-l5": {"why": "<p>A graph is just \"things and connections\". Store it as an adjacency list: a dict where <code>graph[a]</code> is the list of a's neighbours. Then DFS and BFS are the same walk as in trees, plus one extra rule: keep a <code>visited</code> set, because graphs can loop back on themselves and you'd circle forever.</p><p>For a grid, each cell is a node and its neighbours are up, down, left and right. Counting islands means: scan every cell; when you find unvisited land, that's a new island, so flood-fill it (mark all connected land visited) and add 1.</p>", "fun": "Instagram and Facebook friend suggestions, Google Maps road networks and \"six degrees of separation\" are all graph searches. Paint apps use the island flood-fill for the paint-bucket tool.", "mistake": "Marking a cell visited too late in BFS. If you mark it when you pop it instead of when you push it, the same cell can be added to the queue many times. Mark it visited at the moment you append it.", "simpler": "<p>Imagine a map with islands. Walk the map square by square. Whenever you step on land you haven't coloured yet, shout \"new island!\" and colour all the land connected to it. The number of shouts is the number of islands.</p>"}, "m20-l6": {"why": "<h3>Three tools, three questions</h3><p><b>BFS on a grid</b> answers \"what's the fewest steps?\". Store <code>(cell, distance)</code> in the queue; the first time you reach the target, that distance is the minimum, because BFS explores all 1-step cells before 2-step cells.</p><p><b>Topological sort</b> answers \"in what order can I do tasks with prerequisites?\". Count each task's incoming arrows (its in-degree). Start with tasks that have none, and each time you finish a task, lower the in-degree of the tasks that depended on it. If some tasks never reach 0, there's a cycle and no valid order exists.</p><p><b>Union-find</b> answers \"are these two in the same group?\" very fast, while groups keep merging. Each item points towards a leader; <code>find</code> follows the pointers, and <code>union</code> joins two leaders.</p>", "fun": "University course planners, build tools that compile code in the right order, and spreadsheet recalculation (cell A depends on B) use topological sort. Union-find powers \"are these two people in the same network?\" checks.", "mistake": "Forgetting the cycle check in topological sort. If the result has fewer tasks than the total, some tasks were stuck waiting on each other. Return an empty list or False instead of a partial order."}, "m20-l7": {"why": "<h3>Why Dijkstra works</h3><p>BFS finds the fewest <i>steps</i>, but roads have different lengths. Dijkstra's idea: always expand the place that is currently <b>closest to the start</b>. A min-heap of <code>(distance, node)</code> gives you that place in O(log n). When you pop a node, its distance is final, because every other route would have to go through somewhere at least as far away (all weights are non-negative).</p><p>Walk-through: A→B costs 4, A→C costs 1, C→B costs 2. Start: heap [(0, A)]. Pop A; push (4, B) and (1, C). Pop C (closest, 1); going C→B gives 1 + 2 = 3, better than 4, so push (3, B). Pop (3, B): final distance 3. Later the stale (4, B) pops, but we skip it because 4 is worse than the distance we already have.</p><p>That \"skip stale entries\" line, <code>if d &gt; dist[node]: continue</code>, is what lets us push duplicates instead of updating the heap in place. Total cost: O((V + E) log V).</p><p>Recognise it when: edges have weights (time, cost, distance), you want the cheapest path from one start, and no weight is negative.</p>", "fun": "Google Maps, Uber and delivery apps use Dijkstra-style algorithms (with clever speed-ups) to find the fastest route. Internet routers use it to send your messages along the quickest network path.", "mistake": "Using a plain queue (BFS) with weighted edges. BFS would pick A→B directly (cost 4) because it's one step, missing the cheaper A→C→B (cost 3). Weighted edges need a heap ordered by total distance.", "simpler": "<p>Imagine pouring water at the start of a network of pipes of different lengths. The water reaches the nearest junction first, then spreads from there. Dijkstra always \"floods\" the closest unreached place next, so the first time water reaches a place, it came by the shortest route.</p>"}};
  const X = {"m20-l1-e1": "<p><b>Line by line:</b></p><ol><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>[]</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>[root.val] + preorder(root.left) + preorder(root.right)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l1-e2": "<p><b>Line by line:</b></p><ol><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>[]</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>inorder(root.left) + [root.val] + inorder(root.right)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>[]</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>postorder(root.left) + postorder(root.right) + [root.val]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l1-e3": "<p><b>Line by line:</b></p><ol><li>From the module <code>collections</code>, import <code>deque</code>. <span class=\"muted\">(This line steps out of the block: no indent at all.)</span></li><li>Check if <code>not vals or vals[0] is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>None</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>root</b> and set it to <code>TreeNode(vals[0])</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>queue</b> and set it to <code>deque([root])</code>.</li><li>Make a variable called <b>i</b> and set it to <code>1</code>.</li><li>Keep repeating while <code>i &lt; len(vals)</code> is true. End with <code>:</code>.</li><li>Make a variable called <b>node</b> and set it to <code>queue.popleft()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>vals[i] is not None</code>. End with <code>:</code>.</li><li>Set the <code>left</code> attribute of <code>node</code> to <code>TreeNode(vals[i])</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Add <code>node.left</code> to the end of the list <b>queue</b>.</li><li>Add <code>1</code> to <code>i</code> (use <code>+=</code>). <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Check if <code>i &lt; len(vals) and vals[i] is not None</code>. End with <code>:</code>.</li><li>Set the <code>right</code> attribute of <code>node</code> to <code>TreeNode(vals[i])</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m20-l1-e4": "<p><b>Line by line:</b></p><ol><li>Give back (return) <code>1 + count_nodes(root.left) + count_nodes(root.right)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l2-e1": "<p><b>Line by line:</b></p><ol><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>0</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>1 + max(max_depth(root.left), max_depth(root.right))</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l2-e2": "<p><b>Line by line:</b></p><ol><li>Check if <code>p is None and q is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>True</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>p is None or q is None</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Give back (return) <code>False</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>p.val != q.val</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Give back (return) <code>False</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l2-e3": "<p><b>Line by line:</b></p><ol><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>None</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Write this line: it starts with <code>root.left,</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Give back (return) <code>root</code>.</li></ol>", "m20-l2-e4": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>best</b> and set it to 0. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Say you mean the outer variable <code>best</code> with <code>nonlocal</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>lh</b> and set it to <code>height(node.left)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Make a variable called <b>rh</b> and set it to <code>height(node.right)</code>.</li><li>Update <b>best</b> to <code>max(best, lh + rh)</code>.</li><li>Give back (return) <code>1 + max(lh, rh)</code>.</li><li>Call <code>height()</code> with <code>root</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Give back (return) <code>best</code>.</li></ol>", "m20-l3-e1": "<p><b>Line by line:</b></p><ol><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>TreeNode(val)</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>val &lt; root.val</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Set the <code>left</code> attribute of <code>root</code> to <code>bst_insert(root.left, val)</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Otherwise (when nothing above was true): write <code>else:</code> <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Set the <code>right</code> attribute of <code>root</code> to <code>bst_insert(root.right, val)</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Give back (return) <code>root</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l3-e2": "<p><b>Line by line:</b></p><ol><li>Start a function called <b>check</b> that takes <code>node</code>, <code>low</code>, <code>high</code>. The line ends with a colon <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Check if <code>node is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Check if <code>not (low &lt; node.val &lt; high)</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Give back (return) <code>check(node.left, low, node.val) and check(node.right, node.val, high)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Give back (return) <code>check(root, float(&quot;-inf&quot;), float(&quot;inf&quot;))</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l3-e3": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>stack</b> and set it to an empty list. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>node</b> and set it to <code>root</code>.</li><li>Keep repeating while <code>stack or node</code> is true. End with <code>:</code>.</li><li>Keep repeating while <code>node</code> is true. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>node</code> to the end of the list <b>stack</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Update <b>node</b> to <code>node.left</code>.</li><li>Update <b>node</b> to <code>stack.pop()</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Subtract <code>1</code> from <code>k</code> (use <code>-=</code>).</li><li>Check if <code>k == 0</code>. End with <code>:</code>.</li><li>Give back (return) <code>node.val</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Update <b>node</b> to <code>node.right</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li></ol>", "m20-l3-e4": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>node</b> and set it to <code>root</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Keep repeating while <code>node is not None</code> is true. End with <code>:</code>.</li><li>Check if <code>target == node.val</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Update <b>node</b> to <code>node.left if target &lt; node.val else node.right</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li></ol>", "m20-l4-e1": "<p><b>Line by line:</b></p><ol><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>[]</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>out</b> and set it to an empty list. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>queue</b> and set it to <code>deque([root])</code>.</li><li>Keep repeating while <code>queue</code> is true. End with <code>:</code>.</li><li>Make a variable called <b>level</b> and set it to an empty list. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Start a loop where <code>_</code> goes through the numbers from 0 up to (but not including) <code>len(queue)</code>. End with <code>:</code>.</li><li>Make a variable called <b>node</b> and set it to <code>queue.popleft()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>node.val</code> to the end of the list <b>level</b>.</li><li>Check if <code>node.left</code>. End with <code>:</code>.</li><li>Add <code>node.left</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>node.right</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>node.right</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Add <code>level</code> to the end of the list <b>out</b>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li></ol>", "m20-l4-e2": "<p><b>Line by line:</b></p><ol><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>[]</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>view</b> and set it to an empty list. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>queue</b> and set it to <code>deque([root])</code>.</li><li>Keep repeating while <code>queue</code> is true. End with <code>:</code>.</li><li>Make a variable called <b>size</b> and set it to <code>len(queue)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Start a loop where <code>i</code> goes through the numbers from 0 up to (but not including) <code>size</code>. End with <code>:</code>.</li><li>Make a variable called <b>node</b> and set it to <code>queue.popleft()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>i == size - 1</code>. End with <code>:</code>.</li><li>Add <code>node.val</code> to the end of the list <b>view</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>node.left</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>node.left</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>node.right</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>node.right</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m20-l4-e3": "<p><b>Line by line:</b></p><ol><li>From the module <code>collections</code>, import <code>deque</code>. <span class=\"muted\">(This line steps out of the block: no indent at all.)</span></li><li>Make a variable called <b>queue</b> and set it to <code>deque([(root, 1)])</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Keep repeating while <code>queue</code> is true. End with <code>:</code>.</li><li>Set <b>node</b> and <b>depth</b> at the same time to <code>queue.popleft()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>node.left is None and node.right is None</code>. End with <code>:</code>.</li><li>Give back (return) <code>depth</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>node.left</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>(node.left, depth + 1)</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>node.right</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>(node.right, depth + 1)</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m20-l4-e4": "<p><b>Line by line:</b></p><ol><li>Check if <code>root is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>[]</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>out</b> and set it to an empty list. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>queue</b> and set it to <code>deque([root])</code>.</li><li>Make a variable called <b>left_to_right</b> and set it to <code>True</code>.</li><li>Keep repeating while <code>queue</code> is true. End with <code>:</code>.</li><li>Make a variable called <b>level</b> and set it to an empty list. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Start a loop where <code>_</code> goes through the numbers from 0 up to (but not including) <code>len(queue)</code>. End with <code>:</code>.</li><li>Make a variable called <b>node</b> and set it to <code>queue.popleft()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>node.val</code> to the end of the list <b>level</b>.</li><li>Check if <code>node.left</code>. End with <code>:</code>.</li><li>Add <code>node.left</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>node.right</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Add <code>node.right</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m20-l5-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>graph</b> and set it to <code>{i: [] for i in range(n)}</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over each item in <code>edges</code>, calling it <code>a, b</code>. End with <code>:</code>.</li><li>Add <code>b</code> to the end of the list <b>graph[a]</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>a</code> to the end of the list <b>graph[b]</b>.</li><li>Loop over each item in <code>graph</code>, calling it <code>node</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Sort <b>graph[node]</b> in place. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Give back (return) <code>graph</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l5-e2": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>graph</b> and set it to <code>{i: [] for i in range(n)}</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over each item in <code>edges</code>, calling it <code>a, b</code>. End with <code>:</code>.</li><li>Add <code>b</code> to the end of the list <b>graph[a]</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>a</code> to the end of the list <b>graph[b]</b>.</li><li>Make a variable called <b>seen</b> and set it to an empty set. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>count</b> and set it to 0.</li><li>Start a loop where <code>start</code> goes through the numbers from 0 up to (but not including) <code>n</code>. End with <code>:</code>.</li><li>Check if <code>start in seen</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Skip to the next round of the loop with <code>continue</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Add <code>1</code> to <code>count</code> (use <code>+=</code>). <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Make a variable called <b>stack</b> and set it to <code>[start]</code>.</li><li>Add <code>start</code> to the set <b>seen</b>.</li><li>Keep repeating while <code>stack</code> is true. End with <code>:</code>.</li><li>Make a variable called <b>node</b> and set it to <code>stack.pop()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li></ol>", "m20-l5-e3": "<p><b>Line by line:</b></p><ol><li>Check if <code>not grid</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Give back (return) <code>0</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Set <b>rows</b> and <b>cols</b> at the same time to <code>len(grid), len(grid[0])</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>seen</b> and set it to an empty set.</li><li>Make a variable called <b>count</b> and set it to 0.</li><li>Start a loop where <code>r</code> goes through the numbers from 0 up to (but not including) <code>rows</code>. End with <code>:</code>.</li><li>Start a loop where <code>c</code> goes through the numbers from 0 up to (but not including) <code>cols</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>grid[r][c] != &quot;1&quot; or (r, c) in seen</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Skip to the next round of the loop with <code>continue</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Add <code>1</code> to <code>count</code> (use <code>+=</code>). <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Make a variable called <b>stack</b> and set it to <code>[(r, c)]</code>.</li><li>Add <code>(r, c)</code> to the set <b>seen</b>.</li><li>Keep repeating while <code>stack</code> is true. End with <code>:</code>.</li><li>Set <b>cr</b> and <b>cc</b> at the same time to <code>stack.pop()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li></ol>", "m20-l5-e4": "<p><b>Line by line:</b></p><ol><li>Start a function called <b>reachable</b> that takes <code>graph</code>, <code>start</code>, <code>seen=None</code>. The line ends with a colon <code>:</code>.</li><li>Check if <code>seen is None</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>seen</b> and set it to an empty set. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m20-l6-e1": "<p><b>Line by line:</b></p><ol><li>Set <b>rows</b> and <b>cols</b> at the same time to <code>len(grid), len(grid[0])</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Check if <code>grid[0][0] == 1 or grid[rows - 1][cols - 1] == 1</code>. End with <code>:</code>.</li><li>Give back (return) <code>-1</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Make a variable called <b>goal</b> and set it to <code>(rows - 1, cols - 1)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>queue</b> and set it to <code>deque([((0, 0), 0)])</code>.</li><li>Make a variable called <b>seen</b> and set it to <code>{(0, 0)}</code>.</li><li>Keep repeating while <code>queue</code> is true. End with <code>:</code>.</li><li>Write this line: it starts with <code></code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>(r, c) == goal</code>. End with <code>:</code>.</li><li>Give back (return) <code>d</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Loop over each item in <code>((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1))</code>, calling it <code>nr, nc</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Check if <code>0 &lt;= nr &lt; rows and 0 &lt;= nc &lt; cols and grid[nr][nc] == 0 and (nr, nc) not in seen</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>(nr, nc)</code> to the set <b>seen</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Add <code>((nr, nc), d + 1)</code> to the end of the list <b>queue</b>.</li></ol>", "m20-l6-e2": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>graph</b> and set it to <code>{i: [] for i in range(n)}</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>indeg</b> and set it to <code>[0] * n</code>.</li><li>Loop over each item in <code>prereqs</code>, calling it <code>a, b</code>. End with <code>:</code>.</li><li>Add <code>a</code> to the end of the list <b>graph[b]</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>1</code> to <code>indeg[a]</code> (use <code>+=</code>).</li><li>Make a variable called <b>queue</b> and set it to <code>deque(i for i in range(n) if indeg[i] == 0)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>taken</b> and set it to 0.</li><li>Keep repeating while <code>queue</code> is true. End with <code>:</code>.</li><li>Make a variable called <b>node</b> and set it to <code>queue.popleft()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>1</code> to <code>taken</code> (use <code>+=</code>).</li><li>Loop over each item in <code>graph[node]</code>, calling it <code>nxt</code>. End with <code>:</code>.</li><li>Subtract <code>1</code> from <code>indeg[nxt]</code> (use <code>-=</code>). <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>indeg[nxt] == 0</code>. End with <code>:</code>.</li><li>Add <code>nxt</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m20-l6-e3": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>graph</b> and set it to <code>{i: [] for i in range(n)}</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Make a variable called <b>indeg</b> and set it to <code>[0] * n</code>.</li><li>Loop over each item in <code>edges</code>, calling it <code>a, b</code>. End with <code>:</code>.</li><li>Add <code>b</code> to the end of the list <b>graph[a]</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>1</code> to <code>indeg[b]</code> (use <code>+=</code>).</li><li>Make a variable called <b>queue</b> and set it to <code>deque(i for i in range(n) if indeg[i] == 0)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>order</b> and set it to an empty list.</li><li>Keep repeating while <code>queue</code> is true. End with <code>:</code>.</li><li>Make a variable called <b>node</b> and set it to <code>queue.popleft()</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Add <code>node</code> to the end of the list <b>order</b>.</li><li>Loop over each item in <code>graph[node]</code>, calling it <code>nxt</code>. End with <code>:</code>.</li><li>Subtract <code>1</code> from <code>indeg[nxt]</code> (use <code>-=</code>). <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>indeg[nxt] == 0</code>. End with <code>:</code>.</li><li>Add <code>nxt</code> to the end of the list <b>queue</b>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m20-l6-e4": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>parent</b> and set it to <code>list(range(n))</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Start a function called <b>find</b> that takes <code>x</code>. The line ends with a colon <code>:</code>.</li><li>Keep repeating while <code>parent[x] != x</code> is true. End with <code>:</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Store <code>parent[parent[x]]</code> in <code>parent</code> at <code>x</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Make a variable called <b>x</b> and set it to <code>parent[x]</code>.</li><li>Give back (return) <code>x</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Make a variable called <b>groups</b> and set it to <code>n</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Set <b>ra</b> and <b>rb</b> at the same time to <code>find(a), find(b)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>ra != rb</code>. End with <code>:</code>.</li><li>Store <code>rb</code> in <code>parent</code> at <code>ra</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Subtract <code>1</code> from <code>groups</code> (use <code>-=</code>).</li><li>Give back (return) <code>groups</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l7-e1": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>graph</b> and set it to <code>{i: [] for i in range(n)}</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over each item in <code>edges</code>, calling it <code>u, v, w</code>. End with <code>:</code>.</li><li>Add <code>(v, w)</code> to the end of the list <b>graph[u]</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Make a variable called <b>dist</b> and set it to <code>[float(&quot;inf&quot;)] * n</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Store <code>0</code> in <code>dist</code> at <code>src</code>.</li><li>Make a variable called <b>heap</b> and set it to <code>[(0, src)]</code>.</li><li>Keep repeating while <code>heap</code> is true. End with <code>:</code>.</li><li>Set <b>d</b> and <b>node</b> at the same time to <code>heapq.heappop(heap)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>d &gt; dist[node]</code>. End with <code>:</code>.</li><li>Skip to the next round of the loop with <code>continue</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Loop over each item in <code>graph[node]</code>, calling it <code>nxt, w</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Make a variable called <b>nd</b> and set it to <code>d + w</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>nd &lt; dist[nxt]</code>. End with <code>:</code>.</li><li>Store <code>nd</code> in <code>dist</code> at <code>nxt</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li></ol>", "m20-l7-e2": "<p><b>Line by line:</b></p><ol><li>Import <code>heapq</code> so you can use it.</li><li>Make a variable called <b>INF</b> and set it to <code>float(&quot;inf&quot;)</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>dist</b> and set it to <code>[INF] * n</code>.</li><li>Make a variable called <b>heap</b> and set it to <code>[(0, src)]</code>.</li><li>Keep repeating while <code>heap</code> is true. End with <code>:</code>.</li><li>Set <b>d</b> and <b>node</b> at the same time to <code>heapq.heappop(heap)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>d &gt; dist[node]</code>. End with <code>:</code>.</li><li>Skip to the next round of the loop with <code>continue</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Check if <code>d + w &lt; dist[nxt]</code>. End with <code>:</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Store <code>d + w</code> in <code>dist</code> at <code>nxt</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Call the method <code>.heappush()</code> on <code>heapq</code> with <code>heap, (d + w, nxt)</code>.</li><li>Give back (return) <code>[x if x != INF else -1 for x in dist]</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li></ol>", "m20-l7-e3": "<p><b>Line by line:</b></p><ol><li>Make a variable called <b>graph</b> and set it to <code>{i: [] for i in range(1, n + 1)}</code>. <span class=\"muted\">(This goes inside the function above: indent it by one Tab.)</span></li><li>Loop over each item in <code>times</code>, calling it <code>u, v, t</code>. End with <code>:</code>.</li><li>Add <code>(v, t)</code> to the end of the list <b>graph[u]</b>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Make a variable called <b>dist</b> and set it to <code>{k: 0}</code>. <span class=\"muted\">(This line steps out of the block: line it up with the first level.)</span></li><li>Make a variable called <b>heap</b> and set it to <code>[(0, k)]</code>.</li><li>Keep repeating while <code>heap</code> is true. End with <code>:</code>.</li><li>Set <b>d</b> and <b>node</b> at the same time to <code>heapq.heappop(heap)</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>d &gt; dist[node]</code>. End with <code>:</code>.</li><li>Skip to the next round of the loop with <code>continue</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Loop over each item in <code>graph[node]</code>, calling it <code>nxt, t</code>. End with <code>:</code>. <span class=\"muted\">(This line steps out of the block: line it up with the outer level.)</span></li><li>Make a variable called <b>nd</b> and set it to <code>d + t</code>. <span class=\"muted\">(This goes inside the loop above: indent it by one Tab.)</span></li><li>Check if <code>nd &lt; dist.get(nxt, float(&quot;inf&quot;))</code>. End with <code>:</code>.</li><li>Store <code>nd</code> in <code>dist</code> at <code>nxt</code>. <span class=\"muted\">(This goes inside the if-block above: indent it by one Tab.)</span></li><li>Call the method <code>.heappush()</code> on <code>heapq</code> with <code>heap, (nd, nxt)</code>.</li></ol>"};
  const H = {"m20-l1-e1": "The whole shape: <code>if root is None: return []</code> then <code>return [root.val] + preorder(root.left) + preorder(root.right)</code>", "m20-l1-e2": "Shapes: <code>return inorder(root.left) + [root.val] + inorder(root.right)</code> and <code>return postorder(root.left) + postorder(root.right) + [root.val]</code>", "m20-l2-e1": "The shape: <code>if root is None: return 0</code> then <code>return 1 + max(max_depth(root.left), max_depth(root.right))</code>", "m20-l4-e2": "Inside the level loop: <code>for i in range(size):</code>, pop the node, and <code>if i == size - 1: view.append(node.val)</code> before adding its children."};
  const mod = COURSE.modules.find(m => m.id === "m20");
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
