COURSE.add({
  id: "m11",
  title: "Objects & Classes",
  tagline: "Design your own types: blueprints, objects, methods and inheritance.",
  lessons: [
    {
      id: "m11-l1",
      title: "Why classes? Blueprints and objects",
      minutes: 14,
      intro: "Classes let you invent your own kinds of values, bundling data and behaviour together.",
      body: [
        { t: "text", html: `<p>So far you've used types that Python gives you: <code>int</code>, <code>str</code>, <code>list</code>, <code>dict</code>. Every value has a type, and the type decides what you can do with it. A string can <code>.upper()</code>, a list can <code>.append()</code>.</p>
<p>A <b>class</b> lets you make <b>your own type</b>. Once you have a class, you can create as many <b>objects</b> (also called <b>instances</b>) of it as you like.</p>` },
        { t: "analogy", html: `A class is like the <b>blueprint</b> for a house. The blueprint isn't a house; you can't live in it. But from one blueprint you can build many real houses (objects). Each house has the same layout, yet each has its own paint colour and its own people living in it.` },
        { t: "text", html: `<p>Let's see the problem classes solve. Imagine storing pets with dictionaries:</p>` },
        { t: "code", code: `pet1 = {"name": "Milo", "species": "cat", "age": 3}\npet2 = {"name": "Bella", "species": "dog", "age": 5}\n\ndef describe(pet):\n    return pet["name"] + " is a " + pet["species"]\n\nprint(describe(pet1))\nprint(describe(pet2))`, run: true },
        { t: "text", html: `<p>This works, but nothing connects the data to the functions that use it, and one typo like <code>"nmae"</code> breaks things quietly. A class puts the data <i>and</i> the functions that belong to it in one neat package.</p>
<p>Here is the smallest possible class:</p>` },
        { t: "code", code: `class Pet:\n    pass\n\nmilo = Pet()      # build an object from the blueprint\nbella = Pet()     # and another one\n\nmilo.name = "Milo"\nbella.name = "Bella"\n\nprint(milo.name)\nprint(bella.name)\nprint(type(milo))`, run: true },
        { t: "steps", title: "What just happened", items: [
          "<code>class Pet:</code> defines a new type called <code>Pet</code>. Class names use <b>CapitalWords</b> by convention.",
          "<code>pass</code> means \"nothing here yet\"; a class body can't be empty.",
          "<code>Pet()</code>, with brackets, <b>creates</b> a new object. Calling a class is like ordering a new house built from the blueprint.",
          "<code>milo.name = \"Milo\"</code> attaches a value to that one object. The dot means \"belonging to\".",
          "<code>milo</code> and <code>bella</code> are separate objects: changing one doesn't change the other.",
        ]},
        { t: "predict", code: `class Box:\n    pass\n\na = Box()\nb = Box()\na.size = 10\nb.size = 20\na.size = a.size + 5\nprint(a.size, b.size)`, answer: "15 20", explain: "a and b are two different objects. Only a's size changes: 10 + 5 = 15. b keeps its own 20." },
        { t: "tip", html: `You've been using objects all along! <code>"hello".upper()</code> calls a method on a <code>str</code> object, and <code>[1, 2].append(3)</code> calls one on a <code>list</code> object. Classes are how those types were built.` },
        { t: "quiz", q: "What is the relationship between a class and an object?", options: ["They are the same thing", "A class is a blueprint; an object is one thing built from it", "An object is a blueprint; a class is built from it", "A class is a kind of list"], answer: 1, explain: "Right. One class, many objects, each with its own data." },
      ],
      simpler: `<p>Think of a cookie cutter. The cutter is the <b>class</b>. Each cookie you press out is an <b>object</b>. All cookies have the same shape, but you can put different sprinkles on each one: those sprinkles are the object's own data, like <code>milo.name</code>.</p>
<p><code>Pet()</code> means "press out a new cookie".</p>`,
      exercises: [
        {
          id: "m11-l1-e1",
          title: "Your first class",
          prompt: `<p>Create a class called <code>Car</code> (use <code>pass</code> inside). Then create an object <code>my_car</code> from it, give it an attribute <code>colour</code> set to <code>"red"</code>, and print the colour.</p><pre class="expected">red</pre>`,
          starter: `# define the class Car here\n\n`,
          hints: ["Start with <code>class Car:</code> and an indented <code>pass</code>.", "Create the object with <code>my_car = Car()</code>.", "Set the attribute with <code>my_car.colour = \"red\"</code>, then <code>print(my_car.colour)</code>."],
          solution: `class Car:\n    pass\n\nmy_car = Car()\nmy_car.colour = "red"\nprint(my_car.colour)`,
          explain: `<p><code>class Car:</code> creates the blueprint. <code>Car()</code> builds one object. The dot lets you attach and read data on that specific object.</p>`,
          tests: `
assert "Car" in globals() and isinstance(Car, type), "I can't find a class called Car. Start with: class Car:"
assert "my_car" in globals(), "Create an object named my_car."
assert isinstance(my_car, Car), "my_car should be made from Car, like my_car = Car()"
assert getattr(my_car, "colour", None) == "red", "my_car.colour should be 'red'."
assert _output.strip() == "red", "Print the colour. Expected 'red' but you printed " + repr(_output.strip())
`,
        },
        {
          id: "m11-l1-e2",
          title: "Two separate objects",
          prompt: `<p>Using a class <code>Plant</code>, create two objects <code>rose</code> and <code>cactus</code>. Give each a <code>height</code> attribute: rose 30, cactus 12. Then make the cactus grow by 3 (change its height using its current value) and print both heights on one line:</p><pre class="expected">30 15</pre>`,
          starter: `class Plant:\n    pass\n\n`,
          hints: ["Make the objects with <code>rose = Plant()</code> and <code>cactus = Plant()</code>.", "Set heights with <code>rose.height = 30</code>.", "Grow it: <code>cactus.height = cactus.height + 3</code> (or <code>+= 3</code>).", "<code>print(rose.height, cactus.height)</code>"],
          solution: `class Plant:\n    pass\n\nrose = Plant()\ncactus = Plant()\nrose.height = 30\ncactus.height = 12\ncactus.height += 3\nprint(rose.height, cactus.height)`,
          explain: `<p>Each object keeps its own attributes. Growing the cactus doesn't touch the rose, which is exactly why objects are useful: many things of the same kind, each with its own state.</p>`,
          tests: `
assert isinstance(rose, Plant) and isinstance(cactus, Plant), "rose and cactus should both be Plant objects."
assert rose is not cactus, "rose and cactus must be two different objects (call Plant() twice)."
assert rose.height == 30, "rose.height should be 30, got " + repr(getattr(rose, "height", None))
assert cactus.height == 15, "cactus.height should be 15 after growing by 3, got " + repr(getattr(cactus, "height", None))
assert "15" not in _src.replace("cactus.height", ""), "Make the cactus grow by adding 3 to its height, rather than typing 15."
assert _output.strip() == "30 15", "Expected '30 15' but you printed " + repr(_output.strip())
`,
        },
      ],
      recap: ["A <b>class</b> is a blueprint for a new type; an <b>object</b> is one thing built from it.", "<code>ClassName()</code> creates a new object.", "<code>obj.attr</code> reads or sets data that belongs to that one object."],
    },

    {
      id: "m11-l2",
      title: "__init__ and attributes",
      minutes: 15,
      intro: "Give every new object its starting data automatically.",
      body: [
        { t: "text", html: `<p>Setting attributes by hand after creating each object is tiring and easy to forget. Python lets a class run some setup code <b>every time a new object is created</b>. That setup method is called <code>__init__</code> (two underscores on each side, pronounced "dunder init").</p>` },
        { t: "code", code: `class Pet:\n    def __init__(self, name, species):\n        self.name = name\n        self.species = species\n        self.happiness = 5      # every pet starts at 5\n\nmilo = Pet("Milo", "cat")\nbella = Pet("Bella", "dog")\n\nprint(milo.name, milo.species, milo.happiness)\nprint(bella.name, bella.species, bella.happiness)`, run: true },
        { t: "steps", title: "Step by step: Pet(\"Milo\", \"cat\")", items: [
          "Python creates a brand-new, empty <code>Pet</code> object.",
          "It calls <code>__init__</code> automatically, passing the new object as <code>self</code>, plus <code>\"Milo\"</code> as <code>name</code> and <code>\"cat\"</code> as <code>species</code>.",
          "<code>self.name = name</code> stores the name <i>on the object</i>. <code>name</code> on its own is just a temporary parameter; <code>self.name</code> lives as long as the object does.",
          "When <code>__init__</code> finishes, the new object is handed back and stored in <code>milo</code>.",
        ]},
        { t: "analogy", html: `<code>__init__</code> is like the checklist a hotel follows for every new guest: give them a room key, write their name in the book, put fresh towels out. You don't repeat it by hand; it happens automatically on arrival.` },
        { t: "warn", html: `Notice: you call <code>Pet("Milo", "cat")</code> with <b>two</b> values, but <code>__init__</code> has <b>three</b> parameters. Python fills in <code>self</code> for you. Forgetting <code>self</code> in the <code>def</code> line is the most common class mistake.` },
        { t: "text", html: `<p>Attributes can have default values too, just like function parameters:</p>` },
        { t: "code", code: `class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\na = Account("Asha")\nb = Account("Ravi", 100)\nprint(a.owner, a.balance)\nprint(b.owner, b.balance)`, run: true },
        { t: "code", code: `class Pet:\n    def __init__(self, name):\n        self.name = name\n\np = Pet()   # forgot the name!`, run: true, error: true },
        { t: "predict", code: `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(3, 4)\nq = Point(p.y, p.x)\nprint(q.x, q.y)`, answer: "4 3", explain: "q is created with x = p.y = 4 and y = p.x = 3, so the numbers are swapped." },
        { t: "quiz", q: "In <code>self.name = name</code>, what is the difference between the two names?", options: ["There is none", "<code>self.name</code> is stored on the object; <code>name</code> is the parameter that disappears after __init__ ends", "<code>name</code> is stored on the object; <code>self.name</code> is temporary", "<code>self.name</code> is a function"], answer: 1, explain: "Parameters are temporary. Copying them onto self keeps them with the object." },
      ],
      simpler: `<p>When a baby is born, the hospital fills in a form: name, date, weight. <code>__init__</code> is that form. Every time you write <code>Pet("Milo", "cat")</code>, Python fills in the form for the new pet: <code>self.name = "Milo"</code> means "write Milo in <i>this</i> pet's name box".</p>
<p><code>self</code> just means "the one we're filling in right now".</p>`,
      exercises: [
        {
          id: "m11-l2-e1",
          title: "A Book class",
          prompt: `<p>Write a class <code>Book</code> whose <code>__init__</code> takes <code>title</code>, <code>author</code> and <code>pages</code> and stores each as an attribute with the same name.</p><p>Then create <code>b = Book("Matilda", "Roald Dahl", 240)</code> and print:</p><pre class="expected">Matilda by Roald Dahl, 240 pages</pre>`,
          starter: `class Book:\n    pass\n`,
          hints: ["Replace <code>pass</code> with <code>def __init__(self, title, author, pages):</code>", "Inside, store each one: <code>self.title = title</code> and so on.", "Use an f-string: <code>print(f\"{b.title} by {b.author}, {b.pages} pages\")</code>"],
          solution: `class Book:\n    def __init__(self, title, author, pages):\n        self.title = title\n        self.author = author\n        self.pages = pages\n\nb = Book("Matilda", "Roald Dahl", 240)\nprint(f"{b.title} by {b.author}, {b.pages} pages")`,
          explain: `<p><code>__init__</code> receives the values and copies them onto <code>self</code>, so every Book remembers its own title, author and pages.</p>`,
          tests: `
x = Book("Dune", "Frank Herbert", 412)
for attr, want in [("title", "Dune"), ("author", "Frank Herbert"), ("pages", 412)]:
    assert getattr(x, attr, None) == want, "Book('Dune', 'Frank Herbert', 412)." + attr + " should be " + repr(want) + ", got " + repr(getattr(x, attr, None))
assert _output.strip() == "Matilda by Roald Dahl, 240 pages", "Expected 'Matilda by Roald Dahl, 240 pages' but you printed " + repr(_output.strip())
`,
        },
        {
          id: "m11-l2-e2",
          title: "Defaults and derived attributes",
          prompt: `<p>Write a class <code>Rectangle</code> with <code>__init__(self, width, height=1)</code>. Store <code>width</code> and <code>height</code>, and also store a third attribute <code>area</code> calculated from them.</p><p>Examples: <code>Rectangle(4, 5).area</code> is 20; <code>Rectangle(7).area</code> is 7.</p>`,
          starter: `class Rectangle:\n    def __init__(self, width, height):\n        pass\n`,
          hints: ["Give height a default: <code>height=1</code> in the def line.", "Store both: <code>self.width = width</code>, <code>self.height = height</code>.", "Then <code>self.area = width * height</code>."],
          solution: `class Rectangle:\n    def __init__(self, width, height=1):\n        self.width = width\n        self.height = height\n        self.area = width * height`,
          explain: `<p>Attributes don't have to come straight from parameters; you can calculate them in <code>__init__</code>. The default <code>height=1</code> is used when only one value is given.</p>`,
          tests: `
r = Rectangle(4, 5)
assert (r.width, r.height) == (4, 5), "Rectangle(4, 5) should have width 4 and height 5."
assert r.area == 20, "Rectangle(4, 5).area should be 20, got " + repr(getattr(r, "area", None))
try:
    s = Rectangle(7)
except TypeError:
    raise AssertionError("Rectangle(7) failed. Give height a default value of 1.")
assert s.height == 1 and s.area == 7, "Rectangle(7) should have height 1 and area 7."
assert Rectangle(0, 9).area == 0, "Rectangle(0, 9).area should be 0."
`,
        },
        {
          id: "m11-l2-e3",
          title: "A list of objects",
          prompt: `<p>Write a class <code>Student</code> with attributes <code>name</code> and <code>score</code>. Then build a list <code>students</code> with these three students:</p><ul><li>Asha, 82</li><li>Ben, 67</li><li>Chen, 91</li></ul><p>Loop over the list and print each student whose score is 70 or more, like this:</p><pre class="expected">Asha passed with 82\nChen passed with 91</pre>`,
          starter: `class Student:\n    def __init__(self, name, score):\n        pass\n\nstudents = []\n`,
          hints: ["Fill in __init__ with <code>self.name = name</code> and <code>self.score = score</code>.", "Build the list: <code>students = [Student(\"Asha\", 82), Student(\"Ben\", 67), Student(\"Chen\", 91)]</code>", "Loop: <code>for s in students:</code> then <code>if s.score >= 70:</code>"],
          solution: `class Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n\nstudents = [Student("Asha", 82), Student("Ben", 67), Student("Chen", 91)]\nfor s in students:\n    if s.score >= 70:\n        print(f"{s.name} passed with {s.score}")`,
          explain: `<p>Lists can hold objects just like numbers. In the loop, <code>s</code> is one Student at a time, so <code>s.name</code> and <code>s.score</code> read that student's data. This "list of objects" pattern is everywhere in real programs.</p>`,
          tests: `
assert len(students) == 3 and all(isinstance(s, Student) for s in students), "students should be a list of 3 Student objects."
assert [(s.name, s.score) for s in students] == [("Asha", 82), ("Ben", 67), ("Chen", 91)], "Check the names and scores in your list."
assert _output.strip().split("\\n") == ["Asha passed with 82", "Chen passed with 91"], "Expected:\\nAsha passed with 82\\nChen passed with 91\\nYou printed:\\n" + _output
`,
        },
      ],
      recap: ["<code>__init__</code> runs automatically each time an object is created.", "Its first parameter is <code>self</code>, the new object; Python passes it for you.", "<code>self.x = x</code> stores data on the object so it lasts."],
    },

    {
      id: "m11-l3",
      title: "Methods and self",
      minutes: 18,
      intro: "Give your objects behaviour: functions that belong to them.",
      body: [
        { t: "text", html: `<p>A <b>method</b> is a function defined inside a class. It describes something the object can <i>do</i>. You call it with a dot: <code>milo.play()</code>, just like <code>"hi".upper()</code>.</p>` },
        { t: "code", code: `class Pet:\n    def __init__(self, name):\n        self.name = name\n        self.happiness = 5\n\n    def play(self):\n        self.happiness += 2\n        print(self.name, "plays! Happiness:", self.happiness)\n\n    def is_happy(self):\n        return self.happiness >= 8\n\nmilo = Pet("Milo")\nmilo.play()\nmilo.play()\nprint(milo.is_happy())`, run: true },
        { t: "text", html: `<h3>What is self, really?</h3><p><code>self</code> is <b>the object the method was called on</b>. When you write <code>milo.play()</code>, Python quietly turns it into:</p>` },
        { t: "code", code: `Pet.play(milo)     # this is what milo.play() really means` },
        { t: "text", html: `<p>So inside <code>play</code>, <code>self</code> <i>is</i> <code>milo</code>. If you call <code>bella.play()</code>, then <code>self</code> is <code>bella</code>. One method, written once, works for every object, because <code>self</code> tells it which object to work on.</p>` },
        { t: "analogy", html: `Imagine one instruction card in a gym: "Do 10 squats, then write your count in <b>your</b> notebook." Everyone uses the same card, but "your notebook" means a different notebook for each person. <code>self</code> is the word "your".` },
        { t: "predict", code: `class Counter:\n    def __init__(self):\n        self.count = 0\n    def add(self, n):\n        self.count += n\n\na = Counter()\nb = Counter()\na.add(3)\nb.add(10)\na.add(4)\nprint(a.count, b.count)`, answer: "7 10", explain: "a.add(3) and a.add(4) change a's count (3 + 4 = 7). b.add(10) changes only b's count." },
        { t: "text", html: `<p>Methods can call other methods on the same object using <code>self</code>:</p>` },
        { t: "code", code: `class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n    def area(self):\n        return self.w * self.h\n    def describe(self):\n        return f"{self.w}x{self.h} rectangle with area {self.area()}"\n\nprint(Rectangle(3, 4).describe())`, run: true },
        { t: "warn", html: `Inside a method, use <code>self.count</code>, not just <code>count</code>. Plain <code>count</code> looks for a local variable and gives a NameError. And don't forget <code>self</code> as the first parameter in every method's <code>def</code> line.` },
        { t: "code", code: `class Dog:\n    def bark():          # forgot self\n        print("Woof")\n\nDog().bark()`, run: true, error: true },
        { t: "tip", html: `Prefer methods that <b>return</b> values (like <code>area()</code>) over methods that print. A returned value can be printed, compared or stored; printed text can only be looked at.` },
        { t: "quiz", q: "When you call <code>bella.play()</code>, what is <code>self</code> inside play?", options: ["The class Pet", "The object bella", "The first argument you typed", "Nothing; it's ignored"], answer: 1, explain: "self is always the object before the dot." },
      ],
      simpler: `<p>Methods are verbs; attributes are nouns. A pet <i>has</i> a name (attribute) and <i>can</i> play (method).</p>
<p>When you write <code>milo.play()</code>, it's like saying "Milo, play!". Inside the method, <code>self</code> is Milo. So <code>self.happiness += 2</code> means "make <b>Milo's</b> happiness go up by 2".</p>`,
      exercises: [
        {
          id: "m11-l3-e1",
          title: "A light switch",
          prompt: `<p>Write a class <code>Lamp</code>. A new lamp starts with <code>self.is_on = False</code>. Add three methods:</p><ul><li><code>turn_on()</code> sets <code>is_on</code> to True</li><li><code>turn_off()</code> sets it to False</li><li><code>toggle()</code> flips it to the opposite</li></ul>`,
          starter: `class Lamp:\n    def __init__(self):\n        pass\n`,
          hints: ["In __init__: <code>self.is_on = False</code>", "Each method needs <code>self</code>: <code>def turn_on(self):</code>", "Flip with <code>self.is_on = not self.is_on</code>."],
          solution: `class Lamp:\n    def __init__(self):\n        self.is_on = False\n\n    def turn_on(self):\n        self.is_on = True\n\n    def turn_off(self):\n        self.is_on = False\n\n    def toggle(self):\n        self.is_on = not self.is_on`,
          explain: `<p>Each method changes the object's own state through <code>self</code>. <code>not</code> flips a boolean, which makes <code>toggle</code> a one-liner.</p>`,
          tests: `
L = Lamp()
assert L.is_on is False, "A new Lamp should start with is_on = False."
L.turn_on(); assert L.is_on is True, "After turn_on(), is_on should be True."
L.turn_off(); assert L.is_on is False, "After turn_off(), is_on should be False."
L.toggle(); assert L.is_on is True, "toggle() on an off lamp should turn it on."
L.toggle(); assert L.is_on is False, "toggle() on an on lamp should turn it off."
M = Lamp(); L.turn_on()
assert M.is_on is False, "Turning one lamp on must not affect another lamp."
`,
        },
        {
          id: "m11-l3-e2",
          title: "Piggy bank",
          prompt: `<p>Write a class <code>PiggyBank</code> that starts with <code>self.coins = 0</code> and has:</p><ul><li><code>add(amount)</code>: adds <code>amount</code> to coins</li><li><code>total()</code>: <b>returns</b> the current coins</li><li><code>smash()</code>: <b>returns</b> all the coins and sets coins back to 0</li></ul>`,
          starter: `class PiggyBank:\n    pass\n`,
          hints: ["Methods need <code>self</code> plus their own parameters: <code>def add(self, amount):</code>", "<code>total</code> is just <code>return self.coins</code>.", "In <code>smash</code>, save the coins in a variable first, then reset, then return the saved value."],
          solution: `class PiggyBank:\n    def __init__(self):\n        self.coins = 0\n\n    def add(self, amount):\n        self.coins += amount\n\n    def total(self):\n        return self.coins\n\n    def smash(self):\n        money = self.coins\n        self.coins = 0\n        return money`,
          explain: `<p>The trick in <code>smash</code> is order: if you reset first, the coins are lost. Saving to a temporary variable, then resetting, then returning is a very common pattern.</p>`,
          tests: `
p = PiggyBank()
assert p.total() == 0, "A new piggy bank's total() should be 0, got " + repr(p.total())
p.add(5); p.add(20)
assert p.total() == 25, "After add(5) and add(20), total() should return 25, got " + repr(p.total())
got = p.smash()
assert got == 25, "smash() should return all 25 coins, got " + repr(got)
assert p.total() == 0, "After smash(), total() should be 0 again."
q = PiggyBank(); q.add(3)
assert p.total() == 0 and q.total() == 3, "Each piggy bank should keep its own coins."
`,
        },
        {
          id: "m11-l3-e3",
          title: "Playlist",
          prompt: `<p>Write a class <code>Playlist</code> with a <code>name</code> and an empty list of <code>songs</code> created in <code>__init__</code>. Add methods:</p><ul><li><code>add(song)</code> appends a song title</li><li><code>count()</code> returns how many songs there are</li><li><code>remove(song)</code> removes the song if it's there and returns True, otherwise returns False</li></ul>`,
          starter: `class Playlist:\n    def __init__(self, name):\n        self.name = name\n`,
          hints: ["Create the list in __init__: <code>self.songs = []</code>. Don't share a list between playlists!", "<code>count</code> can <code>return len(self.songs)</code>.", "In remove: <code>if song in self.songs:</code> then <code>self.songs.remove(song)</code> and <code>return True</code>; after the if, <code>return False</code>."],
          solution: `class Playlist:\n    def __init__(self, name):\n        self.name = name\n        self.songs = []\n\n    def add(self, song):\n        self.songs.append(song)\n\n    def count(self):\n        return len(self.songs)\n\n    def remove(self, song):\n        if song in self.songs:\n            self.songs.remove(song)\n            return True\n        return False`,
          explain: `<p>Creating <code>self.songs = []</code> inside <code>__init__</code> gives every playlist its own list. The <code>remove</code> method returns True or False so whoever calls it knows whether it worked.</p>`,
          tests: `
p = Playlist("Chill")
assert p.name == "Chill" and p.count() == 0, "A new playlist should have its name and 0 songs."
p.add("Yellow"); p.add("Clocks")
assert p.count() == 2, "After adding 2 songs, count() should be 2, got " + repr(p.count())
assert p.remove("Yellow") is True, "remove('Yellow') should return True when the song is there."
assert p.count() == 1, "After removing one song, count() should be 1."
assert p.remove("Nope") is False, "remove() of a missing song should return False."
q = Playlist("Gym")
assert q.count() == 0, "A second playlist should start empty. Create self.songs = [] inside __init__."
`,
        },
      ],
      recap: ["A method is a function inside a class; call it with <code>obj.method()</code>.", "<code>self</code> is the object before the dot; <code>obj.m()</code> means <code>Class.m(obj)</code>.", "Every method needs <code>self</code> as its first parameter, and uses <code>self.attr</code> to reach the object's data."],
    },

    {
      id: "m11-l4",
      title: "Special methods: __str__, __eq__, __len__",
      minutes: 16,
      intro: "Teach your objects to print nicely, compare, and work with built-in functions.",
      body: [
        { t: "text", html: `<p>Try printing an object from one of your classes:</p>` },
        { t: "code", code: `class Pet:\n    def __init__(self, name):\n        self.name = name\n\nprint(Pet("Milo"))`, run: true },
        { t: "text", html: `<p>That gibberish is the object's type and its memory address. Not helpful! Python lets you define <b>special methods</b> (also called <b>dunder methods</b>, for "double underscore") that plug your class into Python's built-in features.</p>` },
        { t: "table", head: ["You write", "Python calls", "Used for"], rows: [
          ["<code>print(obj)</code>, <code>str(obj)</code>", "<code>obj.__str__()</code>", "friendly text for people"],
          ["the object shown in a list", "<code>obj.__repr__()</code>", "precise text for programmers"],
          ["<code>a == b</code>", "<code>a.__eq__(b)</code>", "deciding if two objects are equal"],
          ["<code>len(obj)</code>", "<code>obj.__len__()</code>", "size of the object"],
          ["<code>a + b</code>", "<code>a.__add__(b)</code>", "adding objects"],
        ]},
        { t: "code", code: `class Pet:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def __str__(self):\n        return f"{self.name} ({self.age} years old)"\n\n    def __repr__(self):\n        return f"Pet({self.name!r}, {self.age})"\n\nmilo = Pet("Milo", 3)\nprint(milo)            # uses __str__\nprint([milo, Pet("Bella", 5)])   # lists use __repr__`, run: true },
        { t: "warn", html: `<code>__str__</code> must <b>return</b> a string. If it prints instead of returning, you'll get a TypeError.` },
        { t: "text", html: `<h3>Equality</h3><p>By default, <code>==</code> on objects asks "are these the <i>very same</i> object?", not "do they hold the same data?":</p>` },
        { t: "code", code: `class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\nprint(Point(1, 2) == Point(1, 2))   # False! two different objects\n\nclass Point2:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __eq__(self, other):\n        return self.x == other.x and self.y == other.y\n\nprint(Point2(1, 2) == Point2(1, 2))  # True: same data`, run: true },
        { t: "analogy", html: `Two identical twins have the same face (same data) but they're two different people (different objects). <code>__eq__</code> lets you decide what "the same" means for your class.` },
        { t: "code", code: `class Team:\n    def __init__(self, members):\n        self.members = members\n    def __len__(self):\n        return len(self.members)\n    def __add__(self, other):\n        return Team(self.members + other.members)\n\na = Team(["Asha", "Ben"])\nb = Team(["Chen"])\nprint(len(a))\nprint(len(a + b))`, run: true },
        { t: "predict", code: `class Money:\n    def __init__(self, pounds):\n        self.pounds = pounds\n    def __str__(self):\n        return "£" + str(self.pounds)\n    def __add__(self, other):\n        return Money(self.pounds + other.pounds)\n\nprint(Money(3) + Money(4))`, answer: "£7", explain: "Money(3) + Money(4) calls __add__, giving Money(7). print then calls __str__ on it: '£' + '7'." },
        { t: "quiz", q: "Which method runs when you call <code>print(obj)</code>?", options: ["__init__", "__print__", "__str__", "__len__"], answer: 2, explain: "print converts the object to text with str(), which calls __str__." },
      ],
      simpler: `<p>Python has secret "doors" with fixed names. If your class has a method called <code>__str__</code>, Python uses it whenever it needs to turn your object into words. If it has <code>__len__</code>, then <code>len()</code> works on it. You don't call these yourself; Python knocks on the right door for you.</p>`,
      exercises: [
        {
          id: "m11-l4-e1",
          title: "Pretty printing",
          prompt: `<p>Add a <code>__str__</code> method to <code>Song</code> so that <code>print(Song("Yellow", "Coldplay", 266))</code> shows:</p><pre class="expected">Yellow by Coldplay (4:26)</pre><p>The length is in seconds; show it as minutes:seconds, with seconds always 2 digits (e.g. 185 → <code>3:05</code>).</p>`,
          starter: `class Song:\n    def __init__(self, title, artist, seconds):\n        self.title = title\n        self.artist = artist\n        self.seconds = seconds\n`,
          hints: ["Minutes: <code>self.seconds // 60</code>. Seconds left: <code>self.seconds % 60</code>.", "Two-digit seconds in an f-string: <code>{secs:02d}</code>.", "Remember to <b>return</b> the string, not print it."],
          solution: `class Song:\n    def __init__(self, title, artist, seconds):\n        self.title = title\n        self.artist = artist\n        self.seconds = seconds\n\n    def __str__(self):\n        mins = self.seconds // 60\n        secs = self.seconds % 60\n        return f"{self.title} by {self.artist} ({mins}:{secs:02d})"`,
          explain: `<p><code>//</code> gives whole minutes and <code>%</code> the leftover seconds. <code>:02d</code> pads with a zero so 5 becomes 05. Because <code>__str__</code> returns text, both <code>print</code> and <code>str()</code> work.</p>`,
          tests: `
s = Song("Yellow", "Coldplay", 266)
assert str(s) == "Yellow by Coldplay (4:26)", "str(Song('Yellow','Coldplay',266)) should be 'Yellow by Coldplay (4:26)', got " + repr(str(s))
assert str(Song("Hey", "X", 185)) == "Hey by X (3:05)", "185 seconds should show as 3:05, got " + repr(str(Song("Hey", "X", 185)))
assert str(Song("Short", "Y", 59)) == "Short by Y (0:59)", "59 seconds should show as 0:59."
`,
        },
        {
          id: "m11-l4-e2",
          title: "Equal fractions",
          prompt: `<p>Write a class <code>Fraction</code> with <code>num</code> and <code>den</code>. Add:</p><ul><li><code>__eq__</code>: two fractions are equal if they're the same value, so <code>Fraction(1, 2) == Fraction(2, 4)</code> is True</li><li><code>__str__</code>: returns like <code>1/2</code></li></ul>`,
          starter: `class Fraction:\n    def __init__(self, num, den):\n        self.num = num\n        self.den = den\n`,
          hints: ["Cross-multiply to compare without dividing: a/b == c/d exactly when a*d == c*b.", "<code>def __eq__(self, other): return self.num * other.den == other.num * self.den</code>", "<code>__str__</code> returns <code>f\"{self.num}/{self.den}\"</code>."],
          solution: `class Fraction:\n    def __init__(self, num, den):\n        self.num = num\n        self.den = den\n\n    def __eq__(self, other):\n        return self.num * other.den == other.num * self.den\n\n    def __str__(self):\n        return f"{self.num}/{self.den}"`,
          explain: `<p>Cross-multiplying avoids floating-point rounding: 1/2 vs 2/4 → 1×4 == 2×2. A bit of maths makes the code both simpler and exact.</p>`,
          tests: `
assert Fraction(1, 2) == Fraction(2, 4), "Fraction(1, 2) should equal Fraction(2, 4)."
assert Fraction(3, 9) == Fraction(1, 3), "Fraction(3, 9) should equal Fraction(1, 3)."
assert not (Fraction(1, 2) == Fraction(1, 3)), "Fraction(1, 2) should NOT equal Fraction(1, 3)."
assert str(Fraction(5, 8)) == "5/8", "str(Fraction(5, 8)) should be '5/8', got " + repr(str(Fraction(5, 8)))
`,
        },
        {
          id: "m11-l4-e3",
          title: "A Basket that works with len and +",
          prompt: `<p>Write a class <code>Basket</code> that stores a list <code>items</code> (pass it in; default to an empty list). Add:</p><ul><li><code>__len__</code>: number of items</li><li><code>__add__</code>: returns a <b>new</b> Basket with both baskets' items</li><li><code>__contains__(item)</code>: so <code>"apple" in basket</code> works</li></ul>`,
          starter: `class Basket:\n    pass\n`,
          hints: ["Use <code>def __init__(self, items=None):</code> and inside, <code>self.items = list(items) if items else []</code>. (Never use <code>items=[]</code> as a default; that list would be shared.)", "<code>__add__</code> returns <code>Basket(self.items + other.items)</code>.", "<code>__contains__</code> returns <code>item in self.items</code>."],
          solution: `class Basket:\n    def __init__(self, items=None):\n        self.items = list(items) if items else []\n\n    def __len__(self):\n        return len(self.items)\n\n    def __add__(self, other):\n        return Basket(self.items + other.items)\n\n    def __contains__(self, item):\n        return item in self.items`,
          explain: `<p>Each dunder method hooks your class into a piece of Python syntax. <code>__add__</code> returns a new Basket rather than changing either one, which is what you'd expect from <code>+</code> (like <code>1 + 2</code> doesn't change 1).</p>`,
          tests: `
a = Basket(["apple", "pear"])
b = Basket(["kiwi"])
assert len(a) == 2 and len(Basket()) == 0, "len() should give the number of items (0 for an empty Basket())."
c = a + b
assert isinstance(c, Basket), "a + b should return a new Basket."
assert len(c) == 3 and c.items == ["apple", "pear", "kiwi"], "a + b should contain apple, pear, kiwi in that order."
assert len(a) == 2, "a + b should not change a."
assert "kiwi" in c and "mango" not in c, "'kiwi' in c should be True and 'mango' in c False."
e1 = Basket(); e2 = Basket(); e1.items.append("x")
assert len(e2) == 0, "Two empty baskets are sharing one list! Don't use items=[] as a default."
`,
        },
      ],
      recap: ["Dunder methods hook your class into Python: <code>__str__</code>, <code>__repr__</code>, <code>__eq__</code>, <code>__len__</code>, <code>__add__</code>, <code>__contains__</code>.", "They must <b>return</b> values, not print.", "Without <code>__eq__</code>, <code>==</code> only checks if two names point to the very same object."],
    },

    {
      id: "m11-l5",
      title: "Inheritance and super()",
      minutes: 17,
      intro: "Build new classes on top of existing ones instead of starting over.",
      body: [
        { t: "text", html: `<p>Often several classes are similar. A <code>Dog</code> and a <code>Cat</code> both have a name and can eat, but they make different sounds. <b>Inheritance</b> lets you write the shared parts once in a <b>parent</b> class, then make <b>child</b> classes that get everything from the parent automatically and add or change only what's different.</p>` },
        { t: "code", code: `class Animal:\n    def __init__(self, name):\n        self.name = name\n    def eat(self):\n        return f"{self.name} is eating"\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):          # Dog inherits from Animal\n    def speak(self):\n        return "Woof!"\n\nclass Cat(Animal):\n    def speak(self):\n        return "Meow"\n\nfor a in [Dog("Rex"), Cat("Milo"), Animal("Generic")]:\n    print(a.eat(), "|", a.speak())`, run: true },
        { t: "steps", title: "How Python finds a method", items: [
          "You call <code>rex.speak()</code>.",
          "Python looks in <code>Dog</code> first. It finds <code>speak</code> there and uses it. This is called <b>overriding</b>.",
          "You call <code>rex.eat()</code>. There is no <code>eat</code> in Dog, so Python looks in the parent, <code>Animal</code>, and finds it there.",
        ]},
        { t: "analogy", html: `It's like a family recipe book. A child inherits the whole book from their parent, then crosses out one recipe and writes their own version. Every recipe they didn't change still comes from the parent's book.` },
        { t: "text", html: `<h3>super(): building on the parent</h3><p>Sometimes the child needs <i>extra</i> data. It writes its own <code>__init__</code>, but should still let the parent do its part. <code>super()</code> means "the parent class version":</p>` },
        { t: "code", code: `class Animal:\n    def __init__(self, name):\n        self.name = name\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)     # let Animal store the name\n        self.breed = breed         # then add the Dog-only part\n\nrex = Dog("Rex", "Labrador")\nprint(rex.name, "-", rex.breed)\nprint(isinstance(rex, Dog), isinstance(rex, Animal))`, run: true },
        { t: "tip", html: `<code>isinstance(rex, Animal)</code> is True: a Dog <i>is an</i> Animal. Use inheritance when that "is a" sentence makes sense. A Car is not an Engine, so Car shouldn't inherit from Engine; instead a Car <i>has</i> an Engine (store it as an attribute).` },
        { t: "predict", code: `class Shape:\n    def area(self):\n        return 0\n    def describe(self):\n        return "Area: " + str(self.area())\n\nclass Square(Shape):\n    def __init__(self, s):\n        self.s = s\n    def area(self):\n        return self.s * self.s\n\nprint(Square(3).describe())`, answer: "Area: 9", explain: "describe comes from Shape, but inside it, self is the Square, so self.area() uses Square's area: 3 * 3 = 9." },
        { t: "text", html: `<p>That last example shows <b>polymorphism</b>, a fancy word for a simple idea: the same method call (<code>area()</code>) does the right thing for each kind of object.</p>` },
        { t: "quiz", q: "A child class defines its own <code>__init__</code>. How does it still run the parent's setup?", options: ["It happens automatically", "Call <code>super().__init__(...)</code>", "Copy the parent's code", "Call <code>Parent()</code>"], answer: 1, explain: "When you override __init__, the parent's version doesn't run unless you call super().__init__(...)." },
      ],
      simpler: `<p>Inheritance = "same as that, but...". "A Dog is the same as an Animal, but it says Woof." You only write the "but" part. Everything else is borrowed from the parent.</p>
<p><code>super()</code> means "ask my parent to do their bit first".</p>`,
      exercises: [
        {
          id: "m11-l5-e1",
          title: "Shapes",
          prompt: `<p>Given the parent class <code>Shape</code>, write two child classes:</p><ul><li><code>Rectangle(w, h)</code> with <code>area()</code> returning w × h</li><li><code>Circle(r)</code> with <code>area()</code> returning <code>3.14 * r * r</code></li></ul><p>Both should inherit <code>describe()</code> from Shape without rewriting it.</p>`,
          starter: `class Shape:\n    def area(self):\n        return 0\n    def describe(self):\n        return f"{type(self).__name__} with area {self.area()}"\n\n`,
          hints: ["<code>class Rectangle(Shape):</code> with an <code>__init__(self, w, h)</code> that stores w and h.", "Give each class its own <code>area(self)</code> method.", "Don't write describe in the children; they inherit it."],
          solution: `class Shape:\n    def area(self):\n        return 0\n    def describe(self):\n        return f"{type(self).__name__} with area {self.area()}"\n\nclass Rectangle(Shape):\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n    def area(self):\n        return self.w * self.h\n\nclass Circle(Shape):\n    def __init__(self, r):\n        self.r = r\n    def area(self):\n        return 3.14 * self.r * self.r`,
          explain: `<p>Each child overrides <code>area</code>. <code>describe</code> lives only in Shape, but because it calls <code>self.area()</code>, it automatically uses the right version for each shape.</p>`,
          tests: `
assert issubclass(Rectangle, Shape) and issubclass(Circle, Shape), "Rectangle and Circle should inherit from Shape: class Rectangle(Shape):"
assert Rectangle(3, 4).area() == 12, "Rectangle(3, 4).area() should be 12."
assert abs(Circle(2).area() - 12.56) < 1e-9, "Circle(2).area() should be 3.14 * 2 * 2 = 12.56, got " + repr(Circle(2).area())
assert Rectangle(2, 5).describe() == "Rectangle with area 10", "Rectangle(2, 5).describe() should give 'Rectangle with area 10'."
assert "describe" not in Rectangle.__dict__ and "describe" not in Circle.__dict__, "Let the children inherit describe() instead of rewriting it."
`,
        },
        {
          id: "m11-l5-e2",
          title: "Employees and managers",
          prompt: `<p>Write <code>Employee(name, salary)</code> with a method <code>yearly_pay()</code> that returns <code>salary * 12</code>.</p><p>Then write <code>Manager(name, salary, bonus)</code> that inherits from Employee, uses <code>super().__init__</code> for name and salary, stores <code>bonus</code>, and overrides <code>yearly_pay()</code> to add the bonus on top of the normal yearly pay (use <code>super().yearly_pay()</code>).</p>`,
          starter: `class Employee:\n    pass\n\nclass Manager:\n    pass\n`,
          hints: ["Employee's __init__ stores <code>self.name</code> and <code>self.salary</code>.", "<code>class Manager(Employee):</code> then <code>super().__init__(name, salary)</code> inside its __init__.", "Manager's yearly_pay: <code>return super().yearly_pay() + self.bonus</code>"],
          solution: `class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def yearly_pay(self):\n        return self.salary * 12\n\nclass Manager(Employee):\n    def __init__(self, name, salary, bonus):\n        super().__init__(name, salary)\n        self.bonus = bonus\n\n    def yearly_pay(self):\n        return super().yearly_pay() + self.bonus`,
          explain: `<p><code>super()</code> is used twice: once to reuse the parent's setup, once to reuse the parent's calculation. If the pay rule for employees changes, managers automatically get the change too.</p>`,
          tests: `
e = Employee("Asha", 2000)
assert e.yearly_pay() == 24000, "Employee('Asha', 2000).yearly_pay() should be 24000, got " + repr(e.yearly_pay())
m = Manager("Ravi", 3000, 5000)
assert isinstance(m, Employee), "Manager should inherit from Employee."
assert m.name == "Ravi" and m.salary == 3000 and m.bonus == 5000, "Manager should store name, salary and bonus."
assert m.yearly_pay() == 41000, "Manager('Ravi', 3000, 5000).yearly_pay() should be 36000 + 5000 = 41000, got " + repr(m.yearly_pay())
assert "super()" in _src, "Use super() in Manager."
`,
        },
      ],
      recap: ["<code>class Child(Parent):</code> inherits all of Parent's methods.", "Defining a method with the same name <b>overrides</b> it.", "<code>super().method(...)</code> calls the parent's version, most often in <code>__init__</code>.", "Use inheritance for \"is a\" relationships."],
    },

    {
      id: "m11-l6",
      title: "Encapsulation, @property, and when to use classes",
      minutes: 18,
      intro: "Protect your object's data, and learn when a class is the right tool.",
      body: [
        { t: "text", html: `<p><b>Encapsulation</b> means an object looks after its own data. Other code should use the object's methods rather than reaching in and changing attributes directly, because methods can check that changes make sense.</p>` },
        { t: "code", code: `class Account:\n    def __init__(self, balance):\n        self.balance = balance\n\nacc = Account(100)\nacc.balance = -5000   # nothing stops this!\nprint(acc.balance)`, run: true },
        { t: "text", html: `<p>Python's convention: an attribute starting with an underscore, like <code>_balance</code>, means "internal, please don't touch from outside". Python doesn't enforce it; it's a polite sign on the door. Then you provide methods that do the checking:</p>` },
        { t: "code", code: `class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Deposit must be positive")\n        self._balance += amount\n\n    @property\n    def balance(self):\n        return self._balance\n\nacc = Account(100)\nacc.deposit(50)\nprint(acc.balance)       # no brackets: it's a property`, run: true },
        { t: "text", html: `<p><code>@property</code> turns a method into something you read like an attribute: <code>acc.balance</code>, not <code>acc.balance()</code>. Because there's no setter, <code>acc.balance = -5000</code> now fails. The balance can only change through <code>deposit</code>.</p>` },
        { t: "code", code: `class Account:\n    def __init__(self):\n        self._balance = 0\n    @property\n    def balance(self):\n        return self._balance\n\nAccount().balance = 999`, run: true, error: true },
        { t: "text", html: `<p>You can also add a <b>setter</b> that checks values before accepting them:</p>` },
        { t: "code", code: `class Thermostat:\n    def __init__(self):\n        self._temp = 20\n\n    @property\n    def temp(self):\n        return self._temp\n\n    @temp.setter\n    def temp(self, value):\n        if not 5 <= value <= 30:\n            raise ValueError("Temperature must be between 5 and 30")\n        self._temp = value\n\nt = Thermostat()\nt.temp = 23\nprint(t.temp)\ntry:\n    t.temp = 99\nexcept ValueError as e:\n    print("Refused:", e)`, run: true },
        { t: "analogy", html: `A vending machine is encapsulated. You can't reach in and take a drink; you use the buttons and the coin slot (methods), which check you've paid. The inside is protected so it never ends up in a broken state.` },
        { t: "text", html: `<h3>Class or function?</h3><p>Classes aren't always better. A good rule of thumb:</p>` },
        { t: "table", head: ["Situation", "Use"], rows: [
          ["Turn input into output, no memory needed (e.g. convert °C to °F)", "a <b>function</b>"],
          ["Something with data that changes over time (an account, a game player, a cart)", "a <b>class</b>"],
          ["Many things of the same kind, each with their own data", "a <b>class</b>"],
          ["Just a bundle of fixed data", "a dict, tuple, or a <code>dataclass</code> (Module 12)"],
        ]},
        { t: "tip", html: `If your class has only <code>__init__</code> and one other method, it probably wants to be a function. Start simple; reach for a class when you notice you're passing the same data into many functions.` },
        { t: "predict", code: `class Temp:\n    def __init__(self, c):\n        self.c = c\n    @property\n    def f(self):\n        return self.c * 9 / 5 + 32\n\nt = Temp(100)\nt.c = 0\nprint(t.f)`, answer: "32.0", explain: "The property is calculated fresh every time it's read. After t.c becomes 0, t.f is 0 * 9 / 5 + 32 = 32.0 (division gives a float)." },
        { t: "quiz", q: "What does a leading underscore like <code>_balance</code> mean?", options: ["Python makes it impossible to access", "It's a convention: internal, don't touch it from outside", "It's a constant", "It's a syntax error"], answer: 1, explain: "It's a friendly agreement between programmers, not a lock." },
      ],
      simpler: `<p>Think of your phone. You change the volume with the buttons, and the phone refuses to go above max. You don't open it up and twist wires. Encapsulation means: <b>change things through the buttons (methods)</b>, so the object can say "no, that doesn't make sense".</p>
<p><code>@property</code> is a button that looks like a plain value: <code>t.temp</code> reads it, but behind the scenes a method runs.</p>`,
      exercises: [
        {
          id: "m11-l6-e1",
          title: "A read-only full name",
          prompt: `<p>Write a class <code>Person(first, last)</code> that stores them as <code>first</code> and <code>last</code>. Add a <code>@property</code> called <code>full_name</code> returning <code>"First Last"</code>. It must stay up to date if <code>first</code> changes later.</p>`,
          starter: `class Person:\n    def __init__(self, first, last):\n        self.first = first\n        self.last = last\n        self.full_name = first + " " + last\n`,
          hints: ["Storing full_name in __init__ makes it go stale when first changes. Remove that line.", "Add <code>@property</code> on the line above <code>def full_name(self):</code>", "<code>return f\"{self.first} {self.last}\"</code>"],
          solution: `class Person:\n    def __init__(self, first, last):\n        self.first = first\n        self.last = last\n\n    @property\n    def full_name(self):\n        return f"{self.first} {self.last}"`,
          explain: `<p>A property is calculated each time it's read, so it can never go out of date. The starter's version stored the name once and became wrong after a change.</p>`,
          tests: `
p = Person("Ada", "Lovelace")
assert p.full_name == "Ada Lovelace", "full_name should be 'Ada Lovelace', got " + repr(p.full_name)
p.first = "Augusta"
assert p.full_name == "Augusta Lovelace", "After changing first to 'Augusta', full_name should update to 'Augusta Lovelace', got " + repr(p.full_name)
assert isinstance(Person.__dict__.get("full_name"), property), "Make full_name a @property."
`,
        },
        {
          id: "m11-l6-e2",
          title: "A safe age",
          prompt: `<p>Write a class <code>User(name, age)</code> where <code>age</code> is a property with a setter. The setter must raise <code>ValueError</code> if the age is below 0 or above 150, otherwise store it in <code>self._age</code>.</p><p>The check must also run when the object is first created (hint: in <code>__init__</code>, write <code>self.age = age</code>, which goes through the setter).</p>`,
          starter: `class User:\n    def __init__(self, name, age):\n        self.name = name\n        self._age = age\n`,
          hints: ["Getter: <code>@property</code> + <code>def age(self): return self._age</code>", "Setter: <code>@age.setter</code> + <code>def age(self, value):</code>", "Inside the setter: <code>if value < 0 or value > 150: raise ValueError(\"Invalid age\")</code>, then <code>self._age = value</code>.", "In __init__ use <code>self.age = age</code> so the check runs."],
          solution: `class User:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    @property\n    def age(self):\n        return self._age\n\n    @age.setter\n    def age(self, value):\n        if value < 0 or value > 150:\n            raise ValueError("Invalid age")\n        self._age = value`,
          explain: `<p>All changes to <code>age</code>, including the very first one in <code>__init__</code>, go through the setter, so no User can ever hold an impossible age.</p>`,
          tests: `
u = User("Asha", 30)
assert u.age == 30, "User('Asha', 30).age should be 30."
u.age = 31
assert u.age == 31, "Setting age to 31 should work."
for bad in (-1, 151):
    try:
        u.age = bad
    except ValueError:
        pass
    else:
        raise AssertionError("Setting age to " + str(bad) + " should raise ValueError.")
assert u.age == 31, "A refused age must not change the stored age."
try:
    User("Bob", -5)
except ValueError:
    pass
else:
    raise AssertionError("User('Bob', -5) should raise ValueError. In __init__ use self.age = age.")
`,
        },
        {
          id: "m11-l6-e3",
          title: "Shopping cart",
          prompt: `<p>Put it all together. Write a class <code>Cart</code> that keeps a private dict <code>_items</code> mapping item name → [price, quantity]. Add:</p><ul><li><code>add(name, price, qty=1)</code>: adds to the quantity if the item is already there; raises <code>ValueError</code> if qty < 1 or price < 0</li><li><code>remove(name)</code>: removes the item completely (do nothing if absent)</li><li>a property <code>total</code>: sum of price × quantity</li><li><code>__len__</code>: total number of units (sum of quantities)</li></ul>`,
          starter: `class Cart:\n    def __init__(self):\n        self._items = {}\n`,
          hints: ["In add: check the values first and raise if bad.", "If <code>name in self._items</code>, add qty to <code>self._items[name][1]</code>; otherwise store <code>[price, qty]</code>.", "remove: <code>self._items.pop(name, None)</code> does nothing if absent.", "total: <code>sum(p * q for p, q in self._items.values())</code>"],
          solution: `class Cart:\n    def __init__(self):\n        self._items = {}\n\n    def add(self, name, price, qty=1):\n        if qty < 1 or price < 0:\n            raise ValueError("Bad price or quantity")\n        if name in self._items:\n            self._items[name][1] += qty\n        else:\n            self._items[name] = [price, qty]\n\n    def remove(self, name):\n        self._items.pop(name, None)\n\n    @property\n    def total(self):\n        return sum(p * q for p, q in self._items.values())\n\n    def __len__(self):\n        return sum(q for p, q in self._items.values())`,
          explain: `<p>This is a small but realistic class: private data, a validating method, a computed property and a dunder method. Code using the cart never needs to know it's a dict inside, which means you could change that later without breaking anything.</p>`,
          tests: `
c = Cart()
assert c.total == 0 and len(c) == 0, "A new cart should have total 0 and len 0."
c.add("tea", 3.5, 2)
c.add("milk", 1.2)
c.add("tea", 3.5)
assert len(c) == 4, "After tea x2, milk x1, tea x1 there should be 4 units, got " + repr(len(c))
assert abs(c.total - (3.5 * 3 + 1.2)) < 1e-9, "total should be 3.5*3 + 1.2 = 11.7, got " + repr(c.total)
c.remove("tea")
assert len(c) == 1 and abs(c.total - 1.2) < 1e-9, "After removing tea, only milk should remain."
c.remove("cake")
for args in [("x", 1, 0), ("y", -1, 1)]:
    try:
        c.add(*args)
    except ValueError:
        pass
    else:
        raise AssertionError("add" + repr(args) + " should raise ValueError.")
assert len(c) == 1, "Refused items must not be added."
`,
        },
      ],
      recap: ["Encapsulation: change an object's data through its methods so it stays valid.", "<code>_name</code> means \"internal\" by convention.", "<code>@property</code> makes a method read like an attribute; <code>@x.setter</code> validates assignments.", "Use a function for input → output; a class for things with changing state."],
    },
  ],
});

