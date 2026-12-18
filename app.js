import { AGENTS, CHANNELS, ENQUIRIES, COPY } from "./data.js";
import { createCompany } from "./engine.js";

const $ = (id) => document.getElementById(id);
const company = createCompany(ENQUIRIES);
const ui = { lang: "ar", filter: null, playing: true, timer: null, lastArrived: null, animDone: true };

const agentById = Object.fromEntries(AGENTS.map((a) => [a.id, a]));
const t = () => COPY[ui.lang];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const clock = (d) => new Intl.DateTimeFormat(ui.lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", {
  hour: "2-digit", minute: "2-digit", hour12: false,
}).format(d);

// Morning history, so the page opens on a company that is already running.
const base = Date.now();
const mins = (n) => new Date(base - n * 60000);
company.seed("e1", mins(96), 5 * 60000);
company.seed("e2", mins(74), 6 * 60000);
company.seed("e3", mins(51), 4 * 60000);
company.seed("e4", mins(33), 4 * 60000);
company.seed("e5", mins(19), 3 * 60000);
company.seed("e6", mins(9), 3 * 60000);
// One enquiry is mid-flight, so the page opens on work actually in progress.
company.seed("e7", mins(4), 3 * 60000, 1);

function step(force) {
  const ev = company.tick();
  if (!ev) return false;
  if (ev.type === "arrive") {
    ui.lastArrived = ev.item.key;
    ui.animDone = false;
  }
  render();
  return true;
}

function setLang(lang) {
  ui.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("langBtn").textContent = lang === "ar" ? "EN" : "ع";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t()[key]) el.textContent = t()[key];
  });
  $("newEnq").textContent = t().newEnq;
  $("playTxt").textContent = ui.playing ? t().pause : t().play;
  render();
}

function kpiTile(label, value, suffix) {
  return `<div class="kpi"><small>${esc(label)}</small><b data-k="${value}">${value}</b><span>${esc(suffix)}</span></div>`;
}

function renderKpis() {
  const s = company.state.stats;
  $("kpis").innerHTML = [
    kpiTile(t().kInbox, s.inbox, ui.lang === "ar" ? "استفسار" : "total"),
    kpiTile(t().kReplies, s.replies, ui.lang === "ar" ? "رسالة" : "sent"),
    kpiTile(t().kQuotes, s.quotes, ui.lang === "ar" ? "عرض" : "sent"),
    kpiTile(t().kPosts, s.posts, ui.lang === "ar" ? "بوست" : "live"),
  ].join("");
}

function renderAgents() {
  const html = AGENTS.map((a) => {
    const load = company.agentLoad(a.id);
    const working = !!load.current && ui.playing;
    const doing = load.current
      ? (ui.lang === "ar" ? `بيشتغل على: ${load.current.data.customer.ar}` : `On: ${load.current.data.customer.en}`)
      : (ui.lang === "ar" ? t().idle : t().idle);
    return `<button type="button" class="agent${ui.filter === a.id ? " on" : ""}${working ? " working" : ""}" data-agent="${a.id}" style="--ac:${a.color};--acbg:${a.bg}" aria-pressed="${ui.filter === a.id}">
      <span class="spark"></span>
      <span class="av" aria-hidden="true">${a.initial}</span>
      <b>${esc(a.name[ui.lang])}</b>
      <span class="role">${esc(a.role[ui.lang])}</span>
      <span class="doing">${esc(doing)}</span>
      <span class="nums"><span>${esc(t().queue)} <b>${load.queue}</b></span><span>${esc(t().done)} <b>${load.done}</b></span></span>
    </button>`;
  }).join("");
  $("agents").innerHTML = html;
}

