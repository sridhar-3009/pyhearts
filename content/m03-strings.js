COURSE.add({
  id: "m03",
  title: "Working with Text",
  tagline: "Strings in depth: measure them, slice them, change them and format them beautifully.",
  lessons: [
    {
      id: "m03-l1",
      title: "String basics",
      minutes: 10,
      intro: "Text is everywhere: names, messages, passwords. Let's learn what you can do with it.",
      body: [
        { t: "text", html: `<p>You've met strings already: text in quotes. A string is a <b>sequence of characters</b>. Letters, digits, spaces and punctuation are all characters.</p>
<p><code>len()</code> tells you how many characters a string has. Spaces count too!</p>` },
        { t: "code", code: `print(len("cat"))
print(len("hello world"))
print(len(""))`, run: true },
        { t: "text", html: `<p>The <code>+</code> operator <b>joins</b> strings together. This is called <b>concatenation</b>. It adds no spaces for you, so you add them yourself:</p>` },
        { t: "code", code: `first = "Ada"
last = "Lovelace"
print(first + last)
print(first + " " + last)`, run: true },
        { t: "text", html: `<p>The <code>*</code> operator <b>repeats</b> a string:</p>` },
        { t: "code", code: `print("ha" * 3)
print("-" * 20)`, run: true },
        { t: "analogy", html: `A string is like a necklace of letter beads. <code>len()</code> counts the beads, <code>+</code> ties two necklaces together, and <code>* 3</code> makes three copies tied end to end.` },
        { t: "warn", html: `You can't use <code>+</code> between a string and a number: <code>"Age: " + 21</code> gives a <code>TypeError</code>. Convert the number first: <code>"Age: " + str(21)</code>.` },
        { t: "code", code: `age = 21
print("Age: " + str(age))`, run: true },
        { t: "predict", code: `word = "na"
print(word * 4 + " Batman")
print(len(word * 4))`, answer: "nananana Batman\n8", explain: `"na" * 4 is "nananana" (8 characters). Then + " Batman" glues the rest on. The second line measures only "nananana": 8.` },
        { t: "quiz", q: "What is <code>len(\"I love you\")</code>?", options: ["3", "8", "10", "11"], answer: 2, explain: "I(1) + space(1) + love(4) + space(1) + you(3) = 10. Spaces are characters too." },
      ],
      simpler: `<p>Think of a string as a row of letter tiles, like in Scrabble.</p>
<ul><li><code>len()</code>: count the tiles.</li><li><code>+</code>: push two rows together.</li><li><code>*</code>: copy a row several times.</li></ul>`,
      exercises: [
        {
          id: "m03-l1-e1",
          title: "Full name",
          prompt: `<p>Using <code>first</code> and <code>last</code>, create a variable <code>full</code> that holds the full name with a space in between. Print it, then print how many characters it has:</p><pre class="expected">Grace Hopper\n12</pre>`,
          starter: `first = "Grace"\nlast = "Hopper"\n`,
          hints: [
            "Join with +, and don't forget the space in the middle: <code>first + \" \" + last</code>",
            "<code>print(len(full))</code> prints the length.",
          ],
          solution: `first = "Grace"\nlast = "Hopper"\nfull = first + " " + last\nprint(full)\nprint(len(full))`,
          explain: `<p>"Grace" + " " + "Hopper" gives "Grace Hopper". That's 5 + 1 + 6 = 12 characters. (Grace Hopper was a pioneer of programming, and she popularised the word "bug"!)</p>`,
          tests: `
assert "full" in globals(), "Create a variable called full."
assert full == "Grace Hopper", "full should be 'Grace Hopper' but it is " + repr(full)
assert _output.strip().split("\\n") == ["Grace Hopper", "12"], "Expected:\\nGrace Hopper\\n12\\nYou printed:\\n" + _output
assert "12" not in _src, "Let len() count the characters for you."
`,
        },
        {
          id: "m03-l1-e2",
          title: "Underline a title",
          prompt: `<p>Ask for a title (prompt <code>Title: </code>) and print it with a line of <code>=</code> signs underneath that is <b>exactly as long as the title</b>:</p><pre class="expected">Title: My Diary\nMy Diary\n========</pre>`,
          starter: ``,
          inputs: ["My Diary"],
          hints: [
            "Store the input: <code>title = input(\"Title: \")</code>",
            "You can repeat a string a variable number of times: <code>\"=\" * some_number</code>",
            "<code>\"=\" * len(title)</code>",
          ],
          solution: `title = input("Title: ")\nprint(title)\nprint("=" * len(title))`,
          explain: `<p><code>len(title)</code> is a number, so <code>"=" * len(title)</code> makes exactly that many = signs. It works for any title.</p>`,
          tests: `
for t in ["My Diary", "Hi", "Python is wonderful"]:
    lines = _run_with([t]).rstrip("\\n").split("\\n")
    assert len(lines) >= 2, "Print the title and then the underline."
    assert lines[-2].endswith(t), "Print the title on its own line first."
    assert lines[-1] == "=" * len(t), "For the title " + repr(t) + " the underline should be " + str(len(t)) + " = signs, but it was " + repr(lines[-1])
`,
        },
      ],
      recap: [
        "<code>len(s)</code> counts characters, including spaces.",
        "<code>+</code> joins strings; <code>*</code> repeats them.",
        "Use <code>str()</code> before joining a number to text.",
      ],
    },

    {
      id: "m03-l2",
      title: "Indexing: one character at a time",
      minutes: 12,
      intro: "Grab any single character from a string, from the front or the back.",
      body: [
        { t: "text", html: `<p>Every character in a string has a position number, called its <b>index</b>. You get a character with square brackets: <code>word[index]</code>.</p>
<p>The twist: <b>Python starts counting at 0</b>, not 1.</p>` },
        { t: "table", caption: "Indexes of the string \"PYTHON\"", head: ["Character", "P", "Y", "T", "H", "O", "N"], rows: [
          ["Index", "0", "1", "2", "3", "4", "5"],
          ["Negative index", "-6", "-5", "-4", "-3", "-2", "-1"],
        ]},
        { t: "code", code: `word = "PYTHON"
print(word[0])
print(word[1])
print(word[5])`, run: true },
        { t: "analogy", html: `Think of floors in a building in the UK: you walk in on the <b>ground floor (0)</b>, and one flight up is floor 1. The first character is on the ground floor.` },
        { t: "text", html: `<p><b>Negative indexes</b> count from the end. <code>-1</code> is always the last character, <code>-2</code> the one before it, and so on. Very handy when you don't know how long the string is.</p>` },
        { t: "code", code: `word = "PYTHON"
print(word[-1])
print(word[-2])`, run: true },
        { t: "text", html: `<p>If you ask for an index that doesn't exist, you get an <code>IndexError</code>. A 6-letter word has indexes 0 to 5, so <code>word[6]</code> is outside it:</p>` },
        { t: "code", code: `word = "PYTHON"
print(word[6])`, run: true, error: true },
        { t: "tip", html: `The last index is always <code>len(word) - 1</code>. So <code>word[len(word) - 1]</code> and <code>word[-1]</code> are the same character.` },
        { t: "warn", html: `Strings can't be changed in place. <code>word[0] = "J"</code> gives a <code>TypeError</code>. To "change" a string, you build a new one, e.g. <code>"J" + word[1:]</code> (slicing is next lesson).` },
        { t: "predict", code: `s = "love"
print(s[0] + s[-1])
print(s[1] * 3)`, answer: "le\nooo", explain: `s[0] is "l", s[-1] is "e", joined they make "le". s[1] is "o", and "o" * 3 is "ooo".` },
        { t: "quiz", q: "For <code>name = \"Sophie\"</code>, which gives <code>\"h\"</code>?", options: ["name[4]", "name[3]", "name[-2]", "name[2]"], answer: 1, explain: "S=0, o=1, p=2, h=3. Counting starts at 0!" },
      ],
      simpler: `<p>Picture the letters sitting in numbered seats, and the first seat is number 0. <code>word[2]</code> means "who's sitting in seat 2?" Negative numbers count from the back row: <code>-1</code> is the very last seat.</p>`,
      exercises: [
        {
          id: "m03-l2-e1",
          title: "Initials",
          prompt: `<p>Print the initials of <code>first</code> and <code>last</code> together, with dots:</p><pre class="expected">M.C.</pre><p>Your code should work for any names, so use indexing.</p>`,
          starter: `first = "Marie"\nlast = "Curie"\n`,
          hints: [
            "The first letter is at index 0: <code>first[0]</code>.",
            "Join the pieces with +: <code>first[0] + \".\" + ...</code>",
          ],
          solution: `first = "Marie"\nlast = "Curie"\nprint(first[0] + "." + last[0] + ".")`,
          explain: `<p><code>first[0]</code> is "M", <code>last[0]</code> is "C". Gluing them with dots gives "M.C.".</p>`,
          tests: `
assert _output.strip() == "M.C.", "Expected 'M.C.' but got " + repr(_output.strip())
src2 = _src.replace('"Marie"', '"Alan"').replace('"Curie"', '"Turing"')
import io, contextlib
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    exec(src2, {})
assert buf.getvalue().strip() == "A.T.", "Use first[0] and last[0] so it works for any names (with Alan Turing it should print A.T.)."
`,
        },
        {
          id: "m03-l2-e2",
          title: "First and last letter",
          prompt: `<p>Ask for a word (prompt <code>Word: </code>) and print its first and last letters, separated by a space:</p><pre class="expected">Word: sunshine\ns e</pre>`,
          starter: ``,
          inputs: ["sunshine"],
          hints: [
            "First letter: <code>word[0]</code>.",
            "Last letter, without knowing the length: <code>word[-1]</code>.",
            "<code>print(word[0], word[-1])</code>",
          ],
          solution: `word = input("Word: ")\nprint(word[0], word[-1])`,
          explain: `<p><code>-1</code> always means "the last one", no matter how long the word is. That's why negative indexes are so useful.</p>`,
          tests: `
for w, want in [("sunshine", "s e"), ("Python", "P n"), ("hi", "h i")]:
    last = _run_with([w]).strip().split("\\n")[-1].strip()
    assert last == want, "For the word " + repr(w) + " expected " + repr(want) + " but got " + repr(last)
`,
        },
        {
          id: "m03-l2-e3",
          title: "The middle letter",
          prompt: `<p>Ask for a word with an odd number of letters (prompt <code>Word: </code>) and print its <b>middle</b> letter:</p><pre class="expected">Word: heart\na</pre><p>Logic challenge: how do you find the middle position from the length?</p>`,
          starter: ``,
          inputs: ["heart"],
          hints: [
            "<code>heart</code> has 5 letters with indexes 0 to 4. The middle one is index 2.",
            "How do you get 2 from 5? Whole-number division: <code>5 // 2</code>.",
            "<code>word[len(word) // 2]</code>",
          ],
          solution: `word = input("Word: ")\nprint(word[len(word) // 2])`,
          explain: `<p>For a 5-letter word, <code>len(word) // 2</code> is 2, which is exactly the middle index (0, 1, <b>2</b>, 3, 4). For 7 letters it's 3. Combining <code>len</code>, <code>//</code> and indexing like this is real programmer thinking.</p>`,
          tests: `
for w, want in [("heart", "a"), ("cat", "a"), ("sparkle", "r"), ("x", "x")]:
    last = _run_with([w]).strip().split("\\n")[-1].strip()
    assert last == want, "For " + repr(w) + " the middle letter is " + repr(want) + " but you printed " + repr(last)
`,
        },
      ],
      recap: [
        "<code>s[i]</code> gets the character at index i; counting starts at 0.",
        "<code>s[-1]</code> is the last character.",
        "The last valid index is <code>len(s) - 1</code>; beyond it is an IndexError.",
      ],
    },

    {
      id: "m03-l3",
      title: "Slicing: cutting out pieces",
      minutes: 12,
      intro: "Take a whole chunk of a string at once, and reverse a string in one move.",
      body: [
        { t: "text", html: `<p>Indexing gives one character. <b>Slicing</b> gives a piece: <code>s[start:stop]</code>. It starts at <code>start</code> and goes up to <b>but not including</b> <code>stop</code>.</p>` },
        { t: "code", code: `word = "sunflower"
print(word[0:3])
print(word[3:9])`, run: true },
        { t: "analogy", html: `Imagine the index numbers are written on the <b>gaps between</b> the letters, like marks on a ruler. <code>s[0:3]</code> cuts at mark 0 and mark 3, giving you the three letters in between.` },
        { t: "table", caption: "\"sunflower\" with its indexes", head: ["s", "u", "n", "f", "l", "o", "w", "e", "r"], rows: [["0", "1", "2", "3", "4", "5", "6", "7", "8"]] },
        { t: "text", html: `<p>You can leave out either side. No start means "from the beginning", no stop means "to the end":</p>` },
        { t: "code", code: `word = "sunflower"
print(word[:3])    # first 3
print(word[3:])    # everything from index 3
print(word[-3:])   # last 3`, run: true },
        { t: "tip", html: `A neat rule: <code>s[:n]</code> is the first n characters, and <code>s[n:]</code> is everything else. Together they make the whole string again.` },
        { t: "text", html: `<p>A slice can have a third number, the <b>step</b>: <code>s[start:stop:step]</code>. A step of 2 takes every second character. A step of <b>-1</b> walks backwards, which reverses the string!</p>` },
        { t: "code", code: `word = "sunflower"
print(word[::2])
print(word[::-1])`, run: true },
        { t: "text", html: `<p>Slicing is forgiving: if the numbers go past the end, you don't get an error, just whatever exists.</p>` },
        { t: "predict", code: `s = "chocolate"
print(s[:4])
print(s[4:])
print(s[1:4])`, answer: "choc\nolate\nhoc", explain: `s[:4] is indexes 0-3: "choc". s[4:] is the rest: "olate". s[1:4] is indexes 1, 2 and 3: "hoc". The stop index is never included.` },
        { t: "predict", code: `s = "stressed"
print(s[::-1])`, answer: "desserts", explain: `Reversing "stressed" gives "desserts". Which is a good way to deal with stress.` },
        { t: "quiz", q: "What does <code>\"butterfly\"[2:6]</code> give?", options: ["\"utte\"", "\"tter\"", "\"tterf\"", "\"tte\""], answer: 1, explain: "Index 2 is t, and we stop before index 6: t(2) t(3) e(4) r(5) = \"tter\"." },
      ],
      simpler: `<p>Slicing is cutting a piece of cake with two knife cuts. <code>s[2:5]</code> means "cut before slice 2 and before slice 5": you take slices 2, 3 and 4.</p>
<p>Leave out a number and the knife goes all the way to the edge. And <code>[::-1]</code> is reading the cake from the other side.</p>`,
      exercises: [
        {
          id: "m03-l3-e1",
          title: "Domain from email",
          prompt: `<p>Given <code>email = "ananya@example.com"</code>, print just the first 6 characters (the name) on one line and the last 11 characters (the domain) on the next:</p><pre class="expected">ananya\nexample.com</pre>`,
          starter: `email = "ananya@example.com"\n`,
          hints: [
            "First 6 characters: <code>email[:6]</code>.",
            "Last 11 characters, using a negative start: <code>email[-11:]</code>.",
          ],
          solution: `email = "ananya@example.com"\nprint(email[:6])\nprint(email[-11:])`,
          explain: `<p><code>[:6]</code> takes indexes 0 to 5. <code>[-11:]</code> starts 11 from the end and goes to the end. (In the next lesson you'll learn a smarter way that finds the @ for you.)</p>`,
          tests: `
assert _output.strip().split("\\n") == ["ananya", "example.com"], "Expected:\\nananya\\nexample.com\\nYou printed:\\n" + _output
assert "[" in _src, "Use slicing with square brackets."
`,
        },
        {
          id: "m03-l3-e2",
          title: "Palindrome checker",
          prompt: `<p>A palindrome reads the same backwards (like "level" or "racecar"). Ask for a word (prompt <code>Word: </code>), then print the word reversed, and then print <code>True</code> or <code>False</code> for whether it's a palindrome:</p><pre class="expected">Word: level\nlevel\nTrue</pre>`,
          starter: ``,
          inputs: ["level"],
          hints: [
            "Reverse with <code>word[::-1]</code>.",
            "Comparing two values with <code>==</code> gives True or False: <code>print(word == word[::-1])</code>",
          ],
          solution: `word = input("Word: ")\nprint(word[::-1])\nprint(word == word[::-1])`,
          explain: `<p><code>==</code> asks "are these the same?" and answers <code>True</code> or <code>False</code>. You'll use it a lot in the next module, where programs make decisions.</p>`,
          tests: `
for w, rev, pal in [("level", "level", "True"), ("hello", "olleh", "False"), ("racecar", "racecar", "True")]:
    lines = [l.strip() for l in _run_with([w]).strip().split("\\n")]
    assert lines[-2:] == [rev, pal], "For " + repr(w) + " expected the lines " + rev + " and " + pal + " but got " + repr(lines[-2:])
`,
        },
        {
          id: "m03-l3-e3",
          title: "Secret code",
          prompt: `<p>A spy message hides the real text in every <b>second</b> character, starting with the first. Decode <code>msg</code> and print it:</p><pre class="expected">meet at noon</pre>`,
          starter: `msg = "mxeyeztq iawtk fnvojobnp"\n`,
          hints: [
            "You want characters at indexes 0, 2, 4, 6, ...",
            "The step is the third number in a slice: <code>msg[::2]</code>.",
          ],
          solution: `msg = "mxeyeztq iawtk fnvojobnp"\nprint(msg[::2])`,
          explain: `<p><code>[::2]</code> means "from the start, to the end, in steps of 2". It skips every other character, revealing the hidden message.</p>`,
          tests: `
assert _output.strip() == "meet at noon", "Expected 'meet at noon' but got " + repr(_output.strip())
`,
        },
      ],
      recap: [
        "<code>s[a:b]</code> is from index a up to (not including) b.",
        "<code>s[:n]</code> first n; <code>s[-n:]</code> last n.",
        "<code>s[::2]</code> every second character; <code>s[::-1]</code> reversed.",
      ],
    },

    {
      id: "m03-l4",
      title: "String methods",
      minutes: 15,
      intro: "Built-in tools for cleaning, searching and splitting text.",
      body: [
        { t: "text", html: `<p>Strings come with built-in tools called <b>methods</b>. You use them with a dot: <code>text.method()</code>. A method gives back a <b>new</b> string; the original is unchanged.</p>` },
        { t: "code", code: `name = "  Ananya Rao  "
print(name.upper())
print(name.lower())
print(name.strip())
print(name)`, run: true },
        { t: "tip", html: `<code>.strip()</code> removes spaces from both ends. It's perfect for cleaning up what users type, since people often add stray spaces.` },
        { t: "analogy", html: `If a string is a phone, methods are its apps. You "open the app" with a dot: <code>message.upper()</code> opens the "make everything capitals" app. The brackets at the end are the "tap" that runs it, so don't forget them!` },
        { t: "text", html: `<h3>Searching and replacing</h3>` },
        { t: "code", code: `s = "I like cats. cats are great."
print(s.replace("cats", "dogs"))
print(s.count("cats"))
print(s.find("like"))
print(s.find("zebra"))
print(s.startswith("I"))
print(s.endswith("!"))`, run: true },
        { t: "table", head: ["Method", "What it does"], rows: [
          ["<code>.upper()</code> / <code>.lower()</code>", "all capitals / all lowercase"],
          ["<code>.strip()</code>", "remove spaces at both ends"],
          ["<code>.replace(a, b)</code>", "replace every a with b"],
          ["<code>.count(x)</code>", "how many times x appears"],
          ["<code>.find(x)</code>", "index where x first appears, or -1 if not found"],
          ["<code>.startswith(x)</code> / <code>.endswith(x)</code>", "True or False"],
          ["<code>.isdigit()</code>", "True if every character is a digit"],
          ["<code>.split()</code>", "break into a list of words"],
          ["<code>sep.join(list)</code>", "glue a list of strings together with sep"],
        ]},
        { t: "text", html: `<h3>split and join</h3><p><code>.split()</code> breaks a string into a <b>list</b> of pieces (you'll learn all about lists in Module 6). With no argument it splits on spaces; you can also give a separator. <code>.join()</code> does the opposite.</p>` },
        { t: "code", code: `sentence = "I am learning Python"
words = sentence.split()
print(words)
print(len(words))
print("-".join(words))
print("2026-12-16".split("-"))`, run: true },
        { t: "text", html: `<p>You can chain methods: each one works on the result of the one before.</p>` },
        { t: "code", code: `messy = "   HeLLo WoRLD   "
print(messy.strip().lower())`, run: true },
        { t: "predict", code: `s = "banana"
print(s.count("a"))
print(s.find("n"))
print(s.replace("a", "o"))`, answer: "3\n2\nbonono", explain: `There are three a's. The first n is at index 2 (b=0, a=1, n=2). replace swaps every a for an o.` },
        { t: "warn", html: `Methods don't change the original string. <code>name.upper()</code> on its own line does nothing useful. Store the result: <code>name = name.upper()</code>.` },
        { t: "quiz", q: "What does <code>\"42\".isdigit()</code> give, and what about <code>\"4.2\".isdigit()</code>?", options: ["True and True", "True and False", "False and False", "42 and 4.2"], answer: 1, explain: "The dot in \"4.2\" isn't a digit, so isdigit() is False. It's a handy way to check input before using int()." },
      ],
      simpler: `<p>Methods are little helpers that come attached to every piece of text. Just put a dot after the text and name the helper: <code>.upper()</code> shouts it, <code>.strip()</code> trims the edges, <code>.replace("a", "b")</code> swaps letters, <code>.split()</code> cuts it into words.</p>`,
      exercises: [
        {
          id: "m03-l4-e1",
          title: "Clean the username",
          prompt: `<p>Users type usernames messily. Ask for one (prompt <code>Username: </code>), remove spaces at both ends, make it lowercase, and print it:</p><pre class="expected">Username:   CoolCoder99  \ncoolcoder99</pre>`,
          starter: ``,
          inputs: ["  CoolCoder99  "],
          hints: [
            "<code>.strip()</code> removes the spaces and <code>.lower()</code> makes it lowercase.",
            "Chain them: <code>name.strip().lower()</code>",
          ],
          solution: `name = input("Username: ")\nprint(name.strip().lower())`,
          explain: `<p>Chaining runs left to right: strip first, then lower the result. Real websites do exactly this before saving a username.</p>`,
          tests: `
for raw, want in [("  CoolCoder99  ", "coolcoder99"), ("ANNA", "anna"), ("   Py Lover ", "py lover")]:
    last = _run_with([raw]).rstrip("\\n").split("\\n")[-1]
    assert last == want, "For the input " + repr(raw) + " expected " + repr(want) + " but got " + repr(last)
`,
        },
        {
          id: "m03-l4-e2",
          title: "Word counter",
          prompt: `<p>Ask for a sentence (prompt <code>Sentence: </code>) and print how many words it has:</p><pre class="expected">Sentence: coding is really fun\n4 words</pre>`,
          starter: ``,
          inputs: ["coding is really fun"],
          hints: [
            "<code>.split()</code> turns the sentence into a list of words.",
            "<code>len()</code> works on lists too.",
            "<code>print(len(sentence.split()), \"words\")</code>",
          ],
          solution: `sentence = input("Sentence: ")\nprint(len(sentence.split()), "words")`,
          explain: `<p><code>.split()</code> gives a list like ['coding', 'is', 'really', 'fun'], and <code>len</code> counts its items. Bonus: split() with no argument ignores extra spaces, so "a   b" still counts as 2 words.</p>`,
          tests: `
for s, n in [("coding is really fun", 4), ("hello", 1), ("  lots   of   spaces  here ", 4)]:
    last = _run_with([s]).strip().split("\\n")[-1].strip()
    assert last == str(n) + " words", "For " + repr(s) + " expected '" + str(n) + " words' but got " + repr(last)
`,
        },
        {
          id: "m03-l4-e3",
          title: "Username from email",
          prompt: `<p>Ask for an email (prompt <code>Email: </code>) and print the part <b>before</b> the @, then the part after it:</p><pre class="expected">Email: ananya@example.com\nananya\nexample.com</pre><p>It must work for any email, whatever the length.</p>`,
          starter: ``,
          inputs: ["ananya@example.com"],
          hints: [
            "<code>.find(\"@\")</code> tells you the index of the @.",
            "Before it: <code>email[:at]</code>. After it: <code>email[at + 1:]</code>.",
            "Alternative: <code>email.split(\"@\")</code> gives a list of the two parts.",
          ],
          solution: `email = input("Email: ")\nat = email.find("@")\nprint(email[:at])\nprint(email[at + 1:])`,
          explain: `<p>Find the position of @, then slice around it. <code>at + 1</code> skips the @ itself. This combines methods and slicing, which is exactly how real text-processing code works.</p>`,
          tests: `
for e, a, b in [("ananya@example.com", "ananya", "example.com"), ("x@y.co", "x", "y.co"), ("sophie.lee@uni.ac.uk", "sophie.lee", "uni.ac.uk")]:
    lines = [l.strip() for l in _run_with([e]).strip().split("\\n")]
    assert lines[-2:] == [a, b], "For " + repr(e) + " expected " + a + " and " + b + " but got " + repr(lines[-2:])
`,
        },
      ],
      recap: [
        "Methods are used with a dot: <code>s.upper()</code>, <code>s.strip()</code>, <code>s.replace(a, b)</code>.",
        "<code>find</code> gives an index (-1 if missing); <code>count</code> counts; <code>startswith</code>/<code>isdigit</code> give True/False.",
        "<code>split()</code> makes a list; <code>\" \".join(list)</code> glues it back.",
        "Methods return a new string; store the result.",
      ],
    },

    {
      id: "m03-l5",
      title: "f-strings and formatting",
      minutes: 14,
      intro: "The modern, beautiful way to put variables into text.",
      body: [
        { t: "text", html: `<p>Joining text with <code>+</code> and <code>str()</code> gets messy fast. Python has a much nicer way: <b>f-strings</b>. Put an <code>f</code> before the quotes, and write variables inside curly braces <code>{ }</code>:</p>` },
        { t: "code", code: `name = "Ananya"
age = 21
print(f"My name is {name} and I am {age} years old.")`, run: true },
        { t: "analogy", html: `An f-string is a form with blanks to fill in: "My name is ___ and I am ___." The curly braces are the blanks, and Python fills each one with the value of what's inside.` },
        { t: "text", html: `<p>You can put any expression inside the braces, not just variable names, and you never need <code>str()</code>:</p>` },
        { t: "code", code: `price = 4.5
qty = 3
print(f"Total: {price * qty}")
print(f"Shouting: {'hello'.upper()}")`, run: true },
        { t: "text", html: `<h3>Formatting numbers</h3><p>After a colon inside the braces, you can control how a value looks. The most useful one is <code>:.2f</code>, meaning "a float with 2 decimal places":</p>` },
        { t: "code", code: `pi = 3.14159265
print(f"{pi:.2f}")
print(f"{pi:.4f}")
print(f"Price: £{9.5:.2f}")
print(f"{1234567:,}")`, run: true },
        { t: "text", html: `<p>You can also <b>pad</b> values to a fixed width, which is great for neat tables. <code>:&lt;10</code> left-aligns in 10 characters, <code>:&gt;10</code> right-aligns, <code>:^10</code> centres:</p>` },
        { t: "code", code: `print(f"[{'tea':<8}]")
print(f"[{'tea':>8}]")
print(f"[{'tea':^8}]")
print(f"{'Item':<8}{'Price':>6}")
print(f"{'Cake':<8}{3.5:>6.2f}")`, run: true },
        { t: "text", html: `<h3>Escape characters</h3><p>Some characters are written with a backslash. <code>\\n</code> means "new line" and <code>\\t</code> means "tab". <code>\\"</code> puts a quote mark inside a string.</p>` },
        { t: "code", code: `print("Line one\\nLine two")
print("Name:\\tAnanya")
print("She said \\"hi\\"")`, run: true },
        { t: "predict", code: `a = 7
b = 2
print(f"{a} / {b} = {a / b}")
print(f"{a / 3:.1f}")`, answer: "7 / 2 = 3.5\n2.3", explain: `The first braces show a, then b, then the result of a / b. In the second line, 7 / 3 is 2.333..., shown with 1 decimal place: 2.3.` },
        { t: "warn", html: `Forgetting the <code>f</code> is the most common f-string mistake: <code>"Hi {name}"</code> prints the braces literally.` },
        { t: "quiz", q: "What does <code>print(f\"{2.0 / 3:.2f}\")</code> show?", options: ["0.66", "0.67", "0.6666", "{2.0 / 3:.2f}"], answer: 1, explain: ":.2f rounds to 2 decimal places, so 0.6666... becomes 0.67." },
      ],
      simpler: `<p>Put an <b>f</b> in front of the quotes, and anything inside <code>{curly braces}</code> gets swapped for its value. <code>f"Hi {name}"</code> with name = "Ana" becomes "Hi Ana".</p>
<p>Add <code>:.2f</code> inside the braces to show exactly 2 decimals, like on a price tag.</p>`,
      exercises: [
        {
          id: "m03-l5-e1",
          title: "Introduce with an f-string",
          prompt: `<p>Using an <b>f-string</b> and the variables given, print:</p><pre class="expected">Hi, I'm Lena and I'm 23. Next year I'll be 24!</pre><p>Calculate next year's age inside the braces.</p>`,
          starter: `name = "Lena"\nage = 23\n`,
          hints: [
            "Start with <code>print(f\"...\")</code>.",
            "Put the variables in braces: <code>{name}</code>, <code>{age}</code>.",
            "You can calculate inside braces: <code>{age + 1}</code>.",
          ],
          solution: `name = "Lena"\nage = 23\nprint(f"Hi, I'm {name} and I'm {age}. Next year I'll be {age + 1}!")`,
          explain: `<p>The f-string fills in {name}, {age} and {age + 1}. Because it uses double quotes on the outside, the apostrophes in I'm are fine.</p>`,
          tests: `
assert _output.strip() == "Hi, I'm Lena and I'm 23. Next year I'll be 24!", "Expected:\\nHi, I'm Lena and I'm 23. Next year I'll be 24!\\nGot:\\n" + _output.strip()
assert 'f"' in _src or "f'" in _src, "Use an f-string (put f before the quotes)."
assert "24" not in _src, "Calculate next year's age with {age + 1} instead of typing 24."
`,
        },
        {
          id: "m03-l5-e2",
          title: "Receipt line",
          prompt: `<p>Ask for an item name (<code>Item: </code>), its price (<code>Price: </code>) and quantity (<code>Qty: </code>). Print a receipt line with the total to <b>2 decimal places</b>:</p><pre class="expected">Item: coffee\nPrice: 2.5\nQty: 3\n3 x coffee = £7.50</pre>`,
          starter: ``,
          inputs: ["coffee", "2.5", "3"],
          hints: [
            "Price needs <code>float()</code>, quantity needs <code>int()</code>.",
            "Format the total with <code>:.2f</code> inside the braces.",
            "<code>print(f\"{qty} x {item} = £{price * qty:.2f}\")</code>",
          ],
          solution: `item = input("Item: ")\nprice = float(input("Price: "))\nqty = int(input("Qty: "))\nprint(f"{qty} x {item} = £{price * qty:.2f}")`,
          explain: `<p><code>:.2f</code> always shows exactly two decimals, so 7.5 appears as 7.50, the way money should look.</p>`,
          tests: `
for ins, want in [(["coffee", "2.5", "3"], "3 x coffee = £7.50"), (["cake", "3", "2"], "2 x cake = £6.00"), (["tea", "1.333", "3"], "3 x tea = £4.00")]:
    last = _run_with(ins).strip().split("\\n")[-1].strip()
    assert last == want, "With inputs " + repr(ins) + " expected " + repr(want) + " but got " + repr(last)
`,
        },
        {
          id: "m03-l5-e3",
          title: "A neat little table",
          prompt: `<p>Print this table using f-string padding. The names are left-aligned in 10 characters, the scores right-aligned in 5:</p><pre class="expected">Name      Score\nAnanya       95\nSam           8</pre>`,
          starter: `name1 = "Ananya"\nscore1 = 95\nname2 = "Sam"\nscore2 = 8\n`,
          hints: [
            "Left-align in 10: <code>{name1:&lt;10}</code>. Right-align in 5: <code>{score1:&gt;5}</code>.",
            "For the header you can pad text too: <code>{'Name':&lt;10}{'Score':&gt;5}</code>.",
            "Three print lines: header, then one per person.",
          ],
          solution: `name1 = "Ananya"\nscore1 = 95\nname2 = "Sam"\nscore2 = 8\nprint(f"{'Name':<10}{'Score':>5}")\nprint(f"{name1:<10}{score1:>5}")\nprint(f"{name2:<10}{score2:>5}")`,
          explain: `<p>Padding makes every column a fixed width, so things line up however long each name or number is. <code>&lt;</code> points left (left-align) and <code>&gt;</code> points right (right-align).</p>`,
          tests: `
want = ["Name      Score", "Ananya       95", "Sam           8"]
got = _output.rstrip("\\n").split("\\n")
assert got == want, "Expected:\\n" + "\\n".join(want) + "\\n\\nGot:\\n" + "\\n".join(got) + "\\n\\nCheck the widths: 10 for names, 5 for scores."
`,
        },
      ],
      recap: [
        "f-strings: <code>f\"Hi {name}\"</code>; any expression can go in the braces.",
        "<code>{x:.2f}</code> shows 2 decimals; <code>{x:,}</code> adds thousands commas.",
        "Padding: <code>{x:&lt;10}</code> left, <code>{x:&gt;10}</code> right, <code>{x:^10}</code> centre.",
        "<code>\\n</code> new line, <code>\\t</code> tab, <code>\\\"</code> quote.",
      ],
    },
  ],
});

