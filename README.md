# re:Invent Agent Planner

A polished, working single-page planner for **AWS re:Invent 2026, 30 November – 4 December, Las Vegas** — built as a demo of the multi-agent ideas at the heart of this year's conference.

Pick your interests and a day, and four agents plan it for you:

1. **Scout Agent** — finds sessions matching your interests (keynotes always included).
2. **Planner Agent** — orders them by time and drops any that clash.
3. **Transit Agent** — adds estimated travel time between venues (e.g. The Venetian ↔ MGM Grand, ~20 min by shuttle).
4. **Replan Agent** — when you mark a session as full, swaps in a same-track alternative that fits.

## How to run

No build step, no backend, no API keys.

**Option A — just open it:**

Open `index.html` in any modern browser. It works from `file://` as well as from a web server — the session data is embedded as a fallback in `app.js` for `file://` use, and loaded live from `data/sessions.json` over HTTP(S).

**Option B — serve it locally:**

```bash
cd muse-test
python3 -m http.server 8000
# then open http://localhost:8000
```

**Option C — GitHub Pages:**

Push this repo to GitHub and enable Pages from the `main` branch (root folder). The app is plain HTML/CSS/JS with relative paths, so it works as-is.

## Features

- Interest picker: AI Agents, Bedrock / AgentCore, Security, Data & AI, Voice, Games.
- Day selector: Mon 30 Nov – Fri 4 Dec 2026.
- Session catalogue with search and filters by track and venue.
- "Generate my plan" with a step-by-step multi-agent run log (Scout → Planner → Transit → Replan).
- Agenda timeline with times, venue, session code, and travel estimates between venues.
- "Mark as full / replan" on every planned session — the Replan Agent swaps in a same-track alternative.
- Plan saved to `localStorage` (per browser, per day) and restored on reload.
- Copy plan summary to clipboard, and export the plan as a `.ics` calendar file (America/Los_Angeles).
- Responsive, accessible design (keyboard-friendly, `aria-live` run log, visible focus states) in a dark, AWS-inspired style. No external images or fonts, so it works offline.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The app shell: setup, agent log, agenda, catalogue, keynotes. |
| `styles.css` | All styling — dark theme, responsive, no external assets. |
| `app.js` | All logic: loading, filtering, the four agents, replan, save/copy/.ics export. |
| `data/sessions.json` | The session catalogue (canonical data source). |
| `docs/ARCHITECTURE.md` | How the four agents map to real AWS concepts, and how to wire this demo to a real Bedrock AgentCore agent later. |
| `.gitignore` | Minimal ignores for local tooling. |

## Sample-times disclaimer

**Session times — check the official AWS Events app / session catalogue for confirmed times.**

Keynote times in this app are the published times (see the Keynotes section in `index.html`). Breakout times were corrected on 1 December 2026 from the AWS Builder Center AI playbook (official catalogue read 12 November 2026). Four sessions not in that playbook — IND383, AWS127, IND3348 and IND392 — remain sample times (`*` in the agenda and catalogue, `sampleTime: true` in `data/sessions.json`). Check the official AWS Events app / session catalogue for confirmed times and repeats before travelling to a room. Travel times between venues are estimates.

## Verified context used

- re:Invent 2026: 30 Nov – 4 Dec 2026, Las Vegas. Venues: The Venetian, Caesars Forum, Caesars Palace, Encore, MGM Grand, Wynn. AI/ML track at MGM Grand Mon–Wed.
- Keynotes, all at The Venetian Hall D: Developer (Mon 30 Nov 19:30–20:45, Marc Brooker), CEO (Tue 1 Dec 08:30–10:45, Matt Garman, with Sam Altman), Data & AI (Wed 2 Dec 08:30–10:00, Dr Swami Sivasubramanian), Partner (Wed 2 Dec 15:00–16:00, Dr Ruba Borno), Technical Innovations (Thu 3 Dec 08:30–10:00, Matt Wood and others).
- Session codes in the catalogue are real re:Invent 2026 codes (AIM439-R, AIM407-R, AIM337-R, AIM3324, AIM212, AIM303, AIM452, AIM436-R, AIM308-R, AIM220, AIM352, AIM3308, SEC398, COP402-R, NET321-R, STG301, ARC315-R, ARC312-R, IND3348, IND383, IND392, AWS127). Their times are the corrected catalogue times noted above, except IND383, AWS127, IND3348 and IND392, which remain sample times.

## Privacy

No data leaves your browser. There is no backend, no analytics, and no API key. Your plan is stored only in your browser's local storage.

---

Demo project for AWS re:Invent 2026. Not affiliated with or endorsed by Amazon Web Services.
