/* re:Invent Agent Planner — no backend, no API keys.
   Data: data/sessions.json is the canonical catalogue.
   FALLBACK_SESSIONS below mirrors it exactly, so opening index.html
   directly (file://) still works where fetch() of a local file is blocked.
   On http(s) — including GitHub Pages — the JSON file is loaded live. */
"use strict";

const FALLBACK_SESSIONS = {"meta":{"dates":"30 November \u2013 4 December 2026","event":"AWS re:Invent 2026","location":"Las Vegas, NV","note":"Keynote times are the published times. Breakout times corrected 1 Dec 2026 from the AWS Builder Center AI playbook (official catalog read 12 Nov 2026); sessions not in that playbook remain SAMPLE times \u2014 check the official AWS Events app / session catalogue for confirmed times and repeats.","timezone":"America/Los_Angeles"},"sessions":[{"code":"Keynote","date":"2026-11-30","day":"Mon","description":"Marc Brooker and AWS engineering leaders on building with AI agents and the developer tools behind them.","end":"20:45","id":"key-dev","isKeynote":true,"level":"All levels","sampleTime":false,"start":"19:30","title":"Developer Keynote","topics":["Keynotes"],"track":"Keynotes","venue":"The Venetian \u2014 Hall D"},{"code":"AIM439-R","date":"2026-11-30","day":"Mon","description":"A hands-on first step with Amazon Bedrock AgentCore: deploy a working agent, wire up tools, and take it live.","end":"10:30","id":"aim439","isKeynote":false,"level":"200","sampleTime":false,"start":"08:30","title":"Getting Started with AgentCore: Ship Your First Agent to Production","topics":["Bedrock","AgentCore","agents"],"track":"Bedrock / AgentCore","venue":"MGM Grand \u2014 Grand 124"},{"code":"AIM407-R","date":"2026-11-30","day":"Mon","description":"How Strands Agents orchestrates specialised agents that plan, call tools, and hand work to each other.","end":"13:00","id":"aim407","isKeynote":false,"level":"300","sampleTime":false,"start":"12:00","title":"Strands Agents: Building Multi-Agent Systems That Actually Ship","topics":["agents","Strands Agents","multi-agent"],"track":"AI Agents","venue":"MGM Grand \u2014 Chairman's 363, Builders' Session 1"},{"code":"AIM212","date":"2026-12-02","day":"Wed","description":"The runtime underneath production agents: durable memory, identity, and long-running execution on AgentCore.","end":"16:00","id":"aim212","isKeynote":false,"level":"300","sampleTime":false,"start":"15:00","title":"Bedrock AgentCore in Depth: Runtime, Memory and Identity","topics":["Bedrock","AgentCore","agents"],"track":"Bedrock / AgentCore","venue":"MGM Grand \u2014 Grand 119"},{"code":"IND383","date":"2026-11-30","day":"Mon","description":"Epic's distributed version control and multi-region ephemeral compute behind millions of Fortnite build and render jobs.","end":"14:30","id":"ind383","isKeynote":false,"level":"300","sampleTime":true,"start":"13:30","title":"An Epic Tale: Hyperscale Storage & Compute for the Fortnite Ecosystem","topics":["Games","hyperscale"],"track":"Games","venue":"The Venetian"},{"code":"COP402-R","date":"2026-11-30","day":"Mon","description":"The protocols that let agents discover tools, call them safely, and collaborate across systems.","end":"17:00","id":"cop402","isKeynote":false,"level":"300","sampleTime":false,"start":"16:00","title":"MCP, ACP and A2A: How Agents Talk to Tools and Each Other","topics":["agents","MCP","A2A","protocols"],"track":"AI Agents","venue":"MGM Grand \u2014 Room 306"},{"code":"AIM352","date":"2026-12-02","day":"Wed","description":"Build a low-latency voice agent with Nova Sonic, from speech-in to speech-out, and deploy it on AWS.","end":"17:00","id":"aim352","isKeynote":false,"level":"300","sampleTime":false,"start":"16:00","title":"Build and Deploy a Voice Agent with Amazon Nova 2.5 Sonic","topics":["Voice","Nova Sonic","agents"],"track":"Voice","venue":"Caesars Forum \u2014 Forum 120, Builders' Session 2"},{"code":"Keynote","date":"2026-12-01","day":"Tue","description":"Matt Garman, CEO of AWS, on the year in cloud and AI \u2014 with Sam Altman (OpenAI), Peter DeSantis, Tony Xu (DoorDash) and Barbara Karuth-Zelle (Allianz).","end":"10:45","id":"key-ceo","isKeynote":true,"level":"All levels","sampleTime":false,"start":"08:30","title":"CEO Keynote","topics":["Keynotes"],"track":"Keynotes","venue":"The Venetian \u2014 Hall D"},{"code":"AIM308-R","date":"2026-11-30","day":"Mon","description":"Build a knowledge assistant on Bedrock that retrieves from your own data and cites its sources.","end":"14:30","id":"aim308","isKeynote":false,"level":"300","sampleTime":false,"start":"13:30","title":"A Knowledge Assistant on Bedrock: RAG That Stays Grounded","topics":["Bedrock","RAG","knowledge bases"],"track":"Data & AI","venue":"MGM Grand \u2014 Chairman's 363, Builders' Session 1"},{"code":"AIM220","date":"2026-12-03","day":"Thu","description":"The latest Bedrock launches and what they mean for builders shipping agents this week.","end":"09:30","id":"aim220","isKeynote":false,"level":"200","sampleTime":false,"start":"08:30","title":"What's New in Amazon Bedrock","topics":["Bedrock","agents"],"track":"Bedrock / AgentCore","venue":"MGM Grand \u2014 Premier 318"},{"code":"AIM337-R","date":"2026-11-30","day":"Mon","description":"A practical session on tool use, agent memory, and guardrails that keep multi-agent systems on track.","end":"13:00","id":"aim337","isKeynote":false,"level":"300","sampleTime":false,"start":"12:00","title":"Strands Agents in Practice: Tools, Memory and Guardrails","topics":["agents","Strands Agents","guardrails"],"track":"AI Agents","venue":"MGM Grand \u2014 Chairman's 363, Code Talk"},{"code":"SEC398","date":"2026-12-01","day":"Tue","description":"How to secure agentic workloads across clouds: identity, tool permissions, and runtime controls.","end":"17:30","id":"sec398","isKeynote":false,"level":"300","sampleTime":false,"start":"16:30","title":"Multicloud Agent Security: Securing Agents Wherever They Run","topics":["Security","agents"],"track":"Security","venue":"Wynn/Encore \u2014 Cristal 2, Red Theater"},{"code":"AWS127","date":"2026-12-01","day":"Tue","description":"A chat with Shawn Layden on how AI has shaped games \u2014 and where agentic AI takes play next.","end":"17:00","id":"aws127","isKeynote":false,"level":"200","sampleTime":true,"start":"16:00","title":"Game On: AI's Past, Present and Future in Video Games","topics":["Games","AI"],"track":"Games","venue":"The Venetian"},{"code":"Keynote","date":"2026-12-02","day":"Wed","description":"Dr Swami Sivasubramanian on data and AI at AWS \u2014 with guests from Delta Air Lines and Cox Automotive.","end":"10:00","id":"key-data-ai","isKeynote":true,"level":"All levels","sampleTime":false,"start":"08:30","title":"Data & AI Keynote","topics":["Keynotes"],"track":"Keynotes","venue":"The Venetian \u2014 Hall D"},{"code":"STG301","date":"2026-11-30","day":"Mon","description":"Vector search built into S3, and how it powers fast, cheap retrieval for RAG and agents.","end":"09:30","id":"stg301","isKeynote":false,"level":"300","sampleTime":false,"start":"08:30","title":"S3 Vectors: Retrieval at Scale for AI Workloads","topics":["S3 Vectors","RAG","retrieval"],"track":"Data & AI","venue":"MGM Grand \u2014 Chairman's 363, Purple Theater"},{"code":"AIM436-R","date":"2026-11-30","day":"Mon","description":"Long-running agents on AgentCore, and the runtime security model that keeps them safe in production.","end":"11:00","id":"aim436","isKeynote":false,"level":"400","sampleTime":false,"start":"10:00","title":"AgentCore Deep Dive: Long-Running Agents and Runtime Security","topics":["Bedrock","AgentCore","agents","Security"],"track":"Bedrock / AgentCore","venue":"MGM Grand \u2014 Boulevard 163"},{"code":"ARC315-R","date":"2026-11-30","day":"Mon","description":"A workshop-style look at retrieval pipelines in production: chunking, ranking, and evaluation.","end":"14:30","id":"arc315","isKeynote":false,"level":"300","sampleTime":false,"start":"12:30","title":"Production Retrieval: RAG Architectures That Hold Up","topics":["RAG","retrieval","knowledge bases"],"track":"Data & AI","venue":"Wynn/Encore \u2014 Cristal 7"},{"code":"Keynote","date":"2026-12-02","day":"Wed","description":"Dr Ruba Borno and Matt Yanchyshyn on the AWS partner ecosystem and building with partners.","end":"16:00","id":"key-partner","isKeynote":true,"level":"All levels","sampleTime":false,"start":"15:00","title":"Partner Keynote","topics":["Keynotes"],"track":"Keynotes","venue":"The Venetian \u2014 Hall D"},{"code":"IND3348","date":"2026-12-02","day":"Wed","description":"Riot Games on AI-assisted post-incident review: linking evidence to claims, with Bedrock AgentCore as the foundation.","end":"17:30","id":"ind3348","isKeynote":false,"level":"300","sampleTime":true,"start":"16:30","title":"A Context Gap, Not a Data Gap: Riot Games Rethinks Incident Learning","topics":["Games","Bedrock","AgentCore","incidents"],"track":"Games","venue":"The Venetian"},{"code":"NET321-R","date":"2026-12-01","day":"Tue","description":"Hands-on hardening for MCP servers exposed through AgentCore Gateway: auth, throttling, and inspection.","end":"17:30","id":"net321","isKeynote":false,"level":"300","sampleTime":false,"start":"15:30","title":"Protecting MCP Endpoints on AgentCore Gateway","topics":["Security","MCP","AgentCore"],"track":"Security","venue":"MGM Grand \u2014 Grand 111"},{"code":"Keynote","date":"2026-12-03","day":"Thu","description":"Matt Wood and AWS engineering leaders on the technical innovations behind this year's launches.","end":"10:00","id":"key-tech","isKeynote":true,"level":"All levels","sampleTime":false,"start":"08:30","title":"Technical Innovations Keynote","topics":["Keynotes"],"track":"Keynotes","venue":"The Venetian \u2014 Hall D"},{"code":"AIM452","date":"2026-12-03","day":"Thu","description":"What changes when an agent runs for hours, not seconds: checkpoints, recovery, and human handoff.","end":"15:30","id":"aim452","isKeynote":false,"level":"300","sampleTime":false,"start":"14:30","title":"Long-Running Agents: From Demo to Durable Workloads","topics":["agents","AgentCore","long-running"],"track":"AI Agents","venue":"MGM Grand \u2014 Boulevard 167"},{"code":"AIM3324","date":"2026-12-02","day":"Wed","description":"Two ways to run a team of agents \u2014 central orchestration or decentralised choreography \u2014 and when to pick each.","end":"17:00","id":"aim3324","isKeynote":false,"level":"400","sampleTime":false,"start":"16:00","title":"Multi-Agent Systems: Orchestration vs Choreography","topics":["agents","multi-agent","orchestration"],"track":"AI Agents","venue":"MGM Grand \u2014 Boulevard 158"},{"code":"ARC312-R","date":"2026-11-30","day":"Mon","description":"A workshop comparing orchestration patterns for multi-agent workflows, with live trade-offs.","end":"14:00","id":"arc312","isKeynote":false,"level":"300","sampleTime":false,"start":"12:00","title":"Orchestration Compared: Designing Multi-Agent Workflows","topics":["agents","multi-agent","orchestration"],"track":"AI Agents","venue":"Wynn/Encore \u2014 Cristal 1"},{"code":"IND392","date":"2026-12-04","day":"Fri","description":"How Roblox runs one of the world's largest interactive platforms, and how agentic AI turns a prompt into a playable experience.","end":"10:00","id":"ind392","isKeynote":false,"level":"300","sampleTime":true,"start":"09:00","title":"From Millions of Gamers to AI at Scale: Roblox's Hybrid AWS Architecture","topics":["Games","AI","hybrid"],"track":"Games","venue":"The Venetian"},{"code":"AIM3308","date":"2026-12-02","day":"Wed","description":"SageMaker HyperPod for large-scale training and inference, and what's new this year.","end":"16:00","id":"aim3308","isKeynote":false,"level":"300","sampleTime":false,"start":"15:00","title":"SageMaker HyperPod: Training and Inference at Scale","topics":["SageMaker","HyperPod","training"],"track":"Data & AI","venue":"Caesars Palace \u2014 Roman I"},{"code":"AIM303","date":"2026-12-02","day":"Wed","description":"Closing the loop on production agents: evaluation harnesses, guardrails, and observability on AgentCore.","end":"11:00","id":"aim303","isKeynote":false,"level":"300","sampleTime":false,"start":"10:00","title":"Building enterprise agent platform on AgentCore","topics":["Bedrock","AgentCore","guardrails","evaluation"],"track":"Bedrock / AgentCore","venue":"MGM Grand \u2014 Chairman's 363, Red Theater"}]};

