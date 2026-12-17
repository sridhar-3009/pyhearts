(function () {
  "use strict";
  const KEY = "pyhearts.v1";
  const C = window.CONFIG;
  const MODS = window.COURSE.modules;
  const LESSONS = MODS.flatMap(m => m.lessons.map(l => ({ l, m })));
  const ALL_EX = LESSONS.flatMap(({ l }) => l.exercises || []);
  const esc = window.ErrorHelp.esc;
  const hl = window.Editor.highlight;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const app = $("#app");

  // ── State ─────────────────────────────────────────────
  const blank = () => ({ name: "", xp: 0, days: [], done: {}, firstTry: {}, attempts: {}, hints: {}, sawSolution: {}, code: {}, quiz: {}, predict: {}, gym: {}, lessons: {}, modules: {}, playground: "", coach: {}, drills: {}, drillTries: {}, typed: {}, love: 0, kisses: 0, lastGift: "", theme: "auto", sound: true, vibrate: true, found: {}, mood: {}, certs: {}, badges: {}, flags: {} });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const herName = () => S.name || C.herName || "";
  const fmt = (s) => String(s || "").replaceAll("{name}", herName() || "love").replaceAll("{me}", C.myName || "me").replace(/\{pet\}/g, () => { const p = C.pets || ["love"]; return p[Math.floor(Math.random() * p.length)]; });
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  function addXP(n) {
    lastGain = n;
    S.act = S.act || {}; S.act[today()] = (S.act[today()] || 0) + n;
    const before = S.xp;
    S.xp += n;
    const t = today();
    const newDay = !S.days.includes(t);
    S.flags = S.flags || {};
    const hr = new Date().getHours(), wd = new Date().getDay();
    if (hr >= 23 || hr < 4) S.flags.owl = 1;
    if (hr >= 4 && hr < 8) S.flags.bird = 1;
    if (wd === 0 || wd === 6) S.flags.weekend = 1;
    if (newDay && S.days.length) { const last = new Date(S.days.slice().sort().pop() + "T12:00"); if ((new Date(t + "T12:00") - last) / 864e5 >= 3) S.flags.comeback = 1; }
    if (newDay) S.days.push(t);
    save();
    if (newDay && (C.reasons || []).length && S.days.length <= C.reasons.length) setTimeout(() => toast(`New reason unlocked: #${S.days.length} of why I adore you. It's waiting in Notes. ♡`), 4200);
    setTimeout(checkBadges, 2400);
    renderXP(true);
    if (rankOf(before)[1] !== rankOf(S.xp)[1]) setTimeout(() => {
      confetti(); sound("level"); buzz([40, 50, 40]);
      modal(`<div class="heart">★</div><h2>Level up!</h2><p class="muted">You're now a</p><div class="rank-big">${esc(rankOf(S.xp)[1])}</div><div class="note">${esc(fmt(pick(["Look at you climbing, {name}! I'm so proud of you.", "New title unlocked. It suits you, just like everything else does.", "You earned this one, love. Every single XP."])))}<span class="sig">${esc(C.myName)} ♡</span></div><button class="btn btn-primary" data-close style="margin-top:1rem">Keep going</button>`,
        (back, close) => $$("[data-close]", back).forEach(b => b.addEventListener("click", close)));
    }, 1500);
    const coupon = (C.rewards || []).find(r => before < r.xp && S.xp >= r.xp);
    if (coupon) setTimeout(() => {
      confetti(); sound("love");
      modal(`<div class="heart">🎟</div><h2>You unlocked a love coupon!</h2><div class="coupon"><div class="coupon-from">From ${esc(C.myName)}, for ${esc(herName())}</div><div class="coupon-title">${esc(fmt(coupon.title))}</div><div class="coupon-foot">Valid forever · redeem with a screenshot</div></div><div style="margin-top:1.1rem;display:flex;gap:.6rem;justify-content:center"><a class="btn" href="#/notes" data-close>See all coupons</a><button class="btn btn-primary" data-close>Yay!</button></div>`,
        (back, close) => $$("[data-close]", back).forEach(b => b.addEventListener("click", close)));
    }, 3200);
    const ms = [100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000].find(m => before < m && S.xp >= m);
    if (ms) setTimeout(() => toast(pick(C.xpMilestone).replaceAll("{xp}", ms)), 1800);
    if (newDay) { const s = streak(); if ([2, 3, 5, 7, 14, 21, 30, 50, 100].includes(s)) setTimeout(() => toast(pick(C.streak).replaceAll("{days}", s)), 2600); }
  }
  function streak() {
    const set = new Set(S.days);
    let n = 0; const d = new Date();
    if (!set.has(today())) d.setDate(d.getDate() - 1); // streak still alive if she practised yesterday
    for (;;) {
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (!set.has(k)) break;
      n++; d.setDate(d.getDate() - 1);
    }
    return n;
  }
  const RANKS = [
    [0, "Curious Beginner"], [60, "Hello-World Hero"], [200, "Variable Virtuoso"], [450, "Loop Lover"],
    [800, "List Legend"], [1300, "Function Fanatic"], [2000, "Bug Slayer"], [3000, "Pattern Princess"],
    [4200, "Data Structure Diva"], [5600, "Algorithm Queen"], [7500, "Coding Goddess"],
  ];
  const rankOf = (xp) => RANKS.filter(r => xp >= r[0]).pop();
  const nextRank = (xp) => RANKS.find(r => r[0] > xp);
  // Combo: consecutive correct answers. Big celebrations at 3, 5, 10, 15...
  let combo = 0;
  // ── Delight: sounds, hearts, love meter, lucky bonus ──
  let actx = null;
  function tone(freq, start, dur, type = "sine", vol = 0.12) {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, actx.currentTime + start);
    g.gain.linearRampToValueAtTime(vol, actx.currentTime + start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + start + dur);
    o.connect(g).connect(actx.destination);
    o.start(actx.currentTime + start); o.stop(actx.currentTime + start + dur + 0.05);
  }
  function sound(kind) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const seqs = {
        correct: [[880, 0, .18], [1318.5, .09, .28]],
        combo: [[784, 0, .14], [988, .07, .14], [1175, .14, .14], [1568, .21, .3]],
        level: [[523.3, 0, .2], [659.3, .12, .2], [784, .24, .2], [1046.5, .36, .5]],
        love: [[659.3, 0, .25, "triangle"], [830.6, .15, .25, "triangle"], [987.8, .3, .25, "triangle"], [1318.5, .45, .6, "triangle"]],
        lucky: [[1568, 0, .08], [2093, .06, .08], [1568, .12, .08], [2093, .18, .25]],
        tap: [[1046.5, 0, .12, "triangle", .08]],
      };
      (seqs[kind] || seqs.correct).forEach(([f, t, d, ty, v]) => tone(f, t, d, ty || "sine", v));
    } catch {}
  }
  const buzz = (ms) => { if (S.vibrate && navigator.vibrate) try { navigator.vibrate(ms); } catch {} };
  let lastClicked = null, lastGain = 0;
  document.addEventListener("pointerdown", (e) => { lastClicked = e.target.closest("button, .opt") || e.target; }, true);
  function hearts(n = 10, el = lastClicked) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el && el.isConnected ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (let i = 0; i < n; i++) {
      const h = document.createElement("span");
      h.className = "fly-heart"; h.textContent = Math.random() < .2 ? "💋" : "♥";
      h.style.left = x + "px"; h.style.top = y + "px";
      h.style.setProperty("--dx", (Math.random() - .5) * 160 + "px");
      h.style.setProperty("--dy", -(Math.random() * 120 + 70) + "px");
      h.style.setProperty("--s", (Math.random() * .7 + .7).toFixed(2));
      h.style.color = ["#2563c9", "#7fb2f0", "#e0567a", "#4f46e5"][i % 4];
      h.style.animationDelay = (i * 25) + "ms";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1400);
    }
  }
  function renderLove(pulse) {
    const el = $("#love-meter"); if (!el) return;
    const pct = Math.round((S.love || 0) * 10);
    el.querySelector(".lm-fill").setAttribute("y", String(24 - 24 * pct / 100));
    el.querySelector(".lm-fill").setAttribute("height", String(24 * pct / 100));
    el.title = `Love meter: ${S.love || 0}/10. Fill it with correct answers! (${S.kisses || 0} kisses earned)`;
    el.querySelector(".lm-n").textContent = `${S.love || 0}/10`;
    if (pulse) { el.classList.remove("beat"); void el.offsetWidth; el.classList.add("beat"); }
  }
  function hit() {
    sound("correct"); buzz(25); hearts(8);
    S.love = (S.love || 0) + 1;
    if (S.love >= 10) {
      S.love = 0; S.kisses = (S.kisses || 0) + 1;
      setTimeout(() => { sound("love"); buzz([30, 60, 30]); for (let k = 0; k < 4; k++) setTimeout(() => hearts(14, document.body), k * 220); toast(pick(C.loveFull || ["💙 Love meter full!"])); }, 700);
    }
    save(); renderLove(true);
    if (lastGain > 0 && Math.random() < 0.12) {
      const bonus = lastGain;
      setTimeout(() => { addXP(bonus); sound("lucky"); toast(pick(C.lucky || ["Lucky! Double XP!"]), bonus); }, 1500);
    }
    combo++;
    if (combo >= 10) { S.flags = S.flags || {}; S.flags.combo10 = 1; save(); }
    setTimeout(checkBadges, 2400);
    const pill = $("#combo-pill");
    if (pill) { pill.hidden = combo < 2; pill.textContent = `🔥 ${combo} in a row`; pill.classList.remove("pop"); void pill.offsetWidth; pill.classList.add("pop"); }
    if (combo === 3 || combo === 5 || (combo >= 10 && combo % 5 === 0)) {
      setTimeout(() => { confetti(); sound("combo"); toast(pick(C.combo || ["{n} in a row!"]).replaceAll("{n}", combo)); }, 900);
    }
  }
  function miss() { combo = 0; const pill = $("#combo-pill"); if (pill) pill.hidden = true; }
  const lessonDone = (l) => (l.exercises || []).every(e => S.done[e.id]);
  const lessonPartial = (l) => (l.exercises || []).some(e => S.done[e.id]);
  const modProgress = (m) => { const ex = m.lessons.flatMap(l => l.exercises || []); return ex.length ? ex.filter(e => S.done[e.id]).length / ex.length : 0; };
  const modDone = (m) => m.lessons.every(lessonDone);
  const TRACKS = [
    { part: "Part 1", title: "Python foundations", desc: "Everything a programmer uses every day: values, text, decisions, loops, collections and functions.", ids: ["m01", "m02", "m03", "m04", "m05", "m06", "m07", "m08"] },
    { part: "Part 2", title: "Thinking & pro Python", desc: "Problem solving, errors and files, classes, advanced Python, real projects and first interview problems.", ids: ["m09", "m10", "m11", "m12", "m13", "m14"] },
    { part: "Part 3", title: "DSA mastery, pattern by pattern", desc: "Data structures and algorithms the way interviews test them: learn to recognise the pattern, then solve.", ids: ["m15", "m16", "m17", "m18", "m19", "m20", "m21"] },
  ];
  const nextLesson = () => (LESSONS.find(({ l }) => !lessonDone(l)) || LESSONS[LESSONS.length - 1]);

  // ── UI helpers ────────────────────────────────────────
  function toast(msg, xp, plain) {
    const zone = $("#toasts");
    while (zone.children.length >= 2) zone.firstElementChild.remove();
    const el = document.createElement("div");
    el.className = "toast" + (plain ? " plain" : "");
    el.title = "Click to dismiss";
    el.innerHTML = `${xp ? `<span class="xp">+${xp} XP</span>` : ""}<div class="msg">${esc(fmt(msg))}</div>${plain ? "" : `<div class="sig">${esc(C.myName)} ♡</div>`}`;
    zone.appendChild(el);
    const kill = () => { el.classList.add("out"); setTimeout(() => el.remove(), 320); };
    el.onclick = kill;
    setTimeout(kill, plain ? 2600 : 5200);
  }
  // One pop-up at a time: later ones wait until the open one closes.
  const modalQueue = [];
  function nextModal() { if (!document.querySelector(".modal-back") && modalQueue.length) setTimeout(() => { if (!document.querySelector(".modal-back") && modalQueue.length) modal(...modalQueue.shift()); }, 350); }
  function modal(html, onMount) {
    if (document.querySelector(".modal-back")) { modalQueue.push([html, onMount]); return () => {}; }
    const back = document.createElement("div");
    back.className = "modal-back";
    back.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(back);
    const close = () => { if (!back.isConnected) return; back.remove(); nextModal(); };
    back.addEventListener("click", (e) => { if (e.target === back) (back.onBackdrop ? back.onBackdrop() : close()); });
    onMount && onMount(back, close);
    return close;
  }
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas");
    c.className = "confetti"; document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const W = c.width = innerWidth * devicePixelRatio, H = c.height = innerHeight * devicePixelRatio;
    const colors = ["#2563c9", "#7fb2f0", "#0e7a8a", "#f2c14e", "#4f46e5", "#a5d8ff"];
    const P = Array.from({ length: 140 }, () => ({
      x: W / 2 + (Math.random() - .5) * W * .3, y: H * .55, vx: (Math.random() - .5) * 26 * devicePixelRatio, vy: -(Math.random() * 22 + 12) * devicePixelRatio,
      s: (Math.random() * 6 + 4) * devicePixelRatio, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: pick(colors), heart: Math.random() < .25,
    }));
    let t = 0;
    (function frame() {
      ctx.clearRect(0, 0, W, H);
      P.forEach(p => {
        p.vy += .7 * devicePixelRatio; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.heart) { ctx.font = `${p.s * 2.4}px serif`; ctx.fillText("♥", 0, 0); } else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      });
      if (++t < 150) requestAnimationFrame(frame); else c.remove();
    })();
  }
  function renderXP(bump) {
    const el = $("#xp-pill"); if (!el) return;
    el.textContent = `${S.xp} XP`;
    el.title = rankOf(S.xp)[1];
    if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); setTimeout(() => el.classList.remove("bump"), 900); }
  }

  // ── Router ────────────────────────────────────────────
  const routes = {
    "": () => { viewHome(); bindHome(); }, learn: viewLesson, gym: viewGym, drills: viewDrills, playground: viewPlayground, cheatsheet: viewCheatsheet, notes: viewNotes, settings: viewSettings, certificate: viewCertificate,
  };
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const view = routes[parts[0]] || viewHome;
    $$(".nav a").forEach(a => a.classList.toggle("on", a.dataset.r === (parts[0] || "home")));
    $$(".modal-back").forEach(x => { if (!x.dataset.sticky) x.remove(); });
    nextModal();
    window.onscroll = null; const rp = $("#read-progress"); if (rp) { rp.hidden = true; rp.style.width = "0"; }
    app.innerHTML = "";
    view(parts.slice(1));
    window.scrollTo(0, 0);
    if (["learn", "playground", "gym", "drills"].includes(parts[0])) window.PyRunner.warmUp();
  }

  // ── Home ──────────────────────────────────────────────
  function greeting() {
    const h = new Date().getHours();
    return h < 5 ? "Up late" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  }
  function bindHome() {
    $$("[data-mood]").forEach(b => b.addEventListener("click", () => {
      S.mood = S.mood || {}; S.mood[today()] = b.dataset.mood; save();
      $$("[data-mood]").forEach(x => x.classList.toggle("on", x === b));
      $(".mood-reply").innerHTML = moodReply(b.dataset.mood);
      sound("tap"); hearts(6, b);
    }));
    const jar = $("#jar");
    if (jar) jar.addEventListener("click", () => {
      const j = $(".jar", jar); j.classList.remove("shake"); void j.offsetWidth; j.classList.add("shake");
      sound("tap"); hearts(8, jar); toast(pick(C.jar || ["♡"]));
    });
  }
  function funRow() {
    const md = new Date(); const mmdd = `${String(md.getMonth() + 1).padStart(2, "0")}-${String(md.getDate()).padStart(2, "0")}`;
    const special = (C.specialDays || {})[mmdd];
    const mood = (S.mood || {})[today()], M = C.moods || {};
    const total = Object.keys(SECRET_LESSONS).length, found = Object.keys(S.found || {}).length;
    return `${special ? `<div class="special-day"><span class="sd-heart">♥</span><div>${esc(fmt(special))}<div class="sig">${esc(C.myName)}</div></div></div>` : ""}
    <div class="fun-row">
      <div class="card mood-card">
        <h3>How are you feeling today, ${esc(herName())}?</h3>
        <div class="moods">${[["tired", "😴", "Tired"], ["okay", "🙂", "Okay"], ["excited", "🤩", "Excited"], ["stressed", "😣", "Stressed"]].map(([k, e, t]) => `<button class="mood ${mood === k ? "on" : ""}" data-mood="${k}"><span>${e}</span>${t}</button>`).join("")}</div>
        <div class="mood-reply">${mood && M[mood] ? moodReply(mood) : ""}</div>
      </div>
      <button class="card jar-card" id="jar" aria-label="Pull a compliment from the jar"><div class="jar">🫙</div><div><h3>Compliment jar</h3><p class="muted small" style="margin:0">Tap whenever you need one. It never runs out.</p></div></button>
      <div class="card letters-card"><div class="jar">💌</div><div><h3>Secret letters</h3><p class="muted small" style="margin:0">${found}/${total} found. They're hidden inside lessons. Keep your eyes open…</p></div></div>
    </div>`;
  }
  function moodReply(k) {
    const m = (C.moods || {})[k]; if (!m) return "";
    const nx = nextLesson();
    return `<div class="note" style="margin-top:.8rem">${esc(fmt(m.reply))}<span class="sig">${esc(C.myName)} ♡</span></div><a class="btn btn-sm" style="margin-top:.6rem" href="${m.link || "#/learn/" + nx.l.id}">${esc(m.cta)} →</a>`;
  }
  function activityCard() {
    const act = S.act || {}, days = new Set(S.days);
    const weeks = 18, end = new Date(); end.setHours(0, 0, 0, 0);
    // columns are weeks starting Monday; the last column contains today
    const first = new Date(end); first.setDate(end.getDate() - ((end.getDay() + 6) % 7) - (weeks - 1) * 7);
    const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    let cells = "", total = 0, active = 0;
    for (let w = 0; w < weeks; w++) for (let dd = 0; dd < 7; dd++) {
      const d = new Date(first); d.setDate(first.getDate() + w * 7 + dd);
      const k = key(d), v = act[k] || (days.has(k) ? 10 : 0), future = d > end;
      if (v) { total += v; active++; }
      const lvl = future ? "f" : v === 0 ? 0 : v < 20 ? 1 : v < 60 ? 2 : v < 120 ? 3 : 4;
      cells += `<i class="hm l${lvl} ${k === key(end) ? "today" : ""}" style="grid-column:${w + 1};grid-row:${dd + 1}" title="${d.toDateString()}${future ? "" : `: ${v} XP`}"></i>`;
    }
    const msg = active === 0 ? "Your first coding day starts with one lesson." : active < 5 ? "Every square is a day you showed up. I love seeing them light up." : active < 20 ? "Look at all those days! Consistency looks so good on you." : "That's a seriously impressive wall of effort. So proud of you.";
    return `<div class="card activity">
      <div class="act-head"><div><h3>Your coding days</h3><p class="muted small">${esc(fmt(msg))}</p></div><div class="act-stats"><span><b>${active}</b> days</span><span><b>${streak()}</b> streak</span><span><b>${S.kisses || 0}</b> 💋</span></div></div>
      <div class="heatmap" style="grid-template-columns:repeat(${weeks}, 1fr)">${cells}</div>
      <div class="hm-legend muted small">Less <i class="hm l0"></i><i class="hm l1"></i><i class="hm l2"></i><i class="hm l3"></i><i class="hm l4"></i> More</div>
    </div>`;
  }
  function viewHome() {
    const nx = nextLesson();
    const exDone = ALL_EX.filter(e => S.done[e.id]).length;
    const lDone = LESSONS.filter(({ l }) => lessonDone(l)).length;
    const started = exDone > 0;
    const notesUnlocked = MODS.filter(modDone).length;
    app.innerHTML = `
      <div class="wrap">
        <div class="hero">
          <div class="card hero-hi">
            <div class="eyebrow">${greeting()}${herName() ? ", " + esc(herName()) : ""}</div>
            <h1>${started ? "Ready for the next step?" : "Let's learn to code, together."}</h1>
            <p class="muted">${MODS.length} modules · ${LESSONS.length} lessons · ${ALL_EX.length} hands-on exercises. From your first <code>print()</code> to trees, graphs and dynamic programming, at your own pace.</p>
            <div class="note">${esc(fmt(S.xp > 0 && C.dailyNotes ? C.dailyNotes[(+today().replaceAll("-", "")) % C.dailyNotes.length] : C.welcome))}<span class="sig">${S.xp > 0 ? "Today's note · " : ""}${esc(C.myName)} ♡</span></div>
            <div class="rank-row"><span class="rank-pill">★ ${esc(rankOf(S.xp)[1])}</span>${nextRank(S.xp) ? `<span class="muted small">${nextRank(S.xp)[0] - S.xp} XP to <b>${esc(nextRank(S.xp)[1])}</b></span>` : `<span class="muted small">Highest level reached!</span>`}</div>
            <div class="stats">
              <div class="stat"><b>${S.xp}</b><span>XP earned</span></div>
              <div class="stat"><b>${streak()}</b><span>day streak</span></div>
              <div class="stat"><b>${exDone}<small class="muted" style="font-size:.9rem">/${ALL_EX.length}</small></b><span>exercises</span></div>
              <div class="stat"><b>${lDone}<small class="muted" style="font-size:.9rem">/${LESSONS.length}</small></b><span>lessons</span></div>
            </div>
          </div>
          <div class="card continue">
            <div class="label">${started ? "Continue where you left off" : "Start here"}</div>
            <div class="muted small">Module ${MODS.indexOf(nx.m) + 1} · ${esc(nx.m.title)}</div>
            <div class="ttl">${esc(nx.l.title)}</div>
            <p class="muted" style="margin:0">${esc(nx.l.intro || "")}</p>
            <div class="bar" style="margin-top:.4rem"><i style="width:${Math.round(modProgress(nx.m) * 100)}%"></i></div>
            <ol class="up-next">${nx.m.lessons.map(x => `<li class="${x === nx.l ? "cur" : ""}"><span class="tick ${lessonDone(x) ? "on" : lessonPartial(x) ? "half" : ""}">${lessonDone(x) ? "✓" : ""}</span>${esc(x.title)}</li>`).join("")}</ol>
            <a class="btn btn-primary" href="#/learn/${nx.l.id}">${started ? "Continue lesson" : "Begin the first lesson"} →</a>
          </div>
        </div>

        ${funRow()}
        ${activityCard()}
        <div class="side-cards">
          <a class="card side-card" href="#/gym" style="text-decoration:none;color:inherit">
            <h3>Brain Gym</h3>
            <p class="muted" style="margin:0">Three fresh logic puzzles every day to sharpen how you think. ${todaysPuzzles().filter(p => S.gym[p.id] !== undefined).length}/3 done today.</p>
          </a>
          <a class="card side-card side-hl" href="#/drills" style="text-decoration:none;color:inherit">
            <h3>One-line drills</h3>
            <p class="muted" style="margin:0">Tiny tasks that make writing code feel natural. ${DRILLS.filter(d => S.drills[d.id]).length}/${DRILLS.length} done. Try 10 a day.</p>
          </a>
          <a class="card side-card" href="#/notes" style="text-decoration:none;color:inherit">
            <h3>Notes from ${esc(C.myName)}</h3>
            <p class="muted" style="margin:0">Finish a module to unlock a little note. ${notesUnlocked}/${MODS.length} unlocked.</p>
          </a>
        </div>

        <div class="section-head"><h2>Your path</h2><span class="muted small">Go in order, or jump to anything you're curious about.</span></div>
        ${TRACKS.map(tr => { const mods = MODS.filter(m => tr.ids.includes(m.id)); if (!mods.length) return ""; const tp = mods.reduce((a, m) => a + modProgress(m), 0) / mods.length; return `
        <div class="track-head"><div><div class="track-part">${esc(tr.part)}</div><h3>${esc(tr.title)}</h3><p class="muted small">${esc(tr.desc)}</p></div><span class="ex-badge ${tp === 1 ? "done" : ""}">${Math.round(tp * 100)}%</span></div>
        <div class="journey">
          ${mods.map((m, k) => { const i = MODS.indexOf(m);
            const p = modProgress(m), done = modDone(m), cur = m === nx.m && !done;
            return `<div class="stop ${k % 2 ? "right" : "left"} ${done ? "done" : ""} ${cur ? "current" : ""} ${p > 0 && !done ? "started" : ""}">
            <div class="stop-node" aria-hidden="true">${done ? "✓" : i + 1}${cur ? `<span class="you">You are here</span>` : ""}</div>
            <div class="card mod ${done ? "done" : ""} ${cur ? "current" : ""}">
              <div class="mod-top"><div class="mod-num">${done ? "✓" : i + 1}</div><div><h3>${esc(m.title)}</h3></div></div>
              <p>${esc(m.tagline || "")}</p>
              <div class="bar"><i style="width:${Math.round(p * 100)}%"></i></div>
              <details class="mod-lessons" ${cur ? "open" : ""}><summary>${m.lessons.length} lessons · ${Math.round(p * 100)}% done</summary>
                <ol>${m.lessons.map(l => `<li><a href="#/learn/${l.id}"><span class="tick ${lessonDone(l) ? "on" : lessonPartial(l) ? "half" : ""}">${lessonDone(l) ? "✓" : ""}</span>${esc(l.title)}</a></li>`).join("")}</ol>
              </details>
            </div></div>`;
          }).join("")}
        </div>`; }).join("")}
      </div>`;
  }

  // ── Lesson ────────────────────────────────────────────
  function blockHTML(b, key) {
    switch (b.t) {
      case "text": return `<div class="block prose">${b.html}</div>`;
      case "code": return `<div class="block example" data-example="${key}"><pre class="code">${hl(b.code)}</pre>${b.run ? `<div class="example-bar"><span>${b.note ? esc(b.note) : b.inputs ? "Inputs: " + esc(b.inputs.join(", ")) : "Example"}</span><span><button class="btn btn-ghost btn-sm" data-act="typeit" title="Retype it to build muscle memory">⌨ Type it yourself</button> <button class="btn btn-ghost btn-sm" data-act="try">Edit in playground</button> <button class="btn btn-sm" data-act="run-example">▶ Run</button></span></div><div class="typeit" hidden></div><div class="example-out" hidden></div>` : ""}</div>`;
      case "analogy": return `<div class="block callout analogy"><span class="ic">Think of it like</span><div>${b.html}</div></div>`;
      case "tip": return `<div class="block callout tip"><span class="ic">Tip</span><div>${b.html}</div></div>`;
      case "warn": return `<div class="block callout warn"><span class="ic">Careful</span><div>${b.html}</div></div>`;
      case "fun": return `<div class="block callout fun"><span class="ic">In real life</span><div>${b.html}</div></div>`;
      case "mistake": return `<div class="block callout warn"><span class="ic">Common mistake</span><div>${b.html}</div></div>`;
      case "steps": return `<div class="block">${b.title ? `<div class="steps-title">${b.title}</div>` : ""}<ol class="steps">${b.items.map(i => `<li>${i}</li>`).join("")}</ol></div>`;
      case "table": return `<div class="block tbl-wrap"><table class="tbl">${b.caption ? `<caption>${b.caption}</caption>` : ""}<thead><tr>${b.head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "quiz": return `<div class="block interact" data-quiz="${key}"><div class="kind">${esc(b.label || "Quick check")}</div><div class="q">${b.q}</div><div class="options">${b.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="letter">${"ABCDEF"[i]}</span><span>${o}</span></button>`).join("")}</div><div class="fb"></div></div>`;
      case "predict": return `<div class="block interact" data-predict="${key}"><div class="kind">Predict the output</div><div class="q">What will this print? Work it out in your head first, then type your answer.</div><pre class="code">${hl(b.code)}</pre><textarea class="predict-in" placeholder="Type what you think it prints…" spellcheck="false"></textarea><button class="btn btn-sm" data-act="predict">Check my prediction</button><div class="fb"></div></div>`;
      case "parsons": return `<div class="block interact" data-parsons="${key}"><div class="kind">${esc(b.label || "Put the code in order")}</div><div class="q">${b.q || "These lines are mixed up. Use the arrows to put them in the right order."}</div><ol class="parsons"></ol><button class="btn btn-sm" data-act="parsons">Check order</button><div class="fb"></div></div>`;
      default: return "";
    }
  }
  // Deterministic shuffle that never returns the original order.
  function shuffled(n, seedStr) {
    let seed = 0; for (const ch of seedStr) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = seeded(seed || 7);
    const idx = [...Array(n).keys()];
    for (let t = 0; t < 10; t++) {
      for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      if (idx.some((v, i) => v !== i)) break;
    }
    return idx;
  }

  // Saved answers are keyed by the question's content, not its position,
  // so adding new blocks to a lesson never mixes up her progress.
  function bkey(l, b) {
    const src = b.q || b.code || (b.lines || []).join("\n") || "";
    let h = 5381; for (let i = 0; i < src.length; i++) h = ((h * 33) ^ src.charCodeAt(i)) >>> 0;
    return `${l.id}:${b.t}:${h.toString(36)}`;
  }
  // Secret love letters: about a quarter of lessons hide an envelope.
  const hashStr = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; };
  const SECRET_LESSONS = (() => {
    const notes = C.secretNotes || [];
    const picked = LESSONS.filter(({ l }) => hashStr("env:" + l.id) % 4 === 0).slice(0, notes.length);
    const map = {}; picked.forEach(({ l }, i) => (map[l.id] = i)); return map;
  })();
  function envelopeHTML(l) {
    if (SECRET_LESSONS[l.id] === undefined) return "";
    const opened = S.found[l.id];
    return `<button class="envelope ${opened ? "opened" : ""}" data-env="${l.id}" title="${opened ? "A letter you already opened" : "Something's hidden here…"}" aria-label="Secret letter">💌<span>${opened ? "Read again" : "Psst… open me"}</span></button>`;
  }
  function openLetter(lid) {
    const note = (C.secretNotes || [])[SECRET_LESSONS[lid]];
    const fresh = !S.found[lid];
    if (fresh) { S.found[lid] = true; save(); }
    const n = Object.keys(S.found).length, total = Object.keys(SECRET_LESSONS).length;
    sound("love"); hearts(14);
    modal(`<div class="letter"><div class="letter-env">💌</div><div class="letter-paper"><div class="letter-to">Dear ${esc(herName())},</div><p>${esc(fmt(note))}</p><div class="letter-from">${esc(C.myName)} ♡</div></div></div><p class="muted small" style="margin:.9rem 0 0">Secret letter ${n} of ${total} found${fresh ? " · +10 XP" : ""}. More are hidden in other lessons…</p><button class="btn btn-primary" data-close style="margin-top:.9rem">Keep it in my heart</button>`,
      (back, close) => $$("[data-close]", back).forEach(b => b.addEventListener("click", close)));
    if (fresh) setTimeout(() => addXP(10), 400);
    $$(`[data-env="${lid}"]`).forEach(b => { b.classList.add("opened"); b.querySelector("span").textContent = "Read again"; });
  }
  function viewLesson([id]) {
    const idx = LESSONS.findIndex(x => x.l.id === id);
    if (idx < 0) { location.hash = "#/"; return; }
    const { l, m } = LESSONS[idx];
    const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    const mi = MODS.indexOf(m);
    app.innerHTML = `
      <div class="wrap"><div class="lesson-layout">
        <aside class="sidebar collapsed" id="sidebar">
          <div class="mod-label">Module ${mi + 1} of ${MODS.length}</div>
          <div class="mod-title" style="display:flex;justify-content:space-between;gap:.5rem;align-items:center">${esc(m.title)}<button class="btn btn-ghost btn-sm mobile-only" id="side-toggle" aria-label="Show lessons">☰</button></div>
          <ol>${m.lessons.map(x => `<li><a href="#/learn/${x.id}" class="${x === l ? "on" : ""}"><span class="tick ${lessonDone(x) ? "on" : lessonPartial(x) ? "half" : ""}">${lessonDone(x) ? "✓" : ""}</span>${esc(x.title)}</a></li>`).join("")}</ol>
          <div class="other-mods"><select id="mod-jump" class="select" aria-label="Jump to module">${MODS.map((x, i) => `<option value="${x.lessons[0].id}" ${x === m ? "selected" : ""}>${i + 1}. ${esc(x.title)}</option>`).join("")}</select></div>
        </aside>
        <article class="lesson">
          <div class="lesson-meta"><span>Lesson ${m.lessons.indexOf(l) + 1} of ${m.lessons.length}</span><span>·</span><span>about ${l.minutes || 10} min</span>${lessonDone(l) ? `<span class="ex-badge done">Completed ✓</span>` : ""}</div>
          <h1>${esc(l.title)}</h1>
          <p class="lesson-intro">${l.intro || ""}</p>
          ${(() => { const at = SECRET_LESSONS[l.id] === undefined ? -1 : 2 + hashStr("pos:" + l.id) % Math.max(1, l.body.length - 3); return l.body.map((b, i) => blockHTML(b, i) + (i === at ? envelopeHTML(l) : "")).join(""); })()}
          ${l.simpler ? `<details class="simpler"><summary>Still a bit confusing? Explain it another way</summary><div class="prose">${l.simpler}</div></details>` : ""}
          ${(l.exercises || []).length ? `<h2>Your turn</h2><p class="muted">Write the code, press <b>Run</b> to try it and <b>Check</b> when you think it's right. <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>Enter</kbd> runs your code.</p>` : ""}
          <div id="exercises"></div>
          <div class="recap"><h3>What you learned</h3><ul>${(l.recap || []).map(r => `<li>${r}</li>`).join("")}</ul></div>
          <div class="pager">
            ${prev ? `<a class="btn" href="#/learn/${prev.l.id}">← ${esc(prev.l.title)}</a>` : "<span></span>"}
            ${next ? `<a class="btn btn-primary" href="#/learn/${next.l.id}">${esc(next.l.title)} →</a>` : `<a class="btn btn-primary" href="#/">Back home</a>`}
          </div>
        </article>
      </div></div>`;

    $("#mod-jump").onchange = (e) => (location.hash = "#/learn/" + e.target.value);
    $$("[data-env]").forEach(b => b.addEventListener("click", () => openLetter(b.dataset.env)));
    // reading progress bar
    const prog = $("#read-progress");
    const onScroll = () => { const art = $(".lesson"); if (!art || !prog) return; const r = art.getBoundingClientRect(); const total = r.height - innerHeight + 120; prog.style.width = Math.max(0, Math.min(100, (-r.top + 80) / Math.max(total, 1) * 100)) + "%"; };
    window.onscroll = onScroll; onScroll(); if (prog) prog.hidden = false;
    // gentle reveal as blocks scroll into view
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => ents.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
      $$(".lesson > .block, .lesson > .simpler, .lesson > .recap, #exercises > .ex").forEach((el, i) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal"); io.observe(el); } });
    }
    const st = $("#side-toggle"); if (st) st.onclick = () => $("#sidebar").classList.toggle("collapsed");

    // Examples
    $$("[data-example]").forEach(el => {
      const b = l.body[+el.dataset.example];
      const out = $(".example-out", el);
      el.addEventListener("click", async (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act === "try") { S.playground = b.code; save(); location.hash = "#/playground"; }
        if (act === "typeit") { typeIt(el, b.code, bkey(l, b)); return; }
        if (act !== "run-example") return;
        out.hidden = false;
        out.innerHTML = `<div class="out-label">Output</div><pre class="out empty">Running…</pre>`;
        const r = await window.PyRunner.run(b.code, { inputs: b.inputs || [] });
        out.innerHTML = outputHTML(r);
      });
    });

    // Quizzes
    $$("[data-quiz]").forEach(el => {
      const b = l.body[+el.dataset.quiz];
      const k = bkey(l, b);
      const show = (i, fresh) => {
        $$(".opt", el).forEach((o, j) => { o.disabled = true; if (j === b.answer) o.classList.add("right"); else if (j === i) o.classList.add("wrong"); });
        const ok = i === b.answer;
        $(".fb", el).innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Correct!" : "Not quite."}</b> ${b.explain}</div>`;
        if (fresh) {
          S.quiz[k] = i;
          if (ok) { addXP(5); hit(); toast(pick(C.quizRight), 5); } else { miss(); save(); }
        }
        if (!ok) $(".fb", el).insertAdjacentHTML("beforeend", `<button class="btn btn-ghost btn-sm" data-retry style="margin-top:.4rem">Try again</button>`);
      };
      if (S.quiz[k] !== undefined) show(S.quiz[k], false);
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-retry]")) { $$(".opt", el).forEach(o => { o.disabled = false; o.classList.remove("right", "wrong"); }); $(".fb", el).innerHTML = ""; delete S.quiz[k]; save(); return; }
        const o = e.target.closest(".opt"); if (!o || o.disabled) return;
        show(+o.dataset.i, true);
      });
    });

    // Predictions
    const norm = s => String(s).replace(/\r/g, "").split("\n").map(x => x.trimEnd()).join("\n").trim();
    $$("[data-predict]").forEach(el => {
      const b = l.body[+el.dataset.predict];
      const k = bkey(l, b);
      const ta = $("textarea", el);
      const show = (guess, fresh) => {
        const ok = norm(guess) === norm(b.answer);
        $(".fb", el).innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Spot on!" : "Not quite. Here's what Python prints:"}</b>${ok ? "" : `<pre class="out" style="margin:.4rem 0">${esc(b.answer)}</pre>`}<div style="margin-top:.3rem">${b.explain}</div></div>`;
        if (fresh) { S.predict[k] = { guess, ok }; if (ok) { addXP(10); hit(); toast(pick(C.predictRight), 10); } else { miss(); save(); } }
      };
      if (S.predict[k]) { ta.value = S.predict[k].guess; show(S.predict[k].guess, false); }
      $("[data-act=predict]", el).onclick = () => { if (!ta.value.trim()) { ta.focus(); return; } show(ta.value, !S.predict[k] || !S.predict[k].ok); };
    });

    // Parsons (order the lines)
    $$("[data-parsons]").forEach(el => {
      const b = l.body[+el.dataset.parsons];
      const k = bkey(l, b);
      let order = (S.predict[k] && S.predict[k].order) || shuffled(b.lines.length, k);
      const list = $(".parsons", el);
      const draw = () => {
        list.innerHTML = order.map((li, pos) => `<li><pre class="pl">${hl(b.lines[li]) || " "}</pre><span class="pbtns"><button class="btn btn-ghost btn-sm" data-mv="-1" data-pos="${pos}" ${pos === 0 ? "disabled" : ""} aria-label="Move up">↑</button><button class="btn btn-ghost btn-sm" data-mv="1" data-pos="${pos}" ${pos === order.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button></span></li>`).join("");
      };
      draw();
      const show = (fresh) => {
        const ok = order.every((v, i) => b.lines[v] === b.lines[i]);
        $(".fb", el).innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Perfect order!" : "Not quite. Think about what has to exist before each line can run."}</b>${ok ? `<div style="margin-top:.3rem">${b.explain || ""}</div>` : ""}</div>`;
        if (ok) list.classList.add("solved");
        if (fresh) { const first = !S.predict[k] || !S.predict[k].ok; S.predict[k] = { order, ok }; if (ok && first) { addXP(10); hit(); toast(pick(C.orderRight || C.predictRight), 10); } else { if (!ok) miss(); save(); } }
      };
      if (S.predict[k] && S.predict[k].ok) show(false);
      el.addEventListener("click", (e) => {
        const mv = e.target.closest("[data-mv]");
        if (mv) { const p = +mv.dataset.pos, q = p + +mv.dataset.mv; [order[p], order[q]] = [order[q], order[p]]; list.classList.remove("solved"); $(".fb", el).innerHTML = ""; draw(); return; }
        if (e.target.closest("[data-act=parsons]")) show(true);
      });
    });

    // Exercises
    const host = $("#exercises");
    (l.exercises || []).forEach((ex, i) => host.appendChild(exerciseCard(ex, i, l, m)));
  }

  function typeIt(el, target, key) {
    const box = $(".typeit", el);
    if (!box.hidden) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<div class="typeit-head"><b>Type it yourself.</b> <span class="muted small">Copy the code above by typing it (no pasting!). Typing real code is how your fingers learn it.</span></div><div class="typeit-ed"></div><div class="typeit-status muted small">Start typing…</div>`;
    const norm = (x) => x.replace(/\r/g, "").split("\n").map(r => r.trimEnd()).join("\n").replace(/\n+$/, "");
    const want = norm(target);
    const status = $(".typeit-status", box);
    const ed = window.Editor.create($(".typeit-ed", box), {
      value: "", autoPair: false, minLines: Math.min(target.split("\n").length, 8),
      onChange: (v) => {
        const got = norm(v);
        if (got === want) {
          status.innerHTML = `<b style="color:var(--ok)">Perfect, every character matches!</b>`;
          if (!S.typed[key]) { S.typed[key] = true; addXP(3); hit(); toast(pick(C.typedRight || C.orderRight), 3); }
          return;
        }
        let i = 0; while (i < got.length && got[i] === want[i]) i++;
        if (i === got.length) { status.innerHTML = `<span style="color:var(--ok)">✓ Matches so far</span> (${got.length} of ${want.length} characters)`; return; }
        const before = got.slice(0, i); const line = before.split("\n").length; const col = i - before.lastIndexOf("\n");
        const show = (c) => c === undefined ? "nothing (it should end here)" : c === "\n" ? "a new line" : c === " " ? "a space" : `<code>${esc(c)}</code>`;
        status.innerHTML = `<span style="color:var(--err)">Line ${line}, character ${col}:</span> should be ${show(want[i])}, but you typed ${show(got[i])}.`;
      },
    });
    ed.focus();
  }

  function outputHTML(r, { hideEmpty } = {}) {
    let h = "";
    if (r.output || !r.error) h += `<div><div class="out-label">Output</div><pre class="out ${r.output ? "" : "empty"}">${r.output ? esc(r.output) : "(nothing was printed)"}</pre></div>`;
    if (r.error) h += `<div class="err-box">${window.ErrorHelp.explain(r.error)}</div>`;
    return h;
  }

  const SNIPS = [
    ["print()", "print(|)", "Show something on screen"],
    ["x = …", "name = |", "Make a variable (rename 'name')"],
    ["if", "if |:\n    ", "Do something only when a condition is true"],
    ["elif", "elif |:\n    ", "Another condition to check"],
    ["else", "else:\n    |", "What to do otherwise"],
    ["for … in", "for item in |:\n    ", "Repeat for each item in a list or string"],
    ["for … range", "for i in range(|):\n    ", "Repeat a number of times"],
    ["while", "while |:\n    ", "Repeat while a condition is true"],
    ["def", "def name(|):\n    ", "Make a function (rename 'name')"],
    ["return", "return |", "Give a value back from a function"],
    ["[ ]", "[|]", "A list"],
    ["{ }", "{|}", "A dictionary or set"],
    ['f"…"', 'f"|"', "Text with {variables} inside"],
    ["len()", "len(|)", "How many items / characters"],
    [".append()", ".append(|)", "Add to the end of a list"],
    ["input()", 'input("|")', "Ask the user to type something"],
  ];
  function snippetBar(editor) {
    const bar = document.createElement("div");
    bar.className = "snips";
    bar.innerHTML = `<span class="snips-label">Insert:</span>` + SNIPS.map(([label, , tip], i) => `<button class="snip" data-snip="${i}" title="${esc(tip)}">${esc(label)}</button>`).join("");
    bar.addEventListener("click", (e) => { const b = e.target.closest("[data-snip]"); if (b) editor.insert(SNIPS[+b.dataset.snip][1]); });
    return bar;
  }

  // "Build it with me" coach panel
  function coachPanel(ex, onUse) {
    const steps = window.Coach.steps(ex.solution, ex.starter);
    const panel = document.createElement("div");
    panel.className = "coach"; panel.hidden = true;
    let cur = steps.findIndex(x => !x.inStarter); if (cur < 0) cur = 0;
    const shown = new Set();
    const draw = () => {
      panel.innerHTML = `
        <div class="coach-head"><div><b>Build it with me</b><span class="muted small"> · step ${cur + 1} of ${steps.length}</span></div><button class="btn btn-ghost btn-sm" data-c="close" aria-label="Close coach">✕</button></div>
        <p class="muted small" style="margin:.2rem 0 .7rem">Here's the plan in plain English. Type each step into the editor yourself, one line at a time. Press <b>Run</b> whenever you like to see what you have so far.</p>
        <ol class="coach-plan">${steps.map((st, i) => `
          <li class="${i === cur ? "cur" : i < cur ? "past" : ""} ${st.inStarter ? "given" : ""}" data-c="go" data-i="${i}">
            <div class="cs-text">${st.html}${st.inStarter ? ` <span class="ex-badge">already in your code</span>` : ""}</div>
            ${i === cur ? `${st.where ? `<div class="cs-where">${st.where}</div>` : ""}
              ${shown.has(i) ? `<pre class="code cs-code">${hl(st.code)}</pre>` : `<button class="btn btn-sm" data-c="show">Show me the code for this step</button>`}` : ""}
          </li>`).join("")}</ol>
        <div class="coach-nav"><button class="btn btn-sm" data-c="prev" ${cur === 0 ? "disabled" : ""}>← Previous step</button>${cur < steps.length - 1 ? `<button class="btn btn-sm btn-primary" data-c="next">I typed it, next step →</button>` : `<span class="small" style="color:var(--ok);font-weight:600">That's the whole plan! Now press <b>Check my answer</b>.</span>`}</div>`;
    };
    panel.addEventListener("click", (e) => {
      const t = e.target.closest("[data-c]"); if (!t) return;
      const c = t.dataset.c;
      if (c === "close") { panel.hidden = true; return; }
      if (c === "show") { shown.add(cur); onUse("peek"); }
      else if (c === "next") cur = Math.min(steps.length - 1, cur + 1);
      else if (c === "prev") cur = Math.max(0, cur - 1);
      else if (c === "go") { if (+t.dataset.i === cur) return; cur = +t.dataset.i; }
      draw();
    });
    draw();
    return { el: panel, open() { panel.hidden = false; onUse("open"); panel.scrollIntoView({ behavior: "smooth", block: "nearest" }); } };
  }

  function exKind(ex) {
    if (/^Fix the bug/i.test(ex.title)) return { cls: "bug", label: "Fix the bug" };
    if (/^Make it fast/i.test(ex.title)) return { cls: "fast", label: "Make it fast" };
    return null;
  }
  function exerciseCard(ex, i, l, m) {
    const card = document.createElement("section");
    card.className = "card ex"; card.id = "ex-" + ex.id;
    const total = l.exercises.length;
    const hasInputs = (ex.inputs && ex.inputs.length) || /\binput\s*\(/.test(ex.starter + ex.solution);
    card.innerHTML = `
      <div class="ex-head"><div><div class="ex-tag">Exercise ${i + 1} of ${total}${exKind(ex) ? ` <span class="kind-tag k-${exKind(ex).cls}">${exKind(ex).label}</span>` : ""}</div><h3>${esc(ex.title.replace(/^(Fix the bug|Make it fast)\s*:\s*/i, ""))}</h3></div><span class="ex-badge ${S.done[ex.id] ? "done" : ""}">${S.done[ex.id] ? "Solved ✓" : "To do"}</span></div>
      <div class="ex-prompt prose">${ex.prompt}</div>
      <div class="hints"></div>
      <div class="ex-work">
        <div class="ed-host"></div>
        <div class="inputs-box" ${hasInputs ? "" : "hidden"}><label>Inputs for Run, one per line ${ex.inputs ? "(Check uses its own test inputs)" : ""}</label><textarea spellcheck="false">${esc((ex.inputs || []).join("\n"))}</textarea></div>
        <div class="ex-tools">
          <button class="btn btn-sm" data-act="run">▶ Run</button>
          <button class="btn btn-sm btn-ok" data-act="check">Check my answer</button>
          <span class="spacer"></span>
          <button class="btn btn-sm btn-coach" data-act="coach" title="Break it into small steps in plain English">🧭 Build it with me</button>
          <button class="btn btn-ghost btn-sm" data-act="hint"></button>
          <button class="btn btn-ghost btn-sm" data-act="solution"></button>
          <button class="btn btn-ghost btn-sm" data-act="reset" title="Start over with the original code">Reset</button>
        </div>
      </div>
      <div class="ex-result" aria-live="polite"></div>
      <div class="sol-host"></div>`;

    const editor = window.Editor.create($(".ed-host", card), {
      value: S.code[ex.id] ?? ex.starter ?? "",
      onRun: () => run(),
      onChange: (v) => { S.code[ex.id] = v; save(); inBox.hidden = !(hasInputs || /\binput\s*\(/.test(v)); },
    });
    const inBox = $(".inputs-box", card);
    $(".ed-host", card).after(snippetBar(editor));
    const coach = coachPanel(ex, () => { S.coach[ex.id] = true; save(); });
    $(".ex-work", card).before(coach.el);
    const res = $(".ex-result", card);
    const hintsEl = $(".hints", card);
    const hintBtn = $("[data-act=hint]", card);
    const solBtn = $("[data-act=solution]", card);
    const badge = $(".ex-badge", card);

    function refreshTools() {
      const used = S.hints[ex.id] || 0, n = (ex.hints || []).length;
      hintBtn.textContent = used >= n ? "No more hints" : `Hint (${n - used} left)`;
      hintBtn.disabled = used >= n;
      const unlocked = S.done[ex.id] || (S.attempts[ex.id] || 0) >= 3 || used >= n;
      solBtn.textContent = unlocked ? "Show solution" : `Solution unlocks after ${3 - (S.attempts[ex.id] || 0)} more ${3 - (S.attempts[ex.id] || 0) === 1 ? "try" : "tries"}`;
      solBtn.disabled = !unlocked;
      hintsEl.innerHTML = (ex.hints || []).slice(0, used).map((h, j) => `<div class="hint"><b>Hint ${j + 1}:</b> ${h}</div>`).join("");
    }
    refreshTools();

    const inputs = () => inBox.hidden ? [] : $("textarea", inBox).value.split("\n").filter((x, j, a) => j < a.length - 1 || x !== "");
    async function run() {
      res.innerHTML = `<pre class="out empty">Running…</pre>`;
      const r = await window.PyRunner.run(editor.value, { inputs: inputs() });
      res.innerHTML = outputHTML(r);
      if (r.error) res.insertAdjacentHTML("afterbegin", `<div class="muted small">${esc(fmt(pick(C.encourage)))}</div>`);
    }
    async function check() {
      res.innerHTML = `<pre class="out empty">Checking…</pre>`;
      const r = await window.PyRunner.run(editor.value, { tests: ex.tests, inputs: ex.inputs || [] });
      if (r.error?.type === "Timeout" && exKind(ex)?.cls === "fast") {
        res.innerHTML = `<div class="verdict fail"><b>Too slow (over 10 seconds).</b><span class="encourage">Your idea may be correct, but it's doing far too much work for big inputs. Look for repeated work you can remove: a set or dictionary for lookups, sorting first, or two pointers. The lesson's template shows the fast pattern.</span></div>`;
        S.attempts[ex.id] = (S.attempts[ex.id] || 0) + 1; save(); miss(); refreshTools(); return;
      }
      if (["Timeout", "LoadError", "Busy", "InternalError"].includes(r.error?.type)) { res.innerHTML = outputHTML(r); return; }
      S.attempts[ex.id] = (S.attempts[ex.id] || 0) + 1;
      const passed = !r.error && r.test && r.test.passed;
      let h = "";
      if (passed) {
        const wasDone = S.done[ex.id];
        const first = S.attempts[ex.id] === 1 && !(S.hints[ex.id] > 0) && !S.coach[ex.id];
        const praise = pick(first ? C.firstTry : C.afterStruggle);
        h += `<div class="verdict pass"><b>${first ? "Correct on the first try!" : "Correct!"}</b> ${wasDone ? "Still works perfectly." : esc(fmt(praise))}</div>`;
        if (!wasDone) {
          S.done[ex.id] = true;
          if (first) S.firstTry[ex.id] = true;
          const xp = S.sawSolution[ex.id] ? 5 : first ? 30 : 20;
          addXP(xp);
          const pool = first ? C.firstTry : C.afterStruggle;
          let second = pick(pool); for (let t = 0; t < 5 && second === praise; t++) second = pick(pool);
          toast(second, xp); // a second, different compliment pops up in the corner
          hit();
          if (first) confetti();
          confettiIfBig(l, m);
          refreshSidebar(l);
        }
        badge.textContent = "Solved ✓"; badge.classList.add("done");
      } else {
        const msg = r.error ? "" : (r.test && r.test.message) || "Not quite yet.";
        miss();
        h += `<div class="verdict fail"><b>Not yet.</b>${msg ? `<pre>${esc(msg)}</pre>` : ""}<span class="encourage">${esc(fmt(pick(C.encourage)))}</span></div>`;
        save();
      }
      res.innerHTML = h + outputHTML(r);
      if (C.helpLink && !passed && S.attempts[ex.id] >= 3) {
        const text = `Hey ${C.myName}, I'm stuck on "${ex.title}" (${l.title}). My code:\n\n${editor.value}`;
        res.insertAdjacentHTML("beforeend", `<div class="help-line">Still stuck? <a href="${C.helpLink}${encodeURIComponent(text)}" target="_blank" rel="noopener">Send your code to ${esc(C.myName)}</a></div>`);
      }
      refreshTools();
    }

    card.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "run") run();
      else if (act === "check") check();
      else if (act === "coach") { if (coach.el.hidden) { coach.open(); if (C.helpTaken) toast(pick(C.helpTaken)); } else coach.el.hidden = true; }
      else if (act === "hint") { if (!S.hints[ex.id] && C.helpTaken && Math.random() < 0.5) toast(pick(C.helpTaken)); S.hints[ex.id] = (S.hints[ex.id] || 0) + 1; save(); refreshTools(); }
      else if (act === "reset") { if (confirm("Reset this exercise to the original starter code?")) { editor.value = ex.starter || ""; S.code[ex.id] = editor.value; save(); res.innerHTML = ""; } }
      else if (act === "solution") {
        const host = $(".sol-host", card);
        if (host.innerHTML) { host.innerHTML = ""; return; }
        if (!S.done[ex.id]) { S.sawSolution[ex.id] = true; save(); }
        host.innerHTML = `<div class="solution"><h4>One way to solve it</h4><pre class="code">${hl(ex.solution)}</pre><div class="prose">${ex.explain || ""}</div><button class="btn btn-sm" data-act="copy-sol">Put this in my editor</button></div>`;
      } else if (act === "copy-sol") { editor.value = ex.solution; S.code[ex.id] = ex.solution; save(); editor.focus(); }
    });
    return card;
  }

  function refreshSidebar(cur) {
    $$("#sidebar li a").forEach(a => {
      const les = LESSONS.find(x => "#/learn/" + x.l.id === a.getAttribute("href"));
      const t = a.querySelector(".tick"); if (!les || !t) return;
      t.className = "tick " + (lessonDone(les.l) ? "on" : lessonPartial(les.l) ? "half" : "");
      t.textContent = lessonDone(les.l) ? "✓" : "";
    });
  }
  function checkCertificates() {
    TRACKS.forEach((tr, i) => {
      const mods = MODS.filter(m => tr.ids.includes(m.id));
      if (mods.length && mods.every(modDone) && !(S.certs || {})[i]) {
        S.certs = S.certs || {}; S.certs[i] = today(); save();
        setTimeout(() => {
          confetti(); sound("level");
          modal(`<div class="heart">🎓</div><h2>You earned a certificate!</h2><p class="muted">${esc(tr.part)}: ${esc(tr.title)}, complete. I'm beyond proud of you.</p><a class="btn btn-primary" href="#/certificate/${i}" data-close>See my certificate</a>`,
            (back, close) => $$("[data-close]", back).forEach(b => b.addEventListener("click", close)));
        }, 3500);
      }
    });
  }
  function viewCertificate([i]) {
    const tr = TRACKS[+i], date = (S.certs || {})[+i];
    if (!tr || !date) { app.innerHTML = `<div class="wrap narrow"><h1>Certificate</h1><p class="lesson-intro">Finish every module in a part to earn its certificate. You're getting there!</p><a class="btn btn-primary" href="#/">Back to my path</a></div>`; return; }
    const mods = MODS.filter(m => tr.ids.includes(m.id));
    const ex = mods.flatMap(m => m.lessons.flatMap(l => l.exercises)).length;
    app.innerHTML = `<div class="wrap"><div class="cert">
      <div class="cert-in">
        <div class="cert-top">Certificate of Achievement</div>
        <div class="cert-small">This certifies that</div>
        <div class="cert-name">${esc(herName())}</div>
        <div class="cert-small">has completed</div>
        <div class="cert-title">${esc(tr.part)} · ${esc(tr.title)}</div>
        <div class="cert-small">${mods.length} modules · ${ex} coding exercises · with brains, persistence and a lot of style</div>
        <div class="cert-foot"><div><div class="cert-sig">${esc(C.myName)}</div><div class="cert-line">Proudest boyfriend</div></div><div class="cert-seal">♥</div><div><div class="cert-sig">${new Date(date).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}</div><div class="cert-line">Date</div></div></div>
      </div></div>
      <div class="cert-actions"><button class="btn btn-primary" onclick="window.print()">Print or save as PDF</button><a class="btn" href="#/notes">Back</a></div></div>`;
  }
  function confettiIfBig(l, m) {
    if (lessonDone(l) && !S.lessons[l.id]) {
      S.lessons[l.id] = true; save();
      const bigModal = modDone(m) && !S.modules[m.id];
      if (bigModal || !(C.scratch || []).length) setTimeout(() => { confetti(); toast(pick(C.lessonDone)); }, 600);
      else setTimeout(() => { confetti(); scratchCard(); }, 1100);
    }
    if (modDone(m)) checkCertificates();
    if (modDone(m) && !S.modules[m.id]) {
      S.modules[m.id] = true; save();
      const note = (C.moduleNotes || {})[m.id] || C.defaultModuleNote;
      setTimeout(() => {
        confetti();
        modal(`<div class="heart">♥</div><h2>Module complete!</h2><p class="muted">You finished <b>${esc(m.title)}</b>. ${esc(C.myName)} left you a note:</p><div class="note">${esc(fmt(note))}<span class="sig">${esc(C.myName)} ♡</span></div><div style="margin-top:1.2rem;display:flex;gap:.6rem;justify-content:center"><a class="btn" href="#/notes" data-close>All notes</a><button class="btn btn-primary" data-close>Keep going</button></div>`,
          (back, close) => $$("[data-close]", back).forEach(b => b.addEventListener("click", close)));
      }, 1400);
    }
  }

  // ── Scratch card (lesson complete) ────────────────────
  function scratchCard() {
    const bonus = pick([5, 10, 10, 15, 15, 20, 25]);
    const line = fmt(pick(C.scratch));
    let revealed = false;
    modal(`<div class="heart">🎉</div><h2>Lesson complete!</h2><p class="muted" style="margin:.2rem 0 .9rem">${esc(fmt(pick(C.lessonDone.filter(x => !/^lesson complete/i.test(x)).concat(["Look at you go, {pet}."]))))}</p>
      <div class="scratch"><div class="scratch-under"><div class="scratch-xp">+${bonus} XP</div><div class="scratch-msg">${esc(line)}</div><div class="scratch-sig">${esc(C.myName)} ♡</div></div><canvas class="scratch-cv" aria-label="Scratch card. Scratch it, or press Reveal."></canvas></div>
      <div class="scratch-actions"><button class="btn btn-ghost btn-sm" data-reveal>Just reveal it</button><button class="btn btn-primary" data-close hidden>Keep going ♡</button></div>`, (back, close) => {
      const cv = $(".scratch-cv", back), box = $(".scratch", back);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = box.clientWidth, H = box.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      const g = cv.getContext("2d", { willReadFrequently: true }); g.scale(dpr, dpr);
      const grad = g.createLinearGradient(0, 0, W, H); grad.addColorStop(0, "#9fb8de"); grad.addColorStop(.5, "#dbe6f7"); grad.addColorStop(1, "#8eaad6");
      g.fillStyle = grad; g.fillRect(0, 0, W, H);
      g.fillStyle = "rgba(255,255,255,.55)"; g.font = "18px Georgia";
      for (let y = 18; y < H; y += 30) for (let x = (y / 30 % 2) * 22 + 10; x < W; x += 44) g.fillText("♥", x, y);
      g.fillStyle = "#1a4a9c"; g.font = "600 20px Fraunces, Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("Scratch me ♡", W / 2, H / 2);
      g.globalCompositeOperation = "destination-out";
      const reveal = () => {
        if (revealed) return; revealed = true;
        cv.classList.add("gone"); $("[data-reveal]", back).hidden = true; $("[data-close]", back).hidden = false;
        addXP(bonus); sound("lucky"); buzz([20, 40, 20]); hearts(14, box);
      };
      let down = false, last = null, moves = 0;
      const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const scratch = (e) => {
        const [x, y] = pt(e);
        g.lineWidth = 38; g.lineCap = "round";
        g.beginPath(); g.moveTo(...(last || [x, y])); g.lineTo(x, y); g.stroke();
        g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill();
        last = [x, y];
        if (++moves % 8 === 0) {
          const d = g.getImageData(0, 0, cv.width, cv.height).data; let clear = 0, n = 0;
          for (let i = 3; i < d.length; i += 4 * 37) { n++; if (d[i] === 0) clear++; }
          if (clear / n > .5) reveal();
        }
      };
      cv.addEventListener("pointerdown", (e) => { down = true; last = null; cv.setPointerCapture(e.pointerId); scratch(e); if (moves === 1) sound("tap"); });
      cv.addEventListener("pointermove", (e) => { if (down) scratch(e); });
      const up = () => { down = false; last = null; };
      cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
      $("[data-reveal]", back).addEventListener("click", reveal);
      $("[data-close]", back).addEventListener("click", close);
      back.onBackdrop = () => { if (!revealed) reveal(); else close(); };
    });
  }

  // ── Badges ────────────────────────────────────────────
  const nTrue = (o) => Object.values(o || {}).filter(Boolean).length;
  const lessonsDoneN = () => LESSONS.filter(({ l }) => lessonDone(l)).length;
  const BADGES = [
    { id: "first", icon: "🌱", title: "First line", hint: "Solve your first exercise", desc: "Your very first solved exercise. The start of something beautiful.", test: () => nTrue(S.done) >= 1 },
    { id: "ft5", icon: "🎯", title: "Sharp shooter", hint: "5 exercises right first try", desc: "Five first-try solves. Show-off. (I love it.)", test: () => nTrue(S.firstTry) >= 5 },
    { id: "ft25", icon: "🏹", title: "Deadeye", hint: "25 exercises right first try", desc: "Twenty-five first tries. Who taught you to be this good? Oh wait.", test: () => nTrue(S.firstTry) >= 25 },
    { id: "l10", icon: "📚", title: "Bookworm", hint: "Finish 10 lessons", desc: "Ten lessons done. Cute and educated, dangerous combo.", test: () => lessonsDoneN() >= 10 },
    { id: "l50", icon: "🧠", title: "Big brain", hint: "Finish 50 lessons", desc: "Fifty lessons. That brain is officially my type.", test: () => lessonsDoneN() >= 50 },
    { id: "m1", icon: "🏅", title: "Module one down", hint: "Finish a whole module", desc: "A whole module! The first of many, gorgeous.", test: () => MODS.some(modDone) },
    { id: "part1", icon: "🎓", title: "Graduate", hint: "Finish Part 1", desc: "Python foundations complete. I'm framing this certificate.", test: () => !!(S.certs || {})[0] },
    { id: "s3", icon: "🔥", title: "On fire", hint: "Code 3 days in a row", desc: "Three days straight. Consistency looks so good on you.", test: () => streak() >= 3 },
    { id: "s7", icon: "💫", title: "One whole week", hint: "Code 7 days in a row", desc: "A full week! You're building a real habit, and a bigger crush from me.", test: () => streak() >= 7 },
    { id: "s30", icon: "👑", title: "Queen of consistency", hint: "Code 30 days in a row", desc: "Thirty days. Bow down, everyone. Especially me.", test: () => streak() >= 30 },
    { id: "owl", icon: "🦉", title: "Night owl", hint: "Code after 11 pm", desc: "Late-night coder. Adorable. Now please sleep.", test: () => !!(S.flags || {}).owl },
    { id: "bird", icon: "🐦", title: "Early bird", hint: "Code before 8 am", desc: "Coding before breakfast? Who even are you? (Mine.)", test: () => !!(S.flags || {}).bird },
    { id: "weekend", icon: "🛋️", title: "Weekend warrior", hint: "Code on a weekend", desc: "Coding on a weekend. Dedicated AND cute.", test: () => !!(S.flags || {}).weekend },
    { id: "comeback", icon: "🌷", title: "Welcome back", hint: "Come back after a few days away", desc: "You came back. That's what matters most. I missed you here.", test: () => !!(S.flags || {}).comeback },
    { id: "kiss1", icon: "💋", title: "First kiss", hint: "Fill the love meter once", desc: "Love meter full. You've earned a kiss. Come collect.", test: () => (S.kisses || 0) >= 1 },
    { id: "kiss10", icon: "😘", title: "Kiss collector", hint: "Fill the love meter 10 times", desc: "Ten kisses owed. I'll pay in full.", test: () => (S.kisses || 0) >= 10 },
    { id: "combo10", icon: "⚡", title: "Unstoppable", hint: "Get 10 right in a row", desc: "Ten in a row! Nobody can stop you. I wouldn't dare.", test: () => !!(S.flags || {}).combo10 },
    { id: "gym10", icon: "🧩", title: "Puzzle queen", hint: "Solve 10 Brain Gym puzzles", desc: "Ten puzzles solved. Your logic is so attractive.", test: () => GYM.filter(p => S.gym[p.id] === true).length >= 10 },
    { id: "lovepz", icon: "💌", title: "Love decoder", hint: "Solve 8 love puzzles", desc: "You decoded my messages. All of them are true.", test: () => GYM.filter(p => p.kind === "love" && S.gym[p.id] === true).length >= 8 },
    { id: "letters10", icon: "📮", title: "Treasure hunter", hint: "Find 10 secret letters", desc: "Ten secret letters found. You're good at finding my heart.", test: () => Object.keys(S.found || {}).length >= 10 },
    { id: "drills25", icon: "⌨️", title: "Fast fingers", hint: "Finish 25 drills", desc: "Twenty-five drills. Those fingers are getting dangerous.", test: () => DRILLS.filter(d => S.drills[d.id]).length >= 25 },
    { id: "help", icon: "🤝", title: "Brave enough to ask", hint: "Use the coach on an exercise", desc: "You asked for help. That's what real coders do.", test: () => nTrue(S.coach) >= 1 },
    { id: "xp1000", icon: "💎", title: "Four digits", hint: "Reach 1000 XP", desc: "1000 XP. Precious, just like you.", test: () => S.xp >= 1000 },
  ];
  function checkBadges(silent) {
    S.badges = S.badges || {};
    const fresh = BADGES.filter(b => !S.badges[b.id] && (() => { try { return b.test(); } catch { return false; } })());
    if (!fresh.length) return;
    fresh.forEach(b => (S.badges[b.id] = today())); save();
    if (silent === true) {
      toast(`You've already earned ${fresh.length} badge${fresh.length > 1 ? "s" : ""}! Go see them in Notes, {pet}. 🏅`);
      return;
    }
    const b = fresh[0];
    sound("lucky"); hearts(10, $("#xp-pill"));
    toast(`${b.icon} New badge: ${b.title}! ${b.desc}${fresh.length > 1 ? ` (+${fresh.length - 1} more in Notes)` : ""}`);
  }
  function badgesHTML() {
    const got = S.badges || {};
    return `<h2>Badges <span class="muted small" style="font-family:var(--sans);font-weight:500">${BADGES.filter(b => got[b.id]).length}/${BADGES.length} earned</span></h2>
      <div class="badges">${BADGES.map(b => got[b.id]
        ? `<div class="badge on" title="${esc(b.desc)}"><div class="badge-ic">${b.icon}</div><div class="badge-t">${esc(b.title)}</div><div class="badge-d">${esc(fmt(b.desc))}</div></div>`
        : `<div class="badge"><div class="badge-ic">🔒</div><div class="badge-t">${esc(b.title)}</div><div class="badge-d">${esc(b.hint)}</div></div>`).join("")}</div>`;
  }
  function reasonsHTML() {
    const R = C.reasons || []; if (!R.length) return "";
    const n = Math.min(S.days.length, R.length);
    return `<h2>Reasons I adore you <span class="muted small" style="font-family:var(--sans);font-weight:500">${n}/${R.length} unlocked</span></h2>
      <p class="muted">A new one unlocks every day you practise.</p>
      <ol class="reasons">${R.slice(0, n).map((r, i) => `<li><span class="rn">#${i + 1}</span>${esc(fmt(r))}</li>`).join("")}${n < R.length ? `<li class="locked"><span class="rn">#${n + 1}</span>Come back tomorrow and practise to unlock this one…</li>` : ""}</ol>`;
  }

  // ── Brain Gym ─────────────────────────────────────────
  const GYM = window.GYM || [];
  function seeded(seed) { let s = seed; return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296; }
  function todaysPuzzles() {
    if (!GYM.length) return [];
    const t = today().replaceAll("-", "");
    const rnd = seeded(+t);
    const byLvl = [1, 2, 3].map(v => GYM.filter(p => p.level === v));
    return byLvl.map(list => list.length ? list[Math.floor(rnd() * list.length)] : null).filter(Boolean);
  }
  let gymFilter = "all";
  function puzzleHTML(p) {
    return `<div class="card interact puzzle" data-pz="${p.id}">
      <div class="meta"><span class="lvl">${[1, 2, 3].map(v => `<i class="${v <= p.level ? "on" : ""}"></i>`).join("")}</span><span>${esc(p.kind)}</span>${S.gym[p.id] === true ? `<span class="ex-badge done">Solved ✓</span>` : ""}</div>
      <div class="q">${p.q}</div>
      ${p.code ? `<pre class="code">${hl(p.code)}</pre>` : ""}
      ${p.options ? `<div class="options">${p.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="letter">${"ABCDEF"[i]}</span><span>${o}</span></button>`).join("")}</div>`
        : `<textarea class="predict-in" placeholder="Type exactly what it prints…" spellcheck="false"></textarea><button class="btn btn-sm" data-act="pz-check">Check</button>`}
      <div class="fb"></div></div>`;
  }
  function bindPuzzles(root) {
    const norm = s => String(s).split("\n").map(x => x.trimEnd()).join("\n").trim();
    $$("[data-pz]", root).forEach(el => {
      const p = GYM.find(x => x.id === el.dataset.pz);
      const finish = (ok, fresh) => {
        $(".fb", el).innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Yes!" : "Not quite."}</b>${!ok && p.output !== undefined ? ` It prints:<pre class="out" style="margin:.4rem 0">${esc(p.output)}</pre>` : ""} <div style="margin-top:.3rem">${p.explain}</div></div>`;
        if (fresh && S.gym[p.id] === undefined) { S.gym[p.id] = ok; if (ok) { addXP(10 * p.level); hit(); toast(pick(C.puzzleRight), 10 * p.level); } else { miss(); save(); } }
      };
      el.addEventListener("click", (e) => {
        const o = e.target.closest(".opt");
        if (o && !o.disabled) {
          const i = +o.dataset.i;
          $$(".opt", el).forEach((x, j) => { x.disabled = true; if (j === p.answer) x.classList.add("right"); else if (j === i) x.classList.add("wrong"); });
          finish(i === p.answer, true);
        }
        if (e.target.closest("[data-act=pz-check]")) {
          const v = $("textarea", el).value; if (!v.trim()) return;
          finish(norm(v) === norm(p.output), true);
        }
      });
    });
  }
  function viewGym() {
    const daily = todaysPuzzles();
    const kinds = ["all", ...new Set(GYM.map(p => p.kind))];
    const solved = GYM.filter(p => S.gym[p.id] === true).length;
    app.innerHTML = `<div class="wrap narrow">
      <h1>Brain Gym</h1>
      <p class="lesson-intro">Programming is mostly thinking. These puzzles train the logical muscles: spotting patterns, reasoning step by step, and running code in your head. ${solved}/${GYM.length} solved.</p>
      <h2>Today's three</h2>
      <div class="puzzles" id="daily">${daily.map(puzzleHTML).join("") || `<div class="empty-state">No puzzles yet.</div>`}</div>
      <div class="section-head"><h2>All puzzles</h2></div>
      <div class="filters">${kinds.map(k => `<button class="chip ${k === gymFilter ? "on" : ""}" data-k="${k}">${k}</button>`).join("")}</div>
      <div class="puzzles" id="all"></div>
    </div>`;
    bindPuzzles($("#daily"));
    const drawAll = () => {
      const list = GYM.filter(p => gymFilter === "all" || p.kind === gymFilter).sort((a, b) => a.level - b.level);
      $("#all").innerHTML = list.map(puzzleHTML).join("");
      bindPuzzles($("#all"));
    };
    drawAll();
    $(".filters").onclick = (e) => { const c = e.target.closest(".chip"); if (!c) return; gymFilter = c.dataset.k; $$(".chip").forEach(x => x.classList.toggle("on", x === c)); drawAll(); };
  }

  // ── One-line drills ───────────────────────────────────
  const DRILLS = window.DRILLS || [];
  let drillTopic = null, drillId = null;
  function viewDrills() {
    const topics = [...new Set(DRILLS.map(d => d.topic))];
    const doneN = DRILLS.filter(d => S.drills[d.id]).length;
    const inTopic = (t) => DRILLS.filter(d => !t || d.topic === t);
    if (!drillId || !DRILLS.find(d => d.id === drillId)) {
      const list = inTopic(drillTopic);
      drillId = (list.find(d => !S.drills[d.id]) || list[0] || {}).id;
    }
    const d = DRILLS.find(x => x.id === drillId);
    const list = inTopic(drillTopic);
    app.innerHTML = `<div class="wrap narrow">
      <h1>One-line drills</h1>
      <p class="lesson-intro">Writing code is a muscle, and muscles grow with small, repeated reps. Each drill asks for <b>just one line</b>. Try 10 a day. ${doneN}/${DRILLS.length} done.</p>
      <div class="bar" style="margin-bottom:1rem"><i style="width:${DRILLS.length ? Math.round(doneN / DRILLS.length * 100) : 0}%"></i></div>
      <div class="filters">${[null, ...topics].map(t => { const ds = inTopic(t); const dn = ds.filter(x => S.drills[x.id]).length; return `<button class="chip ${t === drillTopic ? "on" : ""}" data-t="${t ? esc(t) : ""}">${t ? esc(t) : "All"} <span class="chip-n">${dn}/${ds.length}</span></button>`; }).join("")}</div>
      ${d ? `<section class="card ex drill" id="drill">
        <div class="ex-head"><div><div class="ex-tag">${esc(d.topic)} · drill ${list.indexOf(d) + 1} of ${list.length} <span class="lvl" style="margin-left:.3rem">${[1, 2, 3].map(v => `<i class="${v <= (d.level || 1) ? "on" : ""}"></i>`).join("")}</span></div><h3 class="drill-task">${d.task}</h3></div><span class="ex-badge ${S.drills[d.id] ? "done" : ""}">${S.drills[d.id] ? "Done ✓" : "To do"}</span></div>
        ${d.setup ? `<div class="ex-prompt"><div class="out-label">Already written for you</div><pre class="code">${hl(d.setup)}</pre></div>` : ""}
        <div class="hints"></div>
        <div class="ex-work"><div class="ed-host"></div>
          <div class="ex-tools"><button class="btn btn-sm btn-ok" data-act="check">Check</button><button class="btn btn-sm" data-act="run">▶ Run</button><span class="spacer"></span><button class="btn btn-ghost btn-sm" data-act="hint">Hint</button><button class="btn btn-ghost btn-sm" data-act="answer"></button><button class="btn btn-sm btn-primary" data-act="next">Next drill →</button></div></div>
        <div class="ex-result" aria-live="polite"></div>
      </section>
      <div class="drill-dots">${list.map(x => `<button class="dot-btn ${S.drills[x.id] ? "on" : ""} ${x === d ? "cur" : ""}" data-go="${x.id}" title="${esc(x.task.replace(/<[^>]+>/g, ""))}">${list.indexOf(x) + 1}</button>`).join("")}</div>` : `<div class="empty-state">No drills yet.</div>`}
    </div>`;
    $(".filters").onclick = (e) => { const c = e.target.closest(".chip"); if (!c) return; drillTopic = c.dataset.t || null; drillId = null; viewDrills(); };
    $$(".dot-btn").forEach(b => b.onclick = () => { drillId = b.dataset.go; viewDrills(); });
    if (!d) return;
    const card = $("#drill");
    const pre = d.setup ? d.setup + "\n" : "";
    const offset = pre ? pre.split("\n").length - 1 : 0;
    const key = "drill:" + d.id;
    const ed = window.Editor.create($(".ed-host", card), { value: S.code[key] ?? d.starter ?? "", minLines: 3, onRun: () => check(), onChange: (v) => { S.code[key] = v; save(); } });
    $(".ed-host", card).after(snippetBar(ed));
    const res = $(".ex-result", card);
    const ansBtn = $("[data-act=answer]", card);
    const tries = () => S.drillTries[d.id] || 0;
    const refresh = () => { const open = S.drills[d.id] || tries() >= 2; ansBtn.disabled = !open; ansBtn.textContent = open ? "Show answer" : "Answer unlocks after 2 tries"; };
    refresh();
    const fixLine = (r) => { if (r.error && r.error.line) r.error.line = r.error.line > offset ? r.error.line - offset : null; return r; };
    async function run() { res.innerHTML = `<pre class="out empty">Running…</pre>`; res.innerHTML = outputHTML(fixLine(await window.PyRunner.run(pre + ed.value, { inputs: d.inputs || [] }))); }
    async function check() {
      if (!ed.value.trim()) { ed.focus(); res.innerHTML = `<div class="muted small">Type your line in the editor first. Stuck? Press <b>Hint</b>.</div>`; return; }
      res.innerHTML = `<pre class="out empty">Checking…</pre>`;
      const r = fixLine(await window.PyRunner.run(pre + ed.value, { tests: d.tests, inputs: d.inputs || [] }));
      if (["Timeout", "LoadError", "Busy", "InternalError"].includes(r.error?.type)) { res.innerHTML = outputHTML(r); return; }
      const ok = !r.error && r.test && r.test.passed;
      if (ok) {
        const fresh = !S.drills[d.id];
        res.innerHTML = `<div class="verdict pass"><b>Correct!</b> ${esc(fmt(pick(tries() === 0 ? C.firstTry : C.afterStruggle)))}</div>` + outputHTML(r);
        if (fresh) { S.drills[d.id] = true; addXP(5); hit(); toast(pick(C.quizRight), 5); $(".ex-badge", card).textContent = "Done ✓"; $(".ex-badge", card).classList.add("done"); $(`[data-go="${d.id}"]`)?.classList.add("on"); }
        $("[data-act=next]", card).focus();
      } else {
        S.drillTries[d.id] = tries() + 1; save(); miss();
        res.innerHTML = `<div class="verdict fail"><b>Not yet.</b>${r.test && r.test.message ? `<pre>${esc(r.test.message)}</pre>` : ""}<span class="encourage">${esc(fmt(pick(C.encourage)))}</span></div>` + outputHTML(r);
      }
      refresh();
    }
    card.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "check") check();
      else if (act === "run") run();
      else if (act === "hint") $(".hints", card).innerHTML = `<div class="hint"><b>Hint:</b> ${d.hint}</div>`;
      else if (act === "answer") $(".hints", card).innerHTML = `<div class="solution" style="margin:0"><h4>Answer</h4><pre class="code">${hl(d.solution)}</pre><div class="prose">${d.explain || ""}</div><p class="small muted" style="margin:.4rem 0 0">Now type it yourself in the editor. That's how it sticks.</p></div>`;
      else if (act === "next") { const i = list.indexOf(d); const nx = list.slice(i + 1).find(x => !S.drills[x.id]) || list[i + 1] || list.find(x => !S.drills[x.id]); drillId = nx ? nx.id : list[0].id; viewDrills(); window.scrollTo(0, 0); setTimeout(() => $("#drill .ed-ta")?.focus(), 50); }
    });
    ed.focus();
  }

  // ── Playground ────────────────────────────────────────
  const SNIPPETS = {
    "Hello": `name = "world"\nprint(f"Hello, {name}!")`,
    "Guess the number": `import random\n\nsecret = random.randint(1, 10)\nguesses = [3, 7, 5, 9, 1, 2, 4, 6, 8, 10]  # pretend guesses\n\nfor tries, g in enumerate(guesses, start=1):\n    if g == secret:\n        print(f"{g} is right! Found it in {tries} tries.")\n        break\n    print(g, "is too", "low" if g < secret else "high")`,
    "Times table": `n = 7\nfor i in range(1, 11):\n    print(f"{n} x {i:>2} = {n * i:>3}")`,
    "Ask a question": `name = input("What's your name? ")\nprint("Nice to meet you,", name)`,
  };
  function viewPlayground() {
    app.innerHTML = `<div class="wrap">
      <div class="narrow" style="max-width:980px">
        <h1>Playground</h1>
        <p class="lesson-intro">A free space to experiment. Nothing is checked here, so break things, try ideas, and see what happens. Your code is saved automatically.</p>
        <div class="card pg">
          <div class="ex-tools" style="border-top:0;border-bottom:1px solid var(--line-2)">
            <button class="btn btn-sm btn-primary" id="pg-run">▶ Run</button>
            <button class="btn btn-ghost btn-sm" id="pg-clear">Clear</button>
            <span class="spacer"></span>
            <select id="pg-snip" class="select select-sm" aria-label="Load an example"><option value="">Load an example…</option>${Object.keys(SNIPPETS).map(k => `<option>${k}</option>`).join("")}</select>
          </div>
          <div id="pg-ed"></div>
          <div class="inputs-box"><label>Inputs, one per line (used by input())</label><textarea id="pg-in" spellcheck="false" placeholder="e.g. Hari"></textarea></div>
          <div class="ex-result" id="pg-out"></div>
        </div>
      </div></div>`;
    const ed = window.Editor.create($("#pg-ed"), { value: S.playground || SNIPPETS.Hello, minLines: 14, onRun: () => go(), onChange: (v) => { S.playground = v; save(); } });
    const go = async () => {
      $("#pg-out").innerHTML = `<pre class="out empty">Running…</pre>`;
      const lines = $("#pg-in").value.split("\n"); if (lines[lines.length - 1] === "") lines.pop();
      $("#pg-out").innerHTML = outputHTML(await window.PyRunner.run(ed.value, { inputs: lines }));
    };
    $("#pg-run").onclick = go;
    $("#pg-clear").onclick = () => { ed.value = ""; S.playground = ""; save(); $("#pg-out").innerHTML = ""; ed.focus(); };
    $("#pg-snip").onchange = (e) => { if (!e.target.value) return; ed.value = SNIPPETS[e.target.value]; S.playground = ed.value; save(); e.target.value = ""; };
  }

  // ── Cheat sheet ───────────────────────────────────────
  function viewCheatsheet() {
    const secs = window.CHEATSHEET || [];
    app.innerHTML = `<div class="wrap"><h1>Cheat sheet</h1><p class="lesson-intro">Everything important on one page. Come back here whenever you forget how something works.</p>
      <div class="sheet">${secs.map(s => `<div class="card sheet-sec"><h3>${esc(s.title)}</h3>${s.rows.map(([code, note]) => `<div class="sheet-row"><pre class="code" style="padding:.45rem .6rem">${hl(code)}</pre><div>${note}</div></div>`).join("")}</div>`).join("")}</div></div>`;
  }

  // ── Notes ─────────────────────────────────────────────
  function viewNotes() {
    const rw = C.rewards || [];
    app.innerHTML = `<div class="wrap"><h1>From ${esc(C.myName)}, with love</h1>
      ${rw.length ? `<h2 style="margin-top:1rem">Love coupons</h2><p class="muted">Earn XP to unlock them. Screenshot one and redeem it with me. ♡ (${rw.filter(r => S.xp >= r.xp).length}/${rw.length} unlocked)</p>
      <div class="coupons">${rw.map(r => S.xp >= r.xp
        ? `<div class="coupon"><div class="coupon-from">From ${esc(C.myName)}, for ${esc(herName())}</div><div class="coupon-title">${esc(fmt(r.title))}</div><div class="coupon-foot">Unlocked at ${r.xp} XP · redeem anytime</div></div>`
        : `<div class="coupon locked"><div class="coupon-from">Locked</div><div class="coupon-title">🔒 ${r.xp - S.xp} more XP</div><div class="coupon-foot">Unlocks at ${r.xp} XP</div></div>`).join("")}</div>` : ""}
      <h2>Certificates</h2><div class="certs-list">${TRACKS.map((tr, i) => (S.certs || {})[i] ? `<a class="card cert-chip" href="#/certificate/${i}">🎓 <b>${esc(tr.part)}</b> · ${esc(tr.title)}</a>` : `<div class="card cert-chip locked">🔒 ${esc(tr.part)} · ${esc(tr.title)}</div>`).join("")}</div>
      ${badgesHTML()}
      ${reasonsHTML()}
      <h2>Secret letters <span class="muted small" style="font-family:var(--sans);font-weight:500">${Object.keys(S.found || {}).length}/${Object.keys(SECRET_LESSONS).length} found</span></h2>
      <div class="notes-grid">${Object.keys(S.found || {}).filter(k => SECRET_LESSONS[k] !== undefined).map(k => `<div class="card love">${esc(fmt((C.secretNotes || [])[SECRET_LESSONS[k]]))}<span class="from">Found in "${esc((LESSONS.find(x => x.l.id === k) || { l: { title: "" } }).l.title)}" · ${esc(C.myName)} ♡</span></div>`).join("") || `<div class="card love locked">No letters found yet. They're hidden as little 💌 envelopes inside some lessons…</div>`}</div>
      <h2>Notes</h2><p class="muted">A note unlocks every time you finish a module.</p>
      <div class="notes-grid">${MODS.map((m, i) => modDone(m)
        ? `<div class="card love">${esc(fmt((C.moduleNotes || {})[m.id] || C.defaultModuleNote))}<span class="from">Module ${i + 1}: ${esc(m.title)} · ${esc(C.myName)} ♡</span></div>`
        : `<div class="card love locked"><b>Module ${i + 1}: ${esc(m.title)}</b><br>Locked. Finish this module to read it. (${Math.round(modProgress(m) * 100)}% done)</div>`).join("")}</div></div>`;
  }

  // ── Settings ──────────────────────────────────────────
  function viewSettings() {
    app.innerHTML = `<div class="wrap narrow"><h1>Settings</h1>
      <div class="card" style="padding:1.4rem;margin-top:1rem">
        <div class="form-row"><label for="nm"><b>Your name</b></label><input id="nm" value="${esc(herName())}" placeholder="Your name"></div>
        <button class="btn btn-primary" id="nm-save">Save</button>
      </div>
      <div class="card" style="padding:1.4rem;margin-top:1rem">
        <h3 style="margin-top:0">Fun stuff</h3>
        <p style="margin:.2rem 0 .2rem"><b>Look</b></p>
        <div class="theme-pick" role="radiogroup" aria-label="Theme">${[["auto", "Match my device"], ["light", "☀️ Light"], ["dark", "🌙 Dark"]].map(([v, t]) => `<button type="button" class="chip${(S.theme || "auto") === v ? " on" : ""}" data-theme-pick="${v}" role="radio" aria-checked="${(S.theme || "auto") === v}">${t}</button>`).join("")}</div>
        <label class="toggle"><input type="checkbox" id="opt-sound" ${S.sound ? "checked" : ""}> Sounds when you get things right</label>
        <label class="toggle"><input type="checkbox" id="opt-vib" ${S.vibrate ? "checked" : ""}> Little vibration on phones</label>
        <p class="muted small" style="margin:.6rem 0 0">Love meter: ${S.love || 0}/10 · Kisses earned: <b>${S.kisses || 0}</b> 💋 (claim them in person!)</p>
      </div>
      <div class="card" style="padding:1.4rem;margin-top:1rem">
        <h3 style="margin-top:0">Your progress</h3>
        <p class="muted">Progress is saved in this browser. To move it to another device, download it here and upload it there.</p>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap">
          <button class="btn" id="exp">Download progress</button>
          <label class="btn" style="cursor:pointer">Upload progress<input type="file" id="imp" accept=".json" hidden></label>
          <button class="btn btn-ghost" id="rst" style="color:var(--err)">Reset everything</button>
        </div>
      </div></div>`;
    document.querySelectorAll("[data-theme-pick]").forEach((b) => b.onclick = () => { setTheme(b.dataset.themePick); document.querySelectorAll("[data-theme-pick]").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); }); });
    $("#opt-sound").onchange = (e) => { S.sound = e.target.checked; save(); if (S.sound) sound("correct"); };
    $("#opt-vib").onchange = (e) => { S.vibrate = e.target.checked; save(); buzz(30); };
    $("#nm-save").onclick = () => { S.name = $("#nm").value.trim(); save(); toast("Saved! Hi {name}."); };
    $("#exp").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
      a.download = `pyhearts-progress-${today()}.json`; a.click();
    };
    $("#imp").onchange = async (e) => {
      try { const d = JSON.parse(await e.target.files[0].text()); S = Object.assign(blank(), d); save(); toast("Progress loaded. Welcome back, {name}!"); renderXP(); }
      catch { alert("That file doesn't look like a progress file."); }
    };
    $("#rst").onclick = () => { if (confirm("Delete all progress, saved code and XP? This can't be undone.")) { const n = S.name; S = blank(); S.name = n; save(); renderXP(); location.hash = "#/"; } };
  }

  // ── Theme (light / dark) ──────────────────────────────
  const darkMQ = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>';
  const themeNow = () => (S.theme === "dark" || S.theme === "light") ? S.theme : (darkMQ && darkMQ.matches ? "dark" : "light");
  function applyTheme(animate) {
    const t = themeNow(), root = document.documentElement;
    if (animate) { root.classList.add("theme-anim"); clearTimeout(applyTheme.t); applyTheme.t = setTimeout(() => root.classList.remove("theme-anim"), 450); }
    root.dataset.theme = t;
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = t === "dark" ? "#0d1420" : "#f5f8fc";
    const b = $("#theme-btn"); if (b) { b.innerHTML = t === "dark" ? ICON_SUN : ICON_MOON; b.title = t === "dark" ? "Switch to light mode" : "Switch to dark mode"; }
  }
  function setTheme(t, fromButton) {
    S.theme = t; save(); applyTheme(true);
    if (fromButton) { sound("tap"); hearts(5, $("#theme-btn")); }
    const lines = themeNow() === "dark" ? (C.darkOn || ["Dark mode on. Easier on those pretty eyes, {pet}."]) : (C.lightOn || ["Light mode on. Now I can see you shine. ♡"]);
    toast(pick(lines));
  }
  if (darkMQ) { const f = () => { if (!S.theme || S.theme === "auto") applyTheme(true); }; darkMQ.addEventListener ? darkMQ.addEventListener("change", f) : darkMQ.addListener(f); }

  // ── Boot ──────────────────────────────────────────────
  document.title = C.siteTitle || "Pyhearts";
  $(".brand-name").textContent = C.siteTitle || "Pyhearts";
  window.PyRunner.onStatus((s) => {
    const el = $("#py-status"); el.dataset.s = s; el.title = { idle: "Python is napping", loading: "Loading Python…", ready: "Python is ready", running: "Running your code…", error: "Python couldn't load" }[s];
    $(".lbl", el).textContent = { idle: "Python is napping", loading: "Waking Python… (thinking of you)", ready: "Python ready for you", running: "Running…", error: "Python offline" }[s];
  });
  renderXP();
  renderLove();
  applyTheme(false);
  $("#theme-btn").addEventListener("click", () => setTheme(themeNow() === "dark" ? "light" : "dark", true));
  $(".brand-mark").addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); const el = e.currentTarget; el.classList.remove("beat"); void el.offsetWidth; el.classList.add("beat"); sound("tap"); hearts(6, el); toast(pick(C.heartTaps || ["♡"])); });
  document.body.insertAdjacentHTML("beforeend", `<footer class="foot">Made with <span>♥</span> for ${esc(herName() || "you")} by ${esc(C.myName)}</footer>`);
  const hr = new Date().getHours();
  if (herName() && (hr >= 23 || hr < 4) && C.lateNight) setTimeout(() => toast(pick(C.lateNight)), 1200);
  if (herName() && S.lastGift !== today() && C.dailyGift) {
    const first = !S.days.length;
    S.lastGift = today(); save();
    setTimeout(() => {
      const greet = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
      modal(`<div class="gift">🎁</div><h2>${greet}, ${esc(herName())}!</h2><p class="muted">${first ? "Your very first gift. Welcome to your coding journey." : "Your daily gift is here."}</p><div class="note">${esc(fmt(pick(S.days.length ? C.dailyGift.concat(C.comeback || []) : C.dailyGift)))}<span class="sig">${esc(C.myName)} ♡</span></div><button class="btn btn-primary" id="gift-open" style="margin-top:1.1rem">Open it: +15 XP</button>`,
        (back, close) => $("#gift-open", back).addEventListener("click", () => { close(); addXP(15); sound("lucky"); buzz(30); hearts(16, $("#xp-pill")); confetti(); toast("+15 XP gift. Now go be brilliant, {name}. ♡", 15); }));
    }, 700);
  }
  window.addEventListener("hashchange", route);
  route();
  if (herName()) setTimeout(() => checkBadges(true), 2500);
  // caring break reminder after every 40 minutes of active study
  (() => {
    let active = 0, lastInput = Date.now(), next = 40;
    ["pointerdown", "keydown", "scroll", "touchstart"].forEach(ev => addEventListener(ev, () => (lastInput = Date.now()), { passive: true }));
    setInterval(() => {
      if (document.visibilityState !== "visible" || Date.now() - lastInput > 120000 || !herName()) return;
      active += 30;
      if (active >= next * 60 && (C.breakTime || []).length) { toast(pick(C.breakTime).replaceAll("{min}", next)); sound("love"); next += 40; }
    }, 30000);
  })();
  if (!herName()) {
    modal(`<div class="heart">♥</div><h2>Hi there!</h2><p class="muted">${esc(C.myName)} made this little coding school just for you. What should it call you?</p><input id="first-name" placeholder="Your name" autocomplete="given-name"><button class="btn btn-primary" id="first-go" style="width:100%;justify-content:center">Let's start</button>`,
      (back, close) => {
        const go = () => { const v = $("#first-name", back).value.trim(); if (!v) return $("#first-name", back).focus(); S.name = v; save(); close(); route(); };
        $("#first-go", back).onclick = go;
        $("#first-name", back).addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
        back.dataset.sticky = "1";
        setTimeout(() => $("#first-name", back).focus(), 50);
      });
  }
})();
