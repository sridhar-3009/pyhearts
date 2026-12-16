COURSE.add({
  id: "m10",
  title: "Errors, Files & Modules",
  tagline: "Write programs that handle problems gracefully, save data, and use Python's huge toolbox.",
  lessons: [
    {
      id: "m10-l1",
      title: "Handling errors with try and except",
      minutes: 14,
      intro: "Instead of crashing, your program can catch an error and deal with it calmly.",
      body: [
        { t: "text", html: `<p>So far, any error stops your program dead. But some errors are <i>expected</i>: a user types "abc" when you asked for a number, or a file doesn't exist. Good programs <b>handle</b> these situations instead of crashing.</p>` },
        { t: "code", code: `age = int("twenty")
print("This never runs")`, run: true, error: true },
        { t: "text", html: `<p>Wrap risky code in <code>try</code>, and say what to do if it fails with <code>except</code>:</p>` },
        { t: "code", code: `try:
    age = int("twenty")
    print("Age is", age)
except ValueError:
    print("That wasn't a number!")

print("The program carries on happily.")`, run: true },
        { t: "steps", title: "How try / except works", items: [
          "Python runs the lines in <code>try</code>, one by one.",
          "If no error happens, the <code>except</code> part is skipped completely.",
          "If an error happens, Python <b>jumps immediately</b> to the matching <code>except</code>. The rest of the try block is skipped.",
          "After the except block, the program continues normally.",
        ]},
        { t: "analogy", html: `It's like a trapeze artist with a safety net. They <i>try</i> the jump. Usually it works and the net does nothing. But if they slip, the net (<code>except</code>) catches them, and the show goes on instead of ending in disaster.` },
        { t: "text", html: `<h3>Catching specific errors</h3><p>You can have several <code>except</code> blocks for different error types, and get the error message with <code>as</code>:</p>` },
        { t: "code", code: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "can't divide by zero"
    except TypeError as e:
        return "bad types: " + str(e)

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide(10, "x"))`, run: true },
        { t: "warn", html: `Avoid a bare <code>except:</code> with no error type. It catches <i>everything</i>, including typos in your own code, which hides real bugs. Always name the error you expect, like <code>except ValueError:</code>.` },
        { t: "text", html: `<h3>else and finally</h3><p><code>else</code> runs only if <b>no</b> error happened. <code>finally</code> runs <b>no matter what</b>, which is perfect for clean-up jobs.</p>` },
        { t: "code", code: `def convert(text):
    try:
        n = int(text)
    except ValueError:
        print(text, "-> not a number")
    else:
        print(text, "-> converted to", n)
    finally:
        print("  (finished checking", text + ")")

convert("42")
convert("hi")`, run: true },
        { t: "table", head: ["Block", "When does it run?"], rows: [
          ["try", "Always starts; stops early if an error happens"],
          ["except", "Only if a matching error happened in try"],
          ["else", "Only if NO error happened in try"],
          ["finally", "Always, at the very end, error or not"],
        ]},
        { t: "predict", code: `try:
    print("A")
    x = [1, 2, 3][5]
    print("B")
except IndexError:
    print("C")
else:
    print("D")
finally:
    print("E")`, answer: "A\nC\nE", explain: "A prints. Position 5 doesn't exist, so IndexError jumps straight to except (B is skipped) and prints C. else is skipped because there was an error. finally always runs: E." },
        { t: "quiz", q: "When does the <code>else</code> block of a try statement run?", options: ["When an error happens", "Always", "Only when no error happened in try", "Never"], answer: 2, explain: "else is the \"everything went fine\" block. It's a good place for code that should only run when try succeeded." },
      ],
      simpler: `<p><code>try</code> means "have a go at this". <code>except</code> means "if it goes wrong in this particular way, do this instead". It's like saying: "Try to call Mum. If she doesn't pick up, send a text instead." The plan has a backup, so nothing falls apart.</p>`,
      exercises: [
        {
          id: "m10-l1-e1",
          title: "Safe number conversion",
          prompt: `<p>Write <code>to_number(text)</code> that returns <code>int(text)</code>, but if that raises a <code>ValueError</code>, returns <code>None</code> instead of crashing.</p><ul><li><code>to_number("42")</code> returns <code>42</code></li><li><code>to_number("hello")</code> returns <code>None</code></li></ul>`,
          starter: `def to_number(text):\n    return int(text)\n`,
          hints: ["Put <code>return int(text)</code> inside a <code>try:</code> block.", "Add <code>except ValueError:</code> with <code>return None</code> underneath."],
          solution: `def to_number(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None`,
          explain: `<p>If <code>int(text)</code> works, its value is returned straight away. If it raises ValueError, Python jumps to the except block, which returns None. The caller can then check <code>if result is None</code>.</p>`,
          tests: `
for t, want in [("42", 42), ("-7", -7), ("  12 ", 12), ("hello", None), ("", None), ("3.5", None)]:
    try:
        got = to_number(t)
    except ValueError:
        raise AssertionError("to_number(" + repr(t) + ") crashed with ValueError. Catch it with try/except.")
    assert got == want, "to_number(" + repr(t) + ") should return " + repr(want) + " but returned " + repr(got)
assert "except:" not in _src.replace(" ", ""), "Name the error type: except ValueError:"
`,
        },
        {
          id: "m10-l1-e2",
          title: "Robust average",
          prompt: `<p>Write <code>average_of(items)</code>. <code>items</code> is a list of strings that <i>should</i> be numbers. Convert each with <code>float()</code>, <b>skipping</b> any that aren't numbers. Return the average of the valid ones, rounded to 2 places. If there are no valid numbers, return <code>0</code>.</p><p><code>average_of(["10", "abc", "20", "x"])</code> returns <code>15.0</code>.</p>`,
          starter: `def average_of(items):\n    pass\n`,
          hints: ["Make an empty list <code>good = []</code>, then loop over items.", "Inside the loop: <code>try: good.append(float(x))</code> and <code>except ValueError: pass</code> (pass means \"do nothing\").", "After the loop, if <code>good</code> is empty return 0, otherwise <code>round(sum(good) / len(good), 2)</code>."],
          solution: `def average_of(items):\n    good = []\n    for x in items:\n        try:\n            good.append(float(x))\n        except ValueError:\n            pass\n    if not good:\n        return 0\n    return round(sum(good) / len(good), 2)`,
          explain: `<p>The try/except is <i>inside</i> the loop, so one bad item is skipped without stopping the loop. Checking for an empty list at the end avoids a ZeroDivisionError. Two different problems, both handled.</p>`,
          tests: `
for items, want in [(["10", "abc", "20", "x"], 15.0), (["1", "2", "4"], 2.33), (["nope"], 0), ([], 0), (["-5", "5", "?"], 0.0), (["2.5", "3.5"], 3.0)]:
    got = average_of(list(items))
    assert got == want, "average_of(" + str(items) + ") should return " + repr(want) + " but returned " + repr(got)
`,
        },
        {
          id: "m10-l1-e3",
          title: "Ask until it's right",
          prompt: `<p>Write a program that keeps asking <code>input("Enter a number: ")</code> until the user types a valid whole number. Each time they type something invalid, print <code>Not a number, try again.</code>. When it's valid, print <code>Double is</code> and twice the number.</p><p>With inputs <code>abc</code>, <code>4x</code>, <code>21</code> the output ends with <code>Double is 42</code>.</p>`,
          starter: `while True:\n    text = input("Enter a number: ")\n`,
          inputs: ["abc", "4x", "21"],
          hints: ["Inside the loop, try <code>n = int(text)</code>.", "On success, <code>break</code> out of the loop. Put the break in the try block after the int() line, or in an else block.", "In <code>except ValueError:</code> print the try-again message. After the loop, print the double."],
          solution: `while True:\n    text = input("Enter a number: ")\n    try:\n        n = int(text)\n        break\n    except ValueError:\n        print("Not a number, try again.")\nprint("Double is", n * 2)`,
          explain: `<p><code>while True</code> loops forever, until <code>break</code>. The break only runs if <code>int(text)</code> succeeded, because an error would jump past it into the except block. This "keep asking until valid" loop is used in real programs all the time.</p>`,
          tests: `
out = _run_with(["abc", "4x", "21"])
assert out.count("Not a number, try again.") == 2, "With inputs abc, 4x, 21 you should print 'Not a number, try again.' twice. Your output:\\n" + out
assert out.strip().endswith("Double is 42"), "The last line should be 'Double is 42'. Your output:\\n" + out
out = _run_with(["5"])
assert "Not a number" not in out and out.strip().endswith("Double is 10"), "With input 5 straight away, it should just print 'Double is 10'. Your output:\\n" + out
out = _run_with(["", "-3"])
assert out.strip().endswith("Double is -6"), "With inputs '' then -3, expected 'Double is -6'. Your output:\\n" + out
`,
        },
      ],
      recap: ["<code>try</code> runs risky code; <code>except SomeError</code> handles that error.", "<code>else</code> runs if there was no error; <code>finally</code> always runs.", "Catch specific errors, never use a bare <code>except:</code>."],
    },

    {
      id: "m10-l2",
      title: "Raising errors and validating input",
      minutes: 12,
      intro: "Your own functions can raise errors too, to refuse bad data loudly and clearly.",
      body: [
        { t: "text", html: `<p>Sometimes <i>your</i> function receives something that makes no sense: a negative age, an empty name, a withdrawal bigger than the balance. Instead of returning a nonsense answer, you can <b>raise</b> an error yourself:</p>` },
        { t: "code", code: `def set_age(age):
    if age < 0:
        raise ValueError("age can't be negative")
    return age

print(set_age(25))
print(set_age(-3))`, run: true, error: true },
        { t: "text", html: `<p><code>raise</code> creates an error and throws it, exactly like Python does with its own errors. Whoever called the function can catch it with try/except:</p>` },
        { t: "code", code: `def set_age(age):
    if age < 0:
        raise ValueError("age can't be negative")
    return age

for a in [25, -3, 40]:
    try:
        print("Saved age", set_age(a))
    except ValueError as e:
        print("Rejected:", e)`, run: true },
        { t: "analogy", html: `A bank cashier who is asked to withdraw £500 from an account with £20 doesn't hand over a random amount and hope for the best. They stop and say clearly: "Insufficient funds." Raising an error is your function saying "I refuse, and here's exactly why."` },
        { t: "table", head: ["Error to raise", "When to use it"], rows: [
          ["ValueError", "Right type, wrong value (negative age, empty name)"],
          ["TypeError", "Wrong type entirely (a list where a number was expected)"],
          ["KeyError / IndexError", "Something wasn't found (usually Python raises these for you)"],
        ]},
        { t: "tip", html: `"Fail loudly, fail early." A clear error at the moment bad data arrives is much easier to fix than a mysterious wrong answer that shows up much later.` },
        { t: "text", html: `<p>You can check types with <code>isinstance(value, type)</code>:</p>` },
        { t: "code", code: `def area(side):
    if not isinstance(side, (int, float)):
        raise TypeError("side must be a number")
    if side <= 0:
        raise ValueError("side must be positive")
    return side * side

print(area(3))
try:
    area("big")
except TypeError as e:
    print("Problem:", e)`, run: true },
        { t: "predict", code: `def check(n):
    if n > 10:
        raise ValueError("too big")
    return n * 2

total = 0
for n in [3, 20, 5]:
    try:
        total += check(n)
    except ValueError:
        total += 100
print(total)`, answer: "116", explain: "check(3) returns 6. check(20) raises ValueError, so 100 is added instead. check(5) returns 10. Total: 6 + 100 + 10 = 116." },
        { t: "quiz", q: "A function <code>withdraw(balance, amount)</code> gets an amount larger than the balance. What's the best behaviour?", options: ["Return a negative balance", "Print a warning and carry on", "raise ValueError with a clear message", "Return 0"], answer: 2, explain: "Raising makes the problem impossible to ignore, and the caller decides how to handle it. Printing a warning lets wrong data quietly flow through the program." },
      ],
      simpler: `<p><code>raise</code> is your function putting its hand up and saying "Stop! This input is wrong." The program halts right there, unless someone has a <code>try/except</code> ready to catch it. Use it whenever continuing would only give a wrong answer.</p>`,
      exercises: [
        {
          id: "m10-l2-e1",
          title: "Safe withdrawal",
          prompt: `<p>Write <code>withdraw(balance, amount)</code> that returns the new balance. But:</p><ul><li>if amount is 0 or negative, <code>raise ValueError("amount must be positive")</code></li><li>if amount is more than balance, <code>raise ValueError("insufficient funds")</code></li></ul><p><code>withdraw(100, 30)</code> returns <code>70</code>.</p>`,
          starter: `def withdraw(balance, amount):\n    return balance - amount\n`,
          hints: ["Check the bad cases first with if statements, before doing the subtraction.", "<code>if amount <= 0: raise ValueError(\"amount must be positive\")</code>", "Then <code>if amount > balance:</code> raise the other message."],
          solution: `def withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError("amount must be positive")\n    if amount > balance:\n        raise ValueError("insufficient funds")\n    return balance - amount`,
          explain: `<p>Validation goes at the top of the function ("guard clauses"). Only data that passes every check reaches the real work at the bottom.</p>`,
          tests: `
assert withdraw(100, 30) == 70, "withdraw(100, 30) should return 70"
assert withdraw(50, 50) == 0, "withdraw(50, 50) should return 0 (withdrawing everything is allowed)"
for b, a, msg in [(100, 0, "amount must be positive"), (100, -5, "amount must be positive"), (20, 500, "insufficient funds")]:
    try:
        r = withdraw(b, a)
    except ValueError as e:
        assert str(e) == msg, "withdraw(" + str(b) + ", " + str(a) + ") should raise ValueError(" + repr(msg) + ") but the message was " + repr(str(e))
    else:
        raise AssertionError("withdraw(" + str(b) + ", " + str(a) + ") should raise ValueError, but it returned " + repr(r))
`,
        },
        {
          id: "m10-l2-e2",
          title: "Validate a username",
          prompt: `<p>Write <code>validate_username(name)</code>. It returns the name in lowercase if valid, otherwise raises an error:</p><ul><li>not a string: <code>TypeError</code></li><li>shorter than 3 or longer than 15 characters: <code>ValueError</code></li><li>contains anything other than letters, digits or underscores: <code>ValueError</code></li></ul><p><code>validate_username("Ana_99")</code> returns <code>"ana_99"</code>.</p>`,
          starter: `def validate_username(name):\n    pass\n`,
          hints: ["Check the type first: <code>if not isinstance(name, str): raise TypeError(...)</code>", "Length: <code>if not 3 <= len(name) <= 15:</code>", "Loop over the characters: if <code>not (c.isalnum() or c == \"_\")</code>, raise ValueError."],
          solution: `def validate_username(name):\n    if not isinstance(name, str):\n        raise TypeError("username must be text")\n    if not 3 <= len(name) <= 15:\n        raise ValueError("username must be 3-15 characters")\n    for c in name:\n        if not (c.isalnum() or c == "_"):\n            raise ValueError("only letters, digits and _ allowed")\n    return name.lower()`,
          explain: `<p>Type first (otherwise <code>len()</code> could crash on a number), then length, then each character. Each check raises its own clear error, so the caller knows exactly what was wrong.</p>`,
          tests: `
for n, want in [("Ana_99", "ana_99"), ("bob", "bob"), ("A" * 15, "a" * 15), ("x_1", "x_1")]:
    got = validate_username(n)
    assert got == want, "validate_username(" + repr(n) + ") should return " + repr(want) + " but returned " + repr(got)
for bad, err in [(123, TypeError), (None, TypeError), ("ab", ValueError), ("a" * 16, ValueError), ("bad name", ValueError), ("hi!", ValueError), ("", ValueError)]:
    try:
        r = validate_username(bad)
    except err:
        pass
    except Exception as e:
        raise AssertionError("validate_username(" + repr(bad) + ") should raise " + err.__name__ + " but raised " + type(e).__name__)
    else:
        raise AssertionError("validate_username(" + repr(bad) + ") should raise " + err.__name__ + " but returned " + repr(r))
`,
        },
      ],
      recap: ["<code>raise ValueError(\"message\")</code> stops the function with a clear error.", "Validate inputs at the top of a function with guard clauses.", "<code>isinstance(x, str)</code> checks a value's type."],
    },

    {
      id: "m10-l3",
      title: "Reading and writing files",
      minutes: 15,
      intro: "Make your data survive after the program ends: save it to a file and load it back.",
      body: [
        { t: "text", html: `<p>Variables disappear when a program finishes. To keep data (a high score, a to-do list, a diary), you save it in a <b>file</b>.</p>
<p>On this site, Python runs in your browser with its own little pretend disk, so you can create and read files freely. They're cleared when you refresh the page. On a real computer, the files would appear in the folder you run your program from.</p>` },
        { t: "code", code: `with open("diary.txt", "w") as f:
    f.write("Dear diary,\\n")
    f.write("Today I learned about files!\\n")

with open("diary.txt", "r") as f:
    content = f.read()

print(content)`, run: true },
        { t: "steps", title: "Breaking it down", items: [
          "<code>open(\"diary.txt\", \"w\")</code> opens the file for <b>w</b>riting. If it doesn't exist, it's created. If it does, it's <b>emptied first</b>!",
          "<code>with ... as f:</code> gives the open file the name <code>f</code>, and automatically closes it when the indented block ends, even if there's an error.",
          "<code>f.write(text)</code> writes text. It does <b>not</b> add a new line for you, so add <code>\\n</code> yourself.",
          "<code>open(..., \"r\")</code> opens for <b>r</b>eading, and <code>f.read()</code> gives the whole file as one string.",
        ]},
        { t: "table", head: ["Mode", "Meaning", "If the file exists"], rows: [
          ["\"r\"", "read (the default)", "reads it; error if it doesn't exist"],
          ["\"w\"", "write", "wipes it and starts fresh"],
          ["\"a\"", "append", "adds to the end, keeping what's there"],
        ]},
        { t: "warn", html: `Mode <code>"w"</code> erases the file's contents the moment it opens. If you want to <i>add</i> to a file, use <code>"a"</code> for append.` },
        { t: "analogy", html: `A file is like a notebook in a drawer. <code>open</code> takes it out, <code>"r"</code> means you'll only read it, <code>"w"</code> means you rip out all the pages and start writing on a fresh one, and <code>"a"</code> means you turn to the end and keep writing. <code>with</code> makes sure the notebook always goes back in the drawer.` },
        { t: "text", html: `<h3>Reading line by line</h3><p>Looping over a file gives you one line at a time. Each line still ends with <code>\\n</code>, so use <code>.strip()</code> to remove it:</p>` },
        { t: "code", code: `with open("shopping.txt", "w") as f:
    for item in ["milk", "eggs", "bread"]:
        f.write(item + "\\n")

with open("shopping.txt", "a") as f:
    f.write("chocolate\\n")

with open("shopping.txt") as f:
    for line in f:
        print("-", line.strip())`, run: true },
        { t: "text", html: `<p>Reading a file that doesn't exist raises <code>FileNotFoundError</code>, which you can handle with try/except:</p>` },
        { t: "code", code: `try:
    with open("no_such_file.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("No saved file yet, starting fresh.")`, run: true },
        { t: "tip", html: `<code>f.read().splitlines()</code> gives you a list of lines with the <code>\\n</code> already removed. Very handy.` },
        { t: "predict", code: `with open("nums.txt", "w") as f:
    f.write("5\\n")
    f.write("10\\n")
with open("nums.txt", "w") as f:
    f.write("3\\n")
with open("nums.txt") as f:
    total = 0
    for line in f:
        total += int(line)
print(total)`, answer: "3", explain: "The second open with \"w\" wiped the file, so it only contains 3. (int() ignores the trailing newline.) If the second one had used \"a\", the total would have been 18." },
        { t: "quiz", q: "Why do we use <code>with open(...) as f:</code>?", options: ["It's the only way to open files", "It closes the file automatically when the block ends", "It makes reading faster", "It creates a backup"], answer: 1, explain: "with guarantees the file is closed properly, even if an error happens inside the block. Unclosed files can lose data." },
      ],
      simpler: `<p>Saving: <code>with open("name.txt", "w") as f: f.write("hello\\n")</code>.<br>Loading: <code>with open("name.txt") as f: text = f.read()</code>.</p>
<p>"w" = start a fresh page, "a" = add to the end, "r" = just read. That's 90% of everything you'll ever do with files.</p>`,
      exercises: [
        {
          id: "m10-l3-e1",
          title: "Save and load a list",
          prompt: `<p>Write two functions:</p><ul><li><code>save_list(filename, items)</code> writes each item on its own line.</li><li><code>load_list(filename)</code> reads the file and returns the lines as a list of strings, without the <code>\\n</code>.</li></ul><p>After <code>save_list("pets.txt", ["cat", "dog"])</code>, <code>load_list("pets.txt")</code> returns <code>["cat", "dog"]</code>.</p>`,
          starter: `def save_list(filename, items):\n    pass\n\ndef load_list(filename):\n    pass\n`,
          hints: ["In save_list: <code>with open(filename, \"w\") as f:</code> then loop and <code>f.write(item + \"\\n\")</code>.", "In load_list: <code>with open(filename) as f:</code> then <code>return f.read().splitlines()</code>."],
          solution: `def save_list(filename, items):\n    with open(filename, "w") as f:\n        for item in items:\n            f.write(item + "\\n")\n\ndef load_list(filename):\n    with open(filename) as f:\n        return f.read().splitlines()`,
          explain: `<p>Writing one item per line, then splitting on lines when reading, means the data comes back exactly as it went in. Saving and loading are mirror images of each other.</p>`,
          tests: `
import os
try:
    for name, items in [("_t_pets.txt", ["cat", "dog"]), ("_t_one.txt", ["only"]), ("_t_many.txt", ["a b", "c", "d e f"])]:
        save_list(name, items)
        assert os.path.exists(name), "save_list didn't create the file " + name
        got = load_list(name)
        assert got == items, "After save_list(" + repr(name) + ", " + repr(items) + "), load_list returned " + repr(got)
    save_list("_t_pets.txt", ["fish"])
    assert load_list("_t_pets.txt") == ["fish"], "Saving again should replace the old contents (use mode \\"w\\")."
finally:
    for n in ["_t_pets.txt", "_t_one.txt", "_t_many.txt"]:
        if os.path.exists(n):
            os.remove(n)
`,
        },
        {
          id: "m10-l3-e2",
          title: "Word count of a file",
          prompt: `<p>Write <code>file_stats(filename)</code> that returns a tuple <code>(lines, words, characters)</code> for a text file. If the file doesn't exist, return <code>(0, 0, 0)</code>.</p><p>For a file containing <code>"hello world\\nhi\\n"</code> it returns <code>(2, 3, 15)</code>.</p>`,
          starter: `def file_stats(filename):\n    pass\n`,
          hints: ["Read everything: <code>text = f.read()</code>. Characters is <code>len(text)</code>.", "Words: <code>len(text.split())</code>. Lines: <code>len(text.splitlines())</code>.", "Wrap the open in try, with <code>except FileNotFoundError: return (0, 0, 0)</code>."],
          solution: `def file_stats(filename):\n    try:\n        with open(filename) as f:\n            text = f.read()\n    except FileNotFoundError:\n        return (0, 0, 0)\n    return (len(text.splitlines()), len(text.split()), len(text))`,
          explain: `<p>Reading the whole file once into a string lets us use string tools we already know. The try/except means a missing file gives a sensible answer instead of a crash.</p>`,
          tests: `
import os
cases = [("hello world\\nhi\\n", (2, 3, 15)), ("", (0, 0, 0)), ("one\\n\\nthree four five\\n", (3, 4, 21))]
try:
    for text, want in cases:
        with open("_t_stats.txt", "w") as f:
            f.write(text)
        got = file_stats("_t_stats.txt")
        assert tuple(got) == want, "For a file containing " + repr(text) + ", expected " + str(want) + " but got " + repr(got)
finally:
    if os.path.exists("_t_stats.txt"):
        os.remove("_t_stats.txt")
got = file_stats("_t_definitely_missing.txt")
assert tuple(got) == (0, 0, 0), "A missing file should give (0, 0, 0), but got " + repr(got)
`,
        },
        {
          id: "m10-l3-e3",
          title: "A tiny score log",
          prompt: `<p>Write <code>add_score(filename, name, score)</code> that <b>appends</b> a line like <code>ana,42</code> to the file, and <code>best_player(filename)</code> that reads all lines and returns the name with the highest score (or <code>None</code> if the file doesn't exist).</p>`,
          starter: `def add_score(filename, name, score):\n    pass\n\ndef best_player(filename):\n    pass\n`,
          hints: ["Use mode <code>\"a\"</code> so old scores are kept: <code>f.write(name + \",\" + str(score) + \"\\n\")</code>", "When reading, split each line on the comma: <code>name, score = line.strip().split(\",\")</code>", "Track the best score so far (remember to convert with <code>int()</code>), and handle FileNotFoundError."],
          solution: `def add_score(filename, name, score):\n    with open(filename, "a") as f:\n        f.write(name + "," + str(score) + "\\n")\n\ndef best_player(filename):\n    try:\n        with open(filename) as f:\n            lines = f.read().splitlines()\n    except FileNotFoundError:\n        return None\n    best_name, best_score = None, None\n    for line in lines:\n        name, score = line.split(",")\n        score = int(score)\n        if best_score is None or score > best_score:\n            best_name, best_score = name, score\n    return best_name`,
          explain: `<p>This is a mini database! Each line is a "record" with two "fields" separated by a comma (that's what a CSV file is). Appending keeps history; reading back means converting the text score into a number before comparing, otherwise "9" would beat "10" alphabetically.</p>`,
          tests: `
import os
fn = "_t_scores.txt"
if os.path.exists(fn):
    os.remove(fn)
try:
    assert best_player(fn) is None, "If the file doesn't exist, best_player should return None."
    add_score(fn, "ana", 9)
    add_score(fn, "ben", 10)
    add_score(fn, "cy", 7)
    with open(fn) as f:
        lines = f.read().splitlines()
    assert lines == ["ana,9", "ben,10", "cy,7"], "After three add_score calls the file should have 3 lines like 'ana,9'. It has: " + repr(lines)
    assert best_player(fn) == "ben", "best_player should be 'ben' (10 beats 9; compare numbers, not text). Got " + repr(best_player(fn))
    add_score(fn, "dee", 100)
    assert best_player(fn) == "dee", "After adding dee with 100, best_player should be 'dee'."
finally:
    if os.path.exists(fn):
        os.remove(fn)
`,
        },
      ],
      recap: ["<code>with open(name, mode) as f:</code> opens a file and closes it automatically.", "Modes: \"r\" read, \"w\" write (wipes first), \"a\" append.", "<code>f.write()</code> doesn't add newlines; <code>f.read().splitlines()</code> gives a list of lines.", "Handle missing files with <code>except FileNotFoundError</code>."],
    },

    {
      id: "m10-l4",
      title: "Modules: Python's toolbox",
      minutes: 15,
      intro: "Python comes with hundreds of ready-made tools. import lets you use them.",
      body: [
        { t: "text", html: `<p>A <b>module</b> is a file of ready-made functions you can use in your program. Python comes with a huge "standard library" of them, so you rarely start from nothing. To use one, you <code>import</code> it:</p>` },
        { t: "code", code: `import math

print(math.sqrt(16))
print(math.pi)
print(math.ceil(4.1), math.floor(4.9))`, run: true },
        { t: "text", html: `<p>After <code>import math</code>, everything in the module is used with <code>math.</code> in front. You can also import just the parts you need, or give a module a shorter nickname:</p>` },
        { t: "code", code: `from math import sqrt, pi
print(sqrt(25), round(pi, 2))

import datetime as dt
print(dt.date(2025, 12, 25).strftime("%A"))`, run: true },
        { t: "analogy", html: `Modules are like a kitchen full of gadgets in cupboards. You don't build a blender every time you want a smoothie; you open the cupboard (<code>import</code>) and use the blender that's already there. <code>math.sqrt</code> means "the sqrt gadget from the math cupboard".` },
        { t: "text", html: `<h3>random</h3><p>For games, quizzes and simulations:</p>` },
        { t: "code", code: `import random

print(random.randint(1, 6))           # a dice roll: 1 to 6
print(random.choice(["rock", "paper", "scissors"]))
cards = [1, 2, 3, 4, 5]
random.shuffle(cards)
print(cards)`, run: true },
        { t: "tip", html: `Random numbers change every run. When testing, call <code>random.seed(42)</code> first: the "random" numbers then come out the same every time, which makes bugs repeatable.` },
        { t: "text", html: `<h3>collections: Counter and defaultdict</h3><p>Remember building frequency maps by hand? <code>Counter</code> does it in one line:</p>` },
        { t: "code", code: `from collections import Counter, defaultdict

votes = ["pizza", "sushi", "pizza", "tacos", "pizza", "sushi"]
c = Counter(votes)
print(c)
print(c["pizza"])
print(c.most_common(2))

groups = defaultdict(list)       # missing keys start as an empty list
for word in ["apple", "avocado", "banana", "blueberry", "cherry"]:
    groups[word[0]].append(word)
print(dict(groups))`, run: true },
        { t: "text", html: `<h3>datetime</h3><p>Dates are surprisingly tricky (leap years, month lengths). Let the module do the maths:</p>` },
        { t: "code", code: `from datetime import date, timedelta

start = date(2025, 1, 30)
print(start + timedelta(days=5))
birthday = date(2025, 8, 14)
print((birthday - start).days, "days to go")`, run: true },
        { t: "table", head: ["Module", "Good for", "Examples"], rows: [
          ["math", "maths functions", "sqrt, pi, ceil, floor, gcd"],
          ["random", "randomness", "randint, choice, shuffle, seed"],
          ["collections", "smarter containers", "Counter, defaultdict"],
          ["datetime", "dates and times", "date, timedelta, datetime.now()"],
          ["string", "letter sets", "ascii_lowercase, digits"],
        ]},
        { t: "warn", html: `Never name your own file after a module (like <code>random.py</code>). Python would import your file instead of the real one and nothing would work.` },
        { t: "predict", code: `from collections import Counter
c = Counter("mississippi")
print(c["s"], c["p"], c["z"])
print(c.most_common(1))`, answer: "4 2 0\n[('i', 4)]", explain: "There are 4 s's, 2 p's and no z's: a Counter returns 0 for missing items instead of a KeyError. 'i' and 's' both appear 4 times; on a tie, most_common keeps the order they were first seen, and 'i' appears first." },
        { t: "quiz", q: "After <code>from math import sqrt</code>, how do you call it?", options: ["math.sqrt(9)", "sqrt(9)", "import.sqrt(9)", "math(sqrt(9))"], answer: 1, explain: "from ... import brings the name itself in, so you use it directly. With plain import math, you'd write math.sqrt(9)." },
      ],
      simpler: `<p>Python ships with a toolbox of extra tools, sorted into boxes called modules. <code>import random</code> means "open the random box". Then <code>random.randint(1, 6)</code> means "use the randint tool from that box". You don't need to know how the tool is built, only how to use it.</p>`,
      exercises: [
        {
          id: "m10-l4-e1",
          title: "Circle calculator",
          prompt: `<p>Using the <code>math</code> module, write <code>circle(radius)</code> that returns a tuple <code>(area, circumference)</code>, both rounded to 2 decimal places. Area is pi × r², circumference is 2 × pi × r.</p><p><code>circle(1)</code> returns <code>(3.14, 6.28)</code>.</p>`,
          starter: `def circle(radius):\n    pass\n`,
          hints: ["Start with <code>import math</code> at the top.", "Area: <code>math.pi * radius ** 2</code>. Circumference: <code>2 * math.pi * radius</code>.", "<code>return (round(area, 2), round(circ, 2))</code>"],
          solution: `import math\n\ndef circle(radius):\n    area = math.pi * radius ** 2\n    circ = 2 * math.pi * radius\n    return (round(area, 2), round(circ, 2))`,
          explain: `<p><code>math.pi</code> is pi to 15 decimal places, much more accurate than typing 3.14 yourself. Rounding only at the end keeps the calculation accurate.</p>`,
          tests: `
for r, want in [(1, (3.14, 6.28)), (2, (12.57, 12.57)), (0, (0.0, 0.0)), (10, (314.16, 62.83))]:
    got = circle(r)
    assert tuple(got) == want, "circle(" + str(r) + ") should return " + str(want) + " but returned " + repr(got)
assert "math.pi" in _src or "from math import" in _src, "Use math.pi from the math module."
`,
        },
        {
          id: "m10-l4-e2",
          title: "Dice simulator",
          prompt: `<p>Write <code>roll_dice(n)</code> that returns a list of <code>n</code> dice rolls, each made with <code>random.randint(1, 6)</code>. Then write <code>roll_summary(n)</code> that rolls n dice and returns a <code>Counter</code> of the results, using <code>roll_dice</code>.</p>`,
          starter: `import random\nfrom collections import Counter\n\ndef roll_dice(n):\n    pass\n\ndef roll_summary(n):\n    pass\n`,
          hints: ["<code>return [random.randint(1, 6) for _ in range(n)]</code>, or build the list with a loop and append.", "<code>return Counter(roll_dice(n))</code>"],
          solution: `import random\nfrom collections import Counter\n\ndef roll_dice(n):\n    rolls = []\n    for _ in range(n):\n        rolls.append(random.randint(1, 6))\n    return rolls\n\ndef roll_summary(n):\n    return Counter(roll_dice(n))`,
          explain: `<p>Each call to <code>random.randint(1, 6)</code> gives a new roll. Counter turns the list of rolls into a tally. Roll 6,000 dice and you'll see each face comes up about 1,000 times.</p>`,
          tests: `
import random
from collections import Counter as _C
random.seed(42)
want = [random.randint(1, 6) for _ in range(10)]
random.seed(42)
got = roll_dice(10)
assert isinstance(got, list), "roll_dice should return a list, got " + repr(got)
assert len(got) == 10, "roll_dice(10) should return 10 rolls, got " + str(len(got))
assert got == want, "Use random.randint(1, 6) for each roll (with seed 42 I expected " + str(want) + ")."
assert roll_dice(0) == [], "roll_dice(0) should be []"
random.seed(7)
s = roll_summary(600)
assert isinstance(s, _C), "roll_summary should return a Counter."
assert sum(s.values()) == 600 and set(s) <= {1, 2, 3, 4, 5, 6}, "roll_summary(600) should count 600 rolls of 1-6."
`,
        },
        {
          id: "m10-l4-e3",
          title: "Days until",
          prompt: `<p>Using <code>datetime</code>, write <code>days_until(today, month, day)</code>. <code>today</code> is a <code>date</code>. Return how many days until the next time that month and day happens. If it's today, return 0. If it already passed this year, count to next year's date.</p><p><code>days_until(date(2025, 12, 20), 12, 25)</code> returns <code>5</code>; <code>days_until(date(2025, 12, 26), 12, 25)</code> returns <code>364</code>.</p>`,
          starter: `from datetime import date\n\ndef days_until(today, month, day):\n    pass\n`,
          hints: ["Make this year's date: <code>target = date(today.year, month, day)</code>", "If <code>target < today</code>, it has passed: use <code>date(today.year + 1, month, day)</code> instead.", "Subtracting dates gives a timedelta: <code>(target - today).days</code>"],
          solution: `from datetime import date\n\ndef days_until(today, month, day):\n    target = date(today.year, month, day)\n    if target < today:\n        target = date(today.year + 1, month, day)\n    return (target - today).days`,
          explain: `<p>Dates can be compared with <code>&lt;</code> and subtracted to get a gap in days. The datetime module handles leap years and different month lengths for you.</p>`,
          tests: `
from datetime import date as _d
cases = [((_d(2025, 12, 20), 12, 25), 5), ((_d(2025, 12, 26), 12, 25), 364), ((_d(2025, 3, 1), 3, 1), 0), ((_d(2023, 3, 1), 2, 28), 364), ((_d(2024, 1, 1), 3, 1), 60)]
for args, want in cases:
    got = days_until(*args)
    assert got == want, "days_until" + str(args) + " should be " + str(want) + " but was " + repr(got)
`,
        },
      ],
      recap: ["<code>import module</code> then <code>module.thing</code>; or <code>from module import thing</code>.", "math, random, collections and datetime cover a huge amount of everyday work.", "<code>Counter</code> counts things; <code>defaultdict</code> gives missing keys a starting value.", "<code>random.seed()</code> makes random results repeatable for testing."],
    },
  ],
});

// ── Enrichment: deeper explanations, real-life notes, common mistakes, line-by-line walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m10");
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

  enrich("m10-l1", {
    early: [{ t: "text", html: `<h3>Why programs need a safety net</h3><p>Real programs deal with messy things: people type "twenty" instead of 20, files go missing, the internet drops. Without protection, one bad value crashes the whole program and the user sees a scary red error.</p><p><code>try</code> and <code>except</code> are the safety net. You say: "<i>try</i> this risky line; if this specific kind of error happens, don't crash, do <i>this</i> instead."</p><p>Walk through <code>int("abc")</code> inside a try. Python starts the conversion, realises "abc" isn't a number, and raises a <code>ValueError</code>. Instead of stopping the program, it jumps straight to the matching <code>except ValueError:</code> block and runs that. Any lines in the try block <i>after</i> the failing line are skipped. If nothing goes wrong, the except block is skipped entirely.</p><p>The <code>else</code> block runs only when no error happened, and <code>finally</code> runs no matter what, which makes it perfect for clean-up like closing things.</p>` }],
    late: [
      { t: "fun", html: `Every app that takes payments wraps its network calls in try/except. If the bank's server is slow or down, the app catches the error and shows "Payment failed, please try again" instead of crashing mid-purchase.` },
      { t: "mistake", html: `<p>Catching <i>everything</i> with a bare <code>except:</code>.</p><pre>try:\n    total = price * quantity\nexcept:\n    print("Something went wrong")</pre><p>This hides real bugs: if you misspell <code>quantity</code>, the NameError gets swallowed and you'll never know why. Catch the specific error you expect, like <code>except ValueError:</code>, so other mistakes still show up loudly.</p>` },
    ],
    simpler: `<p>Think of a trapeze artist with a net. <code>try</code> is the jump. <code>except</code> is the net that catches a fall, so the show goes on instead of ending in disaster.</p>`,
  });
  walk("m10-l1-e1", `<p><b>Line by line:</b> inside <code>try</code>, <code>int(text)</code> attempts the conversion and, if it works, the function returns the number straight away. If the text isn't a whole number, Python raises <code>ValueError</code>, jumps to the <code>except ValueError:</code> line, and we return <code>None</code> to say "no number here".</p>`, `The shape is:<pre>try:\n    return int(text)\nexcept ValueError:\n    return None</pre>`);
  walk("m10-l1-e2", `<p><b>Line by line:</b> <code>good</code> collects only the values that convert. For each item, <code>float(x)</code> is tried; if it fails, <code>pass</code> quietly skips it. After the loop, an empty <code>good</code> means nothing was usable, so return 0 (and avoid dividing by zero). Otherwise divide the sum by the count and round to 2 decimals.</p>`);
  walk("m10-l1-e3", `<p><b>Line by line:</b> <code>while True</code> keeps asking forever. If <code>int(text)</code> works, <code>break</code> leaves the loop with <code>n</code> set. If it fails, the except block prints a friendly message and the loop asks again. Once out of the loop, we know <code>n</code> is a real number, so we print double it.</p>`);

  enrich("m10-l2", {
    early: [{ t: "text", html: `<h3>Raising errors on purpose</h3><p>So far errors happened <i>to</i> us. Now we cause them on purpose, and that's a good thing. When a function gets a value that makes no sense, like withdrawing -50 from a bank account, the worst thing it can do is quietly carry on and produce nonsense. The best thing is to stop loudly with a clear message.</p><p>That's what <code>raise</code> does: <code>raise ValueError("amount must be positive")</code> stops the function immediately and sends the error up to whoever called it. They can catch it with try/except, or let it crash with a helpful message.</p><p>This is called <b>validation</b>: checking inputs at the door. A good pattern is a few <code>if</code> checks at the top of the function, each raising an error, followed by the real work. By the time you reach the real work, you know the data is safe. Programmers call these checks "guard clauses", because they guard the door.</p><p>Which error type? Use <code>ValueError</code> when the type is right but the value is wrong (a negative amount), and <code>TypeError</code> when the type itself is wrong (a number where text was expected).</p>` }],
    late: [
      { t: "fun", html: `When a website says "Password must be at least 8 characters", that's validation. Behind the scenes the server raises an error for the bad input, and the website catches it and shows you the message in red under the box.` },
      { t: "mistake", html: `<p>Returning a weird value instead of raising:</p><pre>def withdraw(balance, amount):\n    if amount &gt; balance:\n        return "error"\n    return balance - amount</pre><p>Now the caller might do maths with the text "error" and crash somewhere far away, which is much harder to debug. Raise instead: <code>raise ValueError("insufficient funds")</code>. The problem is reported exactly where it happened.</p>` },
    ],
    simpler: `<p>A bouncer at a club checks IDs at the door. If something's wrong, they stop you right there and say why. <code>raise</code> is your function's bouncer: bad values get stopped at the door with a clear reason, so they never cause trouble inside.</p>`,
  });
  walk("m10-l2-e1", `<p><b>Line by line:</b> the first guard rejects zero or negative amounts with a <code>ValueError</code>. The second guard rejects withdrawing more than the balance. Only if both guards pass do we reach <code>return balance - amount</code>, the real work. Each <code>raise</code> stops the function immediately, so nothing after it runs.</p>`);
  walk("m10-l2-e2", `<p><b>Line by line:</b> first check the type with <code>isinstance(name, str)</code> and raise <code>TypeError</code> if it isn't text. Then <code>3 &lt;= len(name) &lt;= 15</code> checks the length in one neat chained comparison. The loop checks every character is a letter, digit or underscore. If everything passes, return the cleaned name in lowercase.</p>`);

  enrich("m10-l3", {
    early: [{ t: "text", html: `<h3>Why files matter</h3><p>Variables disappear when a program ends. Files are how programs <i>remember</i>: saved games, notes, settings, scores. Python makes them simple.</p><p>The pattern is always <code>with open(filename, mode) as f:</code>. The mode says what you want: <code>"r"</code> to read (the default), <code>"w"</code> to write (it <b>replaces</b> everything already there), and <code>"a"</code> to append (adds to the end). The <code>with</code> part closes the file automatically when the indented block ends, even if an error happens.</p><p>A worked example: <code>f.write("milk\\n")</code> writes the word milk and a newline. Write three items and the file holds three lines. Reading it back with <code>f.read()</code> gives one long string, "milk\\neggs\\nbread\\n", and <code>.splitlines()</code> chops that into the list ["milk", "eggs", "bread"]. Note that <code>write</code> only accepts text, so numbers must be converted with <code>str()</code> first.</p>` }],
    late: [
      { t: "fun", html: `Spreadsheets are often saved as CSV files: plain text where each line is a row and commas separate the columns, exactly like the score log in this lesson. Banks, schools and scientists swap data in CSV every day.` },
      { t: "mistake", html: `<p>Opening with <code>"w"</code> when you meant to add:</p><pre>with open("scores.txt", "w") as f:\n    f.write("Hari,95\\n")</pre><p>Every run wipes the file and keeps only the newest score. To keep adding lines, use append mode: <code>open("scores.txt", "a")</code>.</p>` },
    ],
    simpler: `<p>A file is a notebook your program keeps in a drawer. "w" tears out all the pages and writes fresh, "a" writes on the next empty page, and "r" just reads. <code>with</code> makes sure the notebook goes back in the drawer when you're done.</p>`,
  });
  walk("m10-l3-e1", `<p><b>Line by line:</b> <code>save_list</code> opens the file in <code>"w"</code> mode and writes each item followed by <code>"\\n"</code>, so every item gets its own line. <code>load_list</code> opens it for reading, <code>f.read()</code> grabs everything as one string, and <code>.splitlines()</code> turns that into a list again, without the newline characters.</p>`, `The shape is:<pre>with open(filename, "w") as f:\n    for item in items:\n        f.write(item + "\\n")</pre>`);
  walk("m10-l3-e2", `<p><b>Line by line:</b> the try block reads the whole file into <code>text</code>. If the file doesn't exist, <code>FileNotFoundError</code> is caught and we return (0, 0, 0). Otherwise: <code>splitlines()</code> counts lines, <code>split()</code> splits on any spaces to count words, and <code>len(text)</code> counts characters.</p>`);

  enrich("m10-l4", {
    early: [{ t: "text", html: `<h3>Don't reinvent the wheel</h3><p>Python ships with hundreds of ready-made modules: the "standard library". Need pi or square roots? <code>math</code>. Dice rolls or shuffling? <code>random</code>. Dates? <code>datetime</code>. Counting things? <code>collections.Counter</code>.</p><p>There are two ways to import. <code>import math</code> brings in the whole module, and you use it with a dot: <code>math.sqrt(16)</code>. <code>from math import sqrt</code> brings in just one thing, so you write <code>sqrt(16)</code>. The first is clearer about where things come from; the second is shorter.</p><p>A worked example: <code>random.randint(1, 6)</code> gives a whole number from 1 to 6, <b>including</b> 6, unlike <code>range</code>, which stops before the end. <code>Counter(["a", "b", "a"])</code> instantly counts to {"a": 2, "b": 1}, replacing the manual dictionary loop you wrote earlier. Knowing what's in the toolbox makes you faster than writing everything yourself.</p>` }],
    late: [
      { t: "fun", html: `Video games use <code>random</code>-style generators for loot drops and shuffled levels. Scientists use <code>random.seed()</code> to make "random" experiments repeatable, so another lab can get exactly the same results.` },
      { t: "mistake", html: `<p>Naming your own file <code>random.py</code> (or <code>math.py</code>). Then <code>import random</code> loads <i>your</i> file instead of Python's, and you get confusing errors like "module 'random' has no attribute 'randint'". Never name your files after modules you want to import.</p>` },
    ],
    simpler: `<p>Modules are like apps on your phone. Your phone can do a lot by itself, but you install a calculator, a calendar or a dice app when you need it. <code>import</code> is "open the app", and the dot is "use one of its buttons".</p>`,
  });
  walk("m10-l4-e1", `<p><b>Line by line:</b> <code>import math</code> gives us <code>math.pi</code>. The area is pi × r², written <code>math.pi * radius ** 2</code> (<code>**</code> means power). The circumference is 2 × pi × r. Both are rounded to 2 decimals and returned together as a tuple.</p>`);
  walk("m10-l4-e2", `<p><b>Line by line:</b> <code>roll_dice</code> starts an empty list and, <code>n</code> times, appends <code>random.randint(1, 6)</code>. The <code>_</code> is a name for a loop variable we don't need. <code>roll_summary</code> reuses that function and passes the rolls to <code>Counter</code>, which counts how many times each face appeared.</p>`, `The shape is:<pre>rolls = []\nfor _ in range(n):\n    rolls.append(random.randint(1, 6))\nreturn rolls</pre>`);
  walk("m10-l4-e3", `<p><b>Line by line:</b> build the target date in this year with <code>date(today.year, month, day)</code>. If it has already passed (<code>target &lt; today</code>), use the same date next year instead. Subtracting two dates gives a time gap, and <code>.days</code> turns it into a whole number of days.</p>`);
})();