const DAYS = [
  { date: "2026-11-30", label: "Mon 30 Nov" },
  { date: "2026-12-01", label: "Tue 1 Dec" },
  { date: "2026-12-02", label: "Wed 2 Dec" },
  { date: "2026-12-03", label: "Thu 3 Dec" },
  { date: "2026-12-04", label: "Fri 4 Dec" },
];

const INTERESTS = [
  { id: "ai-agents", label: "AI Agents", tracks: ["AI Agents"], topics: ["agents", "multi-agent", "Strands Agents"] },
  { id: "bedrock", label: "Bedrock / AgentCore", tracks: ["Bedrock / AgentCore"], topics: ["Bedrock", "AgentCore"] },
  { id: "security", label: "Security", tracks: ["Security"], topics: ["Security"] },
  { id: "data-ai", label: "Data & AI", tracks: ["Data & AI"], topics: ["RAG", "retrieval", "knowledge bases", "SageMaker", "S3 Vectors"] },
  { id: "voice", label: "Voice", tracks: ["Voice"], topics: ["Voice", "Nova Sonic"] },
  { id: "games", label: "Games", tracks: ["Games"], topics: ["Games"] },
];

/* Estimated travel between venues (minutes). Labelled as estimates in the UI. */
const TRANSIT = {
  "The Venetian|Caesars Forum": 10,
  "The Venetian|Caesars Palace": 15,
  "The Venetian|Encore": 10,
  "The Venetian|MGM Grand": 20,
  "The Venetian|Wynn": 10,
  "MGM Grand|Caesars Forum": 20,
  "MGM Grand|Caesars Palace": 20,
  "MGM Grand|Encore": 25,
  "MGM Grand|Wynn": 25,
  "Caesars Forum|Caesars Palace": 10,
  "Caesars Forum|Encore": 15,
  "Caesars Forum|Wynn": 15,
  "Caesars Palace|Encore": 15,
  "Caesars Palace|Wynn": 15,
  "Encore|Wynn": 5,
};
const STORAGE_KEY = "reinvent-planner-plan-v1";

