# 🌱 AgriGen AI — Generative AI Crop Advisor for Pakistani Farmers

AgriGen AI is a GenAI-ready web application that turns simple field observations — crop, growth stage, soil type, water availability and visible symptoms — into a clear, step-by-step crop advisory in **English or Roman Urdu**.

It is built as a portfolio project by **Arslan Yousaf** (BS Artificial Intelligence) to demonstrate how Generative AI product design can serve Pakistan's farming community: low-literacy-friendly inputs, bilingual output, and honest, safety-first advice.

> **Honesty note:** This is a working portfolio demo, not a deployed commercial product. The shipped demo generates advisories with a transparent local knowledge/rule engine so it runs offline with no API key. The architecture is designed so that engine can be swapped for an LLM API. All market/moisture data in the demo is clearly labelled sample data. Advisories always direct farmers to confirm doses with their local agriculture extension officer.

## Screenshots

| Dashboard | AI Advisor | Mobile |
|---|---|---|
| ![Dashboard](assets/screenshot-dashboard.png) | ![AI Advisor](assets/screenshot-advisor.png) | ![Mobile](assets/screenshot-mobile.png) |

![Ask AgriGen AI chat](assets/screenshot-chat.png)

▶️ Demo video (real interactive screen recording — a farmer types questions in Roman Urdu and AgriGen AI answers in chat): [`assets/agrigen-ai-demo.mp4`](assets/agrigen-ai-demo.mp4) · 📄 Project brief: [`docs/AgriGen-AI-Project-Brief.pdf`](docs/AgriGen-AI-Project-Brief.pdf)

## The problem

Smallholder farmers in Pakistan often spot a crop problem (yellowing, rust, whitefly, wilting) but cannot quickly reach an agriculture officer, and most agri-tech tools assume English literacy, smartphones with data plans, and technical vocabulary. Wrong or late action — a missed spray window, one heavy urea dose, irrigation at the wrong stage — directly costs yield and income.

## Product requirements (client-style brief)

The full brief is in [`docs/client-requirements.md`](docs/client-requirements.md). In short, the product must:

1. Let a farmer describe a field in plain words (crop, stage, soil, water, symptoms) — no technical terms required.
2. Generate a complete advisory: likely issue, immediate actions, fertilizer plan, irrigation plan, pest/disease prevention, and a 7-day action checklist.
3. Speak the farmer's language: English and Roman Urdu output.
4. Include a symptom checker that ranks likely causes by symptom match.
5. Include a fertilizer calculator (acres × crop × soil fertility → bag estimates).
6. Work as a fast, responsive, mobile-first web app with no build step.
7. Be honest and safe: label sample data, avoid false precision, and always recommend confirming with the local extension officer.
8. Be GenAI-ready: a clean advisory-generation interface that can call an LLM API in production.

## Features

- **Ask AgriGen AI (chat)** — the farmer types a question in Roman Urdu or English ("Meri gandum ke patte peele ho rahe hain, kya karoon?"), sees a typing indicator, and gets a streamed conversational advisory. Follow-ups work conversationally ("5 acre gandum ke liye kitni urea aur DAP daloon?" → total bags), with crop/acreage remembered across the conversation and clickable example questions.
- **Farm dashboard** — crop health score ring, irrigation/fertilizer guidance cards, risk alert, sample soil-moisture chart.
- **AI Crop Advisor** — 6 crops (wheat, cotton, rice, maize, sugarcane, vegetables), growth stage, soil type, irrigation source, selectable symptoms, severity slider, English/Roman Urdu toggle.
- **Structured generated advisory** — likely issue with reasoning, immediate actions, per-acre fertilizer plan, irrigation plan, prevention steps, stage tip, 7-day checklist, safety disclaimer.
- **Symptom Checker** — tap symptoms, get ranked likely causes with match %, send them straight into the advisor.
- **Fertilizer Calculator** — land size, crop and soil fertility → urea/DAP/potash bag estimates.
- **Mandi Price Insight** — sample price trend chart (clearly labelled demo data) showing how live mandi data would be presented.
- **Report export** — download the advisory as a text report, copy it, or print / save as PDF.
- **Accessible & responsive** — labelled controls, keyboard-friendly chips, mobile layout, print stylesheet.

## Tech stack

- HTML5, CSS3 (custom properties, grid, responsive design, print styles)
- Vanilla JavaScript (ES6+) — no framework, no build step, works offline from `file://`
- SVG data visualisation (health ring, mandi trend chart), CSS bar chart
- Python + ReportLab (project brief PDF), Playwright/Chromium (screenshots), FFmpeg (demo video)

## Architecture

```
Farmer input (crop, stage, soil, water, symptoms, severity, language)
        │
        ▼
generateAdvisory(input) ──► structured advisory object
        │                     { issue, actions, fertilizer, irrigation,
        │                       prevention, checklist, disclaimer }
        ├── Demo engine (shipped): transparent local knowledge base
        │   (symptom → cause ranking, per-crop fertilizer/water rules,
        │    bilingual templates) — offline, deterministic, explainable
        └── Production path: LLM API call with the same input/output
            contract + retrieval over verified agronomy references,
            guardrails, and extension-officer escalation
        │
        ▼
Rendered advisory + downloadable/printable report
```

The key design decision: the UI never depends on *how* the advisory is generated. Swapping the local engine for a hosted LLM (with retrieval over trusted agronomy sources and strict dose-safety guardrails) requires changing one module, not the product.

## Run it

No installation needed:

```bash
git clone <repo-url>
cd agrigen-ai
# open index.html in any browser, or serve it:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project documents

- [`docs/client-requirements.md`](docs/client-requirements.md) — client-style requirements & acceptance criteria
- [`docs/project-description.md`](docs/project-description.md) — full project description / case study
- [`docs/AgriGen-AI-Project-Brief.pdf`](docs/AgriGen-AI-Project-Brief.pdf) — printable project brief

## Roadmap

- [ ] LLM API integration with retrieval over verified agronomy references
- [ ] Urdu script + voice input/output for low-literacy users
- [ ] Photo-based symptom detection (leaf image classification)
- [ ] Live weather and mandi price feeds
- [ ] WhatsApp bot channel for farmers without browsers
- [ ] Soil-test report upload and interpretation

## Author

**Arslan Yousaf** — BS Artificial Intelligence. Portfolio work in AI automation, chatbots, responsive web interfaces and e-commerce operations.

## Disclaimer

AgriGen AI is a demonstration project. Its advisories are educational estimates, not a substitute for a soil test or advice from a qualified agriculture extension officer. Always confirm pesticide and fertilizer doses locally before use.
