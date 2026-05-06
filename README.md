# The Practice Path

A premium, interactive web app that walks chiropractors and clinicians step-by-step through building a functional medicine + applied kinesiology practice — from vision to scaling team.

**Live:** https://practice-path.vercel.app

## What's inside

- **11 phases** from Vision & Foundation to Team & Growth — each with action steps, pro tips, templates, and pillar-specific calculators inline.
- **6 calculators** — Startup Capital, Build-Out Estimator, Revenue Projection, Break-Even Visits, Marketing ROI, Visit Pricing Builder. Live, persistent.
- **Tech stack gallery** — Jane, Calendly, Stripe, Evexia, Fullscript, Loom, WordPress, and the rest of the cash-pay-clinic toolkit.
- **Progress system** — XP per step, levels, badges, confetti, synth chimes, phase-complete medals. Saves to localStorage automatically.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page scaffold |
| `styles.css` | Premium dark theme — glassmorphism, ambient orbs, animations |
| `data.js` | Phase content, calculator definitions, stack, badges, quotes |
| `app.js` | Render, progress, FX, calculators, audio |

Pure static — no build step. Open `index.html` directly or serve any folder.

## Local preview

```sh
python3 -m http.server 5731
# then open http://localhost:5731
```
