# Pyhearts: learn Python from scratch

A self-paced Python course in the browser, made as a gift. It runs real Python
using Pyodide, so nothing needs installing. It works on a laptop, a tablet or a phone.

## What's inside

- **14 modules**, from `print("Hello")` to classes, generators, decorators, real projects
  and interview-style problems.
- Every lesson has explanations, runnable examples, "predict the output" brain
  exercises, quick quizzes, an *Explain it another way* section and a recap.
- **Exercises with an automatic checker.** Hints unlock one by one, and the
  solution (explained line by line) unlocks after 3 tries.
- **Errors in plain English.** Every Python error gets an explanation and tips for fixing it.
- **Brain Gym:** 45 logic puzzles, with 3 new ones each day.
- Playground, cheat sheet, XP and day streak.
- **Your compliments and notes:** praise when she solves things, and a personal note
  that unlocks after each module.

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
node tools/verify.mjs
```

This runs every exercise solution through real Python, checks that starter code doesn't
already pass, and confirms every "predict the output" answer matches what Python prints.
