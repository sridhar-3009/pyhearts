COURSE.add({
  id: "m13",
  title: "Real Projects",
  tagline: "Plan and build six complete programs, one piece at a time.",
  lessons: [
    {
      id: "m13-l1",
      title: "Project: To-do list manager",
      minutes: 20,
      intro: "A working to-do app: add tasks, finish them, list them and clean up. Built from functions and a list of dicts.",
      body: [
        { t: "text", html: `<p>Real programs aren't written top to bottom in one go. Professionals <b>plan first</b>, then build one small piece at a time, testing each piece before moving on. That's exactly how we'll build every project in this module.</p>` },
        { t: "steps", title: "The plan", items: [
          "<b>Data:</b> how do we store a task? A dict: <code>{\"title\": \"Buy milk\", \"done\": False}</code>. All tasks live in one list.",
          "<b>Actions</b>, each one function: <code>add_task</code>, <code>complete_task</code>, <code>format_tasks</code>, <code>clear_done</code>.",
          "<b>Interface:</b> a small loop that reads commands and calls those functions.",
        ]},
        { t: "analogy", html: `Planning a program is like planning a meal. First decide the ingredients (data), then the steps (functions), then the order you serve things (the main loop). Nobody cooks by randomly grabbing things from the fridge.` },
        { t: "text", html: `<p>Here's what a list of tasks looks like. Run it and look at the structure:</p>` },
        { t: "code", code: `tasks = [\n    {"title": "Buy milk", "done": False},\n    {"title": "Call mum", "done": True},\n]\nfor i, task in enumerate(tasks, start=1):\n    mark = "x" if task["done"] else " "\n    print(f"{i}. [{mark}] {task['title']}")`, run: true },
        { t: "tip", html: `Every function takes the <code>tasks</code> list as a parameter instead of using a global variable. That makes each function easy to test on its own: pass in a list, check what comes back.` },
        { t: "text", html: `<p>Here's the finished program's main loop, so you can see where we're heading. It uses the functions you'll write in the exercises below. The inputs are already filled in for this demo:</p>` },
        { t: "code", code: `def add_task(tasks, title):\n    tasks.append({"title": title, "done": False})\n\ntasks = []\nwhile True:\n    command = input("> ")\n    if command == "quit":\n        break\n    elif command.startswith("add "):\n        add_task(tasks, command[4:])\n        print("Added. You have", len(tasks), "tasks.")\n    else:\n        print("Unknown command")`, run: true, inputs: ["add Water the plants", "add Learn Python", "dance", "quit"] },
        { t: "predict", code: `tasks = [{"title": "A", "done": True}, {"title": "B", "done": False}, {"title": "C", "done": True}]\nleft = [t["title"] for t in tasks if not t["done"]]\nprint(len(tasks) - len(left), left)`, answer: "2 ['B']", explain: "Only B is not done, so left = ['B']. 3 tasks minus 1 left = 2 done." },
        { t: "quiz", q: "Why store each task as a dict rather than just a string?", options: ["Dicts are faster", "A task has several pieces of data (title and done) that belong together", "Strings can't go in lists", "It's required by Python"], answer: 1, explain: "A dict bundles related data. Later you could add a due date or priority without changing the structure." },
      ],
      simpler: `<p>We're building a digital sticky-note pad. Each note is a little card with two things on it: what to do, and a tick box. All the cards go in one pile (a list). Then we write one small function for each thing you can do with the pile: add a card, tick a card, show all cards, throw away ticked cards.</p>`,
      exercises: [
        {
          id: "m13-l1-e1",
          title: "Step 1: add and complete",
          prompt: `<p>Write two functions:</p><ul><li><code>add_task(tasks, title)</code>: appends <code>{"title": title, "done": False}</code>. Strip spaces from the title; if it's empty after stripping, don't add anything and return False. Otherwise return True.</li><li><code>complete_task(tasks, number)</code>: marks task number <code>number</code> as done. Numbers start at <b>1</b> (as a human counts). Return True if it worked, or False if the number is out of range.</li></ul>`,
          starter: `def add_task(tasks, title):\n    pass\n\ndef complete_task(tasks, number):\n    pass\n`,
          hints: ["In add_task: <code>title = title.strip()</code>, then <code>if not title: return False</code>.", "Human number 1 is list index 0, so use <code>tasks[number - 1]</code>.", "Check the range first: <code>if 1 <= number <= len(tasks):</code>"],
          solution: `def add_task(tasks, title):\n    title = title.strip()\n    if not title:\n        return False\n    tasks.append({"title": title, "done": False})\n    return True\n\ndef complete_task(tasks, number):\n    if 1 <= number <= len(tasks):\n        tasks[number - 1]["done"] = True\n        return True\n    return False`,
          explain: `<p>Both functions <b>validate first</b>, then act. Converting between "human numbers" (from 1) and indexes (from 0) is a classic source of bugs, so it's done in exactly one place.</p>`,
          tests: `
t = []
assert add_task(t, "  Buy milk ") is True, "add_task should return True when it adds a task."
assert t == [{"title": "Buy milk", "done": False}], "After add_task(t, '  Buy milk '), t should be [{'title': 'Buy milk', 'done': False}], got " + repr(t)
assert add_task(t, "   ") is False and len(t) == 1, "A blank title should not be added, and add_task should return False."
add_task(t, "Call mum")
assert complete_task(t, 2) is True and t[1]["done"] is True, "complete_task(t, 2) should mark the SECOND task done."
assert t[0]["done"] is False, "complete_task(t, 2) should not touch the first task."
assert complete_task(t, 0) is False and complete_task(t, 3) is False, "Numbers 0 and 3 are out of range for 2 tasks; return False."
`,
        },
        {
          id: "m13-l1-e2",
          title: "Step 2: show the list",
          prompt: `<p>Write <code>format_tasks(tasks)</code> that <b>returns</b> one string with each task on its own line, numbered from 1, with <code>[x]</code> for done and <code>[ ]</code> for not done. If there are no tasks, return <code>"Nothing to do!"</code>.</p><pre class="expected">1. [ ] Buy milk\n2. [x] Call mum</pre>`,
          starter: `def format_tasks(tasks):\n    pass\n`,
          hints: ["Handle the empty case first.", "Build a list of lines in a loop with <code>enumerate(tasks, start=1)</code>.", "Join them: <code>return \"\\n\".join(lines)</code>"],
          solution: `def format_tasks(tasks):\n    if not tasks:\n        return "Nothing to do!"\n    lines = []\n    for i, task in enumerate(tasks, start=1):\n        mark = "x" if task["done"] else " "\n        lines.append(f"{i}. [{mark}] {task['title']}")\n    return "\\n".join(lines)`,
          explain: `<p>Returning a string (instead of printing) means this function can be tested, and could also be reused to save the list to a file or send it in a message.</p>`,
          tests: `
t = [{"title": "Buy milk", "done": False}, {"title": "Call mum", "done": True}]
got = format_tasks(t)
assert got == "1. [ ] Buy milk\\n2. [x] Call mum", "Expected:\\n1. [ ] Buy milk\\n2. [x] Call mum\\nGot:\\n" + repr(got)
assert format_tasks([]) == "Nothing to do!", "An empty list should give 'Nothing to do!'."
`,
        },
        {
          id: "m13-l1-e3",
          title: "Step 3: tidy up and stats",
          prompt: `<p>Finish the app with two more functions:</p><ul><li><code>clear_done(tasks)</code>: removes all done tasks <b>from the same list</b> (modify it in place) and returns how many were removed.</li><li><code>progress(tasks)</code>: returns a string like <code>"2 of 5 done (40%)"</code>, with the percentage rounded to a whole number. For an empty list return <code>"0 of 0 done (0%)"</code>.</li></ul>`,
          starter: `def clear_done(tasks):\n    pass\n\ndef progress(tasks):\n    pass\n`,
          hints: ["Count done tasks first: <code>done = sum(1 for t in tasks if t[\"done\"])</code>", "To change the list in place: <code>tasks[:] = [t for t in tasks if not t[\"done\"]]</code>", "Percentage: <code>round(done / len(tasks) * 100)</code>, but only if the list isn't empty."],
          solution: `def clear_done(tasks):\n    before = len(tasks)\n    tasks[:] = [t for t in tasks if not t["done"]]\n    return before - len(tasks)\n\ndef progress(tasks):\n    done = sum(1 for t in tasks if t["done"])\n    total = len(tasks)\n    pct = round(done / total * 100) if total else 0\n    return f"{done} of {total} done ({pct}%)"`,
          explain: `<p><code>tasks[:] = ...</code> replaces the <i>contents</i> of the existing list, so anyone else holding that list sees the change. Writing <code>tasks = ...</code> would only change the local name. And the empty check avoids dividing by zero.</p>`,
          tests: `
t = [{"title": "a", "done": True}, {"title": "b", "done": False}, {"title": "c", "done": True}]
same = t
assert progress(t) == "2 of 3 done (67%)", "progress should be '2 of 3 done (67%)', got " + repr(progress(t))
assert clear_done(t) == 2, "clear_done should return 2 (two tasks removed)."
assert same == [{"title": "b", "done": False}], "clear_done must change the original list in place. Use tasks[:] = ..."
assert progress([]) == "0 of 0 done (0%)", "Empty list should give '0 of 0 done (0%)', got " + repr(progress([]))
assert clear_done([]) == 0, "clear_done([]) should return 0."
`,
        },
      ],
      recap: ["Plan data first, then one function per action, then the main loop.", "Pass data into functions instead of using globals, so each piece can be tested.", "Validate input before acting; return True/False so callers know what happened.", "<code>lst[:] = ...</code> modifies a list in place."],
    },

    {
      id: "m13-l2",
      title: "Project: Grade book statistics",
      minutes: 18,
      intro: "Turn a pile of marks into averages, top students and letter grades.",
      body: [
        { t: "text", html: `<p>Teachers, managers and analysts all do this: take raw numbers and turn them into answers. Our grade book stores each student's marks in a dict:</p>` },
        { t: "code", code: `grades = {\n    "Asha": [82, 90, 77],\n    "Ben":  [55, 61, 70],\n    "Chen": [91, 88, 95],\n}\nfor name, marks in grades.items():\n    print(name, "has", len(marks), "marks, best", max(marks))`, run: true },
        { t: "steps", title: "The plan", items: [
          "<code>average(marks)</code>: the mean of one list, rounded to 1 decimal place.",
          "<code>letter(avg)</code>: turn a number into A/B/C/D/F.",
          "<code>report(grades)</code>: one line per student, best first.",
          "<code>class_stats(grades)</code>: top student, class average, and how many passed.",
        ]},
        { t: "analogy", html: `It's like a kitchen with stations: one chef chops (average), another seasons (letter), another plates (report). Each station does one job well, and the final dish is assembled from them.` },
        { t: "text", html: `<p>Notice how later functions <b>use</b> earlier ones. <code>report</code> will call <code>average</code> and <code>letter</code> rather than repeating that maths. Small functions that build on each other is the heart of good design.</p>` },
        { t: "code", code: `def average(marks):\n    return round(sum(marks) / len(marks), 1)\n\nprint(average([82, 90, 77]))\nprint(average([]))`, run: true, error: true },
        { t: "warn", html: `That crash is an <b>edge case</b>: a student with no marks yet. Real data is messy, so decide what should happen (here: average 0.0) and handle it.` },
        { t: "predict", code: `grades = {"A": [50, 70], "B": [90], "C": [60, 60, 60]}\nbest = max(grades, key=lambda n: sum(grades[n]) / len(grades[n]))\nprint(best)`, answer: "B", explain: "max over a dict loops over its keys. The key function computes each average: A = 60, B = 90, C = 60. B is highest." },
        { t: "quiz", q: "Which line finds the student with the highest average?", options: ["<code>max(grades)</code>", "<code>max(grades, key=lambda n: average(grades[n]))</code>", "<code>max(grades.values())</code>", "<code>sorted(grades)[-1]</code>"], answer: 1, explain: "Without a key, max compares the names alphabetically. The key says: compare by average instead." },
      ],
      simpler: `<p>Imagine a notebook with a page per student, each page listing their test scores. We write small helpers: one adds up a page and divides (average), one turns that into a letter, and one walks through the whole notebook writing a summary. Each helper uses the ones before it.</p>`,
      exercises: [
        {
          id: "m13-l2-e1",
          title: "Step 1: average and letter",
          prompt: `<p>Write:</p><ul><li><code>average(marks)</code>: mean rounded to 1 decimal place; <code>0.0</code> for an empty list.</li><li><code>letter(avg)</code>: <code>"A"</code> for 90+, <code>"B"</code> for 80+, <code>"C"</code> for 70+, <code>"D"</code> for 60+, otherwise <code>"F"</code>.</li></ul>`,
          starter: `def average(marks):\n    return round(sum(marks) / len(marks), 1)\n\ndef letter(avg):\n    pass\n`,
          hints: ["Guard: <code>if not marks: return 0.0</code>", "Check from the top down: <code>if avg >= 90: return \"A\"</code>, then <code>elif avg >= 80</code>...", "The order matters: checking 60 first would give everyone a D!"],
          solution: `def average(marks):\n    if not marks:\n        return 0.0\n    return round(sum(marks) / len(marks), 1)\n\ndef letter(avg):\n    if avg >= 90:\n        return "A"\n    elif avg >= 80:\n        return "B"\n    elif avg >= 70:\n        return "C"\n    elif avg >= 60:\n        return "D"\n    return "F"`,
          explain: `<p>An <code>elif</code> chain stops at the first match, so checking from the highest grade down gives the right answer with very simple conditions.</p>`,
          tests: `
assert average([82, 90, 77]) == 83.0, "average([82, 90, 77]) should be 83.0, got " + repr(average([82, 90, 77]))
assert average([1, 2]) == 1.5, "average([1, 2]) should be 1.5."
assert average([70, 71, 71]) == 70.7, "average([70, 71, 71]) should round to 70.7."
assert average([]) == 0.0, "average([]) should be 0.0."
for avg, want in [(95, "A"), (90, "A"), (89.9, "B"), (80, "B"), (75, "C"), (60, "D"), (59.9, "F"), (0, "F")]:
    assert letter(avg) == want, "letter(" + str(avg) + ") should be " + want + ", got " + repr(letter(avg))
`,
        },
        {
          id: "m13-l2-e2",
          title: "Step 2: the report",
          prompt: `<p>Write <code>report(grades)</code> that returns a <b>list of strings</b>, one per student, sorted by average from highest to lowest:</p><pre class="expected">Chen: 91.3 (A)\nAsha: 83.0 (B)\nBen: 62.0 (D)</pre><p>Your <code>average</code> and <code>letter</code> from step 1 are already in the starter; use them!</p>`,
          starter: `def average(marks):\n    if not marks:\n        return 0.0\n    return round(sum(marks) / len(marks), 1)\n\ndef letter(avg):\n    if avg >= 90: return "A"\n    if avg >= 80: return "B"\n    if avg >= 70: return "C"\n    if avg >= 60: return "D"\n    return "F"\n\ndef report(grades):\n    pass\n`,
          hints: ["Sort the names: <code>sorted(grades, key=lambda n: average(grades[n]), reverse=True)</code>", "For each name: <code>avg = average(grades[name])</code>", "Line: <code>f\"{name}: {avg} ({letter(avg)})\"</code>"],
          solution: `def average(marks):\n    if not marks:\n        return 0.0\n    return round(sum(marks) / len(marks), 1)\n\ndef letter(avg):\n    if avg >= 90: return "A"\n    if avg >= 80: return "B"\n    if avg >= 70: return "C"\n    if avg >= 60: return "D"\n    return "F"\n\ndef report(grades):\n    lines = []\n    for name in sorted(grades, key=lambda n: average(grades[n]), reverse=True):\n        avg = average(grades[name])\n        lines.append(f"{name}: {avg} ({letter(avg)})")\n    return lines`,
          explain: `<p><code>report</code> doesn't do any maths itself; it coordinates the helpers. If the grading scale changes, you'd only edit <code>letter</code>.</p>`,
          tests: `
g = {"Asha": [82, 90, 77], "Ben": [55, 61, 70], "Chen": [91, 88, 95]}
got = report(g)
assert got == ["Chen: 91.3 (A)", "Asha: 83.0 (B)", "Ben: 62.0 (D)"], "Expected ['Chen: 91.3 (A)', 'Asha: 83.0 (B)', 'Ben: 62.0 (D)'], got " + repr(got)
assert report({}) == [], "report({}) should be []."
assert report({"New": []}) == ["New: 0.0 (F)"], "A student with no marks should show 'New: 0.0 (F)'."
`,
        },
        {
          id: "m13-l2-e3",
          title: "Step 3: class statistics",
          prompt: `<p>Write <code>class_stats(grades, pass_mark=60)</code> returning a dict with:</p><ul><li><code>"top"</code>: the name with the highest average</li><li><code>"class_avg"</code>: the average of all students' averages, rounded to 1 dp</li><li><code>"passed"</code>: how many students have an average ≥ pass_mark</li><li><code>"spread"</code>: highest average minus lowest average, rounded to 1 dp</li></ul><p>For an empty grade book return <code>{"top": None, "class_avg": 0.0, "passed": 0, "spread": 0.0}</code>.</p>`,
          starter: `def average(marks):\n    if not marks:\n        return 0.0\n    return round(sum(marks) / len(marks), 1)\n\ndef class_stats(grades, pass_mark=60):\n    pass\n`,
          hints: ["Compute every student's average once: <code>avgs = {n: average(m) for n, m in grades.items()}</code>", "<code>top = max(avgs, key=avgs.get)</code>", "<code>passed = sum(1 for a in avgs.values() if a >= pass_mark)</code>", "<code>spread = round(max(avgs.values()) - min(avgs.values()), 1)</code>"],
          solution: `def average(marks):\n    if not marks:\n        return 0.0\n    return round(sum(marks) / len(marks), 1)\n\ndef class_stats(grades, pass_mark=60):\n    if not grades:\n        return {"top": None, "class_avg": 0.0, "passed": 0, "spread": 0.0}\n    avgs = {name: average(marks) for name, marks in grades.items()}\n    values = list(avgs.values())\n    return {\n        "top": max(avgs, key=avgs.get),\n        "class_avg": round(sum(values) / len(values), 1),\n        "passed": sum(1 for a in values if a >= pass_mark),\n        "spread": round(max(values) - min(values), 1),\n    }`,
          explain: `<p>Calculating all averages once into <code>avgs</code> means we never repeat the work, and every statistic reads simply from that dict. <code>key=avgs.get</code> says "compare names by their value in avgs".</p>`,
          tests: `
g = {"Asha": [82, 90, 77], "Ben": [55, 61, 70], "Chen": [91, 88, 95]}
s = class_stats(g)
assert s.get("top") == "Chen", "top should be 'Chen', got " + repr(s.get("top"))
assert s.get("class_avg") == 78.8, "class_avg should be (83.0 + 62.0 + 91.3) / 3 = 78.8, got " + repr(s.get("class_avg"))
assert s.get("passed") == 3, "All 3 have averages >= 60, got " + repr(s.get("passed"))
assert s.get("spread") == 29.3, "spread should be 91.3 - 62.0 = 29.3, got " + repr(s.get("spread"))
assert class_stats(g, pass_mark=80)["passed"] == 2, "With pass_mark=80 only Asha and Chen pass."
assert class_stats({}) == {"top": None, "class_avg": 0.0, "passed": 0, "spread": 0.0}, "Empty grade book should give the default dict."
`,
        },
      ],
      recap: ["Small functions that build on each other: average → letter → report → stats.", "Handle edge cases like empty lists deliberately.", "<code>max(d, key=d.get)</code> finds the key with the biggest value.", "Calculate once, reuse many times."],
    },

    {
      id: "m13-l3",
      title: "Project: Bank account",
      minutes: 20,
      intro: "A class that guards its money: deposits, withdrawals, transfers, history, and proper errors.",
      body: [
        { t: "text", html: `<p>Banking software must <b>never</b> end up in an impossible state: negative deposits, spending money you don't have, or losing track of where money went. This is exactly what classes and exceptions are for.</p>` },
        { t: "steps", title: "The plan", items: [
          "<b>State:</b> owner, balance, and a history list of every transaction.",
          "<b>Rules:</b> amounts must be positive; you can't withdraw more than you have.",
          "<b>Errors:</b> break a rule → raise an exception with a clear message. Never silently ignore it.",
          "<b>Extras:</b> transfers between accounts and a statement.",
        ]},
        { t: "analogy", html: `The class is the bank clerk. You never walk into the vault yourself; you ask the clerk, and the clerk checks the rules first. If you ask for £500 with £20 in the account, the clerk says "No" clearly. That "No" is the exception.` },
        { t: "text", html: `<p>We'll define our own exception type so callers can catch exactly this problem. A custom exception is just a class that inherits from <code>Exception</code>:</p>` },
        { t: "code", code: `class InsufficientFunds(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise InsufficientFunds(f"Can't withdraw {amount}, balance is only {balance}")\n    return balance - amount\n\ntry:\n    withdraw(20, 500)\nexcept InsufficientFunds as e:\n    print("Sorry:", e)`, run: true },
        { t: "tip", html: `Notice the program didn't crash: the caller decided what to do with the error. The account's job is to <b>detect</b> problems; the code using it decides how to <b>respond</b> (show a message, try a smaller amount, ...).` },
        { t: "predict", code: `class Acc:\n    def __init__(self):\n        self.balance = 0\n        self.history = []\n    def deposit(self, x):\n        self.balance += x\n        self.history.append(("deposit", x))\n\na = Acc()\na.deposit(10)\na.deposit(5)\nprint(a.balance, len(a.history), a.history[-1])`, answer: "15 2 ('deposit', 5)", explain: "Two deposits: balance 15, two history entries, and the last one is ('deposit', 5)." },
        { t: "quiz", q: "Someone calls <code>withdraw(1000)</code> with only 50 in the account. Best behaviour?", options: ["Set the balance to -950", "Do nothing silently", "Raise an exception explaining why, and leave the balance unchanged", "Print a message and set balance to 0"], answer: 2, explain: "Fail loudly and safely: the caller learns what went wrong, and the data stays correct." },
      ],
      simpler: `<p>We're building a money box with a strict guard. You can only put money in or take it out by asking the guard. The guard checks: "Is this a real amount? Is there enough in the box?" If not, the guard refuses <b>out loud</b> (raises an error) instead of doing something silly. And the guard writes every action in a notebook (the history).</p>`,
      exercises: [
        {
          id: "m13-l3-e1",
          title: "Step 1: deposits and withdrawals",
          prompt: `<p>Write a class <code>BankAccount(owner, balance=0)</code> with:</p><ul><li><code>deposit(amount)</code>: raises <code>ValueError</code> if amount ≤ 0, otherwise adds it.</li><li><code>withdraw(amount)</code>: raises <code>ValueError</code> if amount ≤ 0, raises <code>InsufficientFunds</code> (already defined for you) if amount > balance, otherwise subtracts it.</li><li>a <code>balance</code> attribute you can read.</li></ul><p>A refused operation must leave the balance unchanged.</p>`,
          starter: `class InsufficientFunds(Exception):\n    pass\n\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n`,
          hints: ["<code>def deposit(self, amount):</code> then <code>if amount <= 0: raise ValueError(\"Amount must be positive\")</code>", "In withdraw, check both rules <b>before</b> changing the balance.", "<code>raise InsufficientFunds(f\"Balance is only {self.balance}\")</code>"],
          solution: `class InsufficientFunds(Exception):\n    pass\n\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        if amount > self.balance:\n            raise InsufficientFunds(f"Balance is only {self.balance}")\n        self.balance -= amount`,
          explain: `<p>"Check, then change" is the golden rule: all checks happen first, so a refused operation can never leave the account half-updated.</p>`,
          tests: `
a = BankAccount("Asha", 100)
a.deposit(50)
assert a.balance == 150, "After deposit(50) on 100, balance should be 150, got " + repr(a.balance)
a.withdraw(30)
assert a.balance == 120, "After withdraw(30), balance should be 120, got " + repr(a.balance)
assert BankAccount("Ben").balance == 0, "Balance should default to 0."
for bad, method in [(0, "deposit"), (-5, "deposit"), (0, "withdraw"), (-1, "withdraw")]:
    try:
        getattr(a, method)(bad)
    except ValueError:
        pass
    else:
        raise AssertionError(method + "(" + str(bad) + ") should raise ValueError.")
try:
    a.withdraw(1000)
except InsufficientFunds:
    pass
else:
    raise AssertionError("withdraw(1000) with 120 should raise InsufficientFunds.")
assert a.balance == 120, "Refused operations must not change the balance; it's now " + repr(a.balance)
a.withdraw(120)
assert a.balance == 0, "Withdrawing exactly the whole balance should be allowed."
`,
        },
        {
          id: "m13-l3-e2",
          title: "Step 2: history and transfers",
          prompt: `<p>Extend your account (the step 1 solution is in the starter):</p><ul><li>Every successful deposit/withdrawal appends a tuple to <code>self.history</code>: <code>("deposit", amount)</code> or <code>("withdraw", amount)</code>. Refused ones add nothing.</li><li><code>transfer(other, amount)</code>: moves money to another account. It should withdraw from this account, then deposit into <code>other</code>. If the withdrawal fails, nothing changes in either account.</li></ul>`,
          starter: `class InsufficientFunds(Exception):\n    pass\n\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        if amount > self.balance:\n            raise InsufficientFunds(f"Balance is only {self.balance}")\n        self.balance -= amount\n`,
          hints: ["Create <code>self.history = []</code> in __init__.", "Append <i>after</i> the balance changes, at the end of each method.", "transfer can just call <code>self.withdraw(amount)</code> then <code>other.deposit(amount)</code>. If withdraw raises, the deposit line never runs."],
          solution: `class InsufficientFunds(Exception):\n    pass\n\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n        self.history = []\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        self.balance += amount\n        self.history.append(("deposit", amount))\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        if amount > self.balance:\n            raise InsufficientFunds(f"Balance is only {self.balance}")\n        self.balance -= amount\n        self.history.append(("withdraw", amount))\n\n    def transfer(self, other, amount):\n        self.withdraw(amount)\n        other.deposit(amount)`,
          explain: `<p>Reusing <code>withdraw</code> and <code>deposit</code> inside <code>transfer</code> means all the rules and history-keeping come for free. Because an exception stops the method immediately, a failed withdrawal means the deposit simply never happens.</p>`,
          tests: `
a = BankAccount("Asha", 100); b = BankAccount("Ben")
a.deposit(20); a.withdraw(50)
assert a.history == [("deposit", 20), ("withdraw", 50)], "history should be [('deposit', 20), ('withdraw', 50)], got " + repr(getattr(a, "history", None))
try:
    a.withdraw(999)
except InsufficientFunds:
    pass
assert len(a.history) == 2, "A refused withdrawal must not be added to history."
a.transfer(b, 30)
assert a.balance == 40 and b.balance == 30, "After transferring 30, Asha should have 40 and Ben 30. Got " + repr((a.balance, b.balance))
assert b.history == [("deposit", 30)], "Ben's history should show the deposit."
try:
    a.transfer(b, 1000)
except InsufficientFunds:
    pass
else:
    raise AssertionError("Transferring more than the balance should raise InsufficientFunds.")
assert a.balance == 40 and b.balance == 30, "A failed transfer must change neither account."
assert BankAccount("x").history is not BankAccount("y").history, "Each account needs its own history list."
`,
        },
        {
          id: "m13-l3-e3",
          title: "Step 3: the statement",
          prompt: `<p>Add a <code>statement()</code> method that <b>returns</b> a multi-line string. First line: the owner's name. Then one line per history entry, with deposits shown as <code>+</code> and withdrawals as <code>-</code>, amounts with 2 decimals. Last line: the balance.</p><pre class="expected">Asha\n+50.00\n-20.00\nBalance: 130.00</pre><p>(For an account opened with 100, then deposit(50), withdraw(20).) Paste your step 2 class and add the method.</p>`,
          starter: `class InsufficientFunds(Exception):\n    pass\n\n# paste your BankAccount class from step 2 here, then add statement()\n`,
          hints: ["Start a list: <code>lines = [self.owner]</code>", "For each <code>kind, amount</code> in history: sign is <code>\"+\" if kind == \"deposit\" else \"-\"</code>, then <code>f\"{sign}{amount:.2f}\"</code>.", "Finish with <code>f\"Balance: {self.balance:.2f}\"</code> and <code>return \"\\n\".join(lines)</code>."],
          solution: `class InsufficientFunds(Exception):\n    pass\n\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n        self.history = []\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        self.balance += amount\n        self.history.append(("deposit", amount))\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        if amount > self.balance:\n            raise InsufficientFunds(f"Balance is only {self.balance}")\n        self.balance -= amount\n        self.history.append(("withdraw", amount))\n\n    def transfer(self, other, amount):\n        self.withdraw(amount)\n        other.deposit(amount)\n\n    def statement(self):\n        lines = [self.owner]\n        for kind, amount in self.history:\n            sign = "+" if kind == "deposit" else "-"\n            lines.append(f"{sign}{amount:.2f}")\n        lines.append(f"Balance: {self.balance:.2f}")\n        return "\\n".join(lines)`,
          explain: `<p>Because we kept a history from the start, the statement is easy to produce. Good data design early on makes later features simple. <code>:.2f</code> formats money with exactly two decimals.</p>`,
          tests: `
assert "BankAccount" in globals(), "Paste your BankAccount class from step 2."
a = BankAccount("Asha", 100); a.deposit(50); a.withdraw(20)
got = a.statement()
assert got == "Asha\\n+50.00\\n-20.00\\nBalance: 130.00", "Expected:\\nAsha\\n+50.00\\n-20.00\\nBalance: 130.00\\nGot:\\n" + str(got)
b = BankAccount("Ben")
assert b.statement() == "Ben\\nBalance: 0.00", "A new account's statement should be 'Ben' then 'Balance: 0.00'."
a.transfer(b, 10.5)
assert b.statement() == "Ben\\n+10.50\\nBalance: 10.50", "After receiving 10.5, Ben's statement is wrong: " + repr(b.statement())
`,
        },
      ],
      recap: ["Check every rule <b>before</b> changing state.", "Raise exceptions (including your own types) for broken rules, and let the caller decide what to do.", "Reuse methods (transfer uses withdraw + deposit) so rules live in one place.", "Keeping a history makes reporting features easy."],
    },

    {
      id: "m13-l4",
      title: "Project: Tic-tac-toe referee",
      minutes: 20,
      intro: "Represent a game board as a 2D list and write the logic that decides who won.",
      body: [
        { t: "text", html: `<p>Games are wonderful logic training. We'll build the "referee" part of tic-tac-toe: the code that looks at a board and decides what's happening. A board is a <b>list of 3 rows</b>, each row a list of 3 cells. Empty cells are <code>" "</code>.</p>` },
        { t: "code", code: `board = [\n    ["X", "O", "X"],\n    [" ", "X", "O"],\n    ["O", " ", "X"],\n]\nprint(board[1][2])     # row 1, column 2\nfor row in board:\n    print(" | ".join(row))`, run: true },
        { t: "analogy", html: `A 2D list is a block of flats. <code>board[1]</code> is the floor (row), and <code>board[1][2]</code> is a specific flat on that floor (column). Floor first, then door number.` },
        { t: "steps", title: "The plan: how does a human check for a win?", items: [
          "Look at each of the 3 <b>rows</b>: are all 3 cells the same, and not empty?",
          "Look at each of the 3 <b>columns</b>: <code>board[0][c], board[1][c], board[2][c]</code>.",
          "Look at the 2 <b>diagonals</b>: (0,0)(1,1)(2,2) and (0,2)(1,1)(2,0).",
          "That's 8 lines in total. Collect them all, then check each one the same way.",
        ]},
        { t: "tip", html: `The trick that makes this simple: <b>don't write 8 separate if-statements</b>. Build a list of all 8 lines, then loop over it with one check. When you see repetition, look for a way to turn it into data plus a loop.` },
        { t: "code", code: `board = [["X", "O", "X"], [" ", "X", "O"], ["O", " ", "X"]]\ncolumn_1 = [board[r][1] for r in range(3)]\ndiag = [board[i][i] for i in range(3)]\nprint(column_1)\nprint(diag)\nprint(len(set(diag)) == 1)   # all the same?`, run: true },
        { t: "predict", code: `line = ["O", "O", "O"]\nprint(len(set(line)) == 1 and line[0] != " ")\nline = [" ", " ", " "]\nprint(len(set(line)) == 1 and line[0] != " ")`, answer: "True\nFalse", explain: "A set removes duplicates, so 3 equal cells become a set of size 1. But three empty cells are 'equal' too, so we also check the cell isn't empty." },
        { t: "quiz", q: "Which cells form the diagonal from top-right to bottom-left?", options: ["(0,0) (1,1) (2,2)", "(0,2) (1,1) (2,0)", "(2,0) (2,1) (2,2)", "(0,2) (1,2) (2,2)"], answer: 1, explain: "Row goes up 0, 1, 2 while column goes down 2, 1, 0. In code: board[i][2 - i]." },
      ],
      simpler: `<p>Picture the 3×3 grid. There are exactly 8 ways to win: 3 across, 3 down, 2 corner-to-corner. We'll make a list of those 8 lines, then ask the same simple question about each one: "are all three the same letter?" If any answer is yes, that letter wins.</p>`,
      exercises: [
        {
          id: "m13-l4-e1",
          title: "Step 1: all eight lines",
          prompt: `<p>Write <code>all_lines(board)</code> that returns a list of the 8 lines (each a list of 3 cells): the 3 rows first (top to bottom), then the 3 columns (left to right), then the main diagonal (top-left → bottom-right), then the other diagonal (top-right → bottom-left).</p>`,
          starter: `def all_lines(board):\n    lines = []\n    return lines\n`,
          hints: ["Rows: <code>for row in board: lines.append(list(row))</code>", "Columns: <code>for c in range(3): lines.append([board[r][c] for r in range(3)])</code>", "Diagonals: <code>[board[i][i] for i in range(3)]</code> and <code>[board[i][2 - i] for i in range(3)]</code>"],
          solution: `def all_lines(board):\n    lines = []\n    for row in board:\n        lines.append(list(row))\n    for c in range(3):\n        lines.append([board[r][c] for r in range(3)])\n    lines.append([board[i][i] for i in range(3)])\n    lines.append([board[i][2 - i] for i in range(3)])\n    return lines`,
          explain: `<p>Turning the board into a list of lines is the key insight. Every later check becomes a simple loop over these 8 lines.</p>`,
          tests: `
b = [["a", "b", "c"], ["d", "e", "f"], ["g", "h", "i"]]
got = all_lines(b)
want = [["a","b","c"],["d","e","f"],["g","h","i"],["a","d","g"],["b","e","h"],["c","f","i"],["a","e","i"],["c","e","g"]]
assert len(got) == 8, "There should be 8 lines, got " + str(len(got))
assert got[:3] == want[:3], "The first 3 lines should be the rows. Got " + repr(got[:3])
assert got[3:6] == want[3:6], "Lines 4-6 should be the columns: " + repr(want[3:6]) + ", got " + repr(got[3:6])
assert got[6:] == want[6:], "The last 2 should be the diagonals " + repr(want[6:]) + ", got " + repr(got[6:])
`,
        },
        {
          id: "m13-l4-e2",
          title: "Step 2: who won?",
          prompt: `<p>Write <code>winner(board)</code> that returns <code>"X"</code> or <code>"O"</code> if that player has three in a line, otherwise <code>None</code>. <code>all_lines</code> from step 1 is in the starter.</p>`,
          starter: `def all_lines(board):\n    lines = [list(row) for row in board]\n    lines += [[board[r][c] for r in range(3)] for c in range(3)]\n    lines.append([board[i][i] for i in range(3)])\n    lines.append([board[i][2 - i] for i in range(3)])\n    return lines\n\ndef winner(board):\n    pass\n`,
          hints: ["Loop: <code>for line in all_lines(board):</code>", "A winning line has all cells equal and not empty: <code>line[0] != \" \" and line.count(line[0]) == 3</code>", "Return <code>line[0]</code> when found; after the loop, <code>return None</code>."],
          solution: `def all_lines(board):\n    lines = [list(row) for row in board]\n    lines += [[board[r][c] for r in range(3)] for c in range(3)]\n    lines.append([board[i][i] for i in range(3)])\n    lines.append([board[i][2 - i] for i in range(3)])\n    return lines\n\ndef winner(board):\n    for line in all_lines(board):\n        if line[0] != " " and line.count(line[0]) == 3:\n            return line[0]\n    return None`,
          explain: `<p>One loop, one condition, eight lines checked. Returning as soon as a winner is found is called an <b>early return</b>, and the final <code>return None</code> only runs if no line matched.</p>`,
          tests: `
E = " "
assert winner([["X","X","X"],[E,"O",E],["O",E,E]]) == "X", "X has the top row; winner should be 'X'."
assert winner([["O","X",E],["O","X",E],["O",E,"X"]]) == "O", "O has the left column; winner should be 'O'."
assert winner([["X","O",E],["O","X",E],[E,E,"X"]]) == "X", "X has the main diagonal."
assert winner([["X","X","O"],["X","O",E],["O",E,E]]) == "O", "O has the other diagonal."
assert winner([[E,E,E],[E,E,E],[E,E,E]]) is None, "An empty board has no winner (three empty cells don't count!)."
assert winner([["X","O","X"],["X","O","O"],["O","X","X"]]) is None, "This full board has no winner."
`,
        },
        {
          id: "m13-l4-e3",
          title: "Step 3: game status and moves",
          prompt: `<p>Finish the referee. Write:</p><ul><li><code>status(board)</code>: returns <code>"X wins"</code>, <code>"O wins"</code>, <code>"Draw"</code> (board full, no winner), or <code>"X to play"</code> / <code>"O to play"</code>. X always goes first, so it's X's turn when both have the same number of marks.</li><li><code>play(board, row, col, mark)</code>: places the mark if the cell is empty and in range, returning True; otherwise returns False and leaves the board unchanged.</li></ul><p><code>all_lines</code> and <code>winner</code> are in the starter.</p>`,
          starter: `def all_lines(board):\n    lines = [list(row) for row in board]\n    lines += [[board[r][c] for r in range(3)] for c in range(3)]\n    lines.append([board[i][i] for i in range(3)])\n    lines.append([board[i][2 - i] for i in range(3)])\n    return lines\n\ndef winner(board):\n    for line in all_lines(board):\n        if line[0] != " " and line.count(line[0]) == 3:\n            return line[0]\n    return None\n\ndef status(board):\n    pass\n\ndef play(board, row, col, mark):\n    pass\n`,
          hints: ["Check for a winner first: <code>w = winner(board)</code>, and if w, <code>return f\"{w} wins\"</code>.", "Count marks over all cells: <code>cells = [c for row in board for c in row]</code>, then <code>cells.count(\"X\")</code>.", "Draw if <code>\" \" not in cells</code>. Turn: X if counts are equal, else O.", "play: <code>if 0 <= row < 3 and 0 <= col < 3 and board[row][col] == \" \":</code>"],
          solution: `def all_lines(board):\n    lines = [list(row) for row in board]\n    lines += [[board[r][c] for r in range(3)] for c in range(3)]\n    lines.append([board[i][i] for i in range(3)])\n    lines.append([board[i][2 - i] for i in range(3)])\n    return lines\n\ndef winner(board):\n    for line in all_lines(board):\n        if line[0] != " " and line.count(line[0]) == 3:\n            return line[0]\n    return None\n\ndef status(board):\n    w = winner(board)\n    if w:\n        return f"{w} wins"\n    cells = [c for row in board for c in row]\n    if " " not in cells:\n        return "Draw"\n    if cells.count("X") == cells.count("O"):\n        return "X to play"\n    return "O to play"\n\ndef play(board, row, col, mark):\n    if 0 <= row < 3 and 0 <= col < 3 and board[row][col] == " ":\n        board[row][col] = mark\n        return True\n    return False`,
          explain: `<p>The order of checks in <code>status</code> matters: a board can be full <i>and</i> have a winner, and the winner takes priority. Flattening the grid with a nested comprehension makes counting easy.</p>`,
          tests: `
E = " "
assert status([[E]*3 for _ in range(3)]) == "X to play", "Empty board: 'X to play'."
assert status([["X",E,E],[E,E,E],[E,E,E]]) == "O to play", "After X moves: 'O to play'."
assert status([["X","X","X"],["O","O",E],[E,E,E]]) == "X wins", "Should be 'X wins'."
assert status([["X","O","X"],["X","O","O"],["O","X","X"]]) == "Draw", "A full board with no winner is a 'Draw'."
assert status([["X","X","X"],["O","O","X"],["O","X","O"]]) == "X wins", "A full board with a winner is a win, not a draw."
b = [[E]*3 for _ in range(3)]
assert play(b, 1, 1, "X") is True and b[1][1] == "X", "play(b, 1, 1, 'X') should place X in the centre and return True."
assert play(b, 1, 1, "O") is False and b[1][1] == "X", "You can't play on a taken cell."
assert play(b, 3, 0, "O") is False and play(b, 0, -1, "O") is False, "Out-of-range moves should return False."
assert sum(row.count("O") for row in b) == 0, "Refused moves must not change the board."
`,
        },
      ],
      recap: ["A grid is a list of lists: <code>board[row][col]</code>.", "Turn repetition into data: build the 8 lines once, then loop.", "Order checks carefully: a winner beats a draw.", "Validate moves before changing the board."],
    },

    {
      id: "m13-l5",
      title: "Project: Text analyser",
      minutes: 18,
      intro: "Count words, find the most common ones, the longest word and the number of sentences.",
      body: [
        { t: "text", html: `<p>Text analysis powers search engines, spam filters and AI language models. The first step is always the same: <b>clean</b> the text and split it into words. Let's see why cleaning matters:</p>` },
        { t: "code", code: `text = "The cat sat. The cat? THE CAT!"\nprint(text.split())\nprint(text.lower().split())`, run: true },
        { t: "text", html: `<p>Python sees <code>"cat."</code>, <code>"cat?"</code> and <code>"CAT!"</code> as three different words. We need to lower-case everything and remove punctuation first.</p>` },
        { t: "steps", title: "The plan", items: [
          "<code>words(text)</code>: lower-case, strip punctuation from each word, drop empties.",
          "<code>word_counts(text)</code>: a dict of word → how many times.",
          "<code>top_words(text, n)</code>: the n most common words.",
          "<code>summary(text)</code>: number of words, unique words, sentences, longest word, average word length.",
        ]},
        { t: "analogy", html: `Before counting coins, you sort them: you'd never count a 1p and a 1p with a sticker on it as different coins. Cleaning the words is peeling the stickers off.` },
        { t: "code", code: `import string\nprint(string.punctuation)\nprint("hello!?".strip(string.punctuation))\nprint("don't".strip(string.punctuation))   # inner apostrophe is kept`, run: true },
        { t: "tip", html: `<code>collections.Counter</code> is a dict built for counting. <code>Counter(words).most_common(3)</code> gives the top 3. But writing the counting loop yourself first is great practice, so the first exercise asks you to.` },
        { t: "predict", code: `counts = {}\nfor w in ["a", "b", "a", "c", "a", "b"]:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)`, answer: "{'a': 3, 'b': 2, 'c': 1}", explain: "counts.get(w, 0) gives the current count (0 if new), and we add 1. Dicts keep the order keys were first added." },
        { t: "quiz", q: "Why lower-case the text before counting?", options: ["Python can't handle capitals", "So 'The' and 'the' count as the same word", "It makes the program faster", "To remove punctuation"], answer: 1, explain: "Without it, 'The' at the start of a sentence would be counted separately from 'the' in the middle." },
      ],
      simpler: `<p>We take a paragraph, make every letter small, rub out the commas and full stops, and chop it into words. Then we make a tally chart: each time we see a word, add a mark next to it. From the tally chart we can answer lots of questions: which word is most common, how many different words there are, and so on.</p>`,
      exercises: [
        {
          id: "m13-l5-e1",
          title: "Step 1: clean words and count them",
          prompt: `<p>Write:</p><ul><li><code>words(text)</code>: returns a list of lower-case words with punctuation stripped from both ends (use <code>string.punctuation</code>), skipping any that become empty.</li><li><code>word_counts(text)</code>: returns a dict of word → count, built <b>with your own loop</b> (no Counter).</li></ul><p><code>words("Hi! Hi, there -- you.")</code> → <code>["hi", "hi", "there", "you"]</code></p>`,
          starter: `import string\n\ndef words(text):\n    return text.split()\n\ndef word_counts(text):\n    pass\n`,
          hints: ["For each piece of <code>text.lower().split()</code>, do <code>w = piece.strip(string.punctuation)</code>.", "Only keep it <code>if w:</code>", "Counting: <code>counts[w] = counts.get(w, 0) + 1</code>"],
          solution: `import string\n\ndef words(text):\n    result = []\n    for piece in text.lower().split():\n        w = piece.strip(string.punctuation)\n        if w:\n            result.append(w)\n    return result\n\ndef word_counts(text):\n    counts = {}\n    for w in words(text):\n        counts[w] = counts.get(w, 0) + 1\n    return counts`,
          explain: `<p><code>word_counts</code> reuses <code>words</code>, so the cleaning rules live in one place. <code>.get(w, 0)</code> handles words seen for the first time.</p>`,
          tests: `
assert words("Hi! Hi, there -- you.") == ["hi", "hi", "there", "you"], "words('Hi! Hi, there -- you.') should be ['hi', 'hi', 'there', 'you'], got " + repr(words("Hi! Hi, there -- you."))
assert words("") == [], "words('') should be []."
assert words("Don't stop.") == ["don't", "stop"], "Inner apostrophes should stay: ['don't', 'stop']."
assert word_counts("The cat. THE cat? the dog!") == {"the": 3, "cat": 2, "dog": 1}, "word_counts gave " + repr(word_counts("The cat. THE cat? the dog!"))
assert word_counts("") == {}, "word_counts('') should be {}."
assert "Counter" not in _src, "Write the counting loop yourself for this step (no Counter)."
`,
        },
        {
          id: "m13-l5-e2",
          title: "Step 2: the top words",
          prompt: `<p>Write <code>top_words(text, n=3)</code> returning a list of <code>(word, count)</code> tuples for the n most common words, highest count first. Ties are broken alphabetically.</p><p><code>top_words("b a b c a b", 2)</code> → <code>[("b", 3), ("a", 2)]</code></p>`,
          starter: `import string\n\ndef words(text):\n    return [w for w in (p.strip(string.punctuation) for p in text.lower().split()) if w]\n\ndef word_counts(text):\n    counts = {}\n    for w in words(text):\n        counts[w] = counts.get(w, 0) + 1\n    return counts\n\ndef top_words(text, n=3):\n    pass\n`,
          hints: ["Get the pairs: <code>word_counts(text).items()</code>", "Sort with <code>key=lambda pair: (-pair[1], pair[0])</code>", "Slice the first n: <code>[:n]</code>"],
          solution: `import string\n\ndef words(text):\n    return [w for w in (p.strip(string.punctuation) for p in text.lower().split()) if w]\n\ndef word_counts(text):\n    counts = {}\n    for w in words(text):\n        counts[w] = counts.get(w, 0) + 1\n    return counts\n\ndef top_words(text, n=3):\n    pairs = word_counts(text).items()\n    return sorted(pairs, key=lambda pair: (-pair[1], pair[0]))[:n]`,
          explain: `<p>Sorting by <code>(-count, word)</code> puts higher counts first and, for equal counts, alphabetical order. Slicing then takes the top n. If there are fewer than n words, the slice just returns them all.</p>`,
          tests: `
assert top_words("b a b c a b", 2) == [("b", 3), ("a", 2)], "top_words('b a b c a b', 2) should be [('b', 3), ('a', 2)], got " + repr(top_words("b a b c a b", 2))
assert top_words("z y x", 3) == [("x", 1), ("y", 1), ("z", 1)], "Ties should be alphabetical."
assert top_words("one", 5) == [("one", 1)], "Asking for more words than exist should just return them all."
assert top_words("", 3) == [], "Empty text should give []."
assert len(top_words("a b c d e")) == 3, "n should default to 3."
`,
        },
        {
          id: "m13-l5-e3",
          title: "Step 3: the full summary",
          prompt: `<p>Write <code>summary(text)</code> returning a dict:</p><ul><li><code>"words"</code>: number of words</li><li><code>"unique"</code>: number of different words</li><li><code>"sentences"</code>: number of sentence endings, counting each run of <code>.</code>, <code>!</code> or <code>?</code> once (so <code>"Wow!!! Ok."</code> has 2)</li><li><code>"longest"</code>: the longest word (first one if tied), or <code>""</code> if none</li><li><code>"avg_len"</code>: average word length rounded to 1 dp, or 0.0</li></ul>`,
          starter: `import string\n\ndef words(text):\n    return [w for w in (p.strip(string.punctuation) for p in text.lower().split()) if w]\n\ndef summary(text):\n    pass\n`,
          hints: ["<code>ws = words(text)</code>; unique is <code>len(set(ws))</code>.", "Sentences: loop through characters, counting an ending mark only when the <i>previous</i> character wasn't one.", "Longest: <code>max(ws, key=len)</code> returns the first of equal lengths. Guard for an empty list."],
          solution: `import string\n\ndef words(text):\n    return [w for w in (p.strip(string.punctuation) for p in text.lower().split()) if w]\n\ndef summary(text):\n    ws = words(text)\n    sentences = 0\n    prev_end = False\n    for ch in text:\n        is_end = ch in ".!?"\n        if is_end and not prev_end:\n            sentences += 1\n        prev_end = is_end\n    return {\n        "words": len(ws),\n        "unique": len(set(ws)),\n        "sentences": sentences,\n        "longest": max(ws, key=len) if ws else "",\n        "avg_len": round(sum(len(w) for w in ws) / len(ws), 1) if ws else 0.0,\n    }`,
          explain: `<p>The sentence counter uses a <b>flag</b> (<code>prev_end</code>) to remember what the previous character was, a very common trick for detecting the start of a "run". Every other statistic is a one-liner because the words are already clean.</p>`,
          tests: `
s = summary("The cat sat. The dog ran!!! Did they play?")
assert s.get("words") == 9, "words should be 9, got " + repr(s.get("words"))
assert s.get("unique") == 8, "unique should be 8 ('the' appears twice), got " + repr(s.get("unique"))
assert s.get("sentences") == 3, "sentences should be 3 ('!!!' counts once), got " + repr(s.get("sentences"))
assert s.get("longest") == "they" or s.get("longest") == "play", "longest should be a 4-letter word"
assert s.get("longest") == "they", "longest should be the FIRST longest word, 'they', got " + repr(s.get("longest"))
assert s.get("avg_len") == 3.2, "avg_len should be 29/9 = 3.2, got " + repr(s.get("avg_len"))
assert summary("") == {"words": 0, "unique": 0, "sentences": 0, "longest": "", "avg_len": 0.0}, "Empty text should give zeros and an empty longest word."
assert summary("Wow!!! Ok.")["sentences"] == 2, "'Wow!!! Ok.' has 2 sentences."
`,
        },
      ],
      recap: ["Clean text first: lower-case, strip punctuation, drop empties.", "Count with <code>d[w] = d.get(w, 0) + 1</code> (or <code>Counter</code>).", "Sort by <code>(-count, word)</code> for \"most common, ties alphabetical\".", "A flag variable remembers what happened on the previous step."],
    },

    {
      id: "m13-l6",
      title: "Project: Password strength checker",
      minutes: 18,
      intro: "Score passwords, explain what's missing, and generate strong ones.",
      body: [
        { t: "text", html: `<p>Every sign-up form checks passwords. A good checker doesn't just say "weak"; it says <b>why</b> and how to fix it. That's the difference between a program and a <i>helpful</i> program.</p>` },
        { t: "steps", title: "The plan", items: [
          "<b>Rules:</b> at least 8 characters, a lowercase letter, an uppercase letter, a digit, a symbol.",
          "<code>check(password)</code>: returns the list of rules that failed, as friendly messages.",
          "<code>strength(password)</code>: turns it into a score and a label, with extra rules (common passwords, length bonus).",
          "<code>generate(length)</code>: makes a random password guaranteed to pass.",
        ]},
        { t: "code", code: `pw = "Sunny2024"\nprint(any(c.islower() for c in pw))\nprint(any(c.isupper() for c in pw))\nprint(any(c.isdigit() for c in pw))\nprint(any(not c.isalnum() for c in pw))   # a symbol?`, run: true },
        { t: "analogy", html: `It's like a bouncer with a checklist. Instead of just saying "you can't come in", a good bouncer says "you need ID and proper shoes". Specific feedback lets people fix the problem.` },
        { t: "text", html: `<p>Storing rules as <b>data</b> (a list of pairs: test + message) means adding a new rule later is one new line, not a new if-statement:</p>` },
        { t: "code", code: `RULES = [\n    (lambda p: len(p) >= 8, "Use at least 8 characters"),\n    (lambda p: any(c.isdigit() for c in p), "Add a number"),\n]\nfor test, message in RULES:\n    if not test("cat"):\n        print("-", message)`, run: true },
        { t: "warn", html: `Real systems never store passwords as plain text. They store a <b>hash</b> (a scrambled fingerprint) using special slow algorithms like bcrypt or argon2. For random passwords in real code, use the <code>secrets</code> module, not <code>random</code>.` },
        { t: "predict", code: `pw = "abc"\nscore = 0\nscore += len(pw) >= 8\nscore += any(c.isupper() for c in pw)\nscore += any(c.islower() for c in pw)\nprint(score)`, answer: "1", explain: "True counts as 1 and False as 0 when you add them. Only the lowercase check is True, so the score is 1." },
        { t: "quiz", q: "Which character makes <code>c.isalnum()</code> False?", options: ["'a'", "'Z'", "'7'", "'#'"], answer: 3, explain: "isalnum means 'is a letter or digit'. '#' is neither, so we can count it as a symbol." },
      ],
      simpler: `<p>We write a list of rules, like a recipe checklist: long enough? has a capital? has a number? has a symbol? For any password, we tick through the list and collect the ones it missed. More ticks = stronger password. Then, as a bonus, we write a function that makes passwords that tick every box.</p>`,
      exercises: [
        {
          id: "m13-l6-e1",
          title: "Step 1: what's missing?",
          prompt: `<p>Write <code>check(password)</code> returning a list of messages for each failed rule, in this order (empty list if all pass):</p><ol><li><code>"At least 8 characters"</code></li><li><code>"Add a lowercase letter"</code></li><li><code>"Add an uppercase letter"</code></li><li><code>"Add a number"</code></li><li><code>"Add a symbol"</code> (any character that isn't a letter or digit)</li></ol>`,
          starter: `def check(password):\n    problems = []\n    return problems\n`,
          hints: ["One if-statement per rule, in order, each appending its message when the rule fails.", "<code>if not any(c.islower() for c in password): problems.append(\"Add a lowercase letter\")</code>", "Symbol: <code>any(not c.isalnum() for c in password)</code>"],
          solution: `def check(password):\n    problems = []\n    if len(password) < 8:\n        problems.append("At least 8 characters")\n    if not any(c.islower() for c in password):\n        problems.append("Add a lowercase letter")\n    if not any(c.isupper() for c in password):\n        problems.append("Add an uppercase letter")\n    if not any(c.isdigit() for c in password):\n        problems.append("Add a number")\n    if not any(not c.isalnum() for c in password):\n        problems.append("Add a symbol")\n    return problems`,
          explain: `<p>Separate <code>if</code>s (not <code>elif</code>) because we want <b>every</b> failed rule, not just the first. The result is specific, fixable feedback.</p>`,
          tests: `
assert check("Str0ng!pass") == [], "'Str0ng!pass' passes every rule, so check should return [], got " + repr(check("Str0ng!pass"))
assert check("abc") == ["At least 8 characters", "Add an uppercase letter", "Add a number", "Add a symbol"], "check('abc') gave " + repr(check("abc"))
assert check("PASSWORD123!") == ["Add a lowercase letter"], "check('PASSWORD123!') should only need a lowercase letter, got " + repr(check("PASSWORD123!"))
assert check("") == ["At least 8 characters", "Add a lowercase letter", "Add an uppercase letter", "Add a number", "Add a symbol"], "An empty password fails every rule."
assert check("Abcdefg1 ") == [], "A space counts as a symbol."
`,
        },
        {
          id: "m13-l6-e2",
          title: "Step 2: score and label",
          prompt: `<p>Write <code>strength(password)</code> returning a tuple <code>(score, label)</code>:</p><ul><li>Start with <code>5 - len(check(password))</code> (one point per rule passed). <code>check</code> is in the starter.</li><li>+1 bonus if the length is 12 or more.</li><li>If the password (lower-cased) is in <code>COMMON</code>, the score is 0 no matter what.</li><li>Label: 0-2 → <code>"weak"</code>, 3-4 → <code>"okay"</code>, 5 → <code>"strong"</code>, 6 → <code>"very strong"</code>.</li></ul>`,
          starter: `COMMON = {"password", "password1!", "qwerty123", "letmein", "iloveyou", "admin123!"}\n\ndef check(password):\n    problems = []\n    if len(password) < 8: problems.append("At least 8 characters")\n    if not any(c.islower() for c in password): problems.append("Add a lowercase letter")\n    if not any(c.isupper() for c in password): problems.append("Add an uppercase letter")\n    if not any(c.isdigit() for c in password): problems.append("Add a number")\n    if not any(not c.isalnum() for c in password): problems.append("Add a symbol")\n    return problems\n\ndef strength(password):\n    pass\n`,
          hints: ["<code>score = 5 - len(check(password))</code>, then <code>if len(password) >= 12: score += 1</code>", "<code>if password.lower() in COMMON: score = 0</code>", "Label with an if/elif chain from the bottom: <code>if score <= 2: label = \"weak\"</code>..."],
          solution: `COMMON = {"password", "password1!", "qwerty123", "letmein", "iloveyou", "admin123!"}\n\ndef check(password):\n    problems = []\n    if len(password) < 8: problems.append("At least 8 characters")\n    if not any(c.islower() for c in password): problems.append("Add a lowercase letter")\n    if not any(c.isupper() for c in password): problems.append("Add an uppercase letter")\n    if not any(c.isdigit() for c in password): problems.append("Add a number")\n    if not any(not c.isalnum() for c in password): problems.append("Add a symbol")\n    return problems\n\ndef strength(password):\n    score = 5 - len(check(password))\n    if len(password) >= 12:\n        score += 1\n    if password.lower() in COMMON:\n        score = 0\n    if score <= 2:\n        label = "weak"\n    elif score <= 4:\n        label = "okay"\n    elif score == 5:\n        label = "strong"\n    else:\n        label = "very strong"\n    return score, label`,
          explain: `<p>Building on <code>check</code> keeps the rules in one place. The common-password check runs last so it overrides everything: <code>"Password1!"</code> ticks every box but is one of the first things attackers try.</p>`,
          tests: `
assert strength("abc") == (1, "weak"), "strength('abc') should be (1, 'weak'), got " + repr(strength("abc"))
assert strength("abcdefgh1") == (3, "okay"), "strength('abcdefgh1') should be (3, 'okay'), got " + repr(strength("abcdefgh1"))
assert strength("Abcdefg1!") == (5, "strong"), "strength('Abcdefg1!') should be (5, 'strong'), got " + repr(strength("Abcdefg1!"))
assert strength("Abcdefghij1!") == (6, "very strong"), "A 12+ character password passing all rules should be (6, 'very strong'), got " + repr(strength("Abcdefghij1!"))
assert strength("Password1!") == (0, "weak"), "A common password should score (0, 'weak') even if it passes the rules, got " + repr(strength("Password1!"))
assert strength("abcdefghijklmn") == (3, "okay"), "14 lowercase letters: 2 rules + 1 bonus = (3, 'okay'), got " + repr(strength("abcdefghijklmn"))
`,
        },
        {
          id: "m13-l6-e3",
          title: "Step 3: generate strong passwords",
          prompt: `<p>Write <code>generate(length=12)</code> that returns a random password of exactly <code>length</code> characters that <b>always</b> passes every rule in <code>check</code>. Raise <code>ValueError</code> if length is less than 8.</p><p>Approach: pick one character from each group (lowercase, uppercase, digit, symbol), fill the rest from all groups combined, then shuffle.</p>`,
          starter: `import random\nimport string\n\ndef check(password):\n    problems = []\n    if len(password) < 8: problems.append("At least 8 characters")\n    if not any(c.islower() for c in password): problems.append("Add a lowercase letter")\n    if not any(c.isupper() for c in password): problems.append("Add an uppercase letter")\n    if not any(c.isdigit() for c in password): problems.append("Add a number")\n    if not any(not c.isalnum() for c in password): problems.append("Add a symbol")\n    return problems\n\ndef generate(length=12):\n    pass\n`,
          hints: ["Groups: <code>string.ascii_lowercase</code>, <code>string.ascii_uppercase</code>, <code>string.digits</code>, <code>\"!@#$%&*?\"</code>.", "<code>chars = [random.choice(g) for g in groups]</code> guarantees one of each.", "Fill up: <code>chars += [random.choice(all_chars) for _ in range(length - 4)]</code>, then <code>random.shuffle(chars)</code> and <code>return \"\".join(chars)</code>."],
          solution: `import random\nimport string\n\ndef check(password):\n    problems = []\n    if len(password) < 8: problems.append("At least 8 characters")\n    if not any(c.islower() for c in password): problems.append("Add a lowercase letter")\n    if not any(c.isupper() for c in password): problems.append("Add an uppercase letter")\n    if not any(c.isdigit() for c in password): problems.append("Add a number")\n    if not any(not c.isalnum() for c in password): problems.append("Add a symbol")\n    return problems\n\ndef generate(length=12):\n    if length < 8:\n        raise ValueError("Length must be at least 8")\n    groups = [string.ascii_lowercase, string.ascii_uppercase, string.digits, "!@#$%&*?"]\n    all_chars = "".join(groups)\n    chars = [random.choice(g) for g in groups]\n    chars += [random.choice(all_chars) for _ in range(length - len(groups))]\n    random.shuffle(chars)\n    return "".join(chars)`,
          explain: `<p>Picking "one from each group" first <b>guarantees</b> the rules pass, instead of hoping randomness gets lucky. Shuffling stops the password from always starting with a lowercase letter. And the checker tests your generator with your own <code>check</code>: code testing code.</p>`,
          tests: `
seen = set()
for n in (8, 12, 20):
    for _ in range(200):
        p = generate(n)
        assert isinstance(p, str) and len(p) == n, "generate(" + str(n) + ") should return a string of length " + str(n) + ", got " + repr(p)
        assert check(p) == [], "generate(" + str(n) + ") made " + repr(p) + " which fails: " + repr(check(p))
        seen.add(p)
assert len(seen) > 500, "Your passwords don't look random enough."
assert len(generate()) == 12, "length should default to 12."
firsts = {generate(8)[0].islower() for _ in range(100)}
assert firsts == {True, False}, "Shuffle the characters so the password doesn't always start the same way."
try:
    generate(7)
except ValueError:
    pass
else:
    raise AssertionError("generate(7) should raise ValueError.")
`,
        },
      ],
      recap: ["Helpful programs explain <b>why</b>, not just yes/no.", "Use separate <code>if</code>s to collect every problem.", "Build features on top of earlier ones (strength uses check).", "Guarantee requirements by construction (one from each group), then shuffle."],
    },
  ],
});

