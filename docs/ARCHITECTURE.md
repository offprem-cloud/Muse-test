# Architecture — re:Invent Agent Planner

This app is a **client-side simulation** of a multi-agent system. There is no backend, no API key, and no data leaves the browser. The four agents are plain JavaScript functions in `app.js`, operating on the session catalogue in `data/sessions.json`. The point of the demo is to show the *shape* of the system — each agent has one job, a clear input and output, and a visible log — so it maps cleanly onto the real AWS agent stack below.

## The four agents in this demo

| Agent | Job in the demo | Where it lives |
| --- | --- | --- |
| **Scout Agent** | Filters the catalogue for the selected day and interests. Keynotes are always included. Logs how many matches it found and their codes. | `generatePlan()` — `matchesInterests()` in `app.js` |
| **Planner Agent** | Sorts matches by start time, drops any session that overlaps one already chosen, and logs each clash it resolves. Also handles "Add to plan" from the catalogue. | `generatePlan()` / `addToPlan()` in `app.js` |
| **Transit Agent** | Looks at consecutive sessions, estimates travel between venues from the `TRANSIT` table, and flags moves where the gap is tight. Same venue = no travel. | `transitMinutes()` in `app.js` |
| **Replan Agent** | When a session is marked full, finds a same-track alternative on the same day that does not clash with the rest of the plan, and swaps it in. If none fits, it says so instead of inventing one. | `replan()` in `app.js` |

Data flow: `data/sessions.json` (canonical) → `loadSessions()` in `app.js` → in-memory `sessions` array → Scout → Planner → Transit → rendered agenda. The plan is persisted to `localStorage` under `reinvent-planner-plan-v1` and restored on reload. The `.ics` export and clipboard copy are pure client-side transforms of the same plan.

A note on `file://`: browsers block `fetch()` of local files, so `app.js` contains a byte-identical fallback copy of the catalogue (injected from `data/sessions.json`). Over HTTP(S) — including GitHub Pages — the JSON file is loaded live and the fallback is not used.

## How each agent maps to real AWS concepts

### Scout Agent → Bedrock AgentCore Runtime + knowledge retrieval

In production, the Scout would be an agent running on **Amazon Bedrock AgentCore Runtime**: a managed place to run an agent with a durable identity, session memory, and tool access, without managing the servers underneath it. Instead of filtering a static JSON file, it would call tools to query the live session catalogue — for example a **RAG** pipeline over the catalogue (the approach in session AIM308-R, "A Knowledge Assistant on Bedrock") or **S3 Vectors** (STG301) for fast similarity search over session descriptions. The demo's `topics` array on each session is the stand-in for that retrieval layer: a tiny, hand-built embedding of "what this session is about".

### Planner Agent → Strands Agents orchestration

The Planner is the orchestrator. In the real stack this is the **Strands Agents** pattern (AIM407-R, AIM337-R, AIM3324): a central agent that plans, delegates to specialist sub-agents (Scout, Transit, Replan), and owns the final ordering. Strands gives you the loop — model, tools, memory, guardrails — as composable pieces, so the Planner's "drop the clash, log why" rule in this demo becomes a tool call plus a traceable reasoning step in production. The multi-agent question the demo sidesteps — orchestration (one boss agent) vs choreography (agents passing work to each other) — is exactly what ARC312-R compares.

### Transit Agent → MCP tools for session / venue data

The Transit Agent's only real knowledge is a table of venues and estimated travel times. In production that knowledge would come from **tools exposed over MCP (Model Context Protocol)** — the subject of COP402-R (MCP, ACP and A2A) — for example a venue/shuttle tool and a maps tool, each with its own auth and rate limits. The demo's `TRANSIT` table is a stub for those tools: same interface (venue in, minutes out), no network. **NET321-R** (protecting MCP endpoints on AgentCore Gateway) is the reason you would put those tools behind a gateway rather than letting the agent call them directly: auth, throttling, and inspection at the boundary.

### Replan Agent → Guardrails and evaluation

Replan is where the system earns trust. Its rules in the demo — same track, same day, no new clash, and *admit it* when no alternative fits — are a miniature version of **guardrails and evaluation** (AIM303, AIM452):

- **Guardrails:** the agent may only swap in a real session from the catalogue; it may never invent a session, a time, or a venue. In production, Bedrock Guardrails would enforce the same constraint on model output (no hallucinated session codes, no times outside the catalogue).
- **Evaluation:** the log is the audit trail. Every decision (found, dropped, swapped, tight move) is recorded in order with the agent's name, so a human can replay the plan and spot a bad call. In production you would score plans against a harness — clash rate, travel feasibility, interest coverage — before shipping a change to the Planner's prompt.
- **Long-running agents (AIM452):** a real Replan Agent would need to live beyond one click — watching for "session full" signals all day and re-planning in the background. AgentCore's long-running execution, checkpoints, and human handoff are the production version of the demo's synchronous `replan()` call.

## How to wire the demo planner to a real AgentCore agent later

1. **Keep the UI.** `index.html` / `styles.css` and the plan rendering stay as they are. The agenda, log, and replan button are the human interface; only the agent calls change.
2. **Replace the catalogue stub with a tool.** Stand up a small MCP server (or an AgentCore Gateway tool) that serves the live session catalogue, venue data, and shuttle times. Point the Scout at it instead of `data/sessions.json`.
3. **Move each agent into AgentCore Runtime.** One runtime per agent (or one runtime with Strands orchestrating the four), each with its own tools, memory, and identity. The run log in the UI maps to AgentCore's observability / tracing output.
4. **Add guardrails first, not last.** Before the Planner can change a plan, add a guardrail that validates every proposed session against the live catalogue and rejects invented codes or times. Add an evaluation harness that replays a set of test days and asserts zero clashes and feasible travel.
5. **Add voice last.** The same four agents can be driven by voice (AIM352, Amazon Nova 2.5 Sonic) once the text loop is trustworthy — "replan my afternoon" should call the same `replan()` path, not a parallel one.

## What this demo deliberately does not do

- No live data: breakout times were corrected 1 Dec 2026 from the AWS Builder Center AI playbook (official catalogue read 12 Nov 2026); four sessions (IND383, AWS127, IND3348, IND392) remain sample times. Travel times are estimates. See the disclaimer in `README.md`.
- No accounts, no tracking, no server: the plan never leaves the browser.
- No model calls: the "agents" are deterministic functions, which is why the demo is reproducible and works offline. That determinism is a feature for a conference demo — and the thing you give up first when you move to real agents, which is why the guardrails section above matters.
