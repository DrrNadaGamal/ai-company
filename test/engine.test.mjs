import assert from "node:assert/strict";
import { ENQUIRIES, AGENTS, COPY } from "../data.js";
import { createCompany } from "../engine.js";

const ids = new Set(AGENTS.map(a => a.id));
const kpis = new Set(["inbox","replies","quotes","posts","followups"]);
for (const e of ENQUIRIES) {
  assert.ok(e.text.ar && e.text.en, e.id + " text");
  assert.ok(e.customer.ar && e.customer.en, e.id + " customer");
  for (const s of e.steps) {
    assert.ok(ids.has(s.agent), e.id + " agent " + s.agent);
    assert.ok(COPY.ar.status[s.kind] && COPY.en.status[s.kind], e.id + " kind " + s.kind);
    if (s.reply) assert.ok(s.reply.ar && s.reply.en, e.id + " reply langs");
    else assert.ok(s.text && s.text.ar && s.text.en, e.id + " step text");
    if (s.kpi) assert.ok(kpis.has(s.kpi), e.id + " kpi " + s.kpi);
  }
  assert.equal(e.steps[0].agent === "support" || e.steps[0].agent === "sales", true, e.id + " first pickup");
}
const c = createCompany(ENQUIRIES);
c.seed("e1", new Date(Date.now() - 3e6));
let events = 0;
while (c.tick()) events++;
assert.ok(events >= ENQUIRIES.length, "every enquiry entered the inbox");
assert.equal(c.state.items.length, ENQUIRIES.length);
assert.equal(c.state.stats.replies, ENQUIRIES.reduce((n,e)=>n+e.steps.filter(s=>s.kind==="reply").length,0));
assert.ok(c.state.items.every(i => i.stepIndex === i.data.steps.length));
assert.equal(c.tick(), null, "idle when the day is done");
const load = AGENTS.map(a => a.id + ":" + c.agentLoad(a.id).done).join(" ");
console.log("ok —", events, "steps;", JSON.stringify(c.state.stats), "| done per agent:", load);
