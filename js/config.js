// ─────────────────────────────────────────────────────────────────────────────
//  YOUR PERSONAL SETTINGS ♡
//  Edit this file to make the site yours. Everything here is plain text.
//  {name} is replaced with her name, {me} with yours.
// ─────────────────────────────────────────────────────────────────────────────
window.CONFIG = {
  herName: "Hari",
  myName: "Your boyfriend", // how you sign your messages, e.g. "Sai"

  siteTitle: "Pyhearts",

  // Optional: after 3 failed tries she gets a "Send your code to you" link.
  // WhatsApp: "https://wa.me/447700900000?text="  (your number, no + or spaces)
  // Email:    "mailto:you@example.com?subject=Help%20with%20Python&body="
  // Leave "" to hide the link.
  helpLink: "",

  // Rotating pet names: {pet} in any message becomes one of these.
  pets: ["love", "beautiful", "gorgeous", "sunshine", "cutie", "my genius", "sweetheart", "babe"],

  // Special dates (MM-DD). A banner shows on that day. Fill in your real dates!
  specialDays: {
    "02-14": "Happy Valentine's Day, {name}! No coding required today. Just come here. ♡",
    // "05-20": "Happy birthday, {name}! The smartest, most beautiful coder I know turns a year more amazing today.",
    // "09-03": "Happy anniversary, my love. Thank you for every single day with you.",
    "12-25": "Merry Christmas, {name}! Your gift from me is in person, but here's a kiss in advance: 💋",
    "01-01": "Happy New Year, {name}! This is the year you become a real coder. I can't wait to watch.",
  },

  welcome: "I made this for you, {name}. One small lesson at a time, from your first print() all the way to real algorithms. You're smarter than you think, and I'm proud of you already.",

  // Passed an exercise on the first try.
  firstTry: [
    "First try?! Okay {name}, beauty AND brains is just unfair.",
    "Solved it straight away. Is there anything you can't do? Because I'm falling for you all over again.",
    "That was perfect. I'd hire you. I'd also marry you. Just saying.",
    "Nailed it on the first go. Smart girls are my weakness, and you're the smartest.",
    "Clean, correct, first try. You make coding look as good as you look.",
    "Wow. Python just got a crush on you too. Join the queue.",
    "Bang on, {name}. Your brain is seriously attractive.",
    "Not a single mistake. I'm so proud of you I could kiss you right now.",
    "You read it, planned it, solved it. That's my genius girl.",
    "First attempt! If being brilliant was a crime, you'd be in serious trouble.",
    "Correct already? Stop it, I can't handle how impressive you are.",
    "First try. I'd say I'm surprised, but I've always known how brilliant you are.",
    "You solved that faster than you steal my hoodies, {name}.",
    "Correct on the first go. Coding suits you. So do I, by the way.",
    "Okay, Miss Programmer. That was effortless.",
    "That was so clean it should be framed. Next to a picture of you.",
    "Google called. They want you. I said get in line.",
    "First try! My heart did a little for-loop just now.",
    "You + Python = my favourite love story (after ours).",
    "If I could give you XP in real life, you'd be max level already.",
    "Pretty AND efficient? Your code and your smile, both.",
    "That's my girl. Straight to the answer.",
    "You make hard things look soft and easy. Kind of like how you make my bad days better.",
    "First try! Somewhere a computer science professor just felt a disturbance.",
    "You make Python look easy and me look lucky.",
    "Perfect. I'm adding this to the list of reasons I love you. It's a long list.",
    "Nailed it, gorgeous. Keep going, I'm watching (proudly).",
    "That code was cleaner than my room will ever be. Impressive, {name}.",
    "Correct! You're officially too smart for me. Please keep me anyway.",
  ],

  // Passed after some failed attempts: praise the persistence.
  afterStruggle: [
    "You didn't give up, and that's the sexiest quality a programmer can have.",
    "That one fought back and you won anyway. I love that stubborn brain of yours.",
    "Every error you fixed made you better. Proud of you, my love.",
    "See? I told you you'd get it. I always believe in you, {name}.",
    "Debugging is the hardest part of coding and you just did it. Come here, you deserve a hug.",
    "Tough problem, even tougher girl. Solved. ♡",
    "Persistence + brains + that face. Honestly, who even are you?",
    "The ones you fight for teach you the most. You earned this one, beautiful.",
    "You kept going when it got hard. That's exactly why I'm so proud of you.",
    "You stuck with it. That focus is honestly so attractive, {name}.",
    "Got there! The comeback queen strikes again.",
    "Bugs: 0, Hari: 1. I love watching you win.",
    "You didn't quit, and that's why you'll become a great coder. And why I adore you.",
    "Struggle, think, solve. That's the real programmer loop, and you just ran it perfectly.",
    "I'm so proud of you right now I'm smiling at my screen like an idiot.",
    "Every senior engineer was once stuck exactly like that. You got through it. Proud of you, love.",
    "That bug never stood a chance against you.",
    "You fought that bug and won. My hero.",
    "See what happens when you don't give up? Magic. And you.",
    "That was hard and you did it anyway. I'm so, so proud of you.",
  ],

  // Gentle words when something fails. Keep them kind!
  encourage: [
    "Not yet, and that's okay. Even your mistakes are cute. Read the clue below.",
    "So close, love. Errors are just Python asking a question. Let's answer it.",
    "Every programmer sees this many times a day. Breathe, check the hint. I believe in you.",
    "Almost there, {name}. Look at the line it points to. You've got this.",
    "Mistakes are how your brain builds new paths. Keep going, I'm cheering for you.",
    "Try tracing it with a tiny example. Smartest person I know, remember?",
    "It's okay, love. Even the best coders break things all day. Look at the line number.",
    "Not quite, but your idea is close. Try the hint, it's there for exactly this moment.",
    "Deep breath. You're smarter than this bug. I promise.",
    "Wrong answers are just practice reps. You're getting stronger with each one.",
    "Hey, I'm proud of you for trying. Now let's find that tiny mistake together.",
    "Try 'Build it with me' if you're stuck. Asking for help is what smart people do.",
  ],

  // Quick-check quiz answered correctly (shown about half the time).
  quizRight: [
    "Correct! Brains like that should come with a warning.",
    "Yes! Sharp as always, {name}. ♡",
    "Right answer. Is it hot in here or is it just your intelligence?",
    "Exactly right. You understood that perfectly, love.",
    "Correct. I love watching you get smarter every day.",
    "Correct! You're getting dangerously good at this.",
    "Yes! That's the girl I fell for: sharp and sweet.",
    "Right again. I love how your mind works.",
    "Correct. If quizzes were dates, you'd ace every one.",
    "Nailed it. Gold star and a forehead kiss for you.",
    "Correct! Your brain is so beautiful. Your face too, obviously.",
    "Correct! You're on a roll, beautiful.",
    "Yes! Your brain deserves a kiss for that one.",
    "Right answer. You're so good at this, it's unfair.",
    "Correct! I'd high-five you, but I'd rather hug you.",
  ],

  // "Predict the output" answered correctly.
  predictRight: [
    "You ran that code in your head. Honestly, that's so attractive.",
    "Your logical brain is levelling up, {name}, and I'm here for it.",
    "Exactly right. You think like a computer and look like a dream.",
    "Spot on! Tracing code is a superpower, and you wear it well.",
    "You predicted it exactly. Can you predict how much I love you too?",
    "Computer brain unlocked. Pretty brain, too.",
    "Right on! Reading code in your head is a real superpower, and you're getting so good at it.",
    "Exactly what Python printed. You two are getting close. Should I be jealous?",
  ],

  // "Put the code in order" solved.
  orderRight: [
    "Perfect order! You put that together like you put my heart together.",
    "That's exactly how it goes. Smart and organised, my dream girl.",
    "Built it like an engineer. A really cute engineer.",
    "Every line in its place. Just like you're the perfect piece in my life.",
    "Perfectly arranged. You have an engineer's brain, love.",
    "Spot on! You can see how a program flows. That's huge.",
  ],

  // "Type it yourself" completed.
  typedRight: [
    "Typed it perfectly. Your fingers are learning Python, {name}.",
    "Every character right! That's how real coders build speed.",
    "Flawless typing. Watching you code is my new favourite thing.",
    "Perfect typing! Your fingers know Python now. Smart fingers, cute hands.",
    "Not one typo. That's real muscle memory, {name}.",
  ],

  // Brain Gym puzzle solved.
  puzzleRight: [
    "Big brain moment! Okay, now I'm the one who's puzzled... by how amazing you are.",
    "Sharp thinking, {name}. Interviewers would fall for that answer. So did I.",
    "That's logical thinking right there. Love it. Love you.",
    "Solved! You're getting so quick, it's honestly impressive.",
    "Genius. I'm telling everyone my girlfriend is smarter than me.",
    "That's genius-level thinking, {name}. Now come think about what we're having for dinner.",
    "Solved! You're getting scary smart. I like it.",
    "Puzzle cracked. Is there anything that brain can't do?",
    "Correct! Logic + beauty. You're the full package.",
    "You saw the trick! I'm impressed, and a little in love. Okay, a lot.",
  ],

  // Finished a whole lesson.
  lessonDone: [
    "Lesson done! One step closer to pro, and one more reason I'm proud of you.",
    "Another lesson finished. Your consistency is so attractive, {name}.",
    "That's a whole lesson in that beautiful head now. Go you!",
    "Lesson complete. Watching you grow like this makes me so happy.",
    "Look at you go, love. You've earned a treat. Ask me for one. ♡",
    "Lesson complete! Reward: unlimited hugs, redeemable anytime.",
    "Another lesson down. I'm so lucky to watch you grow like this.",
    "You finished the whole lesson, {name}. Proud boyfriend moment.",
    "Done! Your future self is going to thank you. So am I, with chocolate.",
    "Lesson complete. Every day you get a little smarter and a little more amazing.",
  ],

  // XP milestones. {xp} = the milestone reached.
  xpMilestone: [
    "{xp} XP! You've come so far, {name}. Date night is on me.",
    "You just passed {xp} XP. Officially unstoppable and officially mine.",
    "{xp} XP. Every point is something new you can do. So proud of you.",
    "{xp} XP, {name}! Screenshot this and send it to me so I can brag about you.",
    "{xp} XP. You're becoming a real coder right in front of my eyes.",
    "Look at you: {xp} XP. I'm the proudest boyfriend in the world.",
  ],

  // Day streaks. {days} = days in a row.
  streak: [
    "{days} days in a row! Consistent AND gorgeous. Lucky me.",
    "A {days}-day streak, {name}. That's how good coders are made.",
    "{days} days straight. I love how dedicated you are. I love you, actually.",
    "{days} days in a row, love! Your discipline is so sexy.",
    "{days}-day streak! Keep going and I'll take you out to celebrate.",
    "{days} days straight. This is how you go from beginner to pro. I believe in you.",
  ],

  // Shown when she comes back on a new day.
  comeback: [
    "Welcome back, {name}! I missed you. Ready to get a little smarter today?",
    "Hey beautiful. One lesson together today?",
    "There she is! Even 15 minutes today counts, love.",
    "Welcome back, {name}. Python missed you. So did I.",
    "Hey you! Ready to make your brain even more beautiful today?",
    "Look who's back! Let's learn something cool together.",
    "Hi love. Just 15 minutes today, then you can come cuddle.",
  ],

  // Combo: answers in a row correct (exercises, quizzes, predictions). {n} = combo size.
  combo: [
    "{n} in a row! You're on fire, {name}. 🔥",
    "{n} correct in a row. Who taught you to be this good? (Me. Kidding. It's all you.)",
    "Combo x{n}! Your brain is in the zone and I'm obsessed.",
    "{n} straight! Unstoppable. Kiss for every one of them.",
    "{n} in a row! I can't keep up with you, {name}. Slow down, I'm falling harder.",
    "Combo x{n}! You're glowing. I can feel it from here.",
    "{n} correct answers straight. Is this a coding lesson or a talent show?",
    "{n} in a row! Pause and give yourself a hug. Actually, save it for me.",
  ],

  // When she opens "Build it with me" or takes a hint: make asking for help feel good.
  helpTaken: [
    "Smart move. Even pros look things up all the time.",
    "Asking for help is a strength, love. Let's do it step by step.",
    "Good call. One small step at a time, together.",
    "No shame in a hint. The best coders know when to ask.",
  ],

  // Shown when she's coding late at night (after 11pm).
  lateNight: [
    "Coding at this hour? You're adorable. Don't stay up too late, okay?",
    "Late-night coder {name}. Cute. Drink some water and get some sleep soon.",
    "It's late, love. One more exercise, then bed. I'll be proud either way.",
  ],

  // Love coupons she unlocks with XP. She screenshots one and redeems it with you!
  // Change them to things you'll actually do. ♡
  rewards: [
    { xp: 50,   title: "One big hug, any time you want it" },
    { xp: 150,  title: "Your favourite snack, delivered by me" },
    { xp: 300,  title: "A movie night, and you pick the movie (no complaints from me)" },
    { xp: 500,  title: "Breakfast in bed" },
    { xp: 800,  title: "A full day where you're always right" },
    { xp: 1200, title: "Dinner cooked by me, with dessert" },
    { xp: 1700, title: "A massage, 20 minutes, no rushing" },
    { xp: 2300, title: "A surprise date that I plan completely" },
    { xp: 3000, title: "Your choice of any café, my treat" },
    { xp: 4000, title: "A shopping trip, and I carry all the bags" },
    { xp: 5200, title: "A weekend day trip, wherever you want" },
    { xp: 7000, title: "One wish, anything (within reason, love!)" },
  ],

  // A different note on the home page every day.
  dailyNotes: [
    "Good luck today, {name}. Not that you need it.",
    "Reminder: you're brilliant, beautiful, and you can do hard things.",
    "Every line you write today makes future-you more powerful. I'm proud of you.",
    "One lesson today, then come tell me what you learned. I love hearing you explain things.",
    "You're my favourite person and my favourite programmer.",
    "Small steps every day. That's how you'll get really good, and you will.",
    "If you get stuck today, remember: being stuck is part of learning. I believe in you.",
    "Hi beautiful. Your brain is my favourite thing about you (okay, top three).",
    "Today's goal: have fun, break things, fix them. And maybe miss me a little.",
    "You've already come so far. Look back sometimes and be proud.",
    "Coding is just giving clear instructions, and you're great at telling me what to do. ;)",
    "Drink water, take breaks, and remember I'm cheering for you.",
    "I hope today's code is as sweet as you are.",
    "You're going to be such a good coder, {name}. I can already tell.",
  ],

  // Tap the heart logo for one of these.
  heartTaps: [
    "Hey you. ♡",
    "Caught you smiling.",
    "I love you, {name}.",
    "That heart is yours, by the way. So is mine.",
    "Stop poking my heart and go solve an exercise. (Okay, one more poke.)",
    "You're cute when you're concentrating.",
    "I'm proud of you. Always.",
    "Psst. You're amazing.",
  ],

  // Lucky double XP (happens randomly on correct answers).
  lucky: [
    "Lucky you! Double XP, because you're cute.",
    "Surprise bonus! The universe agrees you're amazing.",
    "Double XP! Don't ask why. You just deserve it.",
    "Bonus round! That's what happens when you're this lovable.",
    "Double XP unlocked. Spend it wisely (on more coding, then on me).",
  ],

  // When the love meter fills up (10 correct answers).
  loveFull: [
    "💋 Love meter full! That's one real kiss you can claim from me.",
    "💙 Heart full! 10 correct answers = 10 reasons I'm proud of you.",
    "💋 Kiss unlocked! Show me this screen and collect it.",
    "💙 You filled my heart again. You do that a lot, you know.",
  ],

  // Daily gift on her first visit of the day.
  dailyGift: [
    "Here's a little gift for showing up today. I love that you keep coming back.",
    "A gift, just for being you. Now go make that brain sparkle.",
    "Daily reward! Because consistency is attractive and you have tons of it.",
    "You came back! That made my day. Here's something for you.",
    "For my favourite coder. Spend it well.",
  ],

  // Secret love letters hidden in lessons. She finds and opens them like a treasure hunt.
  secretNotes: [
    "You found a secret note! Here's the secret: I think about you way more than you think.",
    "Psst, {name}. You're the best thing that ever happened to me.",
    "Secret: every time you learn something new, I fall a little more for you.",
    "If you're reading this, you've been working hard. Come claim a hug. That's an order.",
    "You make my world brighter than any screen. ♡",
    "Hidden message unlocked: I'm so proud of the person you're becoming.",
    "Roses are red, Python is blue, nothing compiles as perfectly as me and you.",
    "You found me! Now close your eyes and imagine I'm kissing your forehead. Okay, open them. Back to coding.",
    "Fun fact: my favourite programming language is whatever you're learning.",
    "I hid this here because I knew you'd make it this far. I always believe in you.",
    "You + me = True. Always.",
    "while True: love_you_more()",
    "This envelope contains 1 (one) kiss, redeemable immediately. 💋",
    "You're not just smart, you're kind and funny and beautiful. The full package.",
    "Thank you for being you, {name}. That's it. That's the note.",
    "if hari.smiles: my_day = 'perfect'",
    "You're my favourite notification.",
    "Secret level unlocked: being loved by me. (You unlocked it a long time ago.)",
    "Remember when coding felt scary? Look at you now.",
    "I'd debug the whole world for you.",
    "Every time you get stuck and keep going, you're showing me how strong you are.",
    "Your brain is beautiful. Your heart is even better.",
    "Hey {pet}. Drink some water and smile. Then keep going.",
    "My heart has one variable and it's always set to you.",
    "Plot twist: the real treasure was you all along.",
    "You're the print() to my Hello, world!",
    "I love the way you think. Literally, that's what this whole website is about.",
    "Even on your hardest days, you're my favourite person.",
    "Can't wait to hear you explain recursion to me over dinner.",
    "Last secret note... or is it? Either way: I love you, {name}.",
  ],

  // Compliment jar on the home page: tap to pull one out.
  jar: [
    "You're the smartest person I know, and I know a lot of people.",
    "Your laugh is my favourite sound.",
    "You make hard things look easy and easy things look cute.",
    "I'm proud of you. Not just for coding. For everything.",
    "You're so beautiful it's honestly distracting.",
    "The way you think is my favourite thing about you.",
    "You light up every room. And every code editor.",
    "You never give up. That's my favourite thing about you, {pet}.",
    "You're going to do amazing things. I just know it.",
    "Lucky me, getting to love someone like you.",
    "You're cute when you concentrate. You're cute when you don't, too.",
    "You're my safe place and my favourite adventure.",
    "If brains were a beauty contest, you'd win that too.",
    "Being with you is my favourite thing in the whole world.",
    "You deserve every good thing, {name}.",
  ],

  // Mood check replies. Keys: tired, okay, excited, stressed.
  moods: {
    tired: { reply: "Aww, my sleepy {pet}. Just do one tiny drill, then rest. No pressure at all. ♡", link: "#/drills", cta: "One easy drill" },
    okay: { reply: "Okay is good! Let's make it great with one lesson together.", link: "", cta: "Continue my lesson" },
    excited: { reply: "Yesss! I love that energy. Let's go crush something hard today!", link: "#/gym", cta: "Try a Brain Gym puzzle" },
    stressed: { reply: "Hey, breathe. You don't have to be perfect. Learning slowly is still learning. I'm proud of you no matter what.", link: "#/learn/m01-l4", cta: "Something gentle" },
  },

  // A personal note unlocked when she finishes each module (key = module id).
  moduleNotes: {
    m01: "You wrote your very first programs today. Everyone starts here, and you've started. I'm proud of you. ♡",
    m02: "Variables, numbers, input... you can already build little calculators. That's real.",
    m03: "Strings done! You now know more about text than most people ever will.",
    m04: "Your programs can make decisions now. Like you, they're getting smarter every day.",
    m05: "Loops! This is where coding gets its superpower, and now it's yours.",
    m06: "Lists mastered. You're organising data like a pro.",
    m07: "Dictionaries and sets: you're past the beginner stage now, {name}.",
    m08: "Functions! You can build your own tools now. That's a huge milestone.",
    m09: "You've learned how to think through problems. That's the real skill, and it'll help you everywhere, not just in code.",
    m10: "Errors don't scare you anymore. That's what separates the pros.",
    m11: "Classes and objects! This is serious, professional programming.",
    m12: "Pro Python unlocked. Look how far you've come from print('Hello').",
    m13: "You built real projects. You ARE a programmer now. Officially.",
    m14: "Interview problems, solved. Now the real DSA journey begins, and I know you'll smash it.",
    m15: "DSA foundations done. You can measure how fast code is now. Most beginners never learn that.",
    m16: "Two pointers and sliding windows! These patterns solve hundreds of interview questions, and you own them.",
    m17: "Binary search and sorting mastered. Your thinking is so precise now.",
    m18: "Stacks, queues and linked lists. You're thinking in data structures now, {name}.",
    m19: "Heaps and backtracking are hard, and you did them. I'm genuinely in awe.",
    m20: "Trees and graphs! This is advanced computer science. I'm so, so proud of you.",
    m21: "Dynamic programming. The topic everyone fears, and you finished it. You're a real coder now, {name}. I always knew you could. ♡",
  },
  defaultModuleNote: "Module complete! I'm so proud of you, {name}.",
  // Shown when she switches dark / light mode.
  darkOn: [
    "Dark mode on. Easier on those pretty eyes, {pet}.",
    "Night mode, cosy and quiet. Just you, me and Python. ♡",
    "Dark mode suits you. Then again, everything does.",
    "Lights down. Your brain still shines brighter than the screen.",
  ],
  lightOn: [
    "Light mode on. Now I can see you shine. ♡",
    "Good morning energy! Let's write something cute, {pet}.",
    "Bright screen, brighter girl.",
  ],
};