let sessions = [];
let plan = []; /* array of session ids, in time order */
let planDay = "2026-11-30";
let runLog = [];

const $ = (id) => document.getElementById(id);
const toMinutes = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const overlaps = (a, b) => toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end);
const sessionById = (id) => sessions.find((s) => s.id === id);
const dayLabel = (date) => (DAYS.find((d) => d.date === date) || {}).label || date;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function venueBase(venue) {
  return venue.split(" — ")[0];
}
function transitMinutes(fromVenue, toVenue) {
  const a = venueBase(fromVenue), b = venueBase(toVenue);
  if (a === b) return 0;
  return TRANSIT[[a, b].sort().join("|")] ?? TRANSIT[[b, a].sort().join("|")] ?? 20;
}
function selectedInterests() {
  return INTERESTS.filter((i) => document.querySelector(`input[data-interest="${i.id}"]`)?.checked);
}
function matchesInterests(session, interests) {
  if (session.isKeynote) return true;
  return interests.some((i) =>
    i.tracks.includes(session.track) ||
    session.topics.some((t) => i.topics.includes(t))
  );
}

/* ---------- Loading ---------- */
async function loadSessions() {
  try {
    const res = await fetch("data/sessions.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    sessions = data.sessions || data;
    $("data-source").textContent = "Catalogue loaded from data/sessions.json.";
  } catch (e) {
    sessions = FALLBACK_SESSIONS.sessions || FALLBACK_SESSIONS;
    $("data-source").textContent = "Catalogue loaded from the built-in copy (file:// mode — data/sessions.json is the same data, used live on GitHub Pages).";
  }
}

/* ---------- Catalogue ---------- */
function renderCatalogue() {
  const q = ($("search").value || "").toLowerCase().trim();
  const track = $("filter-track").value;
  const venue = $("filter-venue").value;
  const list = $("catalogue-list");
  const filtered = sessions
    .filter((s) => s.date === planDay)
    .filter((s) => !track || s.track === track)
    .filter((s) => !venue || venueBase(s.venue) === venue)
    .filter((s) => !q || (s.title + " " + s.code + " " + s.description + " " + s.venue).toLowerCase().includes(q))
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

  $("catalogue-count").textContent = filtered.length + " session" + (filtered.length === 1 ? "" : "s") + " on " + dayLabel(planDay) + ".";
  if (!filtered.length) {
    list.innerHTML = '<p class="empty">No sessions match those filters for this day. Try clearing the search or picking another track.</p>';
    return;
  }
  list.innerHTML = filtered.map((s) => `
    <li class="session-card${s.isKeynote ? " keynote" : ""}">
      <span class="time">${esc(s.start)}–${esc(s.end)}${s.sampleTime ? " *" : ""}</span>
      <div>
        <h3>${esc(s.title)}</h3>
        <p><span class="code">${esc(s.code)}</span> · ${esc(s.venue)} · Level ${esc(s.level)}</p>
        <p>${esc(s.description)}</p>
        <p class="tag-row"><span class="tag">${esc(s.track)}</span>${s.isKeynote ? '<span class="tag">Keynote</span>' : ""}</p>
      </div>
      <div class="actions">
        <button class="btn secondary small" data-add="${esc(s.id)}" ${plan.includes(s.id) ? "disabled" : ""}>
          ${plan.includes(s.id) ? "In your plan" : "Add to plan"}
        </button>
      </div>
    </li>`).join("");
  list.querySelectorAll("[data-add]").forEach((btn) => btn.addEventListener("click", () => addToPlan(btn.dataset.add)));
}

function addToPlan(id) {
  const s = sessionById(id);
  if (!s || plan.includes(id)) return;
  const clash = plan.map(sessionById).find((p) => overlaps(p, s));
  if (clash) {
    log("Planner Agent", `Skipped adding “${s.title}” — it clashes with “${clash.title}” (${clash.start}–${clash.end}).`, "warn");
  } else {
    plan.push(id);
    plan.sort((a, b) => toMinutes(sessionById(a).start) - toMinutes(sessionById(b).start));
    log("Planner Agent", `Added “${s.title}” (${s.start}–${s.end}) to your plan.`, "good");
  }
  savePlan(); renderPlan(); renderCatalogue();
}

/* ---------- Multi-agent plan generation ---------- */
function log(agent, text, kind) {
  runLog.push({ agent, text, kind: kind || "" });
  renderLog();
}
function renderLog() {
  $("run-log").innerHTML = runLog.map((e) => `<li class="${esc(e.kind)}"><span class="agent">${esc(e.agent)}</span><strong>${esc(e.text)}</strong></li>`).join("");
}

function generatePlan() {
  const interests = selectedInterests();
  runLog = [];
  plan = [];
  if (!interests.length) {
    log("Scout Agent", "No interests picked — pick at least one interest so I know what to look for.", "warn");
    renderLog(); renderPlan(); return;
  }
  log("Scout Agent", `Scanning ${dayLabel(planDay)} for ${interests.map((i) => i.label).join(", ")} — keynotes are always included.`);
  const candidates = sessions
    .filter((s) => s.date === planDay && matchesInterests(s, interests))
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
  log("Scout Agent", `Found ${candidates.length} matching session${candidates.length === 1 ? "" : "s"}: ${candidates.map((s) => s.code).join(", ") || "none"}.`);

  const chosen = [];
  for (const s of candidates) {
    const clash = chosen.find((c) => overlaps(c, s));
    if (clash) {
      log("Planner Agent", `Dropped “${s.title}” (${s.start}–${s.end}) — it clashes with “${clash.title}” (${clash.start}–${clash.end}).`, "warn");
      continue;
    }
    chosen.push(s);
  }
  log("Planner Agent", `Ordered ${chosen.length} session${chosen.length === 1 ? "" : "s"} by start time, with no clashes.`);

  for (let i = 1; i < chosen.length; i++) {
    const prev = chosen[i - 1], next = chosen[i];
    const travel = transitMinutes(prev.venue, next.venue);
    const gap = toMinutes(next.start) - toMinutes(prev.end);
    if (travel === 0) {
      log("Transit Agent", `“${next.title}” is at the same venue as the previous session — no travel needed.`);
    } else if (gap >= travel + 5) {
      log("Transit Agent", `Allow ~${travel} min (estimate) from ${venueBase(prev.venue)} to ${venueBase(next.venue)} — you have a ${gap} min gap.`, "good");
    } else {
      log("Transit Agent", `Tight move: ~${travel} min (estimate) from ${venueBase(prev.venue)} to ${venueBase(next.venue)}, but only a ${gap} min gap. Head straight over.`, "warn");
    }
  }
  if (chosen.length < 2) log("Transit Agent", "Only one session in the plan, so no travel to work out.");

  plan = chosen.map((s) => s.id);
  log("Replan Agent", "Standing by — if a session fills up, use “Mark as full” and I will swap in a same-track alternative.");
  savePlan(); renderPlan(); renderCatalogue();
  $("plan-status").textContent = `Plan generated for ${dayLabel(planDay)}: ${plan.length} session${plan.length === 1 ? "" : "s"}.`;
}

/* ---------- Replan ---------- */
function replan(id) {
  const s = sessionById(id);
  if (!s) return;
  log("Replan Agent", `“${s.title}” (${s.code}) is full. Looking for a same-track alternative on ${dayLabel(planDay)}…`);
  const others = plan.map(sessionById);
  const alt = sessions
    .filter((c) => c.date === planDay && c.id !== id && !plan.includes(c.id))
    .filter((c) => c.track === s.track || (s.isKeynote && c.isKeynote))
    .filter((c) => !others.some((p) => p.id !== id && overlaps(p, c)))
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))[0];
  if (!alt) {
    log("Replan Agent", `No same-track alternative fits on ${dayLabel(planDay)}. The session stays in your plan — try another day or interest.`, "warn");
  } else {
    plan = plan.map((x) => (x === id ? alt.id : x));
    plan.sort((a, b) => toMinutes(sessionById(a).start) - toMinutes(sessionById(b).start));
    log("Replan Agent", `Swapped in “${alt.title}” (${alt.code}, ${alt.start}–${alt.end}, ${venueBase(alt.venue)}) in place of “${s.title}”.`, "good");
  }
  savePlan(); renderPlan(); renderCatalogue();
}

