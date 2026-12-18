# Nabta — a company where the staff are four AI agents

**نبتة** is a houseplant shop in Cairo with no human staff. Four AI agents run it together: **sales** brings in leads, **customer service** answers them, **content** publishes for the shop, and **follow-up** keeps the pipeline moving. They work one shared inbox and hand work to each other.

**Live demo:** https://ai-company-orpin-two.vercel.app

![Phone, Arabic](docs/mobile-ar.png)

| Desktop, Arabic (RTL) | Activity feed | Phone, English |
|---|---|---|
| ![Desktop](docs/desktop-ar.png) | ![Activity](docs/activity-ar.png) | ![English](docs/mobile-en.png) |

## What the page shows

- **A shared inbox.** Every enquiry arrives from WhatsApp, Instagram, email or the website. The agent whose job it is picks it up, replies, and passes it on when another role is needed.
- **Each agent's own view.** Tap an agent to see only the enquiries that touch that role. Each card shows what the agent is working on right now, how many items are queued for it, and how many steps it has completed.
- **A live activity feed.** Every reply, quote, post and scheduled follow-up lands in the feed with the agent's name and time, so a visitor can watch the four hand work to each other.
- **Numbers that move.** Enquiries in, replies sent, quotes sent, posts published.
- **Arabic and English.** One switch flips language and direction (`dir=rtl`); CSS uses logical properties, so RTL needs no second stylesheet.
- **Phone first.** Single column on a phone, two columns from 960px.

## How the "agents" work

Each enquiry carries a script of steps, and each step belongs to one agent. The engine (`engine.js`) is a small scheduler over that data:

1. An enquiry arrives in the shared inbox (routed by intent: a care question goes to customer service, a bulk order to sales).
2. The owner of the next pending step acts: writes the reply, sends the quote, publishes the post, or sets the follow-up.
3. The step is logged in the feed, the counters move, and the next step's owner takes over.

There are no API keys, no external model calls and no server. The routing and the replies run inside the page, so the link works for anyone who opens it, costs nothing, and needs no setup. Every message is written demo copy: nothing is sent anywhere.

## Files

```
index.html   page shell
styles.css   design tokens, mobile-first layout, RTL-safe rules
data.js      the company: agents, ten enquiries with bilingual copy, UI strings
engine.js    the scheduler: tick, seed, per-agent load (no DOM, unit-tested)
app.js       rendering, language switch, agent filter, play/pause
test/        node test for the engine and the content
docs/        screenshots
```

## Run it

```bash
python3 -m http.server 8080   # then open http://localhost:8080
node test/engine.test.mjs     # engine and content checks
```

## Notes and limits

- Demo data only: ten written enquiries, a fictional shop, no real customers, no outbound messages.
- The agents are rule-based, not a language model. The point of the demo is the company structure (shared data, one job per agent, handoffs), not free-form conversation.
- The page opens on a morning of finished work plus one enquiry mid-flight, then new enquiries walk in while you watch. Reloading starts the day again.
