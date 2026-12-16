// Registry that the content/*.js files add their modules to.
//
// Module   = { id, title, tagline, lessons: [Lesson] }
// Lesson   = { id, title, minutes, intro, body: [Block], simpler, exercises: [Exercise], recap: [html] }
// Block types:
//   { t: "text",    html }                       plain explanation
//   { t: "code",    code, run?: true, note?, inputs?: [..], error?: true }  example; error:true = meant to fail
//   { t: "analogy", html }                       "Think of it like..."
//   { t: "tip",     html } / { t: "warn", html } / { t: "mistake", html } (common mistake)
//   { t: "fun",     html }                       "In real life": where this is used (apps, games, companies)
//   { t: "quiz",    q, options: [..], answer: index, explain, label? }  label e.g. "Which pattern?", "Complexity check"
//   { t: "parsons", q?, lines: [..correct order, indentation included, unique], output?, explain, label? }
//                   shown shuffled; she reorders. Joined lines must run (and print output, if given).
//   { t: "predict", code, answer, explain }      she types what she thinks it prints
//   { t: "steps",   title, items: [html] }       a numbered walkthrough
//   { t: "table",   head: [..], rows: [[..]], caption? }   e.g. a trace table
// Exercise = { id, title, prompt (html), starter, inputs?: [..], hints: [..], solution, explain (html), tests (python) }
//   tests run after her code. Available: _output (printed text), _src (her code),
//   _run_with(inputs) -> output, _capture(fn, *args) -> (return, printed), plus all her variables/functions.
//   Use `assert condition, "kind, specific message"`.
window.COURSE = {
  modules: [],
  add(m) { this.modules.push(m); },
};
