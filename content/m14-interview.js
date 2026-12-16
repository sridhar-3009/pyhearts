COURSE.add({
  id: "m14",
  title: "Interview Challenges",
  tagline: "Classic problems companies ask, and the way of thinking that cracks them.",
  lessons: [
    {
      id: "m14-l1",
      title: "Warm-ups: FizzBuzz, reverse, vowels",
      minutes: 20,
      intro: "Three famous warm-ups. Easy-looking, but interviewers watch HOW you think.",
      body: [
        { t: "text", html: `<p>In a coding interview the answer matters, but your <b>process</b> matters even more. Interviewers want to see you think out loud. Here's a routine that works for every problem in this module:</p>` },
        { t: "steps", title: "The interview routine", items: [
          "<b>Understand.</b> Repeat the problem in your own words. Ask about edge cases: empty input? negative numbers? capital letters?",
          "<b>Examples.</b> Work through 2–3 small examples by hand, including one weird one (like an empty string).",
          "<b>Brute force first.</b> Say the simplest solution that works, even if it's slow. A slow correct answer beats a fast wrong one.",
          "<b>Improve.</b> Ask: where is the repeated work? Could a dictionary, a set, or sorting help?",
          "<b>Code it, then test it</b> with your examples, by hand, line by line.",
          "<b>State the cost.</b> How does the time grow when the input gets 10× bigger? (This is \"time complexity\", written like O(n).)",
        ]},
        { t: "analogy", html: `Time complexity is like asking "how long would this take for a phone book twice as thick?". <b>O(n)</b> means twice as long (you read every name once). <b>O(n²)</b> means four times as long (for every name, you look at every other name). <b>O(log n)</b> means just one extra step (you keep halving the book).` },
        { t: "text", html: `<h3>Problem 1: FizzBuzz</h3><p>For each number from 1 to n: if it's divisible by 3 say "Fizz", by 5 say "Buzz", by both say "FizzBuzz", otherwise the number itself. The classic trap is checking 3 before 15: a number like 15 would become "Fizz" and stop there. <b>Check the most specific case first.</b></p>` },
        { t: "predict", code: `for i in range(1, 6):\n    if i % 3 == 0:\n        print("Fizz")\n    else:\n        print(i)`, answer: "1\n2\nFizz\n4\n5", explain: "<code>i % 3 == 0</code> is only true for 3 in this range (remainder 0), so 3 becomes Fizz and the others print themselves." },
        { t: "text", html: `<h3>Problem 2: Reverse a string</h3><p>Python's shortcut is <code>s[::-1]</code>, but interviewers often say "without slicing". Idea: walk through the characters and put each one at the <i>front</i> of a new string. Every character is touched once, so it's O(n).</p>` },
        { t: "code", code: `word = "cat"\nresult = ""\nfor ch in word:\n    result = ch + result\n    print(result)`, run: true },
        { t: "text", html: `<h3>Problem 3: Count vowels</h3><p>Walk through the string once and count characters that are in <code>"aeiou"</code>. The edge case to ask about: capital letters. Lowercase everything first with <code>.lower()</code>.</p>` },
        { t: "quiz", q: "In FizzBuzz, why should you check divisibility by 15 (or by both 3 and 5) first?", options: ["Because 15 is the biggest number", "Because otherwise numbers like 15 would match the 'divisible by 3' check first and print only Fizz", "Python requires checks in size order", "It makes the code faster"], answer: 1, explain: "An if/elif chain stops at the first true condition. The most specific condition must come first, or it never gets a chance." },
      ],
      simpler: `<p>Before typing any code, solve the problem with a pen on one tiny example. For FizzBuzz, write 1 to 15 on paper and label each one. Whatever steps your hand did, those are your code. Interviews are just "show me how you'd do it on paper, then in Python".</p>`,
      exercises: [
        {
          id: "m14-l1-e1",
          title: "FizzBuzz",
          prompt: `<p>Write <code>fizzbuzz(n)</code> that <b>returns a list of strings</b> for the numbers 1 to n:</p><ul><li>"FizzBuzz" if divisible by 3 and 5</li><li>"Fizz" if divisible by 3</li><li>"Buzz" if divisible by 5</li><li>otherwise the number as a string, e.g. "7"</li></ul><pre class="expected">fizzbuzz(5)  ->  ['1', '2', 'Fizz', '4', 'Buzz']\nfizzbuzz(0)  ->  []</pre>`,
          starter: `def fizzbuzz(n):\n    result = []\n    # your code here\n    return result\n`,
          hints: ["Loop with <code>for i in range(1, n + 1):</code>", "Check <code>i % 15 == 0</code> first, then 3, then 5.", "Use <code>result.append(str(i))</code> for plain numbers."],
          solution: `def fizzbuzz(n):\n    result = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:\n            result.append("FizzBuzz")\n        elif i % 3 == 0:\n            result.append("Fizz")\n        elif i % 5 == 0:\n            result.append("Buzz")\n        else:\n            result.append(str(i))\n    return result`,
          explain: `<p>One loop over 1..n, so it's O(n). The <code>elif</code> chain stops at the first match, which is why 15 is checked first. Numbers are turned into text with <code>str(i)</code> so the list holds only strings.</p>`,
          tests: `
def ref(n):
    out = []
    for i in range(1, n + 1):
        out.append("FizzBuzz" if i % 15 == 0 else "Fizz" if i % 3 == 0 else "Buzz" if i % 5 == 0 else str(i))
    return out
for n in [0, 1, 3, 5, 15, 31]:
    got = fizzbuzz(n)
    assert got == ref(n), "fizzbuzz(" + str(n) + ") should be " + repr(ref(n)) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l1-e2",
          title: "Reverse a string (no slicing)",
          prompt: `<p>Write <code>reverse_string(s)</code> that returns <code>s</code> backwards, <b>without</b> using <code>[::-1]</code> or <code>reversed()</code>. Use a loop.</p><pre class="expected">reverse_string("hello")  ->  'olleh'\nreverse_string("")       ->  ''</pre>`,
          starter: `def reverse_string(s):\n    # your code here\n    pass\n`,
          hints: ["Start with an empty string: <code>result = \"\"</code>", "For each character, put it in front: <code>result = ch + result</code>", "Don't forget to <code>return result</code>."],
          solution: `def reverse_string(s):\n    result = ""\n    for ch in s:\n        result = ch + result\n    return result`,
          explain: `<p>Each new character goes to the front, so the first character ends up last. One pass through the string: O(n) steps. (Pro detail: building strings this way copies them each time; for huge strings you'd collect characters in a list and <code>"".join</code> them.)</p>`,
          tests: `
assert "[::-1]" not in _src and "reversed(" not in _src, "Try it with a loop, without [::-1] or reversed()."
for s in ["hello", "", "a", "ab", "racecar", "Hi there!"]:
    want = s[::-1]
    got = reverse_string(s)
    assert got == want, "reverse_string(" + repr(s) + ") should be " + repr(want) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l1-e3",
          title: "Count vowels",
          prompt: `<p>Write <code>count_vowels(s)</code> that returns how many vowels (a, e, i, o, u) are in <code>s</code>. Capital letters count too.</p><pre class="expected">count_vowels("Hello World")  ->  3\ncount_vowels("AEIOU")        ->  5\ncount_vowels("rhythm")       ->  0</pre>`,
          starter: `def count_vowels(s):\n    count = 0\n    # your code here\n    return count\n`,
          hints: ["Loop over <code>s.lower()</code> so capitals become lowercase.", "Use <code>if ch in \"aeiou\":</code> to test each character."],
          solution: `def count_vowels(s):\n    count = 0\n    for ch in s.lower():\n        if ch in "aeiou":\n            count += 1\n    return count`,
          explain: `<p>Lowercasing first means you only need to check five letters. <code>ch in "aeiou"</code> asks "is this character one of these?". One pass: O(n).</p>`,
          tests: `
cases = {"Hello World": 3, "AEIOU": 5, "rhythm": 0, "": 0, "Programming is FUN": 5, "xyz AEIOU aeiou": 10}
for s, want in cases.items():
    got = count_vowels(s)
    assert got == want, "count_vowels(" + repr(s) + ") should be " + str(want) + " but got " + repr(got)
`,
        },
      ],
      recap: ["Understand → examples → brute force → improve → code → test → state the cost.", "Check the most specific case first in an if/elif chain.", "One loop over the input = O(n)."],
    },

    {
      id: "m14-l2",
      title: "Strings: palindromes, anagrams, unique letters",
      minutes: 25,
      intro: "Three string problems that teach cleaning data and counting with dictionaries.",
      body: [
        { t: "text", html: `<h3>Palindromes</h3><p>A palindrome reads the same forwards and backwards: "racecar", "A man, a plan, a canal: Panama". The trick in interviews is the <b>cleaning step</b>: ignore spaces, punctuation and capitals. Clean first, then compare.</p>` },
        { t: "predict", code: `s = "Racecar"\nprint(s == s[::-1])\nprint(s.lower() == s.lower()[::-1])`, answer: "False\nTrue", explain: "\"Racecar\" reversed is \"racecaR\", and capital R isn't equal to lowercase r. After lowercasing, both sides are \"racecar\"." },
        { t: "code", code: `messy = "No 'x' in Nixon!"\nclean = ""\nfor ch in messy:\n    if ch.isalnum():          # letters and digits only\n        clean += ch.lower()\nprint(clean)`, run: true },
        { t: "text", html: `<h3>Anagrams</h3><p>Two words are anagrams if they use exactly the same letters: "listen" and "silent". Two approaches:</p>
<ul><li><b>Sort both</b> and compare: <code>sorted("listen") == sorted("silent")</code>. Simple, O(n log n) because sorting costs that.</li>
<li><b>Count letters</b> with a dictionary for each word and compare the dictionaries. O(n), because you read each letter once.</li></ul>` },
        { t: "code", code: `def letter_counts(word):\n    counts = {}\n    for ch in word:\n        counts[ch] = counts.get(ch, 0) + 1\n    return counts\n\nprint(letter_counts("banana"))\nprint(letter_counts("listen") == letter_counts("silent"))`, run: true },
        { t: "text", html: `<h3>First non-repeating character</h3><p>Brute force: for each character, scan the whole string to count it. That's n scans of n characters, O(n²). Better: <b>two passes</b>. Pass 1 counts every character in a dictionary. Pass 2 walks the string in order and returns the first character whose count is 1. Two passes of n is still O(n).</p>` },
        { t: "quiz", q: "Why is counting with a dictionary faster than checking each character with <code>s.count(ch)</code> inside a loop?", options: ["Dictionaries use less memory", "s.count scans the whole string every time, so the loop becomes O(n²); the dictionary reads each character once", "They're the same speed", "s.count doesn't work on strings"], answer: 1, explain: "Hidden loops matter! <code>s.count(ch)</code> secretly loops over the whole string. Doing that for every character means n × n work." },
      ],
      simpler: `<p>Palindrome: tidy the sentence up (remove spaces and commas, make it all small letters), then check if it looks the same in a mirror.</p><p>Anagram: tip both words' letters into two piles. If the piles have exactly the same letters, they're anagrams.</p><p>First unique letter: tally how many of each letter there are, then read the word from the start and stop at the first letter with a tally of 1.</p>`,
      exercises: [
        {
          id: "m14-l2-e1",
          title: "Valid palindrome",
          prompt: `<p>Write <code>is_palindrome(s)</code> that returns <code>True</code> if <code>s</code> is a palindrome when you ignore case and anything that isn't a letter or digit.</p><pre class="expected">is_palindrome("A man, a plan, a canal: Panama")  ->  True\nis_palindrome("race a car")                      ->  False\nis_palindrome("")                                ->  True</pre>`,
          starter: `def is_palindrome(s):\n    # your code here\n    pass\n`,
          hints: ["Build a cleaned string with only <code>ch.isalnum()</code> characters, lowercased.", "Then compare it with its reverse: <code>clean == clean[::-1]</code>"],
          solution: `def is_palindrome(s):\n    clean = ""\n    for ch in s:\n        if ch.isalnum():\n            clean += ch.lower()\n    return clean == clean[::-1]`,
          explain: `<p>Cleaning turns the messy sentence into plain lowercase letters and digits. Then a palindrome check is just "equals its reverse". Pro version: use two pointers, one at each end, moving inwards and skipping punctuation. Same O(n) time, but no extra string.</p>`,
          tests: `
cases = [("A man, a plan, a canal: Panama", True), ("race a car", False), ("", True), ("a", True),
         ("No 'x' in Nixon", True), ("Was it a car or a cat I saw?", True), ("ab", False), ("0P", False), ("12321", True)]
for s, want in cases:
    got = is_palindrome(s)
    assert got == want, "is_palindrome(" + repr(s) + ") should be " + str(want) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l2-e2",
          title: "Anagram check",
          prompt: `<p>Write <code>is_anagram(a, b)</code> that returns <code>True</code> if the two strings use exactly the same letters, ignoring spaces and capital letters.</p><pre class="expected">is_anagram("Listen", "Silent")         ->  True\nis_anagram("Dormitory", "Dirty room")  ->  True\nis_anagram("aab", "abb")               ->  False</pre>`,
          starter: `def is_anagram(a, b):\n    # your code here\n    pass\n`,
          hints: ["Clean both: <code>a.replace(\" \", \"\").lower()</code>", "Then compare <code>sorted(...)</code> of both, or compare letter-count dictionaries."],
          solution: `def count_letters(word):\n    counts = {}\n    for ch in word.replace(" ", "").lower():\n        counts[ch] = counts.get(ch, 0) + 1\n    return counts\n\ndef is_anagram(a, b):\n    return count_letters(a) == count_letters(b)`,
          explain: `<p>Two dictionaries are equal when they have the same keys with the same values, which is exactly "same letters, same amounts". Counting is O(n). The sorted version is shorter and also correct, but O(n log n).</p>`,
          tests: `
cases = [("Listen", "Silent", True), ("Dormitory", "Dirty room", True), ("aab", "abb", False), ("abc", "abd", False),
         ("", "", True), ("a", "", False), ("Astronomer", "Moon starer", True), ("rat", "car", False), ("abc", "abcc", False)]
for a, b, want in cases:
    got = is_anagram(a, b)
    assert got == want, "is_anagram(" + repr(a) + ", " + repr(b) + ") should be " + str(want) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l2-e3",
          title: "First non-repeating character",
          prompt: `<p>Write <code>first_unique(s)</code> that returns the first character that appears exactly once in <code>s</code>, or <code>None</code> if there isn't one.</p><pre class="expected">first_unique("leetcode")      ->  'l'\nfirst_unique("loveleetcode")  ->  'v'\nfirst_unique("aabb")          ->  None</pre>`,
          starter: `def first_unique(s):\n    # your code here\n    pass\n`,
          hints: ["Pass 1: count every character in a dictionary.", "Pass 2: loop over <code>s</code> again, in order, and return the first <code>ch</code> with <code>counts[ch] == 1</code>.", "If the loop finishes without returning, <code>return None</code>."],
          solution: `def first_unique(s):\n    counts = {}\n    for ch in s:\n        counts[ch] = counts.get(ch, 0) + 1\n    for ch in s:\n        if counts[ch] == 1:\n            return ch\n    return None`,
          explain: `<p>The second pass goes over the <i>string</i>, not the dictionary, because the string keeps the original order. Two passes of n steps is O(n), much better than calling <code>s.count</code> for every character (O(n²)).</p>`,
          tests: `
cases = [("leetcode", "l"), ("loveleetcode", "v"), ("aabb", None), ("", None), ("z", "z"), ("aabbc", "c"), ("abcabd", "c")]
for s, want in cases:
    got = first_unique(s)
    assert got == want, "first_unique(" + repr(s) + ") should be " + repr(want) + " but got " + repr(got)
`,
        },
      ],
      recap: ["Clean messy input first, then solve the clean problem.", "A dictionary of counts turns many O(n²) string problems into O(n).", "Hidden loops (like <code>s.count</code> inside a loop) cost time."],
    },

    {
      id: "m14-l3",
      title: "Arrays: two-sum, max subarray, move zeros",
      minutes: 30,
      intro: "Three famous list problems, each with a beautiful trick.",
      body: [
        { t: "text", html: `<h3>Two-sum</h3><p>Given a list and a target, find two positions whose numbers add up to the target. <b>Brute force:</b> try every pair with two nested loops, O(n²). <b>Better:</b> as you walk through the list, remember each number you've seen in a dictionary <code>{number: index}</code>. For each new number <code>n</code>, the partner you need is <code>target - n</code>. If the partner is already in the dictionary, you're done. One pass: O(n).</p>` },
        { t: "predict", code: `nums = [3, 8, 2]\nseen = {}\nfor i, n in enumerate(nums):\n    seen[n] = i\nprint(seen)`, answer: "{3: 0, 8: 1, 2: 2}", explain: "<code>enumerate</code> gives (position, value) pairs. Each value becomes a key whose value is its position." },
        { t: "analogy", html: `Two-sum is like a party where everyone needs a dance partner whose height adds to 3 metres with theirs. Instead of every person asking every other person (slow), each person arriving writes their height on a board. A newcomer just checks the board for the height they need.` },
        { t: "text", html: `<h3>Maximum subarray (Kadane's algorithm)</h3><p>Find the biggest sum of any run of neighbouring numbers. In <code>[-2, 1, -3, 4, -1, 2, 1, -5, 4]</code> the best run is <code>[4, -1, 2, 1]</code> = 6.</p><p>The insight: walk left to right keeping <code>current</code>, the best sum of a run ending <i>here</i>. At each number, either extend the previous run or start fresh: <code>current = max(n, current + n)</code>. If the run so far is negative, it only drags you down, so drop it. Track the best <code>current</code> ever seen. One pass, O(n).</p>` },
        { t: "table", head: ["n", "current = max(n, current + n)", "best"], rows: [["-2", "-2", "-2"], ["1", "max(1, -1) = 1", "1"], ["-3", "max(-3, -2) = -2", "1"], ["4", "max(4, 2) = 4", "4"], ["-1", "3", "4"], ["2", "5", "5"], ["1", "6", "6"], ["-5", "1", "6"], ["4", "5", "6"]], caption: "Tracing Kadane on [-2, 1, -3, 4, -1, 2, 1, -5, 4]" },
        { t: "text", html: `<h3>Move zeros</h3><p>Move all zeros to the end <b>in place</b> (change the given list, don't make a new one), keeping the other numbers in order. Trick: a "write" pointer. Walk through the list; every non-zero number gets written at position <code>write</code>, then <code>write</code> moves one along. Afterwards, fill everything from <code>write</code> to the end with zeros.</p>` },
        { t: "quiz", q: "In two-sum with a dictionary, what do you look up for the current number <code>n</code>?", options: ["n itself", "target + n", "target - n", "The index of n"], answer: 2, explain: "You need a partner p with n + p = target, so p = target - n. If p is in the dictionary, its stored index is the answer's other half." },
      ],
      simpler: `<p>Two-sum: keep a notebook of numbers you've already seen. For each new number, ask "is the number I need already in my notebook?".</p><p>Max subarray: walk along carrying a running total. If your running total ever goes negative, throw it away and start again from the next number, because a negative start only makes things worse.</p><p>Move zeros: copy every non-zero number to the front, one after another, then fill the rest with zeros.</p>`,
      exercises: [
        {
          id: "m14-l3-e1",
          title: "Two-sum",
          prompt: `<p>Write <code>two_sum(nums, target)</code> that returns a list <code>[i, j]</code> of two <b>different</b> positions (with <code>i &lt; j</code>) whose numbers add up to <code>target</code>, or <code>None</code> if no pair exists. Aim for one pass with a dictionary.</p><pre class="expected">two_sum([2, 7, 11, 15], 9)  ->  [0, 1]\ntwo_sum([3, 2, 4], 6)       ->  [1, 2]\ntwo_sum([1, 2], 10)         ->  None</pre>`,
          starter: `def two_sum(nums, target):\n    seen = {}   # number -> index\n    # your code here\n    return None\n`,
          hints: ["Loop with <code>for i, n in enumerate(nums):</code>", "Compute <code>need = target - n</code>. If <code>need in seen</code>, return <code>[seen[need], i]</code>.", "Otherwise store the current number: <code>seen[n] = i</code> (after the check, so a number can't pair with itself)."],
          solution: `def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        need = target - n\n        if need in seen:\n            return [seen[need], i]\n        seen[n] = i\n    return None`,
          explain: `<p>Checking <i>before</i> storing stops a number from pairing with itself (e.g. target 6 with a single 3). Dictionary lookups are instant on average, so the whole thing is O(n) instead of O(n²).</p>`,
          tests: `
def ok(nums, target, got):
    return isinstance(got, list) and len(got) == 2 and got[0] < got[1] and 0 <= got[0] and got[1] < len(nums) and nums[got[0]] + nums[got[1]] == target
cases = [([2, 7, 11, 15], 9), ([3, 2, 4], 6), ([3, 3], 6), ([-1, -2, -3, -4, -5], -8), ([0, 4, 3, 0], 0), ([1, 5, 9, 14], 23)]
for nums, target in cases:
    got = two_sum(list(nums), target)
    assert ok(nums, target, got), "two_sum(" + repr(nums) + ", " + str(target) + ") gave " + repr(got) + ", which isn't a valid [i, j] with i < j"
for nums, target in [([1, 2], 10), ([], 5), ([3], 6), ([5, 1], 10)]:
    got = two_sum(list(nums), target)
    assert got is None, "two_sum(" + repr(nums) + ", " + str(target) + ") should be None (no valid pair) but got " + repr(got)
big = list(range(20000))
assert ok(big, 39997, two_sum(big, 39997)), "Your function doesn't work on a big list."
`,
        },
        {
          id: "m14-l3-e2",
          title: "Maximum subarray (Kadane)",
          prompt: `<p>Write <code>max_subarray(nums)</code> that returns the largest sum of a run of neighbouring numbers (at least one number). For an empty list, return <code>0</code>.</p><pre class="expected">max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])  ->  6\nmax_subarray([-3, -1, -2])                     ->  -1\nmax_subarray([])                               ->  0</pre>`,
          starter: `def max_subarray(nums):\n    # your code here\n    pass\n`,
          hints: ["Handle the empty list first: <code>if not nums: return 0</code>", "Start both <code>current</code> and <code>best</code> at <code>nums[0]</code>.", "For each later number: <code>current = max(n, current + n)</code>, then <code>best = max(best, current)</code>."],
          solution: `def max_subarray(nums):\n    if not nums:\n        return 0\n    current = best = nums[0]\n    for n in nums[1:]:\n        current = max(n, current + n)\n        best = max(best, current)\n    return best`,
          explain: `<p>Starting at <code>nums[0]</code> (not 0) is what makes all-negative lists work: the answer is the least negative number. Each step decides "extend or restart". One pass: O(n).</p>`,
          tests: `
def ref(a):
    best = None
    for i in range(len(a)):
        s = 0
        for j in range(i, len(a)):
            s += a[j]
            best = s if best is None or s > best else best
    return 0 if best is None else best
cases = [[-2, 1, -3, 4, -1, 2, 1, -5, 4], [1], [-3, -1, -2], [5, 4, -1, 7, 8], [], [0], [-1, 0, -2], [2, -1, 2, -1, 2], [-5]]
for nums in cases:
    got = max_subarray(list(nums))
    assert got == ref(nums), "max_subarray(" + repr(nums) + ") should be " + str(ref(nums)) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l3-e3",
          title: "Move zeros (in place)",
          prompt: `<p>Write <code>move_zeros(nums)</code> that moves all <code>0</code>s to the end of the list <b>in place</b> (change <code>nums</code> itself), keeping the other numbers in their original order. It doesn't need to return anything.</p><pre class="expected">nums = [0, 1, 0, 3, 12]\nmove_zeros(nums)\nprint(nums)   # [1, 3, 12, 0, 0]</pre>`,
          starter: `def move_zeros(nums):\n    write = 0\n    # your code here\n`,
          hints: ["Loop over the list: for each number that isn't 0, set <code>nums[write] = n</code> and add 1 to <code>write</code>.", "Then fill the rest: <code>for i in range(write, len(nums)): nums[i] = 0</code>"],
          solution: `def move_zeros(nums):\n    write = 0\n    for n in nums:\n        if n != 0:\n            nums[write] = n\n            write += 1\n    for i in range(write, len(nums)):\n        nums[i] = 0`,
          explain: `<p><code>write</code> always points at the next free spot for a non-zero. Because <code>write</code> never runs ahead of the loop, we never overwrite a number we haven't read yet. O(n) time and no extra list.</p>`,
          tests: `
cases = [[0, 1, 0, 3, 12], [0], [1, 2, 3], [], [0, 0, 1], [4, 0, 5, 0, 0, 6], [-1, 0, 2]]
for c in cases:
    nums = list(c)
    original = nums
    move_zeros(nums)
    want = [x for x in c if x != 0] + [0] * c.count(0)
    assert nums is original and nums == want, "For " + repr(c) + " the list should become " + repr(want) + " but it is " + repr(nums) + ". (Change the list itself, don't make a new one.)"
`,
        },
      ],
      recap: ["Two-sum: a dictionary of what you've seen turns O(n²) into O(n).", "Kadane: at each step, extend the run or restart; keep the best.", "In-place tricks often use a second 'write' pointer."],
    },

    {
      id: "m14-l4",
      title: "Stacks & queues",
      minutes: 30,
      intro: "Two simple data structures behind undo buttons, browsers, printers and calculators.",
      body: [
        { t: "text", html: `<p>A <b>stack</b> is last-in, first-out (LIFO), like a stack of plates: you add to the top and take from the top. In Python a list is a perfect stack: <code>append</code> pushes, <code>pop()</code> removes the last item.</p>` },
        { t: "predict", code: `stack = []\nstack.append(1)\nstack.append(2)\nstack.append(3)\nprint(stack.pop())\nprint(stack)`, answer: "3\n[1, 2]", explain: "3 went on last, so it comes off first. The list is left with [1, 2]." },
        { t: "text", html: `<p>A <b>queue</b> is first-in, first-out (FIFO), like a line at a coffee shop. Removing from the front of a Python list with <code>pop(0)</code> is slow, because every other item shifts one place: O(n). Python's <code>collections.deque</code> ("deck", double-ended queue) removes from the front instantly with <code>popleft()</code>.</p>` },
        { t: "code", code: `from collections import deque\nline = deque()\nline.append("Ana")\nline.append("Ben")\nline.append("Cara")\nprint(line.popleft(), "is served first")\nprint(list(line))`, run: true },
        { t: "text", html: `<h3>Valid parentheses</h3><p>Is <code>"([]{})"</code> balanced? Use a stack. Every opening bracket gets pushed. Every closing bracket must match the <i>most recent</i> unmatched opener, which is exactly the top of the stack. At the end the stack must be empty (no leftover openers).</p>
<h3>Reverse Polish Notation</h3><p>Calculators often write <code>3 + 4</code> as <code>3 4 +</code>: numbers first, then the operator. To evaluate: push numbers onto a stack; when you see an operator, pop two numbers, apply it, push the result. <code>["2","1","+","3","*"]</code> means (2 + 1) × 3 = 9. Careful with order: the <b>first</b> pop is the <b>right</b> operand.</p>` },
        { t: "table", head: ["token", "action", "stack after"], rows: [["2", "push", "[2]"], ["1", "push", "[2, 1]"], ["+", "pop 1 and 2, push 2+1", "[3]"], ["3", "push", "[3, 3]"], ["*", "pop 3 and 3, push 3*3", "[9]"]], caption: "Evaluating 2 1 + 3 *" },
        { t: "quiz", q: "Which structure would you use for a browser's Back button?", options: ["Queue (first in, first out)", "Stack (last in, first out)", "A set", "A sorted list"], answer: 1, explain: "Back takes you to the page you visited most recently, so the last page in is the first one out. That's a stack." },
      ],
      simpler: `<p>Stack = a pile of plates. You can only touch the top one. Queue = a line of people. The person who arrived first gets served first.</p><p>For brackets: every time you see an opening bracket, put a plate on the pile with that bracket written on it. Every closing bracket must match the top plate; take it off. If it doesn't match, or plates are left over at the end, the brackets are broken.</p>`,
      exercises: [
        {
          id: "m14-l4-e1",
          title: "Valid parentheses",
          prompt: `<p>Write <code>is_valid(s)</code> where <code>s</code> contains only <code>()[]{}</code>. Return <code>True</code> if every bracket is closed by the right type in the right order.</p><pre class="expected">is_valid("()[]{}")  ->  True\nis_valid("([)]")    ->  False\nis_valid("{[]}")    ->  True\nis_valid("")        ->  True</pre>`,
          starter: `def is_valid(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    # your code here\n    pass\n`,
          hints: ["If <code>ch</code> is an opener, push it.", "If it's a closer: return False if the stack is empty or <code>stack.pop() != pairs[ch]</code>.", "At the end, it's valid only if the stack is empty: <code>return len(stack) == 0</code>"],
          solution: `def is_valid(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return len(stack) == 0`,
          explain: `<p>The dictionary maps each closer to its opener, which makes the match check one line. Two ways to fail: a closer with nothing (or the wrong thing) on top, and leftover openers at the end. O(n) time.</p>`,
          tests: `
cases = [("()[]{}", True), ("(]", False), ("([)]", False), ("{[]}", True), ("", True), ("(", False), (")", False), ("((()))", True), ("(()", False), ("{[()()]}", True), ("]", False)]
for s, want in cases:
    got = is_valid(s)
    assert got == want, "is_valid(" + repr(s) + ") should be " + str(want) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l4-e2",
          title: "Reverse Polish calculator",
          prompt: `<p>Write <code>eval_rpn(tokens)</code>. <code>tokens</code> is a list of strings: whole numbers (possibly negative, like <code>"-11"</code>) and the operators <code>+ - * /</code>. Division keeps only the whole part, rounding towards zero: use <code>int(a / b)</code>.</p><pre class="expected">eval_rpn(["2", "1", "+", "3", "*"])   ->  9\neval_rpn(["4", "13", "5", "/", "+"])  ->  6\neval_rpn(["7"])                       ->  7</pre>`,
          starter: `def eval_rpn(tokens):\n    stack = []\n    # your code here\n    pass\n`,
          hints: ["If the token is one of <code>+ - * /</code>, pop <code>b</code> first, then <code>a</code>.", "Compute <code>a + b</code>, <code>a - b</code>, <code>a * b</code> or <code>int(a / b)</code> and push the result.", "Otherwise push <code>int(token)</code>. Return <code>stack[0]</code> at the end. (Don't use isdigit: \"-11\" isn't all digits!)"],
          solution: `def eval_rpn(tokens):\n    stack = []\n    for tok in tokens:\n        if tok in ("+", "-", "*", "/"):\n            b = stack.pop()\n            a = stack.pop()\n            if tok == "+":\n                stack.append(a + b)\n            elif tok == "-":\n                stack.append(a - b)\n            elif tok == "*":\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))\n        else:\n            stack.append(int(tok))\n    return stack[0]`,
          explain: `<p>Checking for operators first (instead of "is it a number?") neatly handles negative numbers like "-11". The pop order matters for <code>-</code> and <code>/</code>: <code>b</code> is the most recent number, the right-hand side. Each token is handled once: O(n).</p>`,
          tests: `
cases = [(["2", "1", "+", "3", "*"], 9), (["4", "13", "5", "/", "+"], 6),
         (["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"], 22),
         (["7"], 7), (["7", "-2", "/"], -3), (["5", "8", "-"], -3), (["3", "4", "*", "2", "-"], 10)]
for toks, want in cases:
    got = eval_rpn(list(toks))
    assert got == want, "eval_rpn(" + repr(toks) + ") should be " + str(want) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l4-e3",
          title: "Build a queue",
          prompt: `<p>Finish the <code>Queue</code> class using a <code>deque</code>:</p><ul><li><code>enqueue(x)</code> adds x to the back</li><li><code>dequeue()</code> removes and returns the front item, or returns <code>None</code> if empty</li><li><code>peek()</code> returns the front item without removing it (or <code>None</code>)</li><li><code>size()</code> returns how many items are waiting</li></ul>`,
          starter: `from collections import deque\n\nclass Queue:\n    def __init__(self):\n        self.items = deque()\n\n    def enqueue(self, x):\n        pass\n\n    def dequeue(self):\n        pass\n\n    def peek(self):\n        pass\n\n    def size(self):\n        pass\n`,
          hints: ["<code>enqueue</code>: <code>self.items.append(x)</code>", "<code>dequeue</code>: if <code>not self.items</code> return None, else <code>return self.items.popleft()</code>", "<code>peek</code>: <code>self.items[0]</code> is the front; <code>size</code>: <code>len(self.items)</code>"],
          solution: `from collections import deque\n\nclass Queue:\n    def __init__(self):\n        self.items = deque()\n\n    def enqueue(self, x):\n        self.items.append(x)\n\n    def dequeue(self):\n        if not self.items:\n            return None\n        return self.items.popleft()\n\n    def peek(self):\n        if not self.items:\n            return None\n        return self.items[0]\n\n    def size(self):\n        return len(self.items)`,
          explain: `<p>A deque adds at the back and removes at the front in constant time, O(1), whatever its size. A plain list with <code>pop(0)</code> would shift every item each time. Returning <code>None</code> for an empty queue (instead of crashing) is a design choice worth mentioning in interviews.</p>`,
          tests: `
q = Queue()
assert q.size() == 0, "A new queue should have size 0, got " + repr(q.size())
assert q.dequeue() is None, "dequeue() on an empty queue should return None"
assert q.peek() is None, "peek() on an empty queue should return None"
for x in ["a", "b", "c"]:
    q.enqueue(x)
assert q.size() == 3, "After 3 enqueues, size should be 3, got " + repr(q.size())
assert q.peek() == "a", "peek() should show the first item 'a', got " + repr(q.peek())
assert q.size() == 3, "peek() shouldn't remove anything"
assert q.dequeue() == "a", "First dequeue should return 'a' (first in, first out)"
q.enqueue("d")
got = [q.dequeue(), q.dequeue(), q.dequeue(), q.dequeue()]
assert got == ["b", "c", "d", None], "Expected dequeues b, c, d, then None, got " + repr(got)
assert q.size() == 0, "Queue should be empty at the end"
`,
        },
      ],
      recap: ["Stack = last in, first out: list <code>append</code> / <code>pop</code>.", "Queue = first in, first out: <code>deque</code> <code>append</code> / <code>popleft</code>.", "Matching problems (brackets, undo, nesting) are usually stack problems."],
    },

    {
      id: "m14-l5",
      title: "Recursion & memoisation",
      minutes: 35,
      intro: "Solve a big problem by trusting the same function on a smaller one, and remember answers to avoid repeat work.",
      body: [
        { t: "text", html: `<p>A <b>recursive</b> function calls itself on a smaller version of the problem. Every recursive function needs two parts:</p><ul><li>a <b>base case</b>: a problem so small you know the answer directly, and</li><li>a <b>recursive step</b> that moves closer to the base case.</li></ul>` },
        { t: "predict", code: `def countdown(n):\n    if n == 0:\n        print("Go!")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)`, answer: "3\n2\n1\nGo!", explain: "countdown(3) prints 3 and calls countdown(2), which prints 2, and so on until countdown(0) hits the base case and prints Go!." },
        { t: "text", html: `<h3>The Fibonacci trap</h3><p>Fibonacci: each number is the sum of the two before. fib(0)=0, fib(1)=1, fib(n) = fib(n-1) + fib(n-2). The direct recursive version is correct but horribly slow: fib(5) calls fib(3) twice, fib(2) three times… The number of calls roughly doubles with each n, which is O(2ⁿ). fib(50) would take hours.</p>
<p><b>Memoisation</b> means "write answers down". Keep a dictionary; before computing fib(n), check if you already know it. Now each fib(k) is computed once, so it's O(n).</p>` },
        { t: "code", code: `calls = 0\ndef slow_fib(n):\n    global calls\n    calls += 1\n    if n < 2:\n        return n\n    return slow_fib(n - 1) + slow_fib(n - 2)\n\nprint(slow_fib(20), "took", calls, "calls")\n\nmemo = {}\ncalls = 0\ndef fast_fib(n):\n    global calls\n    calls += 1\n    if n < 2:\n        return n\n    if n not in memo:\n        memo[n] = fast_fib(n - 1) + fast_fib(n - 2)\n    return memo[n]\n\nprint(fast_fib(20), "took", calls, "calls")`, run: true },
        { t: "text", html: `<h3>Subsets</h3><p>All subsets of [1, 2, 3]: take the subsets of [2, 3], and for each one you can either leave 1 out or put 1 in. That's the recursive step, and it doubles the count, so n items have 2ⁿ subsets. Base case: the only subset of an empty list is the empty list, <code>[[]]</code>.</p>
<h3>Climbing stairs</h3><p>You can climb 1 or 2 steps at a time. How many ways to reach step n? Your last move was either a 1-step (from n-1) or a 2-step (from n-2), so ways(n) = ways(n-1) + ways(n-2). It's Fibonacci in disguise! Spotting "this is a problem I've seen before" is a huge interview skill.</p>` },
        { t: "quiz", q: "What happens if a recursive function has no base case?", options: ["It returns None", "It calls itself forever until Python stops it with a RecursionError", "It runs once", "Python adds one automatically"], answer: 1, explain: "Without a base case nothing ever stops the chain of calls. Python allows about 1000 nested calls, then raises RecursionError." },
      ],
      simpler: `<p>Recursion is like Russian dolls: to open the big doll, you open it and find a smaller doll, and you do the same thing again, until you reach the tiny doll that doesn't open (the base case).</p><p>Memoisation is writing answers on sticky notes. If someone asks the same question again, you read the note instead of working it out again.</p>`,
      exercises: [
        {
          id: "m14-l5-e1",
          title: "Fast Fibonacci",
          prompt: `<p>Write <code>fib(n)</code> returning the n-th Fibonacci number (fib(0) = 0, fib(1) = 1). It must be fast: <code>fib(100)</code> should answer instantly. Use a memo dictionary (or a loop).</p><pre class="expected">fib(10)   ->  55\nfib(50)   ->  12586269025</pre><p>⚠️ The plain recursive version will be stopped after 10 seconds.</p>`,
          starter: `memo = {}\n\ndef fib(n):\n    # your code here\n    pass\n`,
          hints: ["Base case: <code>if n < 2: return n</code>", "Before computing, check <code>if n in memo: return memo[n]</code>", "Store the answer: <code>memo[n] = fib(n - 1) + fib(n - 2)</code>, then return it."],
          solution: `memo = {}\n\ndef fib(n):\n    if n < 2:\n        return n\n    if n in memo:\n        return memo[n]\n    memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]`,
          explain: `<p>Each value from 2 to n is computed once and then just looked up, so it's O(n) instead of O(2ⁿ). A loop that keeps the last two numbers is even simpler and uses no extra memory: <code>a, b = b, a + b</code>.</p>`,
          tests: `
want = {0: 0, 1: 1, 2: 1, 3: 2, 10: 55, 20: 6765, 50: 12586269025, 100: 354224848179261915075}
for n, w in want.items():
    got = fib(n)
    assert got == w, "fib(" + str(n) + ") should be " + str(w) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l5-e2",
          title: "All subsets",
          prompt: `<p>Write <code>subsets(nums)</code> that returns a list of all subsets of <code>nums</code> (each subset a list). Any order is fine.</p><pre class="expected">subsets([1, 2])  ->  [[], [2], [1], [1, 2]]   (any order)\nsubsets([])      ->  [[]]</pre>`,
          starter: `def subsets(nums):\n    # your code here\n    pass\n`,
          hints: ["Base case: <code>if not nums: return [[]]</code>", "Recursive step: <code>rest = subsets(nums[1:])</code>", "Answer: every subset in <code>rest</code>, plus every subset in <code>rest</code> with <code>nums[0]</code> added: <code>[nums[0]] + s</code>"],
          solution: `def subsets(nums):\n    if not nums:\n        return [[]]\n    rest = subsets(nums[1:])\n    with_first = [[nums[0]] + s for s in rest]\n    return rest + with_first`,
          explain: `<p>Trust the recursion: assume <code>subsets(nums[1:])</code> already works. Then each of those subsets appears twice in the answer: without the first item and with it. The count doubles at each level, giving 2ⁿ subsets. No algorithm can beat O(2ⁿ) here, since that's how many answers there are.</p>`,
          tests: `
def norm(r):
    return sorted(sorted(s) for s in r)
from itertools import combinations
def ref(nums):
    return [list(c) for k in range(len(nums) + 1) for c in combinations(nums, k)]
for nums in [[], [1], [1, 2], [1, 2, 3], [4, 5, 6, 7]]:
    got = subsets(list(nums))
    assert isinstance(got, list), "subsets(" + repr(nums) + ") should return a list, got " + repr(got)
    assert norm(got) == norm(ref(nums)), "subsets(" + repr(nums) + ") should contain " + str(2 ** len(nums)) + " subsets: " + repr(ref(nums)) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l5-e3",
          title: "Climbing stairs",
          prompt: `<p>Write <code>climb_stairs(n)</code>: the number of different ways to climb <code>n</code> steps (n ≥ 1) taking 1 or 2 steps at a time. It must handle <code>n = 45</code> quickly.</p><pre class="expected">climb_stairs(2)  ->  2    (1+1, 2)\nclimb_stairs(3)  ->  3    (1+1+1, 1+2, 2+1)\nclimb_stairs(5)  ->  8</pre>`,
          starter: `def climb_stairs(n):\n    # your code here\n    pass\n`,
          hints: ["ways(1) = 1, ways(2) = 2, ways(n) = ways(n-1) + ways(n-2).", "A loop is easiest: keep two variables for the last two answers.", "<code>a, b = 1, 2</code>, then repeat <code>a, b = b, a + b</code> the right number of times."],
          solution: `def climb_stairs(n):\n    if n <= 2:\n        return n\n    a, b = 1, 2\n    for _ in range(n - 2):\n        a, b = b, a + b\n    return b`,
          explain: `<p>This is the "bottom-up" version of memoisation: start from the small answers and build upwards, keeping only the last two. O(n) time and O(1) memory. Recognising Fibonacci here is the real win.</p>`,
          tests: `
want = {1: 1, 2: 2, 3: 3, 4: 5, 5: 8, 10: 89, 45: 1836311903}
for n, w in want.items():
    got = climb_stairs(n)
    assert got == w, "climb_stairs(" + str(n) + ") should be " + str(w) + " but got " + repr(got)
`,
        },
      ],
      recap: ["Recursion = base case + a step towards it.", "Memoisation stores answers so repeated sub-problems cost nothing.", "Many problems are a known pattern in disguise (stairs = Fibonacci)."],
    },

    {
      id: "m14-l6",
      title: "Searching & sorting",
      minutes: 35,
      intro: "Binary search and merge sort: the two algorithms every programmer should be able to write from memory.",
      body: [
        { t: "text", html: `<h3>Binary search</h3><p>Looking for a number in a <b>sorted</b> list? Don't scan from the start (O(n)). Look at the middle. If the middle is too small, the answer must be in the right half; if too big, the left half. Each step throws away half the list, so 1,000,000 items need only about 20 steps: O(log n).</p>` },
        { t: "predict", code: `nums = [1, 3, 5, 7, 9, 11, 13]\nlo, hi = 0, len(nums) - 1\nsteps = 0\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    steps += 1\n    if nums[mid] == 11:\n        break\n    elif nums[mid] < 11:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint(mid, steps)`, answer: "5 2", explain: "Step 1: lo=0, hi=6, mid=3, nums[3]=7 is too small, so lo=4. Step 2: mid=(4+6)//2=5, nums[5]=11. Found at index 5 in 2 steps." },
        { t: "warn", html: `The classic binary search bugs: using <code>lo &lt; hi</code> instead of <code>lo &lt;= hi</code> (misses the last candidate), or writing <code>lo = mid</code> instead of <code>mid + 1</code> (can loop forever). Trace a 1-item list by hand to catch both.` },
        { t: "text", html: `<h3>Merging two sorted lists</h3><p>Two sorted piles of cards, face up. Compare the top cards, take the smaller one, repeat. When one pile is empty, add the rest of the other. Each card is taken once: O(n + m).</p>
<h3>Merge sort</h3><p>The divide-and-conquer champion:</p>` },
        { t: "steps", title: "Merge sort", items: ["A list of 0 or 1 items is already sorted (base case).", "Split the list into two halves.", "Sort each half with merge sort (recursion!).", "Merge the two sorted halves."] },
        { t: "text", html: `<p>The list gets halved about log n times, and each level of halving does n work merging, so merge sort is <b>O(n log n)</b>, far faster than simple O(n²) sorts like bubble sort on big data. Python's own <code>sorted()</code> uses a clever relative of it, called Timsort.</p>` },
        { t: "quiz", q: "Roughly how many steps does binary search need for a sorted list of 1,000 items?", options: ["About 10", "About 100", "About 500", "1,000"], answer: 0, explain: "Halving 1000: 500, 250, 125, 63, 32, 16, 8, 4, 2, 1. That's about 10 halvings, because 2¹⁰ = 1024." },
      ],
      simpler: `<p>Binary search is the "guess my number between 1 and 100" game. Smart players always guess the middle, and each "higher" or "lower" cuts the possibilities in half.</p><p>Merge sort: to sort a big messy pile, split it in two, get each half sorted (by doing the same thing again), then zip the two sorted halves together by always taking the smaller top card.</p>`,
      exercises: [
        {
          id: "m14-l6-e1",
          title: "Binary search",
          prompt: `<p>Write <code>binary_search(nums, target)</code>. <code>nums</code> is sorted. Return the index of <code>target</code>, or <code>-1</code> if it isn't there. Don't use <code>.index()</code> or <code>in</code> on the list: halve the search space each step.</p><pre class="expected">binary_search([1, 3, 5, 7, 9], 7)  ->  3\nbinary_search([1, 3, 5, 7, 9], 4)  ->  -1\nbinary_search([], 4)               ->  -1</pre>`,
          starter: `def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    # your code here\n    return -1\n`,
          hints: ["Loop <code>while lo <= hi:</code> and compute <code>mid = (lo + hi) // 2</code>.", "If <code>nums[mid] == target</code>, return mid.", "If <code>nums[mid] < target</code> set <code>lo = mid + 1</code>, otherwise <code>hi = mid - 1</code>."],
          solution: `def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1`,
          explain: `<p><code>lo</code> and <code>hi</code> mark the part of the list where the target could still be. Each step shrinks it by half; when <code>lo</code> passes <code>hi</code> the window is empty and the target isn't there. O(log n).</p>`,
          tests: `
assert ".index(" not in _src, "Try it without .index(), by halving the search window yourself."
nums = [1, 3, 5, 7, 9, 11]
for i, x in enumerate(nums):
    got = binary_search(nums, x)
    assert got == i, "binary_search(" + repr(nums) + ", " + str(x) + ") should be " + str(i) + " but got " + repr(got)
for x in [0, 4, 12, 6]:
    got = binary_search(nums, x)
    assert got == -1, "binary_search(" + repr(nums) + ", " + str(x) + ") should be -1 but got " + repr(got)
for nums2, x, w in [([], 4, -1), ([5], 5, 0), ([5], 1, -1), ([2, 4], 4, 1)]:
    got = binary_search(nums2, x)
    assert got == w, "binary_search(" + repr(nums2) + ", " + str(x) + ") should be " + str(w) + " but got " + repr(got)
big = list(range(0, 2000000, 2))
assert binary_search(big, 1999998) == 999999 and binary_search(big, 7) == -1, "Your function gives a wrong answer on a big list."
`,
        },
        {
          id: "m14-l6-e2",
          title: "Merge two sorted lists",
          prompt: `<p>Write <code>merge(a, b)</code>: both lists are sorted; return one new sorted list with all their items. Don't use <code>sorted()</code> or <code>.sort()</code>: use two pointers.</p><pre class="expected">merge([1, 4, 7], [2, 3, 9])  ->  [1, 2, 3, 4, 7, 9]\nmerge([], [5])               ->  [5]</pre>`,
          starter: `def merge(a, b):\n    result = []\n    i = j = 0\n    # your code here\n    return result\n`,
          hints: ["While both <code>i < len(a)</code> and <code>j < len(b)</code>: append the smaller of <code>a[i]</code> and <code>b[j]</code> and move that pointer.", "After the loop, one list may have leftovers: <code>result.extend(a[i:])</code> and <code>result.extend(b[j:])</code>."],
          solution: `def merge(a, b):\n    result = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            result.append(a[i])\n            i += 1\n        else:\n            result.append(b[j])\n            j += 1\n    result.extend(a[i:])\n    result.extend(b[j:])\n    return result`,
          explain: `<p>Each step moves exactly one pointer forward, so the loop runs at most len(a) + len(b) times. Using <code>&lt;=</code> keeps equal items in their original order (that's called a <i>stable</i> merge).</p>`,
          tests: `
assert "sorted(" not in _src and ".sort(" not in _src, "Merge with two pointers, without sorted() or .sort()."
cases = [([1, 4, 7], [2, 3, 9]), ([], [5]), ([5], []), ([], []), ([1, 1, 2], [1, 3]), ([10, 20], [1, 2, 3]), ([-5, 0], [-6, 8])]
for a, b in cases:
    want = sorted(a + b)
    got = merge(list(a), list(b))
    assert got == want, "merge(" + repr(a) + ", " + repr(b) + ") should be " + repr(want) + " but got " + repr(got)
`,
        },
        {
          id: "m14-l6-e3",
          title: "Merge sort",
          prompt: `<p>Write <code>merge_sort(nums)</code> that returns a new sorted list using merge sort. You can write a <code>merge</code> helper (copy yours from the last exercise). No <code>sorted()</code> or <code>.sort()</code>.</p><pre class="expected">merge_sort([5, 2, 9, 1, 5, 6])  ->  [1, 2, 5, 5, 6, 9]\nmerge_sort([])                  ->  []</pre>`,
          starter: `def merge(a, b):\n    # paste your merge from the previous exercise\n    pass\n\ndef merge_sort(nums):\n    # your code here\n    pass\n`,
          hints: ["Base case: <code>if len(nums) <= 1: return nums[:]</code>", "Split: <code>mid = len(nums) // 2</code>, then <code>left = merge_sort(nums[:mid])</code> and <code>right = merge_sort(nums[mid:])</code>", "Return <code>merge(left, right)</code>."],
          solution: `def merge(a, b):\n    result = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            result.append(a[i])\n            i += 1\n        else:\n            result.append(b[j])\n            j += 1\n    result.extend(a[i:])\n    result.extend(b[j:])\n    return result\n\ndef merge_sort(nums):\n    if len(nums) <= 1:\n        return nums[:]\n    mid = len(nums) // 2\n    left = merge_sort(nums[:mid])\n    right = merge_sort(nums[mid:])\n    return merge(left, right)`,
          explain: `<p>Three lines of real logic: split, sort each half recursively, merge. The recursion "trusts" that smaller lists get sorted, and the base case guarantees it bottoms out. O(n log n) time. If you can write this from memory, you're genuinely interview-ready.</p>`,
          tests: `
assert "sorted(" not in _src and ".sort(" not in _src, "Write merge sort yourself, without sorted() or .sort()."
import random
rng = random.Random(7)
cases = [[5, 2, 9, 1, 5, 6], [], [1], [2, 1], [3, 3, 3], [9, 8, 7, 6, 5, 4, 3, 2, 1], [-2, 10, 0, -7]] + [[rng.randint(-50, 50) for _ in range(rng.randint(0, 40))] for _ in range(5)]
for c in cases:
    original = list(c)
    got = merge_sort(c)
    assert got == sorted(original), "merge_sort(" + repr(original) + ") should be " + repr(sorted(original)) + " but got " + repr(got)
big = [rng.randint(0, 10**6) for _ in range(20000)]
assert merge_sort(big) == sorted(big), "Wrong answer on a big list."
`,
        },
      ],
      recap: ["Binary search halves a sorted list each step: O(log n).", "Merging two sorted lists uses two pointers: O(n + m).", "Merge sort = split, sort halves recursively, merge: O(n log n)."],
    },
  ],
});

