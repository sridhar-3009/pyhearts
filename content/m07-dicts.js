COURSE.add({
  id: "m07",
  title: "Dictionaries & Sets",
  tagline: "Look things up by name, count anything, and handle unique values.",
  lessons: [
    {
      id: "m07-l1",
      title: "Dictionaries: looking things up",
      minutes: 13,
      intro: "Store values under names (keys) instead of positions.",
      body: [
        { t: "text", html: `<p>Lists are great when order matters, but finding something means remembering its position. What if you want to look up someone's phone number <b>by their name</b>? That's what a <b>dictionary</b> (or <b>dict</b>) is for.</p>
<p>A dictionary stores <b>key: value</b> pairs. You give it the key, it gives you the value.</p>` },
        { t: "code", code: `ages = {"Asha": 24, "Leo": 31, "Mira": 19}\nprint(ages["Leo"])\nprint(len(ages), "people")\nprint(ages)`, run: true },
        { t: "analogy", html: `A real dictionary: you look up a <b>word</b> (the key) and find its <b>meaning</b> (the value). You never ask "what's word number 4,312?"; you go straight to the word.` },
        { t: "text", html: `<p>Dictionaries use <b>curly brackets</b> <code>{ }</code>. Each key is followed by a colon and its value, and pairs are separated by commas. Keys are usually strings, but numbers and tuples work too. Values can be anything at all.</p>
<h3>Adding and changing</h3><p>Assigning to a key adds it if it's new, or replaces the value if it already exists:</p>` },
        { t: "code", code: `stock = {"apples": 5, "pears": 2}\nstock["bananas"] = 12   # new key: added\nstock["apples"] = 7     # existing key: replaced\nstock["pears"] += 3     # update using the old value\ndel stock["bananas"]    # remove a key\nprint(stock)`, run: true },
        { t: "text", html: `<h3>Missing keys</h3><p>Asking for a key that isn't there is a <code>KeyError</code>:</p>` },
        { t: "code", code: `ages = {"Asha": 24}\nprint(ages["Bob"])`, run: true, error: true },
        { t: "text", html: `<p>Two safe ways to avoid that: check with <code>in</code> first, or use <code>.get()</code>, which returns a default (normally <code>None</code>) when the key is missing.</p>` },
        { t: "code", code: `ages = {"Asha": 24, "Leo": 31}\nif "Bob" in ages:\n    print(ages["Bob"])\nelse:\n    print("No Bob here")\nprint(ages.get("Leo"))\nprint(ages.get("Bob"))\nprint(ages.get("Bob", "unknown"))`, run: true },
        { t: "tip", html: `<code>in</code> on a dictionary checks the <b>keys</b>, not the values. <code>24 in ages</code> is False even though 24 is one of the values.` },
        { t: "warn", html: `Keys are unique. If you write the same key twice, the last one wins: <code>{"a": 1, "a": 2}</code> is just <code>{"a": 2}</code>.` },
        { t: "predict", code: `d = {"x": 1, "y": 2}\nd["z"] = d["x"] + d["y"]\nd["x"] = 10\nprint(d)\nprint(d.get("w", 0))`, answer: "{'x': 10, 'y': 2, 'z': 3}\n0", explain: "z is calculated with the OLD x (1 + 2 = 3). Then x is replaced by 10; replacing a key keeps its original position. w doesn't exist, so get returns the default 0." },
        { t: "quiz", q: "What does <code>{\"cat\": 3, \"dog\": 5}[\"dog\"]</code> give?", options: ["1", "5", "\"dog\"", "KeyError"], answer: 1, explain: "Square brackets with a key look up its value: dog maps to 5." },
      ],
      simpler: `<p>A dictionary is a set of labelled boxes. Each box has a label (the key) and something inside (the value).</p><ul><li><code>d["label"]</code> = open the box with that label.</li><li><code>d["label"] = x</code> = put x in that box (making the box if it's new).</li><li><code>d.get("label")</code> = open it if it exists, otherwise just say None instead of crashing.</li></ul>`,
      exercises: [
        {
          id: "m07-l1-e1",
          title: "Update the menu",
          prompt: `<p>Using the <code>menu</code> dictionary:</p><ol><li>Add <code>"tiramisu"</code> with price <code>6.5</code>.</li><li>Change the price of <code>"pizza"</code> to <code>11</code>.</li><li>Remove <code>"soup"</code>.</li></ol><p>Then print the price of pasta and the whole menu.</p><pre class="expected">9\n{'pizza': 11, 'pasta': 9, 'tiramisu': 6.5}</pre>`,
          starter: `menu = {"pizza": 10, "soup": 5, "pasta": 9}\n`,
          hints: ["Add or change with <code>menu[key] = value</code>.", "Remove with <code>del menu[\"soup\"]</code> or <code>menu.pop(\"soup\")</code>.", "Print <code>menu[\"pasta\"]</code>, then <code>menu</code>."],
          solution: `menu = {"pizza": 10, "soup": 5, "pasta": 9}\nmenu["tiramisu"] = 6.5\nmenu["pizza"] = 11\ndel menu["soup"]\nprint(menu["pasta"])\nprint(menu)`,
          explain: `<p>The same <code>menu[key] = value</code> syntax adds new keys and changes existing ones. <code>del</code> removes a pair completely.</p>`,
          tests: `
assert menu == {"pizza": 11, "pasta": 9, "tiramisu": 6.5}, "menu should be {'pizza': 11, 'pasta': 9, 'tiramisu': 6.5} but it is " + repr(menu)
lines = _output.strip().split("\\n")
assert lines[0].strip() == "9", "First print the price of pasta (9). Your first line was " + repr(lines[0])
`,
        },
        {
          id: "m07-l1-e2",
          title: "Phone book lookup",
          prompt: `<p>Ask for a name with <code>input()</code> (no prompt text). If it's in <code>phone_book</code>, print the number. If not, print <code>No number for NAME</code>.</p>`,
          starter: `phone_book = {"Mum": "0123 456", "Priya": "0777 111", "Dentist": "0200 999"}\nname = input()\n`,
          inputs: ["Priya"],
          hints: ["Check <code>if name in phone_book:</code> before looking it up.", "Or use <code>phone_book.get(name)</code> and check whether it's None."],
          solution: `phone_book = {"Mum": "0123 456", "Priya": "0777 111", "Dentist": "0200 999"}\nname = input()\nif name in phone_book:\n    print(phone_book[name])\nelse:\n    print(f"No number for {name}")`,
          explain: `<p>Checking with <code>in</code> first means we never ask for a key that isn't there, so no KeyError.</p>`,
          tests: `
for nm, want in [("Priya", "0777 111"), ("Mum", "0123 456"), ("Santa", "No number for Santa")]:
    got = _run_with([nm]).strip().split("\\n")[-1].strip()
    assert got == want, "For " + nm + " expected " + repr(want) + " but got " + repr(got)
`,
        },
        {
          id: "m07-l1-e3",
          title: "Translator",
          prompt: `<p>Translate the English <code>sentence</code> to Spanish word by word using <code>dictionary</code>. Words that aren't in the dictionary stay as they are. Store the result in <code>spanish</code> (a string) and print it.</p><pre class="expected">yo amo el python</pre>`,
          starter: `dictionary = {"i": "yo", "love": "amo", "the": "el", "cat": "gato"}\nsentence = "i love the python"\n`,
          hints: ["<code>sentence.split()</code> gives a list of words.", "For each word, <code>dictionary.get(word, word)</code> returns the translation, or the word itself if missing.", "Collect translated words in a list and join them: <code>\" \".join(words)</code>."],
          solution: `dictionary = {"i": "yo", "love": "amo", "the": "el", "cat": "gato"}\nsentence = "i love the python"\nwords = []\nfor w in sentence.split():\n    words.append(dictionary.get(w, w))\nspanish = " ".join(words)\nprint(spanish)`,
          explain: `<p><code>.get(w, w)</code> is a neat trick: if the word has a translation, use it, otherwise fall back to the word itself. Split, transform each part, join back together: a very common pattern for text.</p>`,
          tests: `
assert spanish == "yo amo el python", "spanish should be 'yo amo el python' but it is " + repr(spanish)
src2 = _src.replace('"i love the python"', '"the cat and the dog"')
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("spanish") == "el gato and el dog", "It should work for any sentence. With 'the cat and the dog' you got " + repr(g2.get("spanish"))
`,
        },
      ],
      recap: ["A dict maps keys to values: <code>{\"key\": value}</code>.", "<code>d[k]</code> reads, <code>d[k] = v</code> adds or changes, <code>del d[k]</code> removes.", "<code>k in d</code> checks keys; <code>d.get(k, default)</code> avoids KeyError.", "Keys are unique."],
    },

    {
      id: "m07-l2",
      title: "Looping through dictionaries",
      minutes: 11,
      intro: "Visit every key, every value, or every pair.",
      body: [
        { t: "text", html: `<p>A <code>for</code> loop over a dictionary gives you its <b>keys</b>, in the order they were added:</p>` },
        { t: "code", code: `prices = {"tea": 2.5, "cake": 3.0, "juice": 2.0}\nfor item in prices:\n    print(item, "costs", prices[item])`, run: true },
        { t: "text", html: `<p>There are three views you can loop over, depending on what you need:</p>` },
        { t: "table", head: ["Method", "Gives you", "Example"], rows: [
          ["<code>d.keys()</code>", "each key", "tea, cake, juice"], ["<code>d.values()</code>", "each value", "2.5, 3.0, 2.0"], ["<code>d.items()</code>", "each (key, value) pair", "('tea', 2.5), ..."],
        ]},
        { t: "code", code: `prices = {"tea": 2.5, "cake": 3.0, "juice": 2.0}\nfor item, price in prices.items():\n    print(f"{item:<6} {price:.2f}")\n\nprint("Total:", sum(prices.values()))\nprint("Items:", list(prices.keys()))`, run: true },
        { t: "tip", html: `<code>.items()</code> with unpacking (<code>for key, value in d.items()</code>) is the one you'll use most. In f-strings, <code>{price:.2f}</code> shows 2 decimal places and <code>{item:&lt;6}</code> pads to 6 characters.` },
        { t: "analogy", html: `Looping over a dict is like going through a photo album where each photo has a caption. <code>keys()</code> reads only the captions, <code>values()</code> looks only at the photos, and <code>items()</code> gives you both together.` },
        { t: "text", html: `<h3>Finding the key with the biggest value</h3>` },
        { t: "code", code: `votes = {"pizza": 12, "sushi": 19, "tacos": 7}\nbest = None\nfor food, n in votes.items():\n    if best is None or n > votes[best]:\n        best = food\nprint("Winner:", best)\n\n# shortcut: compare keys by their value\nprint("Winner:", max(votes, key=votes.get))`, run: true },
        { t: "warn", html: `Like lists, don't add or remove keys while looping over the same dict. Python will stop you with a RuntimeError.` },
        { t: "predict", code: `stock = {"a": 3, "b": 0, "c": 5}\nfor k, v in stock.items():\n    if v == 0:\n        continue\n    print(k * v)`, answer: "aaa\nccccc", explain: "b is skipped because its value is 0. For the others, a string times a number repeats it: 'a' * 3 and 'c' * 5." },
        { t: "quiz", q: "<code>for x in {\"a\": 1, \"b\": 2}:</code> — what is x on each round?", options: ["1, then 2", "\"a\", then \"b\"", "(\"a\", 1), then (\"b\", 2)", "The whole dict"], answer: 1, explain: "Looping directly over a dict gives its keys. Use .values() for values and .items() for pairs." },
      ],
      simpler: `<p>Three ways to walk through a dictionary:</p><ul><li><code>for k in d:</code> just the labels.</li><li><code>for v in d.values():</code> just the contents.</li><li><code>for k, v in d.items():</code> labels and contents together. Use this one when in doubt.</li></ul>`,
      exercises: [
        {
          id: "m07-l2-e1",
          title: "Price list",
          prompt: `<p>Print every item in <code>cart</code> and its cost (price x quantity, using <code>prices</code>), then the total:</p><pre class="expected">bread: 2.4\nmilk: 1.1\neggs: 6.0\nTotal: 9.5</pre><p>Round money to 2 decimal places with <code>round()</code>.</p>`,
          starter: `prices = {"bread": 1.2, "milk": 1.1, "eggs": 0.5, "jam": 3.0}\ncart = {"bread": 2, "milk": 1, "eggs": 12}\n`,
          hints: ["Loop over the cart: <code>for item, qty in cart.items():</code>", "Look up the price with <code>prices[item]</code>.", "Keep a total accumulator."],
          solution: `prices = {"bread": 1.2, "milk": 1.1, "eggs": 0.5, "jam": 3.0}\ncart = {"bread": 2, "milk": 1, "eggs": 12}\ntotal = 0\nfor item, qty in cart.items():\n    cost = prices[item] * qty\n    total += cost\n    print(f"{item}: {round(cost, 2)}")\nprint(f"Total: {round(total, 2)}")`,
          explain: `<p>Two dictionaries working together: the cart says how many, the price list says how much. Looking up one dict's key in another is extremely common in real programs.</p>`,
          tests: `
got = [l.strip() for l in _output.strip().split("\\n")]
assert got == ["bread: 2.4", "milk: 1.1", "eggs: 6.0", "Total: 9.5"], "Expected:\\nbread: 2.4\\nmilk: 1.1\\neggs: 6.0\\nTotal: 9.5\\nYou printed:\\n" + _output
src2 = _src.replace('cart = {"bread": 2, "milk": 1, "eggs": 12}', 'cart = {"jam": 2}')
if src2 != _src:
    _r, p = _capture(exec, src2, {})
    assert [l.strip() for l in p.strip().split("\\n")] == ["jam: 6.0", "Total: 6.0"], "It should work for any cart. With {'jam': 2} you printed:\\n" + p
`,
        },
        {
          id: "m07-l2-e2",
          title: "Who passed?",
          prompt: `<p>Build a list <code>passed</code> of the names in <code>results</code> with a score of 50 or more, and work out <code>top</code>: the name with the highest score. Print both.</p><pre class="expected">['Asha', 'Mira', 'Dev']\nMira</pre>`,
          starter: `results = {"Asha": 67, "Leo": 42, "Mira": 91, "Dev": 50, "Sam": 18}\n`,
          hints: ["Loop with <code>.items()</code> and append names where score >= 50.", "For top, keep a 'best so far' name, or use <code>max(results, key=results.get)</code>."],
          solution: `results = {"Asha": 67, "Leo": 42, "Mira": 91, "Dev": 50, "Sam": 18}\npassed = []\ntop = None\nfor name, score in results.items():\n    if score >= 50:\n        passed.append(name)\n    if top is None or score > results[top]:\n        top = name\nprint(passed)\nprint(top)`,
          explain: `<p>One loop does two jobs: filtering into a list, and tracking the best so far. <code>top is None</code> handles the very first name.</p>`,
          tests: `
assert passed == ["Asha", "Mira", "Dev"], "passed should be ['Asha', 'Mira', 'Dev'] but it is " + repr(passed)
assert top == "Mira", "top should be 'Mira' but it is " + repr(top)
src2 = _src.replace('{"Asha": 67, "Leo": 42, "Mira": 91, "Dev": 50, "Sam": 18}', '{"Zed": 10, "Amy": 99}')
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("passed") == ["Amy"] and g2.get("top") == "Amy", "It should work for any results. With {'Zed': 10, 'Amy': 99} you got passed=" + repr(g2.get("passed")) + ", top=" + repr(g2.get("top"))
`,
        },
      ],
      recap: ["<code>for k in d</code> loops over keys.", "<code>d.values()</code> for values, <code>d.items()</code> for (key, value) pairs.", "<code>max(d, key=d.get)</code> finds the key with the biggest value."],
    },

    {
      id: "m07-l3",
      title: "The counting pattern",
      minutes: 13,
      intro: "Count how often everything appears: one of the most useful tricks in coding.",
      body: [
        { t: "text", html: `<p>How many times does each word appear in a book? Which colour is most popular in a survey? These are all <b>frequency</b> questions, and dictionaries answer them beautifully. The key is the thing, the value is how many times you've seen it.</p>` },
        { t: "code", code: `fruits = ["apple", "kiwi", "apple", "fig", "kiwi", "apple"]\ncounts = {}\nfor f in fruits:\n    if f in counts:\n        counts[f] += 1\n    else:\n        counts[f] = 1\nprint(counts)`, run: true },
        { t: "table", caption: "Trace", head: ["f", "already in counts?", "counts after"], rows: [
          ["apple", "No", "{apple: 1}"], ["kiwi", "No", "{apple: 1, kiwi: 1}"], ["apple", "Yes", "{apple: 2, kiwi: 1}"], ["fig", "No", "{apple: 2, kiwi: 1, fig: 1}"], ["kiwi", "Yes", "{apple: 2, kiwi: 2, fig: 1}"], ["apple", "Yes", "{apple: 3, kiwi: 2, fig: 1}"],
        ]},
        { t: "analogy", html: `It's a tally chart on paper. When you see a new thing, write its name and one mark. When you see it again, add another mark next to its name.` },
        { t: "text", html: `<h3>The shorter way</h3><p>Using <code>.get</code> with a default of 0, the if/else disappears: "take the current count (or 0 if it's new) and add 1".</p>` },
        { t: "code", code: `text = "hello world"\ncounts = {}\nfor ch in text:\n    if ch != " ":\n        counts[ch] = counts.get(ch, 0) + 1\nprint(counts)\nprint("Most common:", max(counts, key=counts.get))`, run: true },
        { t: "tip", html: `Python also has a ready-made counter: <code>from collections import Counter</code>, then <code>Counter(fruits)</code>. It's good to know, but write it by hand first so you truly understand it. Interviewers love this question.` },
        { t: "text", html: `<h3>Grouping</h3><p>A close cousin of counting: instead of a number, each key holds a <b>list</b> of things.</p>` },
        { t: "code", code: `words = ["apple", "avocado", "banana", "blueberry", "cherry"]\nby_letter = {}\nfor w in words:\n    first = w[0]\n    if first not in by_letter:\n        by_letter[first] = []\n    by_letter[first].append(w)\nprint(by_letter)`, run: true },
        { t: "predict", code: `nums = [1, 2, 1, 3, 1, 2]\nc = {}\nfor n in nums:\n    c[n] = c.get(n, 0) + 1\nprint(c[1], c[2], c.get(4, 0))`, answer: "3 2 0", explain: "1 appears three times and 2 twice. 4 never appears, so get returns the default 0." },
        { t: "quiz", q: "What does <code>counts.get(word, 0) + 1</code> do when word is new?", options: ["Raises KeyError", "Gives 1", "Gives 0", "Gives None"], answer: 1, explain: "get returns the default 0 for a missing key, and 0 + 1 = 1. That's why this one line handles both new and existing words." },
      ],
      simpler: `<p>Make an empty dict. Go through every item. For each one: "Have I seen you before? Then add 1 to your count. New? Start your count at 1."</p><p>The one-liner version is <code>counts[x] = counts.get(x, 0) + 1</code>: "your count so far (0 if new), plus one".</p>`,
      exercises: [
        {
          id: "m07-l3-e1",
          title: "Word counter",
          prompt: `<p>Count how many times each word appears in <code>text</code> (ignore capitals by making everything lowercase). Store the counts in a dict called <code>counts</code> and print it.</p><pre class="expected">{'the': 3, 'cat': 2, 'sat': 1, 'on': 1, 'mat': 1}</pre><p>Don't use Counter for this one.</p>`,
          starter: `text = "The cat sat on the mat the cat"\n`,
          hints: ["<code>text.lower().split()</code> gives a list of lowercase words.", "Start with <code>counts = {}</code>.", "For each word: <code>counts[w] = counts.get(w, 0) + 1</code>"],
          solution: `text = "The cat sat on the mat the cat"\ncounts = {}\nfor w in text.lower().split():\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)`,
          explain: `<p>Lowercasing first means "The" and "the" are counted together. Then it's the counting pattern: each word's count so far, plus one.</p>`,
          tests: `
assert "Counter" not in _src, "Build it by hand this time, without Counter."
assert counts == {"the": 3, "cat": 2, "sat": 1, "on": 1, "mat": 1}, "counts should be {'the': 3, 'cat': 2, 'sat': 1, 'on': 1, 'mat': 1} but it is " + repr(counts)
src2 = _src.replace('"The cat sat on the mat the cat"', '"Yes yes NO yes"')
if src2 != _src:
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("counts") == {"yes": 3, "no": 1}, "It should work for any text. With 'Yes yes NO yes' you got " + repr(g2.get("counts"))
`,
        },
        {
          id: "m07-l3-e2",
          title: "Most popular answer",
          prompt: `<p>Survey answers are in <code>answers</code>. Count them and print the most popular one and its count:</p><pre class="expected">blue: 4 votes</pre>`,
          starter: `answers = ["red", "blue", "green", "blue", "red", "blue", "pink", "blue"]\n`,
          hints: ["First count with a dict, using the counting pattern.", "Then find the key with the biggest value: loop over <code>.items()</code> keeping a best so far, or use <code>max(counts, key=counts.get)</code>."],
          solution: `answers = ["red", "blue", "green", "blue", "red", "blue", "pink", "blue"]\ncounts = {}\nfor a in answers:\n    counts[a] = counts.get(a, 0) + 1\nwinner = max(counts, key=counts.get)\nprint(f"{winner}: {counts[winner]} votes")`,
          explain: `<p>Two steps: count everything, then find the biggest count. Splitting a problem into steps like this is the core of programming.</p>`,
          tests: `
assert _output.strip() == "blue: 4 votes", "Expected 'blue: 4 votes' but got " + repr(_output.strip())
src2 = _src.replace('["red", "blue", "green", "blue", "red", "blue", "pink", "blue"]', '["cat", "dog", "dog"]')
if src2 != _src:
    _r, p = _capture(exec, src2, {})
    assert p.strip() == "dog: 2 votes", "It should work for any answers. With ['cat', 'dog', 'dog'] you printed " + repr(p.strip())
`,
        },
        {
          id: "m07-l3-e3",
          title: "Anagram checker",
          prompt: `<p>Two words are <b>anagrams</b> if they use exactly the same letters the same number of times (like "listen" and "silent"). Using letter-count dictionaries (not sorting), set <code>is_anagram</code> to True or False for <code>a</code> and <code>b</code>, and print it.</p>`,
          starter: `a = "listen"\nb = "silent"\n`,
          hints: ["Build a count dict for a, and another for b, using the counting pattern.", "Two dicts are equal (<code>==</code>) if they have the same keys with the same values, in any order.", "<code>is_anagram = counts_a == counts_b</code>"],
          solution: `a = "listen"\nb = "silent"\ncounts_a = {}\nfor ch in a:\n    counts_a[ch] = counts_a.get(ch, 0) + 1\ncounts_b = {}\nfor ch in b:\n    counts_b[ch] = counts_b.get(ch, 0) + 1\nis_anagram = counts_a == counts_b\nprint(is_anagram)`,
          explain: `<p>If both words have identical tallies, they're anagrams. Comparing dicts with <code>==</code> ignores order, which is exactly what we want. This is a real interview question, and you just solved it!</p>`,
          tests: `
assert "sort" not in _src, "Try it with counting dictionaries instead of sorting."
assert is_anagram is True, "listen and silent ARE anagrams, but is_anagram is " + repr(is_anagram)
for x, y, want in [("hello", "world", False), ("aab", "abb", False), ("night", "thing", True)]:
    src2 = _src.replace('"listen"', '"' + x + '"').replace('"silent"', '"' + y + '"')
    if src2 == _src: break
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("is_anagram") == want, "For " + x + " and " + y + " is_anagram should be " + str(want) + " but was " + repr(g2.get("is_anagram"))
`,
        },
      ],
      recap: ["Counting: key = the thing, value = how many.", "<code>counts[x] = counts.get(x, 0) + 1</code> handles new and old keys.", "Grouping: each key holds a list you append to.", "Dicts are equal if they have the same pairs, in any order."],
    },

    {
      id: "m07-l4",
      title: "Nested data",
      minutes: 14,
      intro: "Real data is lists of dicts, dicts of lists, and more. Here's how to navigate it.",
      body: [
        { t: "text", html: `<p>Real-world data is rarely a single list or a single dict. A contact list, an online shop, the data a website sends your phone: they're all <b>combinations</b>. The most common shape is a <b>list of dictionaries</b>, where each dict is one record.</p>` },
        { t: "code", code: `students = [\n    {"name": "Asha", "age": 21, "grades": [72, 88, 91]},\n    {"name": "Leo", "age": 23, "grades": [65, 70, 58]},\n    {"name": "Mira", "age": 20, "grades": [95, 90, 99]},\n]\nprint(students[0]["name"])\nprint(students[2]["grades"][1])\nfor s in students:\n    avg = sum(s["grades"]) / len(s["grades"])\n    print(s["name"], round(avg, 1))`, run: true },
        { t: "text", html: `<p>To reach a value deep inside, go step by step from the outside in. <code>students[2]["grades"][1]</code> means: the item at index 2 of the list (Mira's dict), then its <code>"grades"</code> key (a list), then index 1 of that list.</p>` },
        { t: "steps", title: "Unwrapping students[2][\"grades\"][1]", items: [
          "<code>students[2]</code> → <code>{\"name\": \"Mira\", \"age\": 20, \"grades\": [95, 90, 99]}</code>",
          "<code>...[\"grades\"]</code> → <code>[95, 90, 99]</code>",
          "<code>...[1]</code> → <code>90</code>",
        ]},
        { t: "analogy", html: `Like a set of Russian dolls, or an address: country → city → street → house number. You open one layer at a time.` },
        { t: "text", html: `<h3>Dict of lists, dict of dicts</h3>` },
        { t: "code", code: `timetable = {\n    "Mon": ["Maths", "Art"],\n    "Tue": ["Python", "Music", "PE"],\n}\ntimetable["Mon"].append("Drama")\nprint(timetable["Mon"])\n\nusers = {\n    "asha99": {"email": "asha@mail.com", "followers": 120},\n    "leo_x": {"email": "leo@mail.com", "followers": 45},\n}\nusers["leo_x"]["followers"] += 1\nfor username, info in users.items():\n    print(username, "has", info["followers"], "followers")`, run: true },
        { t: "tip", html: `When you're lost in nested data, <code>print()</code> one layer at a time: first <code>print(students[2])</code>, then <code>print(students[2]["grades"])</code>, and so on. Also, <code>print(type(x))</code> tells you if you're holding a list or a dict.` },
        { t: "predict", code: `shop = {"fruit": ["apple", "pear"], "veg": ["leek"]}\nshop["veg"].append("kale")\nprint(len(shop["veg"]), shop["fruit"][-1])`, answer: "2 pear", explain: "After the append, veg is ['leek', 'kale'], which has 2 items. The last fruit is pear." },
        { t: "quiz", q: "<code>data = [{\"x\": [4, 5]}, {\"x\": [6, 7]}]</code>. What is <code>data[1][\"x\"][0]</code>?", options: ["4", "5", "6", "7"], answer: 2, explain: "data[1] is the second dict, its 'x' is [6, 7], and index 0 of that is 6." },
      ],
      simpler: `<p>Nested data is boxes inside boxes. Open them one at a time, outside to inside. If <code>library</code> is a list of book dictionaries, then <code>library[0]</code> is the first book, and <code>library[0]["title"]</code> is its title.</p><p>Each pair of square brackets opens one more box: a number for a list, a key for a dict.</p>`,
      exercises: [
        {
          id: "m07-l4-e1",
          title: "Library report",
          prompt: `<p><code>books</code> is a list of dictionaries. Print the title of every book that is <b>available</b>, then the total number of pages of all books:</p><pre class="expected">Dune\nEmma\nTotal pages: 1395</pre>`,
          starter: `books = [\n    {"title": "Dune", "pages": 412, "available": True},\n    {"title": "Beloved", "pages": 324, "available": False},\n    {"title": "Emma", "pages": 474, "available": True},\n    {"title": "Holes", "pages": 185, "available": False},\n]\n`,
          hints: ["Loop: <code>for book in books:</code>. Each book is a dict.", "<code>if book[\"available\"]:</code> then print its title.", "Add <code>book[\"pages\"]</code> to a total for every book."],
          solution: `books = [\n    {"title": "Dune", "pages": 412, "available": True},\n    {"title": "Beloved", "pages": 324, "available": False},\n    {"title": "Emma", "pages": 474, "available": True},\n    {"title": "Holes", "pages": 185, "available": False},\n]\ntotal = 0\nfor book in books:\n    if book["available"]:\n        print(book["title"])\n    total += book["pages"]\nprint(f"Total pages: {total}")`,
          explain: `<p>Looping over a list of dicts gives you one dict per round, and you read its fields with keys. This is how most real data is processed.</p>`,
          tests: `
got = [l.strip() for l in _output.strip().split("\\n")]
assert got == ["Dune", "Emma", "Total pages: 1395"], "Expected:\\nDune\\nEmma\\nTotal pages: 1395\\nYou printed:\\n" + _output
assert "1395" not in _src, "Let the loop add the pages up."
`,
        },
        {
          id: "m07-l4-e2",
          title: "Group by city",
          prompt: `<p>Build a dict <code>by_city</code> where each key is a city and each value is the list of names of people who live there, in order. Print it.</p><pre class="expected">{'Edinburgh': ['Asha', 'Mira'], 'London': ['Leo'], 'Leeds': ['Dev', 'Sam']}</pre>`,
          starter: `people = [\n    {"name": "Asha", "city": "Edinburgh"},\n    {"name": "Leo", "city": "London"},\n    {"name": "Dev", "city": "Leeds"},\n    {"name": "Mira", "city": "Edinburgh"},\n    {"name": "Sam", "city": "Leeds"},\n]\n`,
          hints: ["Start with <code>by_city = {}</code>.", "For each person, if their city isn't a key yet, set it to an empty list.", "Then append the person's name to <code>by_city[city]</code>."],
          solution: `people = [\n    {"name": "Asha", "city": "Edinburgh"},\n    {"name": "Leo", "city": "London"},\n    {"name": "Dev", "city": "Leeds"},\n    {"name": "Mira", "city": "Edinburgh"},\n    {"name": "Sam", "city": "Leeds"},\n]\nby_city = {}\nfor p in people:\n    city = p["city"]\n    if city not in by_city:\n        by_city[city] = []\n    by_city[city].append(p["name"])\nprint(by_city)`,
          explain: `<p>The grouping pattern: make sure the key has a list, then append to it. You've turned a list of dicts into a dict of lists, reshaping data, which is a huge part of real programming.</p>`,
          tests: `
assert by_city == {"Edinburgh": ["Asha", "Mira"], "London": ["Leo"], "Leeds": ["Dev", "Sam"]}, "by_city should be {'Edinburgh': ['Asha', 'Mira'], 'London': ['Leo'], 'Leeds': ['Dev', 'Sam']} but it is " + repr(by_city)
`,
        },
        {
          id: "m07-l4-e3",
          title: "Best student",
          prompt: `<p>Each student in <code>students</code> has a list of grades. Find the student with the highest <b>average</b>. Store their name in <code>best_name</code> and their average (rounded to 1 decimal place) in <code>best_avg</code>, then print:</p><pre class="expected">Mira: 94.7</pre>`,
          starter: `students = [\n    {"name": "Asha", "grades": [72, 88, 91]},\n    {"name": "Leo", "grades": [65, 70, 58]},\n    {"name": "Mira", "grades": [95, 90, 99]},\n]\n`,
          hints: ["For each student, average = sum of grades / number of grades.", "Keep best_name and best_avg as 'best so far' variables. Start best_avg at -1.", "Round at the end: <code>round(best_avg, 1)</code>."],
          solution: `students = [\n    {"name": "Asha", "grades": [72, 88, 91]},\n    {"name": "Leo", "grades": [65, 70, 58]},\n    {"name": "Mira", "grades": [95, 90, 99]},\n]\nbest_name = None\nbest_avg = -1\nfor s in students:\n    avg = sum(s["grades"]) / len(s["grades"])\n    if avg > best_avg:\n        best_avg = avg\n        best_name = s["name"]\nbest_avg = round(best_avg, 1)\nprint(f"{best_name}: {best_avg}")`,
          explain: `<p>Nested data (a list inside each dict), a calculation per record, and the "best so far" pattern. You're combining everything now. That's what real programs look like.</p>`,
          tests: `
assert best_name == "Mira", "best_name should be 'Mira' but it is " + repr(best_name)
assert best_avg == 94.7, "best_avg should be 94.7 but it is " + repr(best_avg)
assert _output.strip() == "Mira: 94.7", "Expected 'Mira: 94.7' but got " + repr(_output.strip())
`,
        },
      ],
      recap: ["A list of dicts is the most common real-world data shape.", "Go from outside in: <code>data[i][\"key\"][j]</code>.", "Print one layer at a time when you're lost.", "Reshaping data (e.g. grouping) is a key skill."],
    },

    {
      id: "m07-l5",
      title: "Sets: unique values",
      minutes: 12,
      intro: "A collection with no duplicates, and super-fast membership checks.",
      body: [
        { t: "text", html: `<p>A <b>set</b> is a collection where every value appears <b>at most once</b>, and there's no order. Sets use curly brackets like dicts, but with just values, no keys:</p>` },
        { t: "code", code: `colours = {"red", "blue", "red", "green", "blue"}\nprint(colours)\nprint(len(colours))\n\nnums = [3, 1, 3, 2, 1, 3]\nunique = set(nums)\nprint(unique, "->", sorted(unique))`, run: true },
        { t: "text", html: `<p>Duplicates simply vanish. Turning a list into a set is the quickest way to remove duplicates. Because sets have no order, the printed order may look random; use <code>sorted()</code> if you need order back.</p>` },
        { t: "warn", html: `<code>{}</code> is an empty <b>dict</b>, not an empty set! For an empty set, write <code>set()</code>. Also, sets have no indexes, so <code>colours[0]</code> is an error.` },
        { t: "code", code: `seen = set()\nseen.add("Paris")\nseen.add("Rome")\nseen.add("Paris")\nseen.discard("Oslo")   # no error if missing\nprint(seen, "Rome" in seen)`, run: true },
        { t: "text", html: `<h3>Set operations</h3><p>Sets can be combined like in maths. Imagine two friends' film lists:</p>` },
        { t: "code", code: `asha = {"Up", "Coco", "Frozen", "Moana"}\nleo = {"Coco", "Cars", "Up"}\nprint("Both like:", asha & leo)       # intersection\nprint("Either likes:", asha | leo)    # union\nprint("Only Asha:", asha - leo)       # difference\nprint("Just one of them:", asha ^ leo) # symmetric difference`, run: true },
        { t: "table", head: ["Operator", "Method", "Means"], rows: [
          ["<code>a & b</code>", "<code>a.intersection(b)</code>", "in both"], ["<code>a | b</code>", "<code>a.union(b)</code>", "in either (or both)"], ["<code>a - b</code>", "<code>a.difference(b)</code>", "in a but not b"], ["<code>a ^ b</code>", "<code>a.symmetric_difference(b)</code>", "in exactly one"],
        ]},
        { t: "analogy", html: `Two overlapping circles (a Venn diagram). <code>&</code> is the overlap in the middle, <code>|</code> is everything in both circles, and <code>-</code> is one circle with the overlap cut out.` },
        { t: "tip", html: `Checking <code>x in some_set</code> is extremely fast, even with millions of items, much faster than <code>x in some_list</code>. When you only need "have I seen this before?", use a set.` },
        { t: "predict", code: `a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(sorted(a & b))\nprint(sorted(a - b))\nprint(len(a | b))`, answer: "[3, 4]\n[1, 2]\n5", explain: "Both have 3 and 4. Only a has 1 and 2. Together they have 1, 2, 3, 4, 5, which is 5 values." },
        { t: "quiz", q: "What is <code>len(set(\"banana\"))</code>?", options: ["6", "3", "2", "1"], answer: 1, explain: "set('banana') is the unique letters: b, a, n. That's 3." },
      ],
      simpler: `<p>A set is a bag that refuses to hold two of the same thing. Throw in "red", "red", "blue" and it only keeps one "red" and one "blue".</p><p>Two bags can be compared: <code>&</code> = things in both bags, <code>|</code> = things in either bag, <code>-</code> = things in the first bag but not the second.</p>`,
      exercises: [
        {
          id: "m07-l5-e1",
          title: "Remove duplicates",
          prompt: `<p>Use a set to find how many <b>different</b> visitors are in <code>visits</code>. Store a <b>sorted list</b> of the unique names in <code>unique_visitors</code>, and print it and its length:</p><pre class="expected">['Ana', 'Ben', 'Cal', 'Dee']\n4</pre>`,
          starter: `visits = ["Ben", "Ana", "Ben", "Dee", "Cal", "Ana", "Ben"]\n`,
          hints: ["<code>set(visits)</code> removes the duplicates.", "<code>sorted(...)</code> turns it into a sorted list."],
          solution: `visits = ["Ben", "Ana", "Ben", "Dee", "Cal", "Ana", "Ben"]\nunique_visitors = sorted(set(visits))\nprint(unique_visitors)\nprint(len(unique_visitors))`,
          explain: `<p><code>set()</code> drops duplicates and <code>sorted()</code> gives back a nicely ordered list. One line instead of a whole loop!</p>`,
          tests: `
assert unique_visitors == ["Ana", "Ben", "Cal", "Dee"], "unique_visitors should be ['Ana', 'Ben', 'Cal', 'Dee'] but it is " + repr(unique_visitors)
assert _output.strip().split("\\n")[-1].strip() == "4", "Print the number of unique visitors last."
`,
        },
        {
          id: "m07-l5-e2",
          title: "Common friends",
          prompt: `<p>Using set operations, work out:</p><ul><li><code>mutual</code>: friends both Asha and Leo have</li><li><code>only_asha</code>: Asha's friends that Leo doesn't have</li><li><code>everyone</code>: all friends of either</li></ul><p>Print each as a sorted list:</p><pre class="expected">['Mei', 'Raj']\n['Ola', 'Tom']\n['Kim', 'Mei', 'Ola', 'Raj', 'Tom', 'Uma']</pre>`,
          starter: `asha = {"Tom", "Mei", "Raj", "Ola"}\nleo = {"Raj", "Kim", "Mei", "Uma"}\n`,
          hints: ["Intersection: <code>asha & leo</code>.", "Difference: <code>asha - leo</code>. Union: <code>asha | leo</code>.", "Print <code>sorted(...)</code> of each."],
          solution: `asha = {"Tom", "Mei", "Raj", "Ola"}\nleo = {"Raj", "Kim", "Mei", "Uma"}\nmutual = asha & leo\nonly_asha = asha - leo\neveryone = asha | leo\nprint(sorted(mutual))\nprint(sorted(only_asha))\nprint(sorted(everyone))`,
          explain: `<p>Each question maps to one set operator. This is exactly how social networks suggest "people you may know".</p>`,
          tests: `
assert set(mutual) == {"Mei", "Raj"}, "mutual should be {'Mei', 'Raj'} but it is " + repr(mutual)
assert set(only_asha) == {"Tom", "Ola"}, "only_asha should be {'Tom', 'Ola'} but it is " + repr(only_asha)
assert set(everyone) == {"Tom", "Mei", "Raj", "Ola", "Kim", "Uma"}, "everyone should have all 6 names but it is " + repr(everyone)
got = [l.strip() for l in _output.strip().split("\\n")]
assert got == ["['Mei', 'Raj']", "['Ola', 'Tom']", "['Kim', 'Mei', 'Ola', 'Raj', 'Tom', 'Uma']"], "Print each as a sorted list. You printed:\\n" + _output
`,
        },
        {
          id: "m07-l5-e3",
          title: "First repeat",
          prompt: `<p>Find the <b>first</b> number in <code>nums</code> that appears for a second time, using a set to remember what you've seen. Store it in <code>first_repeat</code> (or <code>None</code> if nothing repeats) and print it. For the given list, print <code>8</code>: reading left to right, 8 is the first number you meet for the second time.</p>`,
          starter: `nums = [3, 8, 5, 1, 8, 5]\n`,
          hints: ["Start with <code>seen = set()</code> and <code>first_repeat = None</code>.", "For each n: if n is already in seen, that's the answer, so store it and break.", "Otherwise add n to seen."],
          solution: `nums = [3, 8, 5, 1, 8, 5]\nseen = set()\nfirst_repeat = None\nfor n in nums:\n    if n in seen:\n        first_repeat = n\n        break\n    seen.add(n)\nprint(first_repeat)`,
          explain: `<p>The set is our memory of everything seen so far. Reading left to right, 3, 8, 5 and 1 are all new, so they're added. Then 8 comes again and it's already in <code>seen</code>, so that's the answer. With a list, every <code>in</code> check would scan the whole list; with a set it's instant.</p>`,
          tests: `
assert first_repeat == 8, "first_repeat should be 8 but it is " + repr(first_repeat)
for lst, want in [("[1, 2, 3]", None), ("[4, 4]", 4), ("[9, 1, 2, 1, 9]", 1)]:
    src2 = _src.replace("[3, 8, 5, 1, 8, 5]", lst)
    if src2 == _src: break
    g2 = {}
    _capture(exec, src2, g2)
    assert g2.get("first_repeat") == want, "With nums = " + lst + " first_repeat should be " + repr(want) + " but was " + repr(g2.get("first_repeat"))
`,
        },
      ],
      recap: ["A set holds unique values with no order: <code>{1, 2, 3}</code>; empty set is <code>set()</code>.", "<code>set(lst)</code> removes duplicates.", "<code>&</code> both, <code>|</code> either, <code>-</code> only the first, <code>^</code> exactly one.", "<code>x in a_set</code> is very fast."],
    },
  ],
});

