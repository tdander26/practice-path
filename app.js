/* =============================================================
   THE PRACTICE PATH — application logic
   Progress · Animations · Calculators · Confetti
   ============================================================= */
(() => {
  "use strict";

  /* ---------- STATE ---------- */
  const STORAGE_KEY = "practice-path:v1";
  const DEFAULT_STATE = {
    completedSteps: {},          // { phaseId: { stepId: true } }
    completedPhases: {},         // { phaseId: true }
    xp: 0,
    activePhaseId: PHASES[0].id,
    activeView: "journey",
    calc: {},
    quickCalc: { visits: 40, rev: 160 },
    recentWins: []
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredClone(DEFAULT_STATE), parsed);
    } catch { return structuredClone(DEFAULT_STATE); }
  }
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  /* ---------- LEVELS ---------- */
  function levelFromXp(xp) {
    // Each level = 500 XP, scales softly
    return Math.max(1, Math.floor(xp / 500) + 1);
  }
  function xpProgressForLevel(xp) {
    const lvl = levelFromXp(xp);
    const base = (lvl - 1) * 500;
    const into = xp - base;
    return { lvl, into, of: 500, pct: (into / 500) * 100 };
  }

  /* ---------- FORMATTERS ---------- */
  const fmtMoney = (n, decimals = 0) => {
    if (!isFinite(n)) return "$0";
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: decimals, minimumFractionDigits: decimals }).format(n);
  };
  const fmtNum = (n, decimals = 0) => {
    if (!isFinite(n)) return "0";
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: decimals, minimumFractionDigits: decimals }).format(n);
  };

  /* ---------- DOM HELPERS ---------- */
  const $  = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k === "html") node.innerHTML = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (v === true) node.setAttribute(k, "");
      else if (v !== false && v != null) node.setAttribute(k, v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      if (typeof c === "string") node.appendChild(document.createTextNode(c));
      else node.appendChild(c);
    }
    return node;
  };

  /* ---------- PHASE PROGRESS ---------- */
  function phaseStepsTotal(phase) { return phase.steps.length; }
  function phaseStepsDone(phase) {
    const map = state.completedSteps[phase.id] || {};
    return phase.steps.filter(s => map[s.id]).length;
  }
  function phaseCompletion(phase) {
    const total = phaseStepsTotal(phase);
    return total === 0 ? 0 : phaseStepsDone(phase) / total;
  }
  function isPhaseComplete(phase) {
    return phaseCompletion(phase) >= 1;
  }
  function totalPhasesDone() {
    return PHASES.filter(p => state.completedPhases[p.id]).length;
  }

  /* ---------- AUDIO (synthetic, no assets) ---------- */
  let audioCtx = null;
  function ensureAudio() {
    if (audioCtx) return audioCtx;
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch { audioCtx = null; }
    return audioCtx;
  }
  function playTone({ freq = 660, dur = 0.18, type = "sine", gain = 0.06, slide = 0 } = {}) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(60, freq + slide), ctx.currentTime + dur);
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur + 0.02);
  }
  function playStepSound() {
    playTone({ freq: 720, dur: 0.10, type: "triangle", gain: 0.05, slide: 200 });
    setTimeout(() => playTone({ freq: 1100, dur: 0.10, type: "sine", gain: 0.04 }), 80);
  }
  function playPhaseSound() {
    [523, 659, 784, 1047].forEach((f, i) =>
      setTimeout(() => playTone({ freq: f, dur: 0.18, type: "triangle", gain: 0.06 }), i * 80));
  }
  function playLevelSound() {
    [392, 523, 659, 784, 988, 1175].forEach((f, i) =>
      setTimeout(() => playTone({ freq: f, dur: 0.14, type: "sine", gain: 0.05 }), i * 60));
  }

  /* ---------- FX: floating XP & toast ---------- */
  function spawnFloatXp(text, x, y) {
    const fx = $("#fx-layer");
    const node = el("div", { class: "float-xp", style: `left:${x}px;top:${y}px;` }, `+${text} XP`);
    fx.appendChild(node);
    setTimeout(() => node.remove(), 1300);
  }
  function toast(message) {
    const t = el("div", { class: "toast" },
      el("span", { class: "toast__dot" }), message);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }
  function pushWin(text) {
    state.recentWins.unshift({ t: Date.now(), text });
    state.recentWins = state.recentWins.slice(0, 5);
    saveState();
    renderWins();
  }

  /* ---------- CONFETTI (vanilla canvas) ---------- */
  const confetti = (() => {
    const cnv = $("#confetti");
    const ctx = cnv.getContext("2d");
    let pieces = [];
    let rafId = null;

    function resize() {
      cnv.width = innerWidth * devicePixelRatio;
      cnv.height = innerHeight * devicePixelRatio;
      cnv.style.width = innerWidth + "px";
      cnv.style.height = innerHeight + "px";
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    }
    addEventListener("resize", resize); resize();

    function loop() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      pieces = pieces.filter(p => p.y < innerHeight + 40 && p.life > 0);
      pieces.forEach(p => {
        p.life -= 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 80));
        if (p.shape === "rect") ctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
        else { ctx.beginPath(); ctx.arc(0,0,p.size/2,0,Math.PI*2); ctx.fill(); }
        ctx.restore();
      });
      if (pieces.length > 0) rafId = requestAnimationFrame(loop);
      else { ctx.clearRect(0,0,innerWidth,innerHeight); rafId = null; }
    }
    function burst({ x = innerWidth/2, y = innerHeight/3, count = 90, palette } = {}) {
      const colors = palette || ["#34d399","#06b6d4","#fbbf24","#a78bfa","#f472b6","#ffffff"];
      for (let i = 0; i < count; i++) {
        const angle = (Math.random() * Math.PI * 2);
        const speed = 4 + Math.random() * 8;
        pieces.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          vr: (Math.random() - 0.5) * 0.4,
          rot: Math.random() * Math.PI,
          size: 6 + Math.random() * 8,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape: Math.random() > 0.4 ? "rect" : "circle",
          life: 80 + Math.random() * 60
        });
      }
      if (!rafId) loop();
    }
    return { burst };
  })();

  /* ---------- RENDER: HUD ---------- */
  function renderHud() {
    const { lvl, pct } = xpProgressForLevel(state.xp);
    $("#hud-level").textContent = lvl;
    $("#hud-xp").textContent = state.xp;
    $("#hud-xp-fill").style.width = pct + "%";
  }

  /* ---------- RENDER: RAIL ---------- */
  function renderRail() {
    const list = $("#rail-list");
    list.innerHTML = "";
    PHASES.forEach((p, i) => {
      const done = isPhaseComplete(p);
      const active = state.activePhaseId === p.id;
      const stepsDone = phaseStepsDone(p);
      const stepsTotal = phaseStepsTotal(p);
      const pct = (stepsDone / stepsTotal) * 100;
      const item = el("li",
        { class: `rail-item ${active ? "is-active" : ""} ${done ? "is-done" : ""}`,
          tabindex: "0",
          role: "button",
          "data-phase": p.id,
          onClick: () => activatePhase(p.id),
          onKeydown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activatePhase(p.id); } }
        },
        el("div", { class: "rail-item__node" }, el("span", {}, String(i + 1))),
        el("div", { class: "rail-item__text" },
          el("div", { class: "rail-item__label" }, p.title),
          el("div", { class: "rail-item__meta" }, `${stepsDone}/${stepsTotal} · ${p.eyebrow}`),
          el("div", { class: "rail-item__bar" },
            el("div", { class: "rail-item__barfill", style: `width:${pct}%` })
          )
        )
      );
      list.appendChild(item);
    });
    $("#phases-done").textContent = totalPhasesDone();
    $("#phases-total").textContent = PHASES.length;
  }

  /* ---------- RENDER: PHASE CONTENT ---------- */
  function renderPhase(phase) {
    const hero = $("#phase-hero");
    hero.innerHTML = "";
    hero.appendChild(buildHero(phase));
    const body = $("#phase-body");
    body.innerHTML = "";
    body.appendChild(buildStepsCard(phase));
    if (phase.tips?.length) body.appendChild(buildTipsCard(phase));
    // Phase-specific calculator inline
    const inlineCalc = pickInlineCalc(phase);
    if (inlineCalc) body.appendChild(buildCalculator(inlineCalc, true));
    if (phase.id === "experience") body.appendChild(buildScriptCard());
    if (phase.resources?.length) body.appendChild(buildResourcesCard(phase));
    body.appendChild(buildPhaseCompleteCta(phase));
    renderMission(phase);
  }

  function pickInlineCalc(phase) {
    if (phase.id === "finance")  return CALCULATORS.find(c => c.id === "startup");
    if (phase.id === "buildout") return CALCULATORS.find(c => c.id === "buildout");
    if (phase.id === "marketing")return CALCULATORS.find(c => c.id === "marketing");
    if (phase.id === "team")     return CALCULATORS.find(c => c.id === "breakeven");
    return null;
  }

  function buildHero(phase) {
    const stats = phase.stats.map(s =>
      el("div", { class: "hero__stat" },
        el("span", { class: "hero__stat-label" }, s.label),
        el("span", { class: "hero__stat-value" }, s.value)
      )
    );
    const visual = el("div", { class: "hero__visual" });
    visual.innerHTML = phaseSvg(phase.id);
    return el("section", { class: "hero" },
      visual,
      el("div", { class: "hero__eyebrow" },
        el("span", { class: "num" }, phase.eyebrow),
        " · ", phase.icon, " ", phase.title
      ),
      el("h1", { class: "hero__title", html: phase.headline }),
      el("p", { class: "hero__lead" }, phase.lead),
      el("div", { class: "hero__stats" }, ...stats)
    );
  }

  function buildStepsCard(phase) {
    const map = state.completedSteps[phase.id] || {};
    const stepsEl = phase.steps.map(s =>
      el("div", {
          class: `step ${map[s.id] ? "is-done" : ""}`,
          "data-step": s.id,
          tabindex: "0",
          role: "checkbox",
          "aria-checked": !!map[s.id],
          onClick: (e) => toggleStep(phase, s, e.currentTarget),
          onKeydown: (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleStep(phase, s, e.currentTarget); }}
        },
        el("div", { class: "step__check" },
          (() => {
            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("viewBox","0 0 24 24");
            const path = document.createElementNS("http://www.w3.org/2000/svg","path");
            path.setAttribute("d","M5 12 L10 17 L19 7");
            svg.appendChild(path);
            return svg;
          })()
        ),
        el("div", { class: "step__body" },
          el("p", { class: "step__title" }, s.title),
          el("p", { class: "step__detail", html: s.detail })
        ),
        el("div", { class: "step__xp" }, "+" + s.xp + " XP")
      )
    );
    return el("article", { class: "card" },
      el("div", { class: "card__header" },
        el("h2", { class: "card__title" },
          el("span", { class: "icon" }, "✓"),
          "Action steps"
        ),
        el("span", { class: "card__count" }, `${phaseStepsDone(phase)}/${phaseStepsTotal(phase)}`)
      ),
      el("div", { class: "steps" }, ...stepsEl)
    );
  }

  function buildTipsCard(phase) {
    return el("article", { class: "card" },
      el("div", { class: "card__header" },
        el("h2", { class: "card__title" },
          el("span", { class: "icon", style:"background: var(--grad-warm)" }, "✦"),
          "Pro tips"
        )
      ),
      el("div", { class: "tips" },
        ...phase.tips.map(t =>
          el("div", { class: "tip" },
            el("div", { class: "tip__label" }, "✦ ", t.label),
            el("div", { class: "tip__body" }, t.body)
          )
        )
      )
    );
  }

  function buildResourcesCard(phase) {
    return el("article", { class: "card" },
      el("div", { class: "card__header" },
        el("h2", { class: "card__title" },
          el("span", { class: "icon" }, "📎"),
          "Templates &amp; resources"
        )
      ),
      el("div", { class: "resources" },
        ...phase.resources.map(r =>
          el("div", { class: "resource" },
            el("div", { class: "resource__icon" }, r.icon),
            el("div", { class: "resource__text" },
              el("div", { class: "resource__title" }, r.title),
              el("div", { class: "resource__meta" }, r.meta)
            ),
            el("div", { class: "resource__cta" }, "Open")
          )
        )
      )
    );
  }

  function buildScriptCard() {
    return el("article", { class: "card" },
      el("div", { class: "card__header" },
        el("h2", { class: "card__title" },
          el("span", { class: "icon" }, "📞"),
          "Phone script — front-desk gold standard"
        )
      ),
      el("div", { class: "script", "data-label": "Front-desk script" }, ...[
        ["You: ", "\"Hi! This is [name] at Momentum Health & Wellness, how can I help you?\""],
        ["Default: ", "\"Would a free 15-minute phone consult be helpful to see if we're a good fit?\""],
        ["Insurance: ", "\"We don't take insurance. We offer a superbill — it's like a receipt your insurer may reimburse, but no guarantees.\""],
        ["HSA / FSA: ", "Yes, both accepted."],
        ["Bloodwork required? ", "Not required — helpful for finding root cause but optional. Doctor decides at first visit."],
        ["Need ASAP? ", "Special-circumstance appointments are available for an additional charge."],
        ["Unexpected charge? ", "\"I'm so sorry — let me talk it over with the doctor and see what we can do.\""]
      ].map(([who, line]) => el("div", {},
        el("span", { class: who.startsWith("You") ? "you" : "them" }, who),
        line
      )))
    );
  }

  function buildPhaseCompleteCta(phase) {
    const done = isPhaseComplete(phase);
    const remaining = phaseStepsTotal(phase) - phaseStepsDone(phase);
    if (done && state.completedPhases[phase.id]) {
      return el("div", { class: "phase-complete-cta" },
        el("div", {},
          el("div", { class: "phase-complete-cta__text" }, "✓ Phase complete — onward."),
          el("div", { class: "phase-complete-cta__sub" }, "Tap a step again to revisit.")
        ),
        el("button", { class: "btn btn--ghost", onClick: nextPhase }, "Next phase →")
      );
    }
    if (done) {
      return el("div", { class: "phase-complete-cta" },
        el("div", {},
          el("div", { class: "phase-complete-cta__text" }, "All steps checked. Ready to seal this phase?"),
          el("div", { class: "phase-complete-cta__sub" }, "Click below to claim your badge and unlock the next chapter.")
        ),
        el("button", { class: "btn btn--primary", onClick: () => completePhase(phase) }, "Complete phase →")
      );
    }
    return el("div", { class: "phase-complete-cta" },
      el("div", {},
        el("div", { class: "phase-complete-cta__text" }, `${remaining} step${remaining===1?"":"s"} to go.`),
        el("div", { class: "phase-complete-cta__sub" }, "Each one earns XP. The whole phase earns a badge.")
      ),
      el("button", { class: "btn btn--ghost", disabled: "true" }, "Complete phase")
    );
  }

  /* ---------- PHASE SVG ILLUSTRATIONS ---------- */
  function phaseSvg(id) {
    const SVGS = {
      vision: `<svg viewBox="0 0 200 200"><defs><radialGradient id="g1"><stop offset="0%" stop-color="#34d399" stop-opacity=".8"/><stop offset="100%" stop-color="#34d399" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="80" fill="url(#g1)"/><circle cx="100" cy="100" r="40" fill="none" stroke="#34d399" stroke-width="2" opacity=".6"/><circle cx="100" cy="100" r="24" fill="none" stroke="#34d399" stroke-width="2" opacity=".4"/><circle cx="100" cy="100" r="6" fill="#fbbf24"/></svg>`,
      legal: `<svg viewBox="0 0 200 200"><path d="M60 40 H140 V80 L100 100 L60 80 Z" fill="none" stroke="#34d399" stroke-width="2"/><path d="M40 90 L60 80 L100 100 L140 80 L160 90 L160 160 L40 160 Z" fill="none" stroke="#06b6d4" stroke-width="2"/><circle cx="100" cy="130" r="14" fill="none" stroke="#fbbf24" stroke-width="2"/><path d="M100 122 V138 M92 130 H108" stroke="#fbbf24" stroke-width="2"/></svg>`,
      location: `<svg viewBox="0 0 200 200"><path d="M100 30 C 70 30 50 50 50 80 C 50 120 100 170 100 170 C 100 170 150 120 150 80 C 150 50 130 30 100 30 Z" fill="none" stroke="#34d399" stroke-width="2"/><circle cx="100" cy="80" r="16" fill="#06b6d4" opacity=".4"/><circle cx="100" cy="80" r="8" fill="#fbbf24"/></svg>`,
      finance: `<svg viewBox="0 0 200 200"><polyline points="20,150 60,120 90,140 130,80 170,100" fill="none" stroke="#34d399" stroke-width="3"/><circle cx="60" cy="120" r="4" fill="#34d399"/><circle cx="90" cy="140" r="4" fill="#34d399"/><circle cx="130" cy="80" r="4" fill="#fbbf24"/><circle cx="170" cy="100" r="4" fill="#06b6d4"/><line x1="20" y1="170" x2="180" y2="170" stroke="#475569" stroke-width="1"/></svg>`,
      buildout: `<svg viewBox="0 0 200 200"><rect x="40" y="60" width="120" height="100" fill="none" stroke="#34d399" stroke-width="2"/><rect x="60" y="80" width="30" height="40" fill="none" stroke="#06b6d4" stroke-width="2"/><rect x="110" y="80" width="30" height="40" fill="none" stroke="#06b6d4" stroke-width="2"/><polyline points="30,60 100,30 170,60" fill="none" stroke="#fbbf24" stroke-width="2"/><line x1="60" y1="160" x2="60" y2="120" stroke="#a78bfa"/><line x1="90" y1="160" x2="90" y2="120" stroke="#a78bfa"/></svg>`,
      software: `<svg viewBox="0 0 200 200"><rect x="30" y="50" width="140" height="90" rx="6" fill="none" stroke="#34d399" stroke-width="2"/><line x1="30" y1="70" x2="170" y2="70" stroke="#06b6d4" stroke-width="1"/><circle cx="42" cy="60" r="3" fill="#f472b6"/><circle cx="52" cy="60" r="3" fill="#fbbf24"/><circle cx="62" cy="60" r="3" fill="#34d399"/><line x1="50" y1="90" x2="150" y2="90" stroke="#a78bfa" stroke-width="2"/><line x1="50" y1="105" x2="120" y2="105" stroke="#a78bfa" stroke-width="2"/><line x1="50" y1="120" x2="135" y2="120" stroke="#a78bfa" stroke-width="2"/><rect x="80" y="140" width="40" height="30" fill="none" stroke="#06b6d4" stroke-width="2"/></svg>`,
      brand: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="70" fill="none" stroke="#34d399" stroke-width="2"/><path d="M100 30 C 60 30 60 170 100 170 C 140 170 140 30 100 30" fill="none" stroke="#06b6d4" stroke-width="2"/><line x1="30" y1="100" x2="170" y2="100" stroke="#fbbf24" stroke-width="2"/><line x1="30" y1="80" x2="170" y2="80" stroke="#fbbf24" stroke-width="1" opacity=".5"/><line x1="30" y1="120" x2="170" y2="120" stroke="#fbbf24" stroke-width="1" opacity=".5"/></svg>`,
      marketing: `<svg viewBox="0 0 200 200"><path d="M40 100 L120 60 L120 90 L160 70 L160 130 L120 110 L120 140 Z" fill="none" stroke="#34d399" stroke-width="2"/><circle cx="50" cy="60" r="3" fill="#fbbf24"/><circle cx="150" cy="160" r="4" fill="#06b6d4"/><circle cx="170" cy="40" r="3" fill="#a78bfa"/><circle cx="30" cy="160" r="3" fill="#f472b6"/></svg>`,
      experience: `<svg viewBox="0 0 200 200"><circle cx="80" cy="90" r="22" fill="none" stroke="#34d399" stroke-width="2"/><circle cx="130" cy="90" r="22" fill="none" stroke="#06b6d4" stroke-width="2"/><path d="M58 130 Q80 150 102 130" fill="none" stroke="#34d399" stroke-width="2"/><path d="M108 130 Q130 150 152 130" fill="none" stroke="#06b6d4" stroke-width="2"/><path d="M70 70 L90 70 M120 70 L140 70" stroke="#fbbf24" stroke-width="2"/></svg>`,
      clinical: `<svg viewBox="0 0 200 200"><path d="M70 30 C 70 60 130 80 130 30" fill="none" stroke="#34d399" stroke-width="2"/><path d="M70 30 C 70 60 130 80 130 30 C 130 100 70 120 70 170 C 70 140 130 120 130 170" fill="none" stroke="#06b6d4" stroke-width="2"/><circle cx="100" cy="100" r="3" fill="#fbbf24"/><circle cx="85" cy="80" r="3" fill="#f472b6"/><circle cx="115" cy="120" r="3" fill="#a78bfa"/></svg>`,
      team: `<svg viewBox="0 0 200 200"><circle cx="100" cy="60" r="14" fill="none" stroke="#fbbf24" stroke-width="2"/><circle cx="60" cy="120" r="12" fill="none" stroke="#34d399" stroke-width="2"/><circle cx="140" cy="120" r="12" fill="none" stroke="#06b6d4" stroke-width="2"/><path d="M85 75 L70 110 M115 75 L130 110" stroke="#a78bfa" stroke-width="2"/><path d="M50 140 Q60 170 75 145" fill="none" stroke="#34d399" stroke-width="2"/><path d="M125 145 Q140 170 150 140" fill="none" stroke="#06b6d4" stroke-width="2"/><path d="M88 78 Q100 95 112 78" fill="none" stroke="#fbbf24" stroke-width="2"/></svg>`
    };
    return SVGS[id] || "";
  }

  /* ---------- STEP TOGGLE ---------- */
  function toggleStep(phase, step, target) {
    const map = state.completedSteps[phase.id] = state.completedSteps[phase.id] || {};
    const wasDone = !!map[step.id];
    if (wasDone) {
      delete map[step.id];
      target.classList.remove("is-done");
      target.setAttribute("aria-checked", "false");
    } else {
      map[step.id] = true;
      target.classList.add("is-done");
      target.setAttribute("aria-checked", "true");
      // XP + FX
      state.xp += step.xp;
      const rect = target.getBoundingClientRect();
      spawnFloatXp(step.xp, rect.right - 60, rect.top + 16);
      playStepSound();
      // small confetti burst at the click
      confetti.burst({ x: rect.right - 50, y: rect.top + 16, count: 24, palette: ["#34d399","#06b6d4","#fbbf24"] });
      pushWin(`+${step.xp} XP · ${step.title}`);
      maybeLevelUp();
    }
    saveState();
    renderHud();
    renderRail();
    // refresh count + complete CTA
    const card = target.closest(".card");
    if (card) {
      const count = card.querySelector(".card__count");
      if (count) count.textContent = `${phaseStepsDone(phase)}/${phaseStepsTotal(phase)}`;
    }
    const oldCta = $(".phase-complete-cta");
    if (oldCta) {
      const newCta = buildPhaseCompleteCta(phase);
      oldCta.replaceWith(newCta);
    }
  }

  function maybeLevelUp() {
    const last = (state._lastLevel ?? levelFromXp(state.xp - 1));
    const now = levelFromXp(state.xp);
    if (now > last) {
      playLevelSound();
      confetti.burst({ count: 140 });
      toast(`Level up! You're now Level ${now}.`);
    }
    state._lastLevel = now;
  }

  /* ---------- PHASE COMPLETION ---------- */
  function completePhase(phase) {
    state.completedPhases[phase.id] = true;
    const bonusXp = 200;
    state.xp += bonusXp;
    saveState();
    playPhaseSound();
    confetti.burst({ x: innerWidth/2, y: innerHeight/2.5, count: 220 });
    setTimeout(() => confetti.burst({ x: innerWidth*0.25, y: innerHeight/3, count: 90 }), 200);
    setTimeout(() => confetti.burst({ x: innerWidth*0.75, y: innerHeight/3, count: 90 }), 400);
    pushWin(`Phase complete · ${phase.title} (+${bonusXp} XP)`);
    renderHud();
    renderRail();
    showPhaseModal(phase, bonusXp);
    maybeLevelUp();
  }

  function showPhaseModal(phase, bonusXp) {
    const modal = $("#phase-complete-modal");
    const badge = BADGES.find(b => b.unlock.length === 1 && b.unlock[0] === phase.id);
    const allDone = PHASES.every(p => state.completedPhases[p.id]);
    const finalBadge = BADGES.find(b => b.id === "pathfinder");
    const showBadge = allDone ? finalBadge : badge;

    $("#modal-title").textContent = allDone ? "The path is yours." : `${phase.title} · Done.`;
    $("#modal-body").textContent = allDone
      ? "Every phase complete. You've walked the entire path. Now go build the practice this town has been waiting for."
      : phase.lead.split(".")[0] + ".";
    $("#modal-xp").textContent = "+" + bonusXp;
    if (showBadge) {
      $("#modal-badge").textContent = showBadge.icon;
      $("#modal-badge-name").textContent = showBadge.name;
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }
  function closeModal() {
    const modal = $("#phase-complete-modal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }
  function nextPhase() {
    const idx = PHASES.findIndex(p => p.id === state.activePhaseId);
    const next = PHASES[idx + 1] || PHASES[0];
    activatePhase(next.id);
  }

  /* ---------- ACTIVATE PHASE / VIEW ---------- */
  function activatePhase(id) {
    state.activePhaseId = id;
    saveState();
    setView("journey");
    renderRail();
    const phase = PHASES.find(p => p.id === id);
    renderPhase(phase);
    // scroll to top of stage
    document.querySelector(".stage").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function setView(view) {
    state.activeView = view;
    saveState();
    $$(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.view === view));
    $$(".view").forEach(v => v.classList.toggle("is-active", v.dataset.view === view));
  }

  /* ---------- MISSION (side card) ---------- */
  function renderMission(phase) {
    const map = state.completedSteps[phase.id] || {};
    const next = phase.steps.find(s => !map[s.id]);
    const node = $("#mission");
    if (!next) {
      if (state.completedPhases[phase.id]) {
        node.innerHTML = `<strong>Phase sealed.</strong> Click the next phase in the rail to continue.`;
      } else {
        node.innerHTML = `<strong>All steps checked.</strong> Time to seal this phase. Scroll to the green CTA.`;
      }
      return;
    }
    node.innerHTML = `<strong>${next.title}</strong><br><span style="color:var(--ink-mute); font-size: 13px">${next.detail}</span>`;
  }

  /* ---------- WINS ---------- */
  function renderWins() {
    const list = $("#recent-wins");
    if (!state.recentWins?.length) {
      list.innerHTML = '<li class="muted">Complete a step to see it here.</li>';
      return;
    }
    list.innerHTML = "";
    state.recentWins.forEach(w => list.appendChild(el("li", {}, w.text)));
  }

  /* ---------- QUICK CALC ---------- */
  function bindQuickCalc() {
    const v = $("#qc-visits"), r = $("#qc-rev");
    v.value = state.quickCalc.visits;
    r.value = state.quickCalc.rev;
    function update() {
      const visits = +v.value || 0, rev = +r.value || 0;
      const weekly = visits * rev;
      $("#qc-weekly").textContent = fmtMoney(weekly);
      $("#qc-monthly").textContent = fmtMoney(weekly * 4.33);
      $("#qc-annual").textContent = fmtMoney(weekly * 48);
      state.quickCalc = { visits, rev };
      saveState();
    }
    v.addEventListener("input", update);
    r.addEventListener("input", update);
    update();
  }

  /* ---------- BIG CALCULATORS ---------- */
  function buildCalculator(calc, inline = false) {
    const stored = state.calc[calc.id] || {};
    const values = {};
    calc.inputs.forEach(inp => values[inp.id] = stored[inp.id] ?? inp.default);

    const totalsEl = el("div", { class: "calc__totals" });
    function renderTotals() {
      totalsEl.innerHTML = "";
      const totals = calc.compute(values);
      totals.forEach(t => {
        const display = t.noCurrency
          ? fmtNum(t.value, t.decimals ?? 0) + (t.suffix || "")
          : fmtMoney(t.value, t.decimals ?? 0);
        const cls = t.type === "danger" ? "calc-total--danger" : t.type === "warn" ? "calc-total--warn" : "";
        totalsEl.appendChild(el("div", { class: `calc-total ${cls}` },
          el("div", { class: "calc-total__label" }, t.label),
          el("div", { class: "calc-total__value" }, display)
        ));
      });
    }

    const rows = calc.inputs.map(inp => {
      const input = el("input", {
        type: "number",
        step: inp.step ?? 1,
        min: inp.min ?? 0,
        max: inp.max ?? "",
        value: values[inp.id]
      });
      input.addEventListener("input", () => {
        values[inp.id] = +input.value || 0;
        state.calc[calc.id] = values;
        saveState();
        renderTotals();
      });
      return el("div", { class: "calc-row" },
        el("label", {}, inp.label),
        input
      );
    });

    renderTotals();
    return el("article", { class: "card calc" + (inline ? "" : "") },
      el("div", { class: "calc__head" },
        el("div", { class: "calc__icon" }, calc.icon),
        el("div", {},
          el("h3", { class: "calc__title" }, calc.title),
          el("div", { class: "calc__sub" }, calc.sub)
        )
      ),
      el("div", { class: "calc__rows" }, ...rows),
      totalsEl,
      calc.note ? el("div", { class: "calc__note" }, calc.note) : null
    );
  }

  function renderCalculatorsView() {
    const grid = $("#calc-grid");
    grid.innerHTML = "";
    CALCULATORS.forEach(c => grid.appendChild(buildCalculator(c)));
  }

  /* ---------- STACK VIEW ---------- */
  function renderStackView() {
    const grid = $("#stack-grid");
    grid.innerHTML = "";
    STACK.forEach(s => {
      const card = el("article", { class: "stack-card", style: `--grad:${s.grad}` },
        el("div", { class: "stack-card__category" }, s.category),
        el("h3", { class: "stack-card__name" }, s.name),
        el("p", { class: "stack-card__desc" }, s.desc),
        el("span", { class: "stack-card__cost" }, s.cost)
      );
      grid.appendChild(card);
    });
  }

  /* ---------- BADGES VIEW ---------- */
  function renderBadgesView() {
    const grid = $("#badge-grid");
    grid.innerHTML = "";
    BADGES.forEach(b => {
      const earned = b.unlock.every(p => state.completedPhases[p]);
      const node = el("div", { class: `badge ${earned ? "is-earned" : "is-locked"}` },
        el("div", { class: "badge__art" }, earned ? b.icon : "🔒"),
        el("h3", { class: "badge__name" }, b.name),
        el("p", { class: "badge__desc" }, b.desc)
      );
      grid.appendChild(node);
    });
  }

  /* ---------- QUOTE ROTATION ---------- */
  function rotateQuote() {
    const q = $("#quote");
    let idx = Math.floor(Math.random() * QUOTES.length);
    function next() {
      q.style.opacity = "0";
      setTimeout(() => {
        q.innerHTML = `<span class="qmark">&ldquo;</span> ${QUOTES[idx]}`;
        q.style.opacity = "1";
        idx = (idx + 1) % QUOTES.length;
      }, 360);
    }
    next();
    setInterval(next, 12000);
    q.style.transition = "opacity 0.5s ease";
  }

  /* ---------- WIRING ---------- */
  function bindNav() {
    $$(".chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const view = chip.dataset.view;
        setView(view);
        if (view === "calculators") renderCalculatorsView();
        if (view === "stack") renderStackView();
        if (view === "badges") renderBadgesView();
      });
    });
  }
  function bindModal() {
    $("#modal-continue").addEventListener("click", () => { closeModal(); nextPhase(); });
    $$("#phase-complete-modal [data-close]").forEach(b => b.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }
  function bindReset() {
    $("#reset-btn").addEventListener("click", () => {
      if (!confirm("Reset all progress? This cannot be undone.")) return;
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(DEFAULT_STATE);
      saveState();
      bootRender();
      toast("Progress reset.");
    });
  }

  /* ---------- BOOT ---------- */
  function bootRender() {
    state._lastLevel = levelFromXp(state.xp);
    renderHud();
    renderRail();
    const phase = PHASES.find(p => p.id === state.activePhaseId) || PHASES[0];
    renderPhase(phase);
    setView(state.activeView || "journey");
    renderWins();
  }
  function init() {
    bootRender();
    bindNav();
    bindModal();
    bindReset();
    bindQuickCalc();
    rotateQuote();
    renderCalculatorsView();
    renderStackView();
    renderBadgesView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
