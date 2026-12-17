// Brain Gym, love edition: real Python tracing puzzles whose answers are little messages for you.
// Same schema as gym.js. Loaded after gym.js, so window.GYM already exists.
window.GYM.push(
  { id: "h01", level: 1, kind: "love",
    q: "A message is hiding in this code. What does it print?",
    code: `word = "uoy ssim I"
print(word[::-1])`,
    output: "I miss you",
    explain: "<code>[::-1]</code> is a slice with step <b>-1</b>: it walks the string backwards, so the whole thing comes out reversed. Slicing never changes the original string; it builds a new one. (And yes, the message is true.)" },
  { id: "h02", level: 1, kind: "love",
    q: "What does this print?",
    code: `msg = "  you make my code compile  "
print(msg.strip().title())`,
    output: "You Make My Code Compile",
    explain: "Methods run left to right. <code>.strip()</code> removes the spaces at both ends, then <code>.title()</code> capitalises the first letter of every word. Chaining methods like this is very common in real code." },
  { id: "h03", level: 1, kind: "love",
    q: "What does this print?",
    code: `name = "Hari"
print(f"{name}, you're {10 * 10}% amazing")`,
    output: "Hari, you're 100% amazing",
    explain: "Inside an f-string, anything in <code>{ }</code> is <b>worked out first</b> and then dropped into the text. So <code>{10 * 10}</code> becomes <code>100</code>. Facts are facts." },
  { id: "h04", level: 1, kind: "love",
    q: "Hari wrote <code>if mood = \"happy\":</code> and Python complained. What's wrong?",
    options: ["<code>=</code> should be <code>==</code>", "It needs brackets around the condition", "<code>\"happy\"</code> must be in capitals", "Nothing, Python is just being rude"], answer: 0,
    explain: "<code>=</code> <b>stores</b> a value; <code>==</code> <b>compares</b> two values. An <code>if</code> needs a comparison, so it has to be <code>if mood == \"happy\":</code>. Everyone mixes these up at first, even the cute ones." },
  { id: "h05", level: 1, kind: "love",
    q: "What does this print?",
    code: `print(" ".join(["hug"] * 3))`,
    output: "hug hug hug",
    explain: "<code>[\"hug\"] * 3</code> repeats the list: <code>[\"hug\", \"hug\", \"hug\"]</code>. Then <code>\" \".join(...)</code> glues the items together with a space between them. Redeemable in person." },
  { id: "h06", level: 2, kind: "love",
    q: "What does this print?",
    code: `love = 1
for day in range(5):
    love *= 2
print(f"Love doubled 5 times: {love}")`,
    output: "Love doubled 5 times: 32",
    explain: "<code>range(5)</code> runs the loop 5 times. Trace it: 1 → 2 → 4 → 8 → 16 → 32. Doubling grows fast: that's called <b>exponential</b> growth, and it's how Big-O's 2<sup>n</sup> feels." },
  { id: "h07", level: 2, kind: "love",
    q: "What does this print? Count the lines carefully.",
    code: `hearts = 3
while hearts:
    print("<3" * hearts)
    hearts -= 1`,
    output: "<3<3<3\n<3<3\n<3",
    explain: "<code>while hearts:</code> keeps going while <code>hearts</code> is <b>truthy</b>. Any number except 0 counts as true, so it runs for 3, 2 and 1, then stops when hearts hits 0. So it prints three lines, each one heart shorter. Like me when you're not around." },
  { id: "h08", level: 2, kind: "love",
    q: "What does this print?",
    code: `thoughts = ["you", "code", "you", "food", "you"]
print(thoughts.count("you"), len(set(thoughts)))`,
    output: "3 3",
    explain: "<code>.count(\"you\")</code> counts how many times \"you\" appears: 3. <code>set(...)</code> throws away duplicates, leaving {\"you\", \"code\", \"food\"}: 3 different things. Accurate data about my brain." },
  { id: "h09", level: 2, kind: "love",
    q: "What does this print?",
    code: `favs = ["pizza", "you", "coffee"]
print(sorted(favs, key=len)[0])
print(max(favs, key=len))`,
    output: "you\ncoffee",
    explain: "<code>key=len</code> means \"compare by length\". Sorted shortest first: you (3), pizza (5), coffee (6), so item <code>[0]</code> is \"you\". <code>max</code> with the same key gives the longest: \"coffee\". You always come first." },
  { id: "h10", level: 2, kind: "love",
    q: "What does this print?",
    code: `reasons = ["smile", "laugh", "brain"]
for i, r in enumerate(reasons, start=1):
    print(i, r)`,
    output: "1 smile\n2 laugh\n3 brain",
    explain: "<code>enumerate</code> hands you the position and the item together. <code>start=1</code> makes it count from 1 instead of 0. Three of my favourite things about you, numbered." },
  { id: "h11", level: 2, kind: "love",
    q: "What does this print?",
    code: `cute = True
smart = True
print(cute and smart, not (cute or smart))`,
    output: "True False",
    explain: "<code>and</code> is True only if both sides are True: True. <code>cute or smart</code> is True, and <code>not</code> flips it to False. Logic confirms what I already knew." },
  { id: "h12", level: 2, kind: "love",
    q: "What does this print?",
    code: `s = "xxIxx xxlovexx xxyouxx"
print(" ".join(w.strip("x") for w in s.split()))`,
    output: "I love you",
    explain: "<code>s.split()</code> cuts the text at spaces into three words. <code>w.strip(\"x\")</code> removes x's from <b>both ends</b> of each word (not the middle). Then <code>join</code> puts them back with spaces. Hidden message decoded." },
  { id: "h13", level: 3, kind: "love",
    q: "What does this print?",
    code: `def miss(n):
    if n == 0:
        return "you"
    return "miss " + miss(n - 1)

print("I " + miss(3))`,
    output: "I miss miss miss you",
    explain: "This is <b>recursion</b>: <code>miss</code> calls itself with a smaller number. miss(3) = \"miss \" + miss(2) = \"miss miss \" + miss(1) = ... until miss(0) returns \"you\", the <b>base case</b> that stops it. Then all the pieces join on the way back." },
  { id: "h14", level: 3, kind: "love",
    q: "What does this print?",
    code: `def score(thing):
    return 100 if thing == "you" else len(thing)

things = ["sunsets", "you", "chocolate"]
best = max(things, key=score)
print(best, score(best))`,
    output: "you 100",
    explain: "<code>max(..., key=score)</code> runs <code>score</code> on each item and picks the biggest result. sunsets → 7, you → 100, chocolate → 9. You can pass your <b>own</b> function as a key, which is a very pro move." },
  { id: "h15", level: 3, kind: "love",
    q: "What does this print?",
    code: `first = ["You", "my"]
second = ["are", "favourite"]
pairs = [a + " " + b for a, b in zip(first, second)]
print(" ".join(pairs) + " person")`,
    output: "You are my favourite person",
    explain: "<code>zip</code> walks two lists side by side: (\"You\", \"are\"), then (\"my\", \"favourite\"). The list comprehension glues each pair into \"You are\" and \"my favourite\". Then join and add the ending." },
  { id: "h16", level: 3, kind: "love",
    q: "What does this print?",
    code: `text = "i love love love you"
counts = {}
for w in text.split():
    counts[w] = counts.get(w, 0) + 1
print(counts["love"], max(counts, key=counts.get))`,
    output: "3 love",
    explain: "This is the <b>frequency map</b> pattern from DSA. <code>counts.get(w, 0)</code> gives the count so far, or 0 if it's new. The final dictionary is {\"i\": 1, \"love\": 3, \"you\": 1}. <code>max(counts, key=counts.get)</code> finds the key with the biggest count." },
  { id: "h17", level: 3, kind: "love",
    q: "Every character has a number. What does this print?",
    code: `secret = [76, 111, 118, 101]
print("".join(chr(c) for c in secret))`,
    output: "Love",
    explain: "<code>chr(n)</code> turns a number into its character, and <code>ord(ch)</code> does the reverse. 76 is \"L\", 111 is \"o\", 118 is \"v\", 101 is \"e\". Computers store all text as numbers like these." },
  { id: "h18", level: 3, kind: "love",
    q: "What does this print?",
    code: `days = ["Mon", "Tue", "Wed"]
missed = {d: i * 10 for i, d in enumerate(days, 1)}
print(missed)
print(sum(missed.values()))`,
    output: "{'Mon': 10, 'Tue': 20, 'Wed': 30}\n60",
    explain: "A <b>dictionary comprehension</b> builds a dict in one line. enumerate from 1 gives (1, Mon), (2, Tue), (3, Wed), so the values are 10, 20, 30. <code>.values()</code> gives just the numbers and <code>sum</code> adds them. How much I missed you this week: 60 units, and rising." },
);
