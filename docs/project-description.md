# AgriGen AI — Project Description

**AgriGen AI** is a Generative AI crop advisor concept for Pakistani farmers, built as a complete, working portfolio project by **Arslan Yousaf** (BS Artificial Intelligence).

## What it does

A farmer opens the app and describes their field in plain words: which crop (wheat, cotton, rice, maize, sugarcane or vegetables), what growth stage it is at, the soil type, how they irrigate, and what symptoms they can see — yellowing leaves, spots, wilting, holes, white insects, orange rust powder, dry cracked soil, standing water, leaf curling. They set how severe it looks and choose English or Roman Urdu.

AgriGen AI then generates a structured advisory:

- **Likely issue** with plain-language reasoning and a symptom-match indicator
- **Immediate actions** for today
- **Fertilizer plan** (urea/DAP/potash per acre, split-dose guidance)
- **Irrigation plan** matched to crop and water source
- **Pest & disease prevention** steps
- **Stage-specific tip** and a **7-day action checklist**
- A clear **safety disclaimer** to confirm doses with the local agriculture extension officer

Around the advisor sit a farm dashboard (crop health score, guidance cards, risk alert, sample soil-moisture chart), a symptom checker that ranks likely causes, a fertilizer bag calculator, and a sample mandi price trend view. The advisory can be downloaded, copied, or printed as a PDF report.

## How it is built

- **Frontend:** semantic HTML, modern CSS (custom properties, grid, responsive + print styles), vanilla JavaScript — no framework, no build step, runs offline.
- **Demo advisory engine:** a transparent local knowledge base. Symptoms are matched against known cause patterns (nitrogen deficiency, rust/fungal disease, insect pests, water stress, waterlogging); fertilizer and irrigation plans come from per-crop rules adjusted for soil and water source; all copy is templated bilingually.
- **GenAI-ready architecture:** generation sits behind a single `generateAdvisory(input)` contract returning a structured advisory object. In production, that module becomes an LLM API call grounded with retrieval over verified agronomy references, with dose-safety guardrails and human escalation — the UI and product flow stay the same.
- **Showcase assets:** headless-browser screenshots (desktop + mobile), an FFmpeg-produced captioned demo video, and a ReportLab-generated PDF project brief.

## Why it matters

The project demonstrates end-to-end AI product thinking for a real Pakistani use case: designing for low-literacy, bilingual users; structuring generated output so it is actionable and safe; being honest about demo data and model limits; and packaging the work professionally (README, requirements, brief, video) the way a client or employer would expect.

## Honest limitations

This is a portfolio demo, not a deployed product and not a substitute for expert agronomy advice. It does not call a live LLM, does not use live weather or mandi data (sample data is labelled), and makes no accuracy claims. The roadmap — LLM integration with retrieval, Urdu voice I/O, photo-based detection, live feeds, and a WhatsApp channel — is documented in the README.