// ── Enrichment: deeper explanations, real-life notes, common mistakes, line-by-line walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m13");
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

  const plan = `<h3>How real projects get built</h3><p>Nobody writes a whole app in one go, not even senior engineers. They split it into small pieces, build one piece, test it, and only then move on. Each step in this project adds one piece on top of code that already works, so if something breaks you know it's in the part you just added.</p>`;

  enrich("m13-l1", {
    early: [{ t: "text", html: plan + `<p>For a to-do list, first decide how to <b>store</b> the data. Each task needs a title and whether it's done, so a dictionary fits perfectly: <code>{"title": "Buy milk", "done": False}</code>. The whole list is a list of those dictionaries. Once the data shape is clear, every function becomes a small question about that list: add one, mark one done, show them all, remove the finished ones.</p><p>Notice one human detail: people count from 1, Python counts from 0. When Hari says "complete task 2", the code uses <code>tasks[2 - 1]</code>. Translating between how people think and how Python indexes is something you'll do in every real app.</p>` }],
    late: [
      { t: "fun", html: `Todoist, Microsoft To Do and Apple Reminders all start from exactly this shape: a list of task records with a title and a done flag. Everything else (due dates, reminders, colours) is just more keys in the dictionary.` },
      { t: "mistake", html: `<p>Removing items from a list while looping over it:</p><pre>for t in tasks:\n    if t["done"]:\n        tasks.remove(t)</pre><p>When an item is removed, everything shifts left and the loop skips the next item, so two finished tasks in a row leave one behind. Build a new list instead: <code>tasks[:] = [t for t in tasks if not t["done"]]</code>.</p>` },
    ],
  });
  walk("m13-l1-e1", `<p><b>Line by line:</b> <code>add_task</code> strips spaces and refuses an empty title by returning False. Otherwise it appends a new dictionary with <code>"done": False</code> and returns True. <code>complete_task</code> checks the number is between 1 and the list length, then marks <code>tasks[number - 1]</code> as done; out-of-range numbers return False instead of crashing.</p>`);
  walk("m13-l1-e2", `<p><b>Line by line:</b> an empty list gets a friendly "Nothing to do!". Otherwise <code>enumerate(tasks, start=1)</code> numbers each task from 1. The one-line if picks "x" for done tasks and a space otherwise. Each formatted line is collected, and <code>"\\n".join(lines)</code> joins them into one multi-line string.</p>`);
  walk("m13-l1-e3", `<p><b>Line by line:</b> <code>clear_done</code> remembers the size, then replaces the list's contents (<code>tasks[:] =</code> changes the original list, not a copy) with only unfinished tasks, and returns how many were removed. <code>progress</code> counts done tasks, calculates a rounded percentage (avoiding division by zero for an empty list), and formats the summary.</p>`);

  enrich("m13-l2", {
    early: [{ t: "text", html: plan + `<p>A grade book stores each student's marks in a dictionary: <code>{"Asha": [82, 90, 75], "Ben": [60, 58]}</code>. Names are keys, lists of marks are values. From that one structure we can answer everything a teacher asks: each student's average, a letter grade, who's top, how many passed.</p><p>The key design idea here is <b>reuse</b>. Write <code>average</code> once, test it, and then every later function calls it instead of redoing the maths. Walk through Asha: (82 + 90 + 75) / 3 = 82.3, so the letter function checks 82.3 ≥ 90 (no), ≥ 80 (yes) and returns "B". Because the elif chain checks from the top down, the first true condition wins, which is why the order of the checks matters.</p>` }],
    late: [
      { t: "fun", html: `School systems like Google Classroom and university portals calculate averages, letter grades and class statistics exactly like this, just with databases instead of dictionaries.` },
      { t: "mistake", html: `<p>Checking grade bands from the bottom up:</p><pre>if avg &gt;= 60: return "D"\nif avg &gt;= 90: return "A"</pre><p>A 95 is also ≥ 60, so everyone above 60 gets a D! Always check the highest band first and work downwards.</p>` },
    ],
    simpler: `<p>Think of a teacher's notebook: one page per student with their marks. To get a report, the teacher averages each page, writes a letter on top, then sorts the pages from best to worst. Our functions do exactly those steps, one at a time.</p>`,
  });
  walk("m13-l2-e1", `<p><b>Line by line:</b> <code>average</code> returns 0.0 for an empty list (so we never divide by zero), otherwise the sum divided by the count, rounded to 1 decimal. <code>letter</code> checks the bands from highest to lowest; the first matching <code>if</code> returns, and anything below 60 falls through to "F".</p>`);
  walk("m13-l2-e2", `<p><b>Line by line:</b> <code>sorted(grades, key=...)</code> sorts the student names by their average, and <code>reverse=True</code> puts the best first. For each name we compute the average once, then build a line like "Asha: 82.3 (B)" using the <code>letter</code> function from step 1.</p>`);
  walk("m13-l2-e3", `<p><b>Line by line:</b> an empty grade book returns safe default values. Otherwise a dictionary comprehension computes every student's average. <code>max(avgs, key=avgs.get)</code> finds the name with the highest average. The class average, the number of averages at or above the pass mark, and the spread (highest minus lowest) are all calculated from the list of averages.</p>`);

  enrich("m13-l3", {
    early: [{ t: "text", html: plan + `<p>A bank account is the perfect class: it has data (owner, balance, history) and rules (no negative deposits, no overdrafts). The rules live inside the methods, so nobody can break them by accident.</p><p>We also create our own error type: <code>class InsufficientFunds(Exception): pass</code>. That one line makes a brand-new kind of error that can be raised and caught like any built-in one. Code that uses the account can then write <code>except InsufficientFunds:</code> and show "Not enough money", while other bugs still show up as normal errors.</p><p>Walk through a transfer of 30 from Asha to Ben: <code>asha.withdraw(30)</code> runs first. If Asha only has 20, it raises before Ben gets anything, so money is never created out of thin air. Only if the withdrawal succeeds does <code>ben.deposit(30)</code> run.</p>` }],
    late: [
      { t: "fun", html: `Real banks call this "atomic" transfers: either both sides happen or neither does. Payment companies like Stripe spend huge effort making sure a crash halfway through can never take money from one account without adding it to the other.` },
      { t: "mistake", html: `<p>Changing the balance <i>before</i> checking the rules:</p><pre>def withdraw(self, amount):\n    self.balance -= amount\n    if self.balance &lt; 0:\n        raise InsufficientFunds()</pre><p>The error is raised, but the money has already gone and the balance stays negative. Check first, then change the data.</p>` },
    ],
  });
  walk("m13-l3-e1", `<p><b>Line by line:</b> <code>InsufficientFunds</code> is our custom error. <code>deposit</code> rejects amounts of 0 or less, then adds to the balance. <code>withdraw</code> checks two rules in order (positive amount, enough money) and raises the right error for each, and only then subtracts.</p>`);
  walk("m13-l3-e2", `<p><b>Line by line:</b> <code>__init__</code> now also starts an empty <code>history</code> list. After each successful deposit or withdrawal, a tuple like ("deposit", 50) is appended, so failed attempts never appear in the history. <code>transfer</code> simply reuses withdraw and deposit; because withdraw raises on failure, the deposit line is never reached if there isn't enough money.</p>`);
  walk("m13-l3-e3", `<p><b>Line by line:</b> <code>statement</code> starts with the owner's name. For each history entry it picks "+" for deposits and "-" for withdrawals and formats the amount with 2 decimals (<code>:.2f</code>). It ends with the balance, and <code>"\\n".join</code> turns the list of lines into one printable statement.</p>`);

  enrich("m13-l4", {
    early: [{ t: "text", html: plan + `<p>The board is a list of 3 rows, each a list of 3 cells: <code>"X"</code>, <code>"O"</code> or <code>" "</code>. To read one cell you use two indexes, <code>board[row][col]</code>. The top-right corner is <code>board[0][2]</code>.</p><p>The clever step is to stop thinking about "rows, columns and diagonals" separately. There are exactly <b>8 winning lines</b>: 3 rows, 3 columns, 2 diagonals. If one function collects all 8 as lists, then checking for a winner becomes simple: does any line contain three of the same mark (and not blanks)?</p><p>Walk through the diagonals. The main diagonal is where row equals column: (0,0), (1,1), (2,2). The other diagonal has row + column = 2: (0,2), (1,1), (2,0), which is why the code uses <code>board[i][2 - i]</code>.</p>` }],
    late: [
      { t: "fun", html: `Chess apps like Lichess check for checkmate with the same idea: collect every possible line of attack, then test each one. Turning a fiddly problem into "make a list of all cases, then loop over it" is a trick game programmers use all the time.` },
      { t: "mistake", html: `<p>Counting blanks as a win. <code>line.count(line[0]) == 3</code> is also true for an empty row <code>[" ", " ", " "]</code>! That's why the real check also requires <code>line[0] != " "</code>.</p>` },
    ],
    simpler: `<p>Picture the board as a little 3×3 noughts and crosses grid drawn on paper. Instead of staring at the whole grid, you trace the 8 lines with your finger one at a time, asking "are these three the same?". The code does exactly that.</p>`,
  });
  walk("m13-l4-e1", `<p><b>Line by line:</b> first copy each of the 3 rows as a line. Then for each column <code>c</code>, collect <code>board[r][c]</code> from every row. The main diagonal takes <code>board[i][i]</code>, and the other diagonal <code>board[i][2 - i]</code>. That's 3 + 3 + 2 = 8 lines in total.</p>`);
  walk("m13-l4-e2", `<p><b>Line by line:</b> <code>winner</code> loops over the 8 lines from <code>all_lines</code>. A line wins if its first cell isn't blank and that mark appears 3 times. The first winning line returns its mark; if none wins, the function returns None.</p>`);
  walk("m13-l4-e3", `<p><b>Line by line:</b> <code>status</code> checks for a winner first. If there's none, it flattens the board into one list of 9 cells; no blanks means a draw. Otherwise X moves first, so equal counts mean it's X's turn. <code>play</code> only places the mark if the row and column are on the board and the cell is empty, returning True or False.</p>`);

  enrich("m13-l5", {
    early: [{ t: "text", html: plan + `<p>Text analysis has one golden rule: <b>clean the data first</b>. To a computer, "Hello", "hello" and "hello!" are three different words. So step 1 lowercases everything, splits on spaces, and strips punctuation from the ends of each piece with <code>piece.strip(string.punctuation)</code>. Only then do the counts mean anything.</p><p>Walk through "Hi! hi, there.": lowercase gives "hi! hi, there.", splitting gives ["hi!", "hi,", "there."], and stripping punctuation gives ["hi", "hi", "there"]. Now counting with a dictionary gives {"hi": 2, "there": 1}, the familiar frequency-map pattern.</p><p>For the top words, sort the (word, count) pairs by count, biggest first, and break ties alphabetically so the result is always the same.</p>` }],
    late: [
      { t: "fun", html: `Twitter/X trending topics, Google search suggestions and tools that check essays for overused words all start with this exact pipeline: clean the text, split into words, count, and sort.` },
      { t: "mistake", html: `<p>Splitting with <code>split(" ")</code> instead of <code>split()</code>. With two spaces in a row, <code>"a  b".split(" ")</code> gives ["a", "", "b"], with an empty "word" in the middle. Plain <code>split()</code> splits on any amount of whitespace and never produces empty pieces.</p>` },
    ],
  });
  walk("m13-l5-e1", `<p><b>Line by line:</b> <code>words</code> lowercases and splits the text, strips punctuation from each piece, and keeps only non-empty results (a lone "!" becomes empty and is skipped). <code>word_counts</code> reuses <code>words</code> and builds a frequency dictionary with the <code>counts.get(w, 0) + 1</code> pattern.</p>`);
  walk("m13-l5-e2", `<p><b>Line by line:</b> <code>word_counts(text).items()</code> gives (word, count) pairs. The sort key <code>(-pair[1], pair[0])</code> sorts by count from high to low, then alphabetically for ties. Slicing <code>[:n]</code> keeps just the top n.</p>`);
  walk("m13-l5-e3", `<p><b>Line by line:</b> the words are cleaned once and reused. Sentences are counted by walking every character and counting the <i>start</i> of each run of ".!?", so "Wow!!!" counts as one sentence. The dictionary then reports total words, unique words (via a set), sentences, the longest word, and the average word length, with safe values for empty text.</p>`);

  enrich("m13-l6", {
    early: [{ t: "text", html: plan + `<p>A password checker turns security advice into rules a computer can test: at least 8 characters, a lowercase letter, an uppercase letter, a digit and a symbol. Each rule is one line using <code>any(...)</code>: <code>any(c.isdigit() for c in password)</code> means "is at least one character a digit?".</p><p>Returning a <b>list of problems</b> instead of just True/False is a nice design choice: the app can show the user exactly what to fix. Walk through "hello123": length 8 is fine, it has lowercase and digits, but no uppercase and no symbol, so the list is ["Add an uppercase letter", "Add a symbol"].</p><p>For generating passwords, the trick is to <b>guarantee</b> one character from each group first, fill the rest randomly, then shuffle so the guaranteed ones aren't always at the start.</p>` }],
    late: [
      { t: "fun", html: `Password managers like 1Password and Bitwarden generate passwords exactly this way, and sites show a strength meter while you type. Real systems also check against lists of millions of leaked passwords, like our small COMMON set.` },
      { t: "mistake", html: `<p>Using the <code>random</code> module for real security. It's fine for games and learning, but its numbers can be predicted. For real passwords, Python provides the <code>secrets</code> module: <code>secrets.choice(chars)</code> is designed to be unpredictable.</p>` },
    ],
    simpler: `<p>Think of a nightclub with five rules for getting in. The checker is the bouncer going down the list: "long enough? lowercase? uppercase? number? symbol?". Anything that fails goes on a list, so you know exactly what to fix before trying again.</p>`,
  });
  walk("m13-l6-e1", `<p><b>Line by line:</b> start with an empty <code>problems</code> list. Each <code>if</code> tests one rule: the length, then <code>any(...)</code> for lowercase, uppercase, digits, and a symbol (a character that is <i>not</i> a letter or digit). Every rule that fails adds its message, and the full list is returned (empty means perfect).</p>`);
  walk("m13-l6-e2", `<p><b>Line by line:</b> start from 5 points minus one per problem found by <code>check</code>. Long passwords (12+) earn a bonus point. A password on the COMMON list drops to 0 whatever it contains. Finally the score is turned into a label: up to 2 is weak, 3–4 okay, 5 strong, 6 very strong.</p>`);
  walk("m13-l6-e3", `<p><b>Line by line:</b> lengths under 8 are refused with a ValueError. <code>groups</code> lists the four kinds of characters. One <code>random.choice</code> from each group guarantees every rule passes, the rest of the length is filled from all characters, <code>random.shuffle</code> mixes the order, and <code>"".join</code> turns the list back into text.</p>`);
})();