/* ---------- Plan rendering / persistence ---------- */
function renderPlan() {
  const list = $("plan-list");
  if (!plan.length) {
    list.innerHTML = '<p class="empty">No plan yet for this day. Pick your interests above and choose “Generate my plan”, or add sessions from the catalogue below.</p>';
    $("plan-status").textContent = "";
    return;
  }
  const items = plan.map(sessionById).filter(Boolean);
  let html = "";
  items.forEach((s, i) => {
    if (i > 0) {
      const prev = items[i - 1];
      const travel = transitMinutes(prev.venue, s.venue);
      const gap = toMinutes(s.start) - toMinutes(prev.end);
      html += travel === 0
        ? `<li class="transit">Same venue — no travel needed.</li>`
        : `<li class="transit">Travel: ~${travel} min (estimate) ${esc(venueBase(prev.venue))} → ${esc(venueBase(s.venue))} · ${gap} min gap</li>`;
    }
    html += `<li class="session-card${s.isKeynote ? " keynote" : ""}">
      <span class="time">${esc(s.start)}–${esc(s.end)}${s.sampleTime ? " *" : ""}</span>
      <div>
        <h3>${esc(s.title)}</h3>
        <p><span class="code">${esc(s.code)}</span> · ${esc(s.venue)} · Level ${esc(s.level)}</p>
        <p>${esc(s.description)}</p>
        <p class="tag-row"><span class="tag">${esc(s.track)}</span>${s.isKeynote ? '<span class="tag">Keynote</span>' : ""}</p>
      </div>
      <div class="actions">
        <button class="btn danger small" data-replan="${esc(s.id)}">Mark as full / replan</button>
      </div>
    </li>`;
  });
  list.innerHTML = html;
  list.querySelectorAll("[data-replan]").forEach((btn) => btn.addEventListener("click", () => replan(btn.dataset.replan)));
  $("plan-status").textContent = `Your plan for ${dayLabel(planDay)}: ${plan.length} session${plan.length === 1 ? "" : "s"}. Saved on this device.`;
}