// ── Enrichment: extra explanation, real-life examples, common mistakes, walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m03");
  const L = (id) => m.lessons.find(l => l.id === id);
  const E = (id) => m.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const add = (id, blocks) => { const b = L(id).body; let i = b.length; for (let j = b.length - 1; j >= 0; j--) if (b[j].t === "quiz") { i = j; break; } b.splice(i, 0, ...blocks); };
  const simpler = (id, html) => { L(id).simpler += html; };
  const walk = (id, html, ...hints) => { const e = E(id); e.explain += html; e.hints.push(...hints); };

  // ── Lesson 1: string basics ──
  add("m03-l1", [
    { t: "text", html: `<h3>A string is a row of characters</h3><p>Python stores text as a sequence of characters in a row: letters, digits, spaces, punctuation, even emojis. The string <code>"Hi Hari!"</code> has 8 characters, because the space and the ! count too.</p><p>Three tools you'll use constantly:</p><ul><li><code>+</code> <b>joins</b> strings end to end. It never adds a space by itself: <code>"Ice" + "cream"</code> is <code>"Icecream"</code>. Add the space yourself: <code>"Ice" + " " + "cream"</code>.</li><li><code>*</code> <b>repeats</b> a string: <code>"ha" * 3</code> is <code>"hahaha"</code>.</li><li><code>len()</code> <b>counts</b> the characters: <code>len("Hi Hari!")</code> is 8.</li></ul><p>Let's walk through <code>greeting = "Hi" + " " + "Hari"</code>: Python joins "Hi" and " " into "Hi ", then joins that with "Hari" into "Hi Hari", and stores it. <code>len(greeting)</code> would then be 7.</p>` },
    { t: "code", code: `a = "Ice"\nb = "cream"\nprint(a + b)\nprint(a + " " + b)\nprint(len(a + " " + b))\nprint("ha" * 3)`, run: true },
    { t: "fun", html: `The old 280-character limit on X (Twitter) is basically <code>len(tweet) &lt;= 280</code>. Every "password must be at least 8 characters" message is <code>len(password) &gt;= 8</code>. And the "typing..." dots in WhatsApp? Just a string, shown and hidden.` },
    { t: "mistake", html: `<p>Joining text and a number with <code>+</code>:</p><pre class="code">age = 21\nprint("Age: " + age)</pre><p>This crashes with <code>TypeError: can only concatenate str (not "int") to str</code>. <code>+</code> can't glue text to a number. <b>Fix:</b> convert it, <code>"Age: " + str(age)</code>, or simply use a comma: <code>print("Age:", age)</code>.</p>` },
  ]);
  simpler("m03-l1", `<p>Think of a string as a bead necklace: each bead is one character, <code>+</code> ties two necklaces together, <code>*</code> makes copies, and <code>len()</code> counts the beads. Spaces are beads too!</p>`);
  walk("m03-l1-e1", `<p><b>Line by line:</b> <code>first + " " + last</code> joins three strings: "Grace", a single space, and "Hopper", giving "Grace Hopper". Print shows it. <code>len(full)</code> counts 5 + 1 + 6 = 12 characters, including the space.</p>`,
    `It looks like: <code>full = first + " " + last</code>, then <code>print(full)</code> and <code>print(len(full))</code>`);
  walk("m03-l1-e2", `<p><b>Line by line:</b> the title is stored from <code>input()</code> and printed. Then <code>len(title)</code> counts its characters (8 for "My Diary"), and <code>"=" * 8</code> repeats the = sign that many times, so the underline always matches, whatever title is typed.</p>`,
    `It looks like: <code>title = input("Title: ")</code>, <code>print(title)</code>, <code>print("=" * len(title))</code>`);

  // ── Lesson 2: indexing ──
  add("m03-l2", [
    { t: "text", html: `<h3>Why does counting start at 0?</h3><p>An index means "how many steps from the start". The first character is 0 steps from the start, so it's index 0. The second is 1 step away, index 1, and so on. For <code>name = "Hari"</code>:</p><ul><li><code>name[0]</code> is "H", <code>name[1]</code> is "a", <code>name[2]</code> is "r", <code>name[3]</code> is "i".</li><li>There are 4 characters, so the last index is 4 - 1 = 3. The rule is always <b>last index = len - 1</b>.</li></ul><p><b>Negative indexes</b> count from the end: <code>name[-1]</code> is the last character "i", <code>name[-2]</code> is "r". They're handy because you don't need to know how long the string is.</p><p>Square brackets after a string mean "give me the character at this position". It's one of the most used things in all of programming, and you'll use the same idea with lists soon.</p>` },
    { t: "code", code: `name = "Hari"\nprint(name[0])\nprint(name[3])\nprint(name[-1])\nprint(len(name))`, run: true },
    { t: "fun", html: `When a contact has no photo, your phone shows a circle with their first letter: that's <code>name[0]</code>. Banking apps show your card as "ending in 4821", which is grabbing the last characters with negative indexes.` },
    { t: "mistake", html: `<p>Using the length as an index:</p><pre class="code">word = "cat"\nprint(word[len(word)])</pre><p>This gives <code>IndexError: string index out of range</code>. "cat" has length 3, but its indexes are 0, 1 and 2, so there's no index 3. <b>Fix:</b> <code>word[len(word) - 1]</code>, or the easy way, <code>word[-1]</code>.</p>` },
  ]);
  simpler("m03-l2", `<p>Imagine a row of 4 numbered seats in a cinema, but the numbering starts at 0: seats 0, 1, 2, 3. The last seat is number 3, one less than the number of seats. And seat -1 is just a shortcut for "the last seat".</p>`);
  walk("m03-l2-e1", `<p><b>Line by line:</b> <code>first[0]</code> is "M" and <code>last[0]</code> is "C". The <code>+</code> joins them with dots in between: "M" + "." + "C" + ".", giving "M.C.". Because it uses index 0, it works for any names.</p>`,
    `It looks like: <code>print(first[0] + "." + last[0] + ".")</code>`);
  walk("m03-l2-e2", `<p><b>Line by line:</b> the word is stored from <code>input()</code>. <code>word[0]</code> is always the first letter. <code>word[-1]</code> is always the last letter, however long the word is. The comma in print puts a space between them.</p>`,
    `It looks like: <code>print(word[0], word[-1])</code>`);
  walk("m03-l2-e3", ``, `It looks like: <code>print(word[len(word) // 2])</code>`);

  // ── Lesson 3: slicing ──
  add("m03-l3", [
    { t: "text", html: `<h3>Reading a slice, slowly</h3><p><code>text[start:stop]</code> gives the characters from <b>start</b> up to, but <b>not including</b>, <b>stop</b>. Let's do <code>"Python"[1:4]</code> by counting:</p><ol><li>Indexes: P=0, y=1, t=2, h=3, o=4, n=5.</li><li>Start at 1 (y), keep going while the index is less than 4: y, t, h.</li><li>Result: <code>"yth"</code>.</li></ol><p>Why leave out the stop? Because then <b>stop - start = how many characters you get</b>: 4 - 1 = 3. It also means <code>text[:3]</code> and <code>text[3:]</code> fit together perfectly with nothing missing or doubled.</p><p>Leave a number out and Python fills it in: no start means "from the beginning", no stop means "to the end". The optional third number is the <b>step</b>: <code>[::2]</code> takes every second character, and <code>[::-1]</code> walks backwards, which reverses the string.</p>` },
    { t: "code", code: `word = "Butterfly"\nprint(word[0:6])\nprint(word[6:])\nprint(word[:3])\nprint(word[::-1])`, run: true },
    { t: "predict", code: `s = "sunshine"\nprint(s[:3], s[3:])`, answer: "sun shine", explain: "s[:3] goes from the start up to (not including) index 3: s, u, n. s[3:] starts at index 3 and goes to the end: shine. Together they make the whole word." },
    { t: "fun", html: `Banking apps hide your card number as <b>**** 4821</b> by slicing off the last four digits with <code>card[-4:]</code>. Photo apps check if a file is a picture with <code>filename[-4:] == ".jpg"</code>. Slicing is everyday programming.` },
    { t: "mistake", html: `<p>Expecting the stop index to be included:</p><pre class="code">print("Python"[0:2])</pre><p>This prints <b>Py</b>, not "Pyt". The stop is always left out. <b>Fix:</b> use stop = the last index you want + 1. For "Pyt" (indexes 0 to 2), write <code>"Python"[0:3]</code>.</p>` },
  ]);
  walk("m03-l3-e1", `<p><b>Line by line:</b> <code>email[:6]</code> starts at the beginning and stops before index 6, giving the 6 characters "ananya". <code>email[-11:]</code> starts 11 characters from the end and goes to the end, giving "example.com".</p>`,
    `It looks like: <code>print(email[:6])</code> and <code>print(email[-11:])</code>`);
  walk("m03-l3-e2", `<p><b>Line by line:</b> <code>word[::-1]</code> walks through the word backwards (step -1) and builds the reversed copy. Then <code>word == word[::-1]</code> compares the word with its reverse: True for "level", False for "hello".</p>`,
    `It looks like: <code>print(word[::-1])</code> then <code>print(word == word[::-1])</code>`);
  walk("m03-l3-e3", `<p><b>Line by line:</b> <code>msg[::2]</code> leaves out start and stop, so it covers the whole string, and the step 2 takes index 0, 2, 4, 6... The junk letters sit at the odd positions, so they're skipped, and the hidden message appears.</p>`,
    `It looks like: <code>print(msg[::step])</code>`);

  // ── Lesson 4: methods ──
  add("m03-l4", [
    { t: "text", html: `<h3>How methods work</h3><p>A method is an action that belongs to a value. You write the value, a dot, the method name and brackets: <code>text.upper()</code>. Read it as "text, please make an uppercase version of yourself".</p><p>One important rule: strings can never change. A method doesn't edit the string, it <b>gives you back a new one</b>. So if you want to keep the result, store it: <code>name = name.strip()</code>.</p><p>You can also <b>chain</b> methods, and Python runs them left to right. For <code>"  Hello ".strip().lower()</code>:</p><ol><li><code>.strip()</code> removes the spaces at both ends: "Hello".</li><li><code>.lower()</code> runs on that result: "hello".</li></ol><p><code>.split()</code> is special because it gives back a <b>list</b> of words, not a string, which is why <code>len(sentence.split())</code> counts words.</p>` },
    { t: "code", code: `msg = "  I Love Python  "\nprint(msg.strip())\nprint(msg.lower())\nprint(msg.replace("Python", "Hari"))\nprint(msg.split())`, run: true },
    { t: "fun", html: `When you log in to most websites, they quietly do <code>email.strip().lower()</code> so that " Hari@Gmail.com" and "hari@gmail.com" count as the same account. Search bars use the same trick so "PIZZA" and "pizza" find the same results.` },
    { t: "mistake", html: `<p>Calling a method but not keeping the result:</p><pre class="code">name = "hari"\nname.upper()\nprint(name)</pre><p>This still prints <b>hari</b>. <code>.upper()</code> made a new string "HARI" and nobody stored it. <b>Fix:</b> <code>name = name.upper()</code>. (And don't forget the brackets: <code>name.upper</code> without <code>()</code> doesn't run the method at all.)</p>` },
  ]);
  simpler("m03-l4", `<p>A method is like asking a friend to do something: <code>word.upper()</code> means "word, shout yourself!". Your friend gives you a shouted copy, but the original stays the same unless you replace it.</p>`);
  walk("m03-l4-e1", `<p><b>Line by line:</b> the messy text is stored in <code>name</code>. <code>.strip()</code> removes the spaces at the ends, then <code>.lower()</code> runs on that result and makes every letter small. Print shows the clean version.</p>`,
    `It looks like: <code>print(name.strip().lower())</code>`);
  walk("m03-l4-e2", `<p>Line by line, <code>sentence.split()</code> splits on spaces into a list, <code>len()</code> counts the list, and print adds the word "words" after the number.</p>`,
    `It looks like: <code>print(len(sentence.split()), "words")</code>`);
  walk("m03-l4-e3", `<p><b>Line by line:</b> <code>email.find("@")</code> gives the position of the @, for example 6. <code>email[:at]</code> is everything before it. <code>email[at + 1:]</code> starts one place after the @, so the @ itself isn't printed.</p>`,
    `It looks like: <code>at = email.find("@")</code>, then <code>print(email[:at])</code> and <code>print(email[at + 1:])</code>`);

  // ── Lesson 5: f-strings ──
  add("m03-l5", [
    { t: "text", html: `<h3>Why f-strings are the best way to build text</h3><p>Compare these two ways of saying the same thing:</p><pre class="code">print("Hi " + name + ", you are " + str(age) + "!")\nprint(f"Hi {name}, you are {age}!")</pre><p>The f-string is shorter, easier to read, and converts numbers for you. Put an <code>f</code> just before the opening quote, then anything inside <code>{ }</code> is worked out by Python and dropped into the text.</p><p><b>Format codes</b> go after a colon inside the braces:</p><ul><li><code>{price:.2f}</code>: <code>.2</code> means two decimals, <code>f</code> means "show as a decimal number". 3.5 becomes 3.50.</li><li><code>{name:&lt;10}</code>: left-align in a space 10 characters wide. <code>&gt;</code> right-aligns, <code>^</code> centres.</li></ul><p>You can put calculations inside too: <code>{price * 2:.2f}</code> multiplies first, then formats.</p>` },
    { t: "code", code: `item = "latte"\nprice = 3.5\nprint(f"One {item} costs £{price:.2f}")\nprint(f"Two cost £{price * 2:.2f}")`, run: true },
    { t: "fun", html: `Every notification like <b>"Hi Hari, your order #1234 is on its way!"</b> is a template with blanks filled in, which is exactly what an f-string is. The app has one template and fills in the name and order number for millions of different people.` },
    { t: "mistake", html: `<p>Forgetting the <code>f</code>:</p><pre class="code">name = "Hari"\nprint("Hi {name}!")</pre><p>This prints <b>Hi {name}!</b>, braces and all, because without the f the braces are just ordinary characters. <b>Fix:</b> <code>print(f"Hi {name}!")</code>.</p>` },
  ]);
  simpler("m03-l5", `<p>An f-string is a fill-in-the-blanks card. The <code>f</code> says "this card has blanks", and each <code>{ }</code> is a blank that Python fills with the value inside it.</p>`);
  walk("m03-l5-e1", `<p><b>Line by line:</b> the <code>f</code> before the quote switches on the blanks. <code>{name}</code> becomes Lena, <code>{age}</code> becomes 23, and <code>{age + 1}</code> is calculated first, then shown as 24. The apostrophes are fine because the string uses double quotes.</p>`,
    `It looks like: <code>print(f"Hi, I'm {name} and ... {age + 1}!")</code>`);
  walk("m03-l5-e2", `<p><b>Line by line:</b> the item stays as text, the price is converted with <code>float</code> and the quantity with <code>int</code>. In the f-string, <code>{price * qty:.2f}</code> multiplies first and then shows the answer with exactly two decimals: 2.5 × 3 becomes 7.50.</p>`,
    `It looks like: <code>print(f"{qty} x {item} = £{price * qty:.2f}")</code>`);
  walk("m03-l5-e3", ``, `It looks like three lines of the shape <code>print(f"{left:&lt;10}{right:&gt;5}")</code>`);
})();