// ── Enrichment: extra explanations, real-life context, common mistakes ──
(function () {
  const M = COURSE.modules.find(m => m.id === "m14");
  const L = id => M.lessons.find(l => l.id === id);
  const E = id => M.lessons.flatMap(l => l.exercises).find(e => e.id === id);
  const add = (id, ...blocks) => { const b = L(id).body; let i = b.findIndex(x => x.t === "quiz"); if (i < 0) i = b.length; b.splice(i, 0, ...blocks); };
  const walk = (id, html) => { E(id).explain += html; };
  const hint = (id, h) => E(id).hints.push(h);

  // ── l1: warm-ups ──
  add("m14-l1",
    { t: "text", html: `<h3>Why warm-ups matter</h3><p>Warm-up problems look easy on purpose. The interviewer isn't testing whether you <i>can</i> solve FizzBuzz; they're watching <b>how</b> you get there. Do you ask about edge cases? Do you pick clear variable names? Do you test your code with a small example before saying "done"?</p><p>Here's a little secret that helps with every problem: <b>say what each line is for before you write it</b>. "I need a list to collect the answers" becomes <code>result = []</code>. "I need to visit every number from 1 to n" becomes <code>for i in range(1, n + 1):</code>. Turning one English sentence into one line of code is the whole skill, and warm-ups are where you practise it.</p>` },
    { t: "mistake", html: `<p>A classic FizzBuzz bug is checking 3 before 15:</p><pre class="code">if i % 3 == 0:\n    result.append("Fizz")\nelif i % 15 == 0:      # never reached for 15!\n    result.append("FizzBuzz")</pre><p>For 15 the first check is already true, so the <code>elif</code> never runs and you get "Fizz". <b>Fix:</b> put the most specific condition first (15, then 3, then 5). In an if/elif chain, only the <i>first</i> true branch runs.</p>` },
    { t: "fun", html: `<p>FizzBuzz became famous in 2007 when a blog post claimed many job applicants couldn't solve it. Since then it's used at companies big and small as a quick "can you turn an idea into working code?" check. String reversal and counting characters show up in real products too: spell checkers, search boxes and text messaging apps all loop over characters exactly like this.</p>` },
  );
  L("m14-l1").simpler += `<p>So the recipe is: write the tiny example on paper, say out loud what you did for each number or letter, and then turn each spoken sentence into one line of Python. That's it, no magic.</p>`;
  walk("m14-l1-e1", `<p><b>Line by line:</b> <code>result = []</code> makes an empty list to collect the answers. <code>for i in range(1, n + 1)</code> visits 1, 2, ..., n (remember range stops one before the end). The <code>if/elif</code> chain checks the most specific rule first: divisible by 15 means both 3 and 5. Anything that matched nothing becomes <code>str(i)</code>, because the list must contain text, not numbers. Finally <code>return result</code> hands the whole list back.</p>`);
  walk("m14-l1-e3", `<p><b>Line by line:</b> <code>count = 0</code> starts our tally. <code>for ch in s.lower()</code> looks at each character after turning everything lowercase, so "A" and "a" both count. <code>if ch in "aeiou"</code> asks "is this character one of the five vowels?", because <code>in</code> works on strings too. Each time it is, <code>count += 1</code> adds one. After the loop has seen every character, <code>return count</code> gives back the total. One pass over the string, so it's O(n).</p>`);
  hint("m14-l1-e3", `The shape is:<br><code>count = 0</code><br><code>for ch in s.lower():</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;if ch in "aeiou":</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;count += 1</code><br><code>return count</code>`);

  // ── l2: strings ──
  add("m14-l2",
    { t: "analogy", html: `An anagram check is like comparing two bags of Scrabble tiles. You don't care what order the tiles came out in. You only care whether both bags hold exactly the same tiles, the same number of times. A dictionary of letter counts <i>is</i> that bag.` },
    { t: "text", html: `<h3>One idea behind all three problems</h3><p>Look at the three string problems in this lesson. Each one is really about <b>counting</b> or <b>comparing</b> characters:</p><ul><li><b>Palindrome:</b> compare the first character with the last, the second with the second-last, and so on, moving inwards.</li><li><b>Anagram:</b> count every letter in both words and compare the counts.</li><li><b>First unique:</b> count every letter first, then walk through the word again and stop at the first letter whose count is 1.</li></ul><p>That third one shows a powerful habit: <b>two passes are fine</b>. Beginners often try to do everything in one clever loop and get tangled. Going through the string twice is still O(n), because 2n grows at the same rate as n. Clarity first, cleverness later.</p><h3>Worked example: first unique in "swiss"</h3><p>Pass 1 counts: s→3, w→1, i→1. Pass 2 walks "swiss": 's' has count 3 (skip), 'w' has count 1, so the answer is <code>"w"</code>. Notice we needed the counts of the <i>whole</i> word before we could decide anything, which is exactly why the first pass exists.</p>` },
    { t: "mistake", html: `<p>For anagrams, sorting works but people forget to clean the input:</p><pre class="code">sorted("Dormitory") == sorted("dirty room")   # False!</pre><p>Capital "D" and the space make the lists different. <b>Fix:</b> normalise first: <code>.lower()</code> and remove spaces (<code>.replace(" ", "")</code>), then compare. Always ask the interviewer: "Do case and spaces matter?"</p>` },
    { t: "fun", html: `<p>Palindrome and anagram checks power word games like Wordle helpers and Scrabble solvers. Counting characters is also how DNA researchers compare genetic sequences, and how plagiarism checkers spot texts with suspiciously similar word counts.</p>` },
  );
  hint("m14-l2-e1", `The shape is: clean the text into <code>cleaned = "".join(ch.lower() for ch in s if ch.isalnum())</code>, then <code>return cleaned == cleaned[::-1]</code>.`);
  hint("m14-l2-e2", `The shape is a helper that builds <code>counts[ch] = counts.get(ch, 0) + 1</code> for every letter, then <code>return count_letters(a) == count_letters(b)</code>.`);
  walk("m14-l2-e2", `<p><b>Line by line:</b> the helper <code>count_letters</code> starts with an empty dictionary. For every character (after removing spaces and lowercasing) it does <code>counts[ch] = counts.get(ch, 0) + 1</code>, which means "take the old count, or 0 if this letter is new, and add one". Then <code>is_anagram</code> simply compares the two dictionaries with <code>==</code>; Python says they're equal when they have exactly the same keys with the same counts.</p>`);
  walk("m14-l2-e3", `<p><b>Line by line:</b> the first loop fills <code>counts</code> so we know how often every character appears. The second loop goes through <code>s</code> <i>in its original order</i>, and the first character with <code>counts[ch] == 1</code> is returned immediately. If the loop finishes without returning, every character repeats, so we <code>return None</code>. Two passes over the string: still O(n).</p>`);

  // ── l3: arrays ──
  add("m14-l3",
    { t: "code", run: true, code: `# Watch the dictionary "remember" numbers while looking for a pair that adds to 9\nnums = [2, 7, 11, 15]\ntarget = 9\nseen = {}\nfor i, n in enumerate(nums):\n    need = target - n\n    print("at", n, "| I need", need, "| seen so far:", seen)\n    if need in seen:\n        print("Found it:", [seen[need], i])\n        break\n    seen[n] = i` },
    { t: "text", html: `<p>Run that example and read the output slowly. At each number we ask <b>one question</b>: "Is the partner I need already in my notebook?" If yes, we're done. If not, we write the current number in the notebook and move on. This "notebook" trick turns a slow O(n²) search (checking every pair) into a single O(n) pass. Kadane's algorithm uses a similar spirit: at every step it keeps just one tiny piece of memory, the best sum ending here, instead of re-adding whole ranges again and again.</p>` },
    { t: "mistake", html: `<p>In two-sum, adding the number to <code>seen</code> <i>before</i> checking can pair a number with itself:</p><pre class="code">seen[n] = i\nif target - n in seen:    # with target 8 and n = 4, it finds itself!\n    ...</pre><p><b>Fix:</b> check first, then store. The order of two lines can be the whole bug.</p>` },
    { t: "fun", html: `<p>Kadane's maximum-subarray idea is used to find the best stretch of days to hold a stock, and in image processing to find the brightest region of a picture. Two-sum style "remember what you've seen" lookups are everywhere: fraud systems match pairs of transactions, and shopping sites find two items that fit a gift-card amount.</p>` },
  );
  walk("m14-l3-e1", `<p><b>Line by line:</b> <code>seen = {}</code> maps each number to the index where we saw it. <code>enumerate</code> gives us both the index <code>i</code> and the value <code>n</code>. <code>need = target - n</code> is the partner that would complete the pair. If <code>need</code> is already a key in <code>seen</code>, the answer is <code>[seen[need], i]</code>: the earlier index, then the current one. Otherwise we store <code>seen[n] = i</code> for later numbers to find.</p>`);
  walk("m14-l3-e2", `<p><b>Line by line:</b> an empty list returns 0 straight away. <code>current</code> is the best sum of a run that <i>ends at the current number</i>; <code>best</code> is the best we've seen anywhere. For each next number, <code>max(n, current + n)</code> decides: extend the old run, or start fresh at <code>n</code> if the old run was dragging us down. Then <code>best</code> keeps the highest value of <code>current</code> ever seen.</p>`);
  walk("m14-l3-e3", `<p><b>Line by line:</b> <code>write</code> marks the next slot where a non-zero should go. We read every number; when it isn't zero we copy it to <code>nums[write]</code> and move <code>write</code> forward, so non-zeros slide to the front in their original order. After the loop, every slot from <code>write</code> to the end gets a 0. We change <code>nums</code> itself and return nothing, which is what "in place" means.</p>`);
  hint("m14-l3-e3", `The shape is:<br><code>write = 0</code><br><code>for n in nums:</code> → if <code>n != 0</code>: <code>nums[write] = n</code> and <code>write += 1</code><br>then <code>for i in range(write, len(nums)): nums[i] = 0</code>`);

  // ── l4: stacks & queues ──
  add("m14-l4",
    { t: "analogy", html: `A <b>stack</b> is a pile of plates: you add to the top and take from the top, so the last plate in is the first out. A <b>queue</b> is the line at a coffee shop: people join at the back and are served from the front, so the first in is the first out.` },
    { t: "text", html: `<h3>Why brackets need a stack</h3><p>Think about <code>( [ ] )</code>. When you see a closing bracket, it must match the <b>most recent</b> opening bracket that hasn't been closed yet. "Most recent" is the giveaway: that's exactly what the top of a stack holds.</p><p>Let's trace <code>"([)]"</code>, which is invalid:</p><ul><li><code>(</code> is an opener: push it. Stack: <code>(</code></li><li><code>[</code> is an opener: push it. Stack: <code>( [</code></li><li><code>)</code> is a closer: pop the top, which is <code>[</code>. Does <code>[</code> match <code>)</code>? No, so return False.</li></ul><p>And for reverse Polish notation (<code>"3 4 + 2 *"</code>), numbers wait on the stack until an operator arrives, then the operator takes the top two, combines them and pushes the result. Calculators and programming-language compilers do exactly this.</p><h3>Why deque for queues?</h3><p>A Python list can act as a queue, but <code>list.pop(0)</code> has to shift every remaining item one place left, which is O(n). <code>collections.deque</code> is built to add and remove at both ends in O(1), so it's the right tool for queues.</p>` },
    { t: "mistake", html: `<p>Forgetting the empty-stack case:</p><pre class="code">if stack.pop() != pairs[ch]:   # crashes on ")" with an empty stack\n    return False</pre><p><code>pop()</code> on an empty list raises an IndexError. <b>Fix:</b> check <code>if not stack or stack.pop() != pairs[ch]</code>. Python evaluates <code>or</code> left to right, so if the stack is empty it never tries to pop. And at the end, don't forget leftover openers: <code>"(("</code> is invalid, so return <code>len(stack) == 0</code>.</p>` },
    { t: "fun", html: `<p>Every "Undo" button you've ever pressed is a stack: the last action you did is the first one undone. Your browser's Back button is a stack too. Queues run the world quietly: printer jobs, WhatsApp messages waiting to send, and the order your Uber requests are matched to drivers.</p>` },
  );
  walk("m14-l4-e1", `<p><b>Line by line:</b> <code>pairs</code> maps each closer to the opener it needs. For each character: if it's a closer, we pop the top of the stack and make sure it's the matching opener (an empty stack also means failure). If it's an opener, we push it. When the loop ends, the string is valid only if nothing is left waiting on the stack.</p>`);

  // ── l5: recursion & memo ──
  add("m14-l5",
    { t: "analogy", html: `Memoisation is like writing answers on sticky notes while doing homework. The first time you work out fib(30) it takes effort, so you stick the answer on the wall. Next time anyone asks for fib(30), you read the note instead of working it out again.` },
    { t: "text", html: `<h3>Why plain recursion explodes</h3><p>Plain recursive Fibonacci calls <code>fib(n-1)</code> and <code>fib(n-2)</code>, and each of those makes two more calls, and so on. The number of calls roughly doubles with every step, which is O(2ⁿ). For n = 40 that's over a billion calls, even though there are only 40 different questions being asked. Almost all of the work is repeated.</p><p>The fix is to remember. With a dictionary <code>memo</code>, each fib(k) is computed once and then looked up. That's n different questions, each answered once: O(n).</p><h3>Climbing stairs is Fibonacci in disguise</h3><p>To reach step n, your last move was either 1 step (from n−1) or 2 steps (from n−2). So ways(n) = ways(n−1) + ways(n−2). Spotting that a new problem has the same shape as an old one is what interviewers love to see.</p>` },
    { t: "mistake", html: `<p>Using a mutable default argument for the memo:</p><pre class="code">def fib(n, memo={}):   # this dict is shared between ALL calls, forever</pre><p>It works by accident, but it surprises people and can leak results between tests. <b>Better:</b> create the memo inside a wrapper function, or use <code>functools.lru_cache</code>. And always write the base case first, or recursion never stops.</p>` },
    { t: "fun", html: `<p>Memoisation is everywhere online: websites cache pages so they don't rebuild them for every visitor, and Google Maps reuses route pieces it has already worked out. Generating all subsets is how recommendation systems try combinations of filters, and how puzzle solvers test every possibility.</p>` },
  );
  walk("m14-l5-e3", `<p><b>Line by line:</b> for 1 or 2 stairs the answer is n itself (1 way, or 2 ways). Otherwise <code>a, b = 1, 2</code> hold the answers for the last two step counts. Each loop round slides the window forward: the new <code>b</code> is <code>a + b</code> (ways to come from one step back plus two steps back), and the old <code>b</code> becomes <code>a</code>. After n − 2 rounds, <code>b</code> holds ways(n). Only two variables, so O(1) memory.</p>`);

  // ── l6: searching & sorting ──
  add("m14-l6",
    { t: "analogy", html: `Binary search is the "guess my number" game. If I say "between 1 and 100", you guess 50; "higher" means you ignore the whole bottom half and try 75. Every guess throws away half of what's left, so even a million numbers need only about 20 guesses.` },
    { t: "code", run: true, code: `# Watch binary search shrink the range\nnums = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\ntarget = 23\nlo, hi = 0, len(nums) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    print("looking between", lo, "and", hi, "-> middle", mid, "holds", nums[mid])\n    if nums[mid] == target:\n        print("found at index", mid)\n        break\n    elif nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1` },
    { t: "text", html: `<p>Run it: only three looks to find 23 among ten numbers. The rule that makes it safe is the <b>sorted order</b>: if the middle is too small, everything to its left is too small as well, so we can skip all of it.</p><h3>Merge: the heart of merge sort</h3><p>Merging two sorted lists is like merging two queues of people sorted by height: look at the front person of each queue, let the shorter one through, repeat. When one queue is empty, everyone left in the other queue just walks through. Merge sort then says: split the list in half, sort each half (recursively), and merge them. Splitting happens log n times and each level of merging touches all n items, giving O(n log n).</p>` },
    { t: "mistake", html: `<p>The infinite loop in binary search:</p><pre class="code">elif nums[mid] < target:\n    lo = mid        # should be mid + 1</pre><p>When <code>lo</code> and <code>hi</code> are next to each other, <code>mid</code> equals <code>lo</code> and nothing changes, forever. <b>Fix:</b> move past the middle you've already checked: <code>lo = mid + 1</code> and <code>hi = mid - 1</code>. In merge, the classic bug is forgetting the leftovers: after the loop, add <code>a[i:]</code> and <code>b[j:]</code>.</p>` },
    { t: "fun", html: `<p>Databases use binary-search-like structures (B-trees) to find one row among billions in milliseconds. Git uses binary search in <code>git bisect</code> to find which commit introduced a bug. And Python's own <code>sorted()</code> uses Timsort, a clever cousin of merge sort.</p>` },
  );
  walk("m14-l6-e1", `<p><b>Line by line:</b> <code>lo</code> and <code>hi</code> mark the part of the list that could still contain the target. While that part isn't empty (<code>lo <= hi</code>), we check the middle. If it's the target, return its index. If the middle is smaller, the target must be to the right, so <code>lo = mid + 1</code>; if bigger, it's to the left, so <code>hi = mid - 1</code>. If the range empties, the target isn't there: return -1.</p>`);
  walk("m14-l6-e2", `<p><b>Line by line:</b> <code>i</code> and <code>j</code> point at the front of each list. While both lists still have items, we compare the fronts and append the smaller one (using <code><=</code> keeps equal items in a stable order), then move that pointer forward. When one list runs out, <code>extend</code> adds whatever is left of the other; it's already sorted, so no more comparing is needed.</p>`);
  hint("m14-l6-e2", `The shape is:<br><code>result = []</code>; <code>i = j = 0</code><br><code>while i < len(a) and j < len(b):</code> append the smaller front and move its pointer<br>then <code>result.extend(a[i:])</code>, <code>result.extend(b[j:])</code>, <code>return result</code>`);
})();