function savePlan() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ day: planDay, plan })); } catch (e) { /* private mode — plan still works in memory */ }
}
function loadSavedPlan() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && saved.day === planDay && Array.isArray(saved.plan)) {
      plan = saved.plan.filter((id) => sessionById(id));
    }
  } catch (e) { /* ignore corrupt saved data */ }
}

/* ---------- Copy & export ---------- */
function planSummaryText() {
  const items = plan.map(sessionById).filter(Boolean);
  if (!items.length) return "No sessions in my re:Invent plan for " + dayLabel(planDay) + " yet.";
  const lines = [`My AWS re:Invent 2026 plan — ${dayLabel(planDay)} (Las Vegas)`, ""];
  items.forEach((s) => lines.push(`${s.start}–${s.end}  ${s.title} (${s.code}) — ${s.venue}${s.sampleTime ? " *" : ""}`));
  lines.push("", "* Sample time — check the official AWS Events app for confirmed times.");
  return lines.join("\n");
}
async function copyPlan() {
  const text = planSummaryText();
  try {
    await navigator.clipboard.writeText(text);
    $("copy-status").textContent = "Plan copied to clipboard.";
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); $("copy-status").textContent = "Plan copied to clipboard."; }
    catch (err) { $("copy-status").textContent = "Copy failed — select the plan text manually."; }
    ta.remove();
  }
}
function icsDate(date, time) {
  return date.replaceAll("-", "") + "T" + time.replace(":", "") + "00";
}
function exportIcs() {
  const items = plan.map(sessionById).filter(Boolean);
  if (!items.length) { $("copy-status").textContent = "Nothing to export — generate a plan first."; return; }
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const events = items.map((s) => [
    "BEGIN:VEVENT",
    "UID:" + s.id + "@reinvent-planner",
    "DTSTAMP:" + stamp,
    "DTSTART;TZID=America/Los_Angeles:" + icsDate(s.date, s.start),
    "DTEND;TZID=America/Los_Angeles:" + icsDate(s.date, s.end),
    "SUMMARY:" + s.title.replace(/,/g, "\\,") + " (" + s.code + ")",
    "LOCATION:" + s.venue.replace(/,/g, "\\,") + "\\, Las Vegas\\, NV",
    "DESCRIPTION:" + s.description.replace(/,/g, "\\,"),
    "END:VEVENT",
  ].join("\r\n")).join("\r\n");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//reInvent Agent Planner//EN", "CALSCALE:GREGORIAN", events, "END:VCALENDAR"].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "reinvent-plan-" + planDay + ".ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  $("copy-status").textContent = "Calendar file downloaded (.ics).";
}

