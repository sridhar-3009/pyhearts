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
  ],

  // Gentle words when something fails. Keep them kind!
  encourage: [
    "Not yet, and that's okay. Even your mistakes are cute. Read the clue below.",
    "So close, love. Errors are just Python asking a question. Let's answer it.",
    "Every programmer sees this many times a day. Breathe, check the hint. I believe in you.",
    "Almost there, {name}. Look at the line it points to. You've got this.",
    "Mistakes are how your brain builds new paths. Keep going, I'm cheering for you.",
    "Try tracing it with a tiny example. Smartest person I know, remember?",
  ],

  // Quick-check quiz answered correctly (shown about half the time).
  quizRight: [
    "Correct! Brains like that should come with a warning.",
    "Yes! Sharp as always, {name}. ♡",
    "Right answer. Is it hot in here or is it just your intelligence?",
    "Exactly right. You understood that perfectly, love.",
    "Correct. I love watching you get smarter every day.",
  ],

  // "Predict the output" answered correctly.
  predictRight: [
    "You ran that code in your head. Honestly, that's so attractive.",
    "Your logical brain is levelling up, {name}, and I'm here for it.",
    "Exactly right. You think like a computer and look like a dream.",
    "Spot on! Tracing code is a superpower, and you wear it well.",
  ],

  // "Put the code in order" solved.
  orderRight: [
    "Perfect order! You put that together like you put my heart together.",
    "That's exactly how it goes. Smart and organised, my dream girl.",
    "Built it like an engineer. A really cute engineer.",
  ],

  // "Type it yourself" completed.
  typedRight: [
    "Typed it perfectly. Your fingers are learning Python, {name}.",
    "Every character right! That's how real coders build speed.",
    "Flawless typing. Watching you code is my new favourite thing.",
  ],

  // Brain Gym puzzle solved.
  puzzleRight: [
    "Big brain moment! Okay, now I'm the one who's puzzled... by how amazing you are.",
    "Sharp thinking, {name}. Interviewers would fall for that answer. So did I.",
    "That's logical thinking right there. Love it. Love you.",
    "Solved! You're getting so quick, it's honestly impressive.",
    "Genius. I'm telling everyone my girlfriend is smarter than me.",
  ],

  // Finished a whole lesson.
  lessonDone: [
    "Lesson done! One step closer to pro, and one more reason I'm proud of you.",
    "Another lesson finished. Your consistency is so attractive, {name}.",
    "That's a whole lesson in that beautiful head now. Go you!",
    "Lesson complete. Watching you grow like this makes me so happy.",
    "Look at you go, love. You've earned a treat. Ask me for one. ♡",
  ],

  // XP milestones. {xp} = the milestone reached.
  xpMilestone: [
    "{xp} XP! You've come so far, {name}. Date night is on me.",
    "You just passed {xp} XP. Officially unstoppable and officially mine.",
    "{xp} XP. Every point is something new you can do. So proud of you.",
  ],

  // Day streaks. {days} = days in a row.
  streak: [
    "{days} days in a row! Consistent AND gorgeous. Lucky me.",
    "A {days}-day streak, {name}. That's how good coders are made.",
    "{days} days straight. I love how dedicated you are. I love you, actually.",
  ],

  // Shown when she comes back on a new day.
  comeback: [
    "Welcome back, {name}! I missed you. Ready to get a little smarter today?",
    "Hey beautiful. One lesson together today?",
    "There she is! Even 15 minutes today counts, love.",
  ],

  // Combo: answers in a row correct (exercises, quizzes, predictions). {n} = combo size.
  combo: [
    "{n} in a row! You're on fire, {name}. 🔥",
    "{n} correct in a row. Who taught you to be this good? (Me. Kidding. It's all you.)",
    "Combo x{n}! Your brain is in the zone and I'm obsessed.",
    "{n} straight! Unstoppable. Kiss for every one of them.",
  ],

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
};
