# Pyhearts: learn Python from scratch

A self-paced Python course in the browser, made as a gift. It runs real Python
using Pyodide, so nothing needs installing. It works on a laptop, a tablet or a phone.

## What's inside

- **21 modules, 123 lessons and 381 exercises**, in three parts: Python foundations, thinking and pro Python,
  and DSA by pattern (two pointers, sliding window, binary search, stacks, linked lists, heaps,
  backtracking, trees, graphs, dynamic programming, greedy).
- **Every lesson includes:**
  - explanations, analogies, "In real life" boxes and "Common mistake" boxes
  - runnable examples, "predict the output", "put the code in order" and quizzes
  - an "Explain it another way" section and a recap
- **Exercises in several kinds:** write it yourself, *Fix the bug* and *Make it fast* (with a time limit).
  Each has hints, a line-by-line solution, and **🧭 Build it with me**, which turns the solution into
  plain-English steps to type one at a time.
- **170 one-line drills**, which build writing fluency one piece of syntax at a time.
- **Brain Gym:** 85 logic and DSA puzzles, with 3 new ones each day.
- Snippet buttons, "Type it yourself", errors explained in plain English, a playground and a cheat sheet.
- **Motivation:** XP, level titles, day streak, combo counter, compliments from you (`js/config.js`) and
  a note that unlocks after each module.

## Make it yours (2 minutes)

Open `js/config.js` and edit:

- `myName`: how your messages are signed.
- `herName`: optional. If it's left empty, the site asks her the first time she opens it.
- `firstTry`, `afterStruggle`, `encourage`, `lessonDone`: write your own lines.
- `moduleNotes`: one personal note per module (m01–m14).
- `helpLink`: optional WhatsApp/email link. After 3 failed tries she can send you her code.

## Run it

```bash
cd "Teach Coding"
python3 -m http.server 8000
# open http://localhost:8000
```

To give her a link, put the folder on any static host (GitHub Pages, Netlify, Vercel).
There's no build step: upload the folder as it is.

Progress is saved in her browser. Settings → *Download progress* moves it to another device.

## For editing the course

Content lives in `content/*.js` (the schema is documented in `js/course.js`). After any change:

```bash
node tools/verify.mjs   # every solution, drill and puzzle runs in real Python
node tools/audit.mjs    # explanation depth, missing pieces, broken HTML
```

This runs every exercise solution through real Python, checks that starter code doesn't
already pass, and confirms every "predict the output" answer matches what Python prints.