/* ---------- Wiring ---------- */
function renderDayButtons() {
  $("day-row").innerHTML = DAYS.map((d) => `
    <button type="button" class="day-btn" data-day="${d.date}" aria-pressed="${d.date === planDay}">
      ${d.label}<small>${d.date === "2026-11-30" ? "Developer Keynote" : d.date === "2026-12-01" ? "CEO Keynote" : d.date === "2026-12-02" ? "Data & AI Keynote" : d.date === "2026-12-03" ? "Tech Keynote" : "Final day"}</small>
    </button>`).join("");
  $("day-row").querySelectorAll("[data-day]").forEach((btn) => btn.addEventListener("click", () => {
    planDay = btn.dataset.day; plan = []; runLog = [];
    loadSavedPlan(); renderDayButtons(); renderCatalogue(); renderPlan(); renderLog();
  }));
}
function renderInterestChips() {
  $("interest-chips").innerHTML = INTERESTS.map((i) => `
    <label class="chip"><input type="checkbox" data-interest="${i.id}" ${["ai-agents", "bedrock"].includes(i.id) ? "checked" : ""}> ${i.label}</label>`).join("");
}
function fillFilters() {
  const tracks = [...new Set(sessions.map((s) => s.track))];
  $("filter-track").innerHTML = '<option value="">All tracks</option>' + tracks.map((t) => `<option>${esc(t)}</option>`).join("");
  const venues = [...new Set(sessions.map((s) => venueBase(s.venue)))];
  $("filter-venue").innerHTML = '<option value="">All venues</option>' + venues.map((v) => `<option>${esc(v)}</option>`).join("");
}

document.addEventListener("DOMContentLoaded", async () => {
  renderInterestChips(); renderDayButtons();
  await loadSessions();
  fillFilters();
  loadSavedPlan();
  renderCatalogue(); renderPlan();
  $("generate").addEventListener("click", generatePlan);
  $("clear-plan").addEventListener("click", () => { plan = []; runLog = []; savePlan(); renderPlan(); renderLog(); renderCatalogue(); $("plan-status").textContent = "Plan cleared."; });
  $("copy-plan").addEventListener("click", copyPlan);
  $("export-ics").addEventListener("click", exportIcs);
  $("search").addEventListener("input", renderCatalogue);
  $("filter-track").addEventListener("change", renderCatalogue);
  $("filter-venue").addEventListener("change", renderCatalogue);
});
