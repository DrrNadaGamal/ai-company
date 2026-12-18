// The company's operating logic. No DOM, no network: it runs in the page for
// anyone who opens the link, and the same file is unit-tested with node.

export function createCompany(enquiries, opts = {}) {
  const now = opts.now || (() => new Date());
  const state = {
    items: [],            // enquiries in the shared inbox
    feed: [],             // activity log, newest last
    pool: enquiries.map((e) => ({ data: e, used: false })),
    stats: { inbox: 0, replies: 0, quotes: 0, posts: 0, followups: 0 },
    seq: 0,
  };

  function makeItem(data, arrivedAt) {
    state.seq += 1;
    return {
      key: `${data.id}-${state.seq}`,
      data,
      stepIndex: 0,
      arrivedAt,
      doneAt: null,
      replies: [],
    };
  }

  function record(item, step, at) {
    const entry = { agent: step.agent, kind: step.kind, text: step.text || step.reply, at, key: `${item.key}-${item.stepIndex}` };
    state.feed.push(entry);
    if (step.kpi && state.stats[step.kpi] !== undefined) state.stats[step.kpi] += 1;
    if (step.reply) item.replies.push({ agent: step.agent, text: step.reply });
    return entry;
  }

  // Apply one step of one enquiry. Returns what happened, or null when idle.
  function tick(at = now()) {
    const open = state.items.find((i) => i.stepIndex < i.data.steps.length);
    if (open) {
      const step = open.data.steps[open.stepIndex];
      open.stepIndex += 1;
      if (open.stepIndex >= open.data.steps.length) open.doneAt = at;
      const entry = record(open, step, at);
      return { type: "step", item: open, step, entry };
    }
    const next = state.pool.find((p) => !p.used);
    if (!next) return null;
    next.used = true;
    const item = makeItem(next.data, at);
    state.items.push(item);
    state.stats.inbox += 1;
    return { type: "arrive", item };
  }

  // Replay a whole enquiry at a past time (used for the morning's history).
  function seed(id, startAt, gapMs = 150000, upto = Infinity) {
    const found = state.pool.find((p) => p.data.id === id);
    if (!found || found.used) return null;
    found.used = true;
    const item = makeItem(found.data, startAt);
    state.items.push(item);
    state.stats.inbox += 1;
    found.data.steps.slice(0, upto).forEach((step, i) => {
      item.stepIndex = i + 1;
      const at = new Date(startAt.getTime() + i * gapMs);
      record(item, step, at);
      if (item.stepIndex >= found.data.steps.length) item.doneAt = at;
    });
    return item;
  }

  function owner(item) {
    const last = item.data.steps[Math.max(0, item.stepIndex - 1)];
    return last ? last.agent : null;
  }

  function remaining(item) {
    return item.data.steps.length - item.stepIndex;
  }

  function agentLoad(agentId) {
    let queue = 0;
    let done = 0;
    let current = null;
    for (const item of state.items) {
      const remainingSteps = item.data.steps.slice(item.stepIndex);
      queue += remainingSteps.filter((s) => s.agent === agentId).length;
      done += item.data.steps.slice(0, item.stepIndex).filter((s) => s.agent === agentId).length;
      if (!current && remainingSteps[0] && remainingSteps[0].agent === agentId && item.stepIndex > 0) {
        current = item;
      }
    }
    return { queue, done, current };
  }

  return { state, tick, seed, owner, remaining, agentLoad };
}