// ── Enrichment: deeper explanations, real-life uses, common mistakes, walkthroughs ──
(function () {
  const mod = COURSE.modules.find(m => m.id === "m07");
  const L = (id) => mod.lessons.find(l => l.id === id);
  const E = (id) => mod.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const before = (id, blocks) => { const b = L(id).body; const i = b.findIndex(x => x.t === "predict" || x.t === "quiz"); b.splice(i < 0 ? b.length : i, 0, ...blocks); };
  const end = (id, blocks) => { const b = L(id).body; const i = b.map(x => x.t).lastIndexOf("quiz"); b.splice(i < 0 ? b.length : i, 0, ...blocks); };
  const walk = (id, html) => { E(id).explain = html; };
  const hint = (id, h) => { E(id).hints.push(h); };

  // l1 dictionaries
  before("m07-l1", [
    { t: "text", html: `<h3>Lists find by position, dictionaries find by name</h3><p>With a list you ask "what's in slot 2?". With a dictionary you ask "what's stored under <i>pizza</i>?". The name is called the <b>key</b> and what's stored is the <b>value</b>. That's why dictionaries are perfect when your data has natural labels: names and phone numbers, words and meanings, items and prices.</p><p>One lovely detail: reading, adding and changing all use the same square-bracket shape.</p><ul><li><code>menu["pizza"]</code> <b>reads</b> the value.</li><li><code>menu["cake"] = 4</code> <b>adds</b> a new pair if "cake" isn't there yet...</li><li>...and <b>replaces</b> the value if it already is. A key can only appear once.</li><li><code>del menu["soup"]</code> removes a pair, and <code>"soup" in menu</code> checks whether a key exists.</li></ul><p>Walk through it: start with <code>{"pizza": 10}</code>. After <code>menu["cake"] = 4</code> it's <code>{"pizza": 10, "cake": 4}</code>. After <code>menu["pizza"] = 12</code> it's <code>{"pizza": 12, "cake": 4}</code>: same key, new value.</p>` },
    { t: "code", code: `menu = {"pizza": 10}\nmenu["cake"] = 4\nprint(menu)\nmenu["pizza"] = 12\nprint(menu)\nprint("is soup on the menu?", "soup" in menu)\nprint("soup price:", menu.get("soup", "not sold here"))`, run: true },
    { t: "mistake", html: `<p>Reading a key that isn't there:</p><pre class="code">ages = {"Ana": 20}\nprint(ages["Ben"])   # KeyError: 'Ben'</pre><p>Square brackets crash on a missing key. Either check first with <code>if "Ben" in ages:</code>, or use <code>ages.get("Ben")</code>, which gives <code>None</code> (or a default you choose, like <code>ages.get("Ben", 0)</code>) instead of an error.</p>` },
  ]);
  end("m07-l1", [
    { t: "fun", html: `Your phone's contacts app is a dictionary: name → number. When you log in to a website, the server looks your username up in something very like a dictionary. Dictionaries are so fast that Instagram can find one profile among 2 billion in a blink.` },
    { t: "predict", code: `ages = {"Ana": 20, "Ben": 25}\nages["Ana"] = 21\nages["Cy"] = 30\nprint(len(ages), ages["Ana"], ages.get("Dan", 0))`, answer: "3 21 0", explain: "Ana's value is replaced (21), Cy is added, so there are 3 keys. Dan isn't there, so get returns the default 0 instead of crashing." },
  ]);
  walk("m07-l1-e1", `<ol><li><code>menu["tiramisu"] = 6.5</code>: the key is new, so this <b>adds</b> a pair.</li><li><code>menu["pizza"] = 11</code>: the key exists, so this <b>replaces</b> 10 with 11.</li><li><code>del menu["soup"]</code>: removes the soup pair completely.</li><li><code>print(menu["pasta"])</code> reads one value: 9.</li><li><code>print(menu)</code> shows the whole dictionary, in the order the keys were added.</li></ol>`);
  walk("m07-l1-e2", `<ol><li><code>name = input()</code>: read the name to look up.</li><li><code>if name in phone_book:</code>: <code>in</code> checks the <b>keys</b> of a dictionary, so this asks "do we have this person?".</li><li><code>print(phone_book[name])</code>: safe now, because we know the key exists.</li><li><code>else:</code> print the friendly message with an f-string.</li></ol><p>Checking first avoids a KeyError.</p>`);
  hint("m07-l1-e2", `The shape: <code>if name in phone_book:</code> then <code>print(phone_book[name])</code>, <code>else:</code> then <code>print(f"No number for {name}")</code>`);
  walk("m07-l1-e3", `<ol><li><code>words = []</code>: we'll collect the translated words here.</li><li><code>sentence.split()</code> turns the sentence into a list of words.</li><li><code>dictionary.get(w, w)</code>: look the word up; if it's missing, use the default, which is the word itself. That's how "python" stays "python".</li><li><code>" ".join(words)</code> glues the list back into one string with spaces.</li></ol>`);

  // l2 looping
  before("m07-l2", [
    { t: "text", html: `<h3>Three views of a dictionary</h3><p>A dictionary can be looped over in three ways, depending on what you need:</p><ul><li><code>for key in d:</code> gives just the keys (this is the default).</li><li><code>for value in d.values():</code> gives just the values.</li><li><code>for key, value in d.items():</code> gives both, as pairs. Each round, the pair is unpacked into two variables, exactly like tuple unpacking.</li></ul><p>Walk through <code>stock = {"apples": 3, "pears": 0}</code> with <code>.items()</code>: round 1 gives <code>fruit = "apples", n = 3</code>; round 2 gives <code>fruit = "pears", n = 0</code>. Dictionaries remember the order you added keys, so loops always go in that order.</p><p>Most real code uses <code>.items()</code>, because you usually want both the label and its value.</p>` },
    { t: "code", code: `stock = {"apples": 3, "pears": 0, "plums": 5}\nfor fruit in stock:\n    print("key:", fruit)\nprint("total fruit:", sum(stock.values()))\nfor fruit, n in stock.items():\n    print(fruit, "->", n)`, run: true },
    { t: "mistake", html: `<p>Forgetting <code>.items()</code> when you want two variables:</p><pre class="code">for item, qty in cart:\n    print(item, qty)\n# ValueError: too many values to unpack</pre><p>Looping over a dictionary directly gives only the keys (single strings), so Python can't split each one into two variables. Write <code>for item, qty in cart.items():</code>.</p>` },
  ]);
  end("m07-l2", [
    { t: "fun", html: `An Uber Eats basket is a dictionary of item → quantity. To print your receipt, the app loops through <code>.items()</code>, multiplies by prices, and keeps a running total, which is exactly the first exercise below.` },
    { t: "predict", code: `stock = {"apples": 3, "pears": 0, "plums": 5}\nfor fruit, n in stock.items():\n    if n > 0:\n        print(fruit, n)`, answer: "apples 3\nplums 5", explain: ".items() gives each pair in order. Pears has 0, so the if skips it." },
  ]);
  L("m07-l2").simpler += `<p>So the recipe is: if you need only the names, loop over the dictionary itself. If you need only the numbers, use <code>.values()</code>. If you need both, which is most of the time, use <code>.items()</code> and give the two variables good names, like <code>for name, score in results.items():</code>.</p>`;
  walk("m07-l2-e1", `<ol><li><code>total = 0</code>: an accumulator for the whole basket.</li><li><code>for item, qty in cart.items():</code>: each round gives one item and how many we bought.</li><li><code>prices[item] * qty</code>: look the price up in the <b>other</b> dictionary and multiply.</li><li><code>total += cost</code>, then print the rounded line cost.</li><li>After the loop, print the rounded total.</li></ol><p>Two dictionaries working together is very common: one holds facts (prices), the other holds choices (the cart).</p>`);
  walk("m07-l2-e2", `<ol><li><code>passed = []</code> and <code>top = None</code>: one list to fill and a "best so far" name.</li><li><code>for name, score in results.items():</code>: visit each student.</li><li><code>if score &gt;= 50: passed.append(name)</code>: the filter pattern.</li><li><code>if top is None or score &gt; results[top]:</code>: on the first round take anyone; later replace top only for a higher score.</li><li>Print both after the loop.</li></ol>`);
  hint("m07-l2-e2", `The shape: inside <code>for name, score in results.items():</code> write two separate <code>if</code>s, one that appends to passed and one that updates top.`);

  // l3 counting
  before("m07-l3", [
    { t: "text", html: `<h3>Watch the counting line work</h3><p>The magic line is <code>counts[w] = counts.get(w, 0) + 1</code>. Read it right to left: "get the current count for w (or 0 if we've never seen it), add 1, and store it back". Let's count the words in <code>"a b a"</code>:</p>` },
    { t: "table", head: ["Word", "counts.get(w, 0)", "counts afterwards"], rows: [
      ["a", "0 (never seen)", "{'a': 1}"],
      ["b", "0 (never seen)", "{'a': 1, 'b': 1}"],
      ["a", "1", "{'a': 2, 'b': 1}"],
    ]},
    { t: "text", html: `<p>The <code>, 0</code> inside <code>get</code> is what makes the first sighting work: there's no count yet, so we start from 0. Once you know this one line, you can count anything: words, letters, votes, colours, page visits. Python even has a ready-made tool for it, <code>collections.Counter</code>, which you'll meet in Module 10, but it's important to understand the hand-made version first.</p>` },
    { t: "mistake", html: `<p>Adding 1 to a key that doesn't exist yet:</p><pre class="code">counts = {}\nfor w in ["hi", "hi"]:\n    counts[w] += 1   # KeyError: 'hi'</pre><p><code>+=</code> has to read the old value first, and on the first "hi" there isn't one. Use <code>counts[w] = counts.get(w, 0) + 1</code>, which starts from 0 when the key is new.</p>` },
  ]);
  end("m07-l3", [
    { t: "fun", html: `"Trending" on X (Twitter) is the counting pattern on hashtags. Spotify Wrapped counts plays per artist and shows the biggest. Online shops count which products are viewed most. One line of dictionary counting runs huge parts of the internet.` },
    { t: "predict", code: `counts = {}\nfor ch in "abca":\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)`, answer: "{'a': 2, 'b': 1, 'c': 1}", explain: "a is seen first (count 1), then b, then c, then a again (count 2). Dictionaries keep the order in which keys were first added." },
  ]);
  walk("m07-l3-e1", `<ol><li><code>counts = {}</code>: an empty dictionary, created before the loop.</li><li><code>text.lower().split()</code>: make everything lowercase first, so "The" and "the" count as the same word, then split into words.</li><li><code>counts[w] = counts.get(w, 0) + 1</code>: the counting line. New words start from 0, seen words go up by 1.</li><li><code>print(counts)</code> after the loop.</li></ol>`);
  walk("m07-l3-e2", `<ol><li>The loop is the counting pattern: <code>counts[a] = counts.get(a, 0) + 1</code> for every answer.</li><li><code>max(counts, key=counts.get)</code>: loop over the keys, but compare them by their count. It returns the key with the biggest value: "blue".</li><li><code>counts[winner]</code> looks up how many votes the winner got.</li><li>The f-string prints "blue: 4 votes".</li></ol>`);
  hint("m07-l3-e2", `The shape: count first, then <code>winner = max(counts, key=counts.get)</code> and <code>print(f"{winner}: {counts[winner]} votes")</code>`);
  walk("m07-l3-e3", `<ol><li>Build <code>counts_a</code> with the counting pattern over the letters of a.</li><li>Build <code>counts_b</code> the same way for b.</li><li><code>counts_a == counts_b</code>: two dictionaries are equal when they have the same keys with the same values, in any order. That's exactly "same letters, same number of times".</li><li>Store that True/False in <code>is_anagram</code> and print it.</li></ol>`);

  // l4 nested data
  before("m07-l4", [
    { t: "text", html: `<h3>Read nested data one step at a time</h3><p>Real data is usually layers: a list of dictionaries, or a dictionary holding lists. The trick is to read the access <b>left to right, one bracket at a time</b>, and ask "what do I have now?" after each step.</p><p>Take <code>books[0]["title"]</code>:</p><ol><li><code>books</code> is a <b>list</b>, so we use a number: <code>books[0]</code> is the first book, which is a <b>dictionary</b>.</li><li>A dictionary uses a key: <code>["title"]</code> gives the string <code>"Dune"</code>.</li></ol><p>And <code>team["players"][1]</code>: <code>team</code> is a dictionary, so <code>["players"]</code> gives a list; a list uses a number, so <code>[1]</code> gives the second player. Lists take numbers, dictionaries take keys. If you're lost, <code>print(type(x))</code> tells you what you're holding.</p>` },
    { t: "code", code: `books = [\n    {"title": "Dune", "pages": 412},\n    {"title": "Emma", "pages": 474},\n]\nprint(type(books), type(books[0]))\nprint(books[0]["title"])\nfor book in books:\n    print(book["title"], "has", book["pages"], "pages")`, run: true },
    { t: "mistake", html: `<p>Using a key on a list:</p><pre class="code">books = [{"title": "Dune"}]\nprint(books["title"])\n# TypeError: list indices must be integers</pre><p><code>books</code> is the list, not the book. First pick a book with a number (<code>books[0]</code>) or a loop (<code>for book in books:</code>), then use the key on it: <code>book["title"]</code>.</p>` },
  ]);
  end("m07-l4", [
    { t: "fun", html: `When a weather app asks the internet for the forecast, the answer arrives as <b>JSON</b>, which is exactly nested lists and dictionaries: <code>{"city": "Edinburgh", "days": [{"temp": 8}, {"temp": 11}]}</code>. Reading <code>data["days"][0]["temp"]</code> is how the app shows today's temperature.` },
    { t: "predict", code: `team = {"name": "Owls", "players": ["Ana", "Ben", "Cy"]}\nprint(team["players"][1], len(team["players"]))`, answer: "Ben 3", explain: "team['players'] is the list ['Ana', 'Ben', 'Cy']. Index 1 of that list is Ben, and the list has 3 items." },
  ]);
  walk("m07-l4-e1", `<ol><li><code>total = 0</code>: an accumulator for pages.</li><li><code>for book in books:</code>: each <code>book</code> is one dictionary.</li><li><code>if book["available"]:</code>: the value is already True or False, so it can be the condition directly. Print the title if it's available.</li><li><code>total += book["pages"]</code>: this line is <b>outside</b> the if, so every book's pages count.</li><li>After the loop, print the total.</li></ol>`);
  walk("m07-l4-e2", `<ol><li><code>by_city = {}</code>: keys will be cities, values will be lists of names.</li><li><code>city = p["city"]</code>: read this person's city.</li><li><code>if city not in by_city: by_city[city] = []</code>: the first time we see a city, give it an empty list.</li><li><code>by_city[city].append(p["name"])</code>: now the list definitely exists, so add the name.</li><li>This "group by" pattern is the counting pattern's big sister: instead of counting, we collect.</li></ol>`);
  walk("m07-l4-e3", `<ol><li><code>best_name = None</code> and <code>best_avg = -1</code>: a "best so far" pair that any real average will beat.</li><li>For each student, <code>sum(s["grades"]) / len(s["grades"])</code> is their average.</li><li><code>if avg &gt; best_avg:</code> update <b>both</b> best variables together, so the name always matches the average.</li><li>Round only at the end, so comparisons use exact values.</li><li>Print with an f-string.</li></ol>`);

  // l5 sets
  before("m07-l5", [
    { t: "text", html: `<h3>What makes sets special</h3><p>A set is a bag of <b>unique</b> items with <b>no order</b>. Put the same thing in twice and it's only there once. Because there's no order there are no positions either, so <code>my_set[0]</code> doesn't work.</p><p>Sets are brilliant at three things:</p><ol><li><b>Removing duplicates</b>: <code>set(["a", "b", "a"])</code> is <code>{"a", "b"}</code>.</li><li><b>Fast membership checks</b>: <code>x in my_set</code> is instant, even with millions of items. With a list, Python has to check items one by one.</li><li><b>Comparing groups</b>, like circles in a Venn diagram: <code>a &amp; b</code> (in both), <code>a | b</code> (in either), <code>a - b</code> (in a but not b).</li></ol>` },
    { t: "code", code: `a = {"Tom", "Mei", "Raj"}\nb = {"Raj", "Kim", "Mei"}\nprint("both:", sorted(a & b))\nprint("either:", sorted(a | b))\nprint("only a:", sorted(a - b))\nseen = set()\nseen.add("x")\nseen.add("x")\nprint(seen, len(seen))`, run: true },
    { t: "mistake", html: `<p>Making an empty set with curly brackets:</p><pre class="code">seen = {}\nseen.add(5)   # AttributeError: 'dict' has no attribute 'add'</pre><p><code>{}</code> is an empty <b>dictionary</b>, not a set. An empty set is written <code>set()</code>. (With items inside, <code>{1, 2}</code> is a set, which is a bit confusing at first.)</p>` },
  ]);
  end("m07-l5", [
    { t: "fun", html: `"Followed by Mei and 3 others you know" on Instagram is a set intersection: your follows <code>&amp;</code> their followers. Spotify Blend finds songs you both love the same way. Websites count "unique visitors" by putting visitor IDs into a set.` },
    { t: "predict", code: `a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(sorted(a & b), sorted(a - b), len(a | b))`, answer: "[3, 4] [1, 2] 5", explain: "In both: 3 and 4. In a but not b: 1 and 2. In either: 1, 2, 3, 4, 5, which is 5 items. sorted() turns each set into an ordered list for printing." },
  ]);
  walk("m07-l5-e1", `<ol><li><code>set(visits)</code>: throws away duplicates, leaving each name once.</li><li><code>sorted(...)</code>: a set has no order, so sort it into a list to print it neatly (and the same way every time).</li><li>Store that list as <code>unique_visitors</code>.</li><li><code>len(unique_visitors)</code> is how many different people visited: 4.</li></ol>`);
  hint("m07-l5-e1", `The shape: <code>unique_visitors = sorted(set(visits))</code>`);
  walk("m07-l5-e2", `<ol><li><code>asha &amp; leo</code>: the intersection, friends in <b>both</b> sets: Mei and Raj.</li><li><code>asha - leo</code>: the difference, Asha's friends that are <b>not</b> in Leo's set.</li><li><code>asha | leo</code>: the union, everyone in <b>either</b>.</li><li><code>sorted(...)</code> turns each result into an ordered list for printing.</li></ol><p>Think of two overlapping circles: &amp; is the overlap, | is everything, - is one circle minus the overlap.</p>`);
})();

(function () {
  const L = (id) => COURSE.modules.find(m => m.id === "m07").lessons.find(l => l.id === id);
  const end = (id, blocks) => { const b = L(id).body; const i = b.map(x => x.t).lastIndexOf("quiz"); b.splice(i < 0 ? b.length : i, 0, ...blocks); };
  end("m07-l2", [{ t: "tip", html: `Pick loop variable names that describe the data: <code>for item, qty in cart.items()</code> reads like English, while <code>for k, v in d.items()</code> makes you remember what k and v mean.` }]);
  const more = {
    "m07-l1": `<p>No counting positions: just ask for the label.</p>`,
    "m07-l3": `<p>Once that one line clicks, you can count anything you like.</p>`,
    "m07-l4": `<p>Take one bracket at a time and you'll never get lost.</p>`,
    "m07-l5": `<p>Use a set whenever "unique" or "already seen?" appears in a problem.</p>`,
  };
  for (const [id, h] of Object.entries(more)) L(id).simpler += h;
})();
COURSE.modules.find(m => m.id === "m07").lessons.find(l => l.id === "m07-l3").simpler += `<p>Get, add one, store back.</p>`;