// ── Enrichment: deeper explanations, real-life notes, common mistakes, line-by-line walkthroughs ──
(function () {
  const m = COURSE.modules.find(x => x.id === "m11");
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

  enrich("m11-l1", {
    early: [{ t: "text", html: `<h3>The problem classes solve</h3><p>Imagine tracking three pets with plain variables: <code>pet1_name</code>, <code>pet1_age</code>, <code>pet2_name</code>, <code>pet2_age</code>... It gets messy fast, and nothing ties a name to its age. A <b>class</b> lets you bundle related data (and later, actions) into one neat package.</p><p>The class is the <b>blueprint</b>; each object made from it is a separate <b>thing</b>. <code>class Car: pass</code> creates the blueprint (with nothing in it yet). <code>my_car = Car()</code> builds one actual car. Notice the brackets: they mean "make one now". Then <code>my_car.colour = "red"</code> sticks a value onto that particular car. The dot means "belonging to": <code>my_car.colour</code> reads as "my car's colour".</p>` }],
    late: [
      { t: "fun", html: `In a game like Minecraft, every zombie on screen is an object made from the same Zombie class. They share the blueprint (how to walk, how to attack) but each has its own position and health. That's why one class can power hundreds of characters.` },
      { t: "mistake", html: `<p>Forgetting the brackets: <code>my_car = Car</code>. Without <code>()</code> you haven't built a car at all; <code>my_car</code> is just another name for the blueprint. Setting <code>my_car.colour</code> then changes the class itself, for every car. Always write <code>Car()</code> to create an object.</p>` },
    ],
    simpler: `<p>A cookie cutter is the class. Each cookie you press out is an object. Every cookie has the same shape, but you can decorate each one differently: that's setting attributes like <code>cookie.icing = "pink"</code>.</p>`,
  });
  walk("m11-l1-e1", `<p><b>Line by line:</b> <code>class Car: pass</code> makes an empty blueprint (<code>pass</code> means "nothing more for now"). <code>my_car = Car()</code> builds one car object. <code>my_car.colour = "red"</code> attaches a colour to this particular car, and <code>print(my_car.colour)</code> reads it back.</p>`);
  walk("m11-l1-e2", `<p><b>Line by line:</b> two calls to <code>Plant()</code> build two <i>separate</i> objects. Each gets its own <code>height</code>. <code>cactus.height += 3</code> changes only the cactus, from 12 to 15, while the rose stays at 30. That independence is the whole point of objects.</p>`);

  enrich("m11-l2", {
    early: [{ t: "text", html: `<h3>__init__: the set-up method</h3><p>Sticking attributes on one by one after creating an object is error-prone: forget one, and your program breaks later. <code>__init__</code> fixes that. It's a special method Python runs <b>automatically</b> every time you create an object, so you can set everything up in one place.</p><p>Walk through <code>b = Book("Matilda", "Roald Dahl", 240)</code>. Python creates a blank Book, then calls <code>__init__(self, "Matilda", "Roald Dahl", 240)</code>, where <code>self</code> is that brand-new blank book. Inside, <code>self.title = title</code> copies the value into the object so it stays there after <code>__init__</code> finishes. The plain <code>title</code> is just the parameter, which disappears when the method ends; <code>self.title</code> is the attribute that lives on.</p><p>The double underscores ("dunder") mark it as special: you never call <code>__init__</code> yourself. Python does it for you.</p>` }],
    late: [
      { t: "fun", html: `When you sign up to an app, the server builds a User object with an <code>__init__</code> that sets your name, email and join date in one go, so no user can ever exist without an email.` },
      { t: "mistake", html: `<p>Forgetting <code>self.</code> when saving:</p><pre>def __init__(self, title):\n    title = title</pre><p>This just assigns the parameter to itself and throws it away. Later <code>b.title</code> gives an AttributeError. Always write <code>self.title = title</code>.</p>` },
    ],
    simpler: `<p>When a baby is born, the hospital fills in a form: name, weight, date. <code>__init__</code> is that form for objects. Every new object gets its details filled in the moment it's created, so nothing is missing.</p>`,
  });
  walk("m11-l2-e1", `<p><b>Line by line:</b> <code>__init__</code> takes the three details and stores each on the object with <code>self.</code>. Creating <code>Book("Matilda", "Roald Dahl", 240)</code> runs it automatically. The f-string then reads the attributes back with <code>b.title</code>, <code>b.author</code> and <code>b.pages</code>.</p>`);
  walk("m11-l2-e2", `<p><b>Line by line:</b> <code>height=1</code> is a default, so <code>Rectangle(5)</code> is a 5 by 1 rectangle. Both sizes are saved on the object, and <code>self.area = width * height</code> calculates a "derived" attribute once, at creation time, from the other two.</p>`);
  walk("m11-l2-e3", `<p><b>Line by line:</b> the list holds three separate Student objects. The loop visits each one as <code>s</code>; <code>s.score</code> reads that student's score. Only students with 70 or more get printed, using their own <code>name</code> and <code>score</code>. Objects in a list work just like any other items.</p>`);

  enrich("m11-l3", {
    early: [{ t: "text", html: `<h3>Methods: things an object can do</h3><p>Attributes are what an object <i>has</i>; methods are what it can <i>do</i>. A method is just a function written inside a class.</p><p>The mysterious <code>self</code> is simply "the object this method was called on". When you write <code>lamp.turn_on()</code>, Python secretly turns it into <code>Lamp.turn_on(lamp)</code>, so inside the method, <code>self</code> <b>is</b> <code>lamp</code>. That's how one method can work for every lamp: <code>self</code> is whichever lamp you used.</p><p>Walk through a piggy bank: <code>pig.add(5)</code> runs <code>self.coins += 5</code> on <i>this</i> pig. Call it again with 3 and the pig remembers 8, because the value lives on the object between calls. That memory is what makes objects so useful.</p>` }],
    late: [
      { t: "fun", html: `Your phone's music app is full of methods: <code>player.play()</code>, <code>player.pause()</code>, <code>playlist.shuffle()</code>. Each button in the app calls a method on an object that remembers the current song and position.` },
      { t: "mistake", html: `<p>Leaving out <code>self</code> in the method definition:</p><pre>class Lamp:\n    def turn_on():\n        self.is_on = True</pre><p>Calling <code>lamp.turn_on()</code> gives "TypeError: takes 0 positional arguments but 1 was given", because Python always passes the object in. Every method needs <code>self</code> as its first parameter.</p>` },
    ],
    simpler: `<p>If a dog is an object, its attributes are its name and colour, and its methods are things it can do: sit, bark, fetch. <code>self</code> means "me": when Rex barks, <code>self</code> is Rex.</p>`,
  });
  walk("m11-l3-e1", `<p><b>Line by line:</b> <code>__init__</code> starts every lamp switched off. <code>turn_on</code> and <code>turn_off</code> set <code>self.is_on</code> to True or False. <code>toggle</code> flips it with <code>not</code>: not True is False, not False is True. Each method changes only the lamp it was called on.</p>`);
  walk("m11-l3-e2", `<p><b>Line by line:</b> a new piggy bank starts with 0 coins. <code>add</code> increases <code>self.coins</code>, and <code>total</code> returns it. <code>smash</code> first saves the amount in <code>money</code>, then empties the bank, then returns the saved amount. Saving first matters: after <code>self.coins = 0</code> the old value would be gone.</p>`);
  walk("m11-l3-e3", `<p><b>Line by line:</b> each playlist starts with its own empty <code>songs</code> list. <code>add</code> appends, <code>count</code> returns <code>len(self.songs)</code>. <code>remove</code> checks <code>song in self.songs</code> first, removes it and returns True; if the song isn't there, it returns False instead of crashing.</p>`);

  enrich("m11-l4", {
    early: [{ t: "text", html: `<h3>Making your objects feel like real Python</h3><p>Try printing an object from a plain class and you get something ugly like <code>&lt;__main__.Song object at 0x7f3a...&gt;</code>. That's Python saying "I don't know how to describe this". Special methods, also called <b>dunder methods</b> because of the double underscores, let you teach Python how your objects should behave with built-in operations.</p><ul><li><code>__str__</code>: what <code>print(obj)</code> and <code>str(obj)</code> show. It must <b>return</b> a string.</li><li><code>__repr__</code>: the "developer" description, shown in lists and the console.</li><li><code>__eq__</code>: what <code>a == b</code> means. Without it, two objects are only equal if they're literally the same object.</li><li><code>__len__</code>: what <code>len(obj)</code> returns.</li><li><code>__add__</code>: what <code>a + b</code> does.</li><li><code>__contains__</code>: what <code>x in obj</code> checks.</li></ul><p>Here's a walk through what happens. When you write <code>print(song)</code>, Python quietly calls <code>song.__str__()</code> and prints whatever string comes back. When you write <code>f1 == f2</code>, Python calls <code>f1.__eq__(f2)</code>, so <code>self</code> is f1 and <code>other</code> is f2. You never call these methods by name yourself: you use the normal Python syntax, and Python calls them for you.</p><p>Why bother? Because code that uses your objects becomes natural to read. <code>len(basket)</code> and <code>basket1 + basket2</code> read like plain English, compared with <code>basket.count_items()</code> and <code>basket1.combine_with(basket2)</code>. Good classes feel like they were built into Python all along.</p>` }],
    late: [
      { t: "fun", html: `Libraries like pandas and NumPy (used by every data scientist) are built on dunder methods. When an analyst writes <code>prices * 1.2</code> on a whole table of numbers, that's a class's <code>__mul__</code> method doing the work on millions of values at once.` },
      { t: "mistake", html: `<p>Printing inside <code>__str__</code> instead of returning:</p><pre>def __str__(self):\n    print(self.title)</pre><p><code>__str__</code> must <b>return</b> a string. This version returns None, so <code>print(song)</code> crashes with "TypeError: __str__ returned non-string". Fix: <code>return f"{self.title} by {self.artist}"</code>.</p>` },
    ],
    simpler: `<p>Dunder methods are like teaching a new pet the house rules. You tell it what to do when someone says "print", "equals" or "how many?", and from then on it just behaves, without anyone having to explain again.</p>`,
  });
  walk("m11-l4-e1", `<p><b>Line by line:</b> <code>__str__</code> splits the seconds into minutes with <code>// 60</code> and leftover seconds with <code>% 60</code>. The format <code>{secs:02d}</code> pads to two digits, so 5 seconds shows as "05". It returns the finished text, which is what <code>print(song)</code> displays.</p>`);
  walk("m11-l4-e2", `<p><b>Line by line:</b> two fractions are equal when cross-multiplying gives the same result: 1/2 and 2/4 because 1 × 4 = 2 × 2. So <code>__eq__</code> returns <code>self.num * other.den == other.num * self.den</code>, which is True or False. <code>__str__</code> shows the fraction as "num/den".</p>`);
  walk("m11-l4-e3", `<p><b>Line by line:</b> <code>__init__</code> copies the items into a new list, or uses an empty one. <code>__len__</code> returns how many items there are, so <code>len(basket)</code> works. <code>__add__</code> builds a <i>new</i> Basket from both lists joined together. <code>__contains__</code> makes <code>"apple" in basket</code> check the list.</p>`);

  enrich("m11-l5", {
    early: [{ t: "text", html: `<h3>Inheritance: don't repeat yourself</h3><p>Sometimes several classes share most of their behaviour. A Manager is an Employee with a bonus. A Circle and a Rectangle are both Shapes with an area. Instead of copying code, a <b>child class</b> can inherit everything from a <b>parent class</b> and then add or change only what's different.</p><p><code>class Manager(Employee):</code> means "a Manager is an Employee". The Manager automatically gets <code>yearly_pay</code> and the name and salary set-up. If the Manager defines its own <code>yearly_pay</code>, that version <b>overrides</b> the parent's for managers only.</p><p><code>super()</code> means "the parent class". <code>super().__init__(name, salary)</code> runs the Employee set-up so you don't rewrite it, then the Manager adds <code>self.bonus</code>. <code>super().yearly_pay() + self.bonus</code> reuses the parent's calculation and adds the extra. Reuse, then extend: that's the inheritance mindset.</p>` }],
    late: [
      { t: "fun", html: `Web frameworks like Django are built on inheritance. To make a new page, developers write a small class that inherits from Django's View class, getting hundreds of features for free, and override just the one method that shows their content.` },
      { t: "mistake", html: `<p>Overriding <code>__init__</code> in the child and forgetting <code>super().__init__(...)</code>. The parent's set-up never runs, so <code>manager.name</code> doesn't exist and you get an AttributeError. If the child has its own <code>__init__</code>, call the parent's first.</p>` },
    ],
    simpler: `<p>You inherit your eye colour from your parents, but you can still have your own hobbies. A child class inherits everything from its parent class and adds its own extras. <code>super()</code> is like saying "do what Mum does first, then I'll add my bit".</p>`,
  });
  walk("m11-l5-e1", `<p><b>Line by line:</b> <code>Shape</code> gives every shape a default <code>area</code> and a shared <code>describe</code>. Rectangle and Circle inherit <code>describe</code> but override <code>area</code> with their own formula. Inside <code>describe</code>, <code>self.area()</code> calls the child's version, and <code>type(self).__name__</code> gives the class name, like "Circle".</p>`);
  walk("m11-l5-e2", `<p><b>Line by line:</b> Employee stores the name and salary and calculates 12 months of pay. Manager inherits from Employee; its <code>__init__</code> calls <code>super().__init__</code> for the shared part, then stores the bonus. Its <code>yearly_pay</code> reuses the parent's answer and adds the bonus on top.</p>`);

  enrich("m11-l6", {
    early: [{ t: "text", html: `<h3>Protecting an object's data</h3><p>If anyone can write <code>user.age = -5</code>, your object can end up in a nonsense state. <b>Encapsulation</b> means the object guards its own data. Python's convention is a leading underscore: <code>self._age</code> means "internal, please don't touch from outside".</p><p><code>@property</code> lets you write a method that is <i>used</i> like an attribute. <code>person.full_name</code>, with no brackets, runs the method and returns a freshly built name, so it's always up to date. Add an <code>@age.setter</code> and every assignment like <code>user.age = 30</code> runs your checking code first. Walk through <code>User("Hari", 200)</code>: <code>__init__</code> does <code>self.age = 200</code>, which triggers the setter, which raises a ValueError before anything bad is saved.</p><p>When should you use a class at all? When you have data <i>and</i> behaviour that belong together and need to be remembered (a cart, an account, a game character). For a simple calculation, a plain function is usually better.</p>` }],
    late: [
      { t: "fun", html: `Banking apps never let you set <code>account.balance</code> directly. Money only moves through methods like <code>deposit()</code> and <code>withdraw()</code> that check the rules and log every change, which is encapsulation protecting real money.` },
      { t: "mistake", html: `<p>Using the same name inside the property:</p><pre>@property\ndef age(self):\n    return self.age</pre><p><code>self.age</code> calls the property again, which calls it again... RecursionError. Store the real value under a different name, <code>self._age</code>, and return that.</p>` },
    ],
  });
  walk("m11-l6-e1", `<p><b>Line by line:</b> the first and last names are stored normally. <code>@property</code> turns <code>full_name</code> into something you read without brackets. Each time you read it, it builds the name fresh from the current first and last names, so changing <code>p.first</code> updates the full name automatically.</p>`);
  walk("m11-l6-e2", `<p><b>Line by line:</b> in <code>__init__</code>, <code>self.age = age</code> already goes through the setter, so even new users are checked. The getter returns the hidden <code>self._age</code>. The setter raises ValueError for ages below 0 or above 150, and only saves good values into <code>self._age</code>.</p>`);
  walk("m11-l6-e3", `<p><b>Line by line:</b> the cart keeps a private dictionary mapping each name to [price, quantity]. <code>add</code> rejects bad values, then either increases the quantity of an existing item or adds a new entry. <code>remove</code> uses <code>pop(name, None)</code> so a missing item is no error. <code>total</code> multiplies price by quantity for every item, and <code>__len__</code> adds up the quantities.</p>`);
})();