function renderInbox() {
  const items = company.state.items.filter((i) => !ui.filter || i.data.steps.some((s) => s.agent === ui.filter));
  const list = items.slice().sort((a, b) => b.arrivedAt - a.arrivedAt).slice(0, 14);
  $("inboxCount").textContent = String(list.length);
  if (!list.length) {
    $("enqs").innerHTML = `<li class="muted">${esc(t().empty)}</li>`;
    return;
  }
  $("enqs").innerHTML = list.map((item) => {
    const a = agentById[company.owner(item)] || AGENTS[0];
    const lastStep = item.data.steps[item.stepIndex - 1];
    const done = item.stepIndex >= item.data.steps.length;
    const fresh = item.key === ui.lastArrived && !ui.animDone;
    const ch = CHANNELS[item.data.channel];
    const tag = done ? `<span class="tag win">${esc(t().handled)}</span>`
      : item.stepIndex === 0 ? `<span class="tag wait">${esc(t().waiting)}</span>`
      : `<span class="tag st" style="--ac:${a.color};--acbg:${a.bg}">${esc(t().status[lastStep.kind])}</span>`;
    const reply = item.replies.length ? item.replies[item.replies.length - 1] : null;
    const ra = reply ? agentById[reply.agent] : null;
    return `<li class="enq${fresh ? " new" : ""}${done ? " done" : ""}">
      <div class="ehead">
        <span class="ch" style="background:${ch.color}">${esc(ch[ui.lang])}</span>
        <span class="who">${esc(item.data.customer[ui.lang])}</span>
        <span class="when">${clock(item.arrivedAt)}</span>
      </div>
      <p class="etext">${esc(item.data.text[ui.lang])}</p>
      ${reply ? `<div class="reply" style="--ac:${ra.color}"><small>${esc(t().replyLabel)} · ${esc(ra.name[ui.lang])}</small><p>${esc(reply.text[ui.lang])}</p></div>` : ""}
      <div class="efoot">
        ${item.stepIndex > 0 ? `<span class="tag st" style="--ac:${a.color};--acbg:${a.bg}">${esc(a.name[ui.lang])} · ${esc(a.role[ui.lang])}</span>` : ""}
        ${tag}
        <span class="mini">${item.stepIndex}/${item.data.steps.length}</span>
      </div>
    </li>`;
  }).join("");
  if (ui.lastArrived && !ui.animDone) ui.animDone = true;
}

function renderFeed() {
  const entries = company.state.feed
    .filter((e) => !ui.filter || e.agent === ui.filter)
    .slice(-40)
    .reverse();
  $("feedCount").textContent = String(entries.length);
  $("acts").innerHTML = entries.map((e) => {
    const a = agentById[e.agent];
    return `<li class="act" style="--ac:${a.color}">
      <span class="dot" aria-hidden="true">${a.initial}</span>
      <p><b>${esc(a.name[ui.lang])}</b> · ${esc(e.text[ui.lang])}</p>
      <time>${clock(e.at)}</time>
    </li>`;
  }).join("");
}

function render() {
  renderKpis();
  renderAgents();
  renderInbox();
  renderFeed();
  $("clearFilter").hidden = !ui.filter;
}

function topUp() {
  if (!company.state.pool.some((p) => !p.used)) {
    company.state.pool.push(...ENQUIRIES.map((e) => ({ data: { ...e, id: `${e.id}-r${Date.now()}` }, used: false })));
  }
}

function play() {
  if (ui.timer) clearTimeout(ui.timer);
  ui.timer = null;
  if (!ui.playing) return;
  const loop = () => {
    if (!step()) topUp();
    ui.timer = setTimeout(loop, 2800);
  };
  ui.timer = setTimeout(loop, 5200); // read the page first, then the team starts moving
}

$("langBtn").addEventListener("click", () => setLang(ui.lang === "ar" ? "en" : "ar"));

$("playBtn").addEventListener("click", () => {
  ui.playing = !ui.playing;
  $("playBtn").setAttribute("aria-pressed", String(ui.playing));
  $("playTxt").textContent = ui.playing ? t().pause : t().play;
  play();
  render();
});

$("newEnq").addEventListener("click", () => {
  // A new enquiry walks in; if the pool is used up, the shop's day repeats.
  topUp();
  if (!ui.playing) {
    ui.playing = true;
    $("playBtn").setAttribute("aria-pressed", "true");
    $("playTxt").textContent = t().pause;
    play();
  }
  step();
});

$("agents").addEventListener("click", (ev) => {
  const btn = ev.target.closest("[data-agent]");
  if (!btn) return;
  const id = btn.dataset.agent;
  ui.filter = ui.filter === id ? null : id;
  render();
});

$("clearFilter").addEventListener("click", () => { ui.filter = null; render(); });

setLang("ar");
play();
