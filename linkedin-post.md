# LinkedIn drafts — AgriGen AI

**Publishing rule (Arslan's instruction, updated 2026-12-30):** Post 1 (client requirement → product, skills, challenging task) first. Post 2 (demo video) 1.5–2 hours later — never back-to-back. Also add the project with PDF to LinkedIn Projects and Featured.

---

## Post 1 — Client requirement → product (publish first)

🚀 From a client requirement to a working product — I built AgriGen AI, a Generative AI crop advisor for Pakistani farmers.

📋 The requirement was clear, and it was not easy:
A farmer should be able to describe their field in simple words — crop, growth stage, soil, water availability, and visible symptoms like yellowing leaves, rust, whitefly or wilting — and instantly receive a complete, practical advisory in English or Roman Urdu. No technical language. No complicated forms. Something a real farmer in Pakistan could actually use.

🌱 So I built AgriGen AI. It generates:
✅ Likely issue, explained in plain language
✅ Immediate actions for today
✅ Fertilizer plan (urea / DAP / potash, split doses)
✅ Irrigation plan matched to crop and water source
✅ Pest & disease prevention steps
✅ A 7-day action checklist

Farmers can also just type their question in the "Ask AgriGen AI" chat — "Meri gandum ke patte peele ho rahe hain, kya karoon?" — and get a conversational advisory back, follow-ups included. The product also includes a symptom checker, a fertilizer bag calculator, a farm dashboard with a crop health score, sample mandi insights, and a downloadable advisory report.

🛠️ Skills I used to build this product:
Generative AI architecture · AI chatbots · JavaScript · HTML/CSS · Responsive Web Design · AI Product Design · Prompt/LLM Architecture · Technical Writing

🧠 Honestly, this was a challenging task. Designing for low-literacy users, generating advice in Roman Urdu, keeping the product honest about its limits, and making it work offline with no API key — every decision mattered. The advisories run on a transparent local knowledge engine behind a clean generateAdvisory() interface, designed so it can be swapped for an LLM API with retrieval over verified agronomy sources. Sample data is labelled as sample, and every advisory tells the farmer to confirm doses with their local agriculture extension officer.

📦 I packaged it like a real product: client-style requirements, a PDF project brief, screenshots, a screen-recorded demo video, and a full GitHub README.

Full project on GitHub: [GITHUB_REPO_URL]

📄 Project brief (PDF) is also in the Featured and Projects sections of my profile.

🎥 Demo video coming in my next post — watch a farmer type a question and AgriGen AI answer it live.

I'd love feedback from people in agri-tech, AI products, or farming communities in Pakistan. What would make this genuinely useful in the field?

— Arslan Yousaf, BS Artificial Intelligence

#GenerativeAI #ArtificialIntelligence #AgriTech #AIChatbot #Pakistan #BuildInPublic #WebDevelopment #AIProducts

---

## Post 2 — Demo video (publish 1.5–2 hours after Post 1)

🎥 AgriGen AI in action — watch a farmer type a question and get an instant advisory.

In my previous post I shared how I built AgriGen AI from a client requirement. Here is the live demo 👇

A farmer types in Roman Urdu: "Meri gandum ke patte peele ho rahe hain, kya karoon?" — and AgriGen AI streams back a complete advisory: likely issue, immediate actions, fertilizer and irrigation plans, prevention steps, and a 7-day checklist. Then a follow-up: "5 acre gandum ke liye kitni urea aur DAP daloon?" — answered with exact bag quantities, verified in the fertilizer calculator.

🌐 Language is a feature, not a translation layer. Advisories generate in English or Roman Urdu because that's how farmers actually talk about their fields.

🛡️ Honesty is part of the UX. Sample mandi data is labelled "sample". There are no accuracy claims. Every advisory ends by telling the farmer to confirm doses with their local agriculture extension officer. When your user can lose a season's income from bad advice, guardrails are not optional.

📄 Project brief (PDF) and full source code: [GITHUB_REPO_URL]

Next on my roadmap: LLM integration with retrieval, Urdu voice input/output, photo-based leaf symptom detection, and a WhatsApp channel for farmers without browsers.

If you're hiring or collaborating in AI automation, chatbots, or AI product development — my inbox is open.

— Arslan Yousaf

#GenerativeAI #AgriTech #ArtificialIntelligence #Pakistan #BuildInPublic #AIChatbot

---

## LinkedIn Projects section entry

**Title:** AgriGen AI — Generative AI Crop Advisor for Pakistani Farmers

**Description:** A GenAI-ready web app that turns simple field observations (crop, growth stage, soil, water, symptoms) into a complete bilingual (English / Roman Urdu) crop advisory: likely issue, immediate actions, fertilizer and irrigation plans, pest/disease prevention, and a 7-day checklist. Includes an "Ask AgriGen AI" chat (type a question in Roman Urdu or English, get a streamed conversational advisory with follow-ups), a farm dashboard with crop health score, symptom checker, fertilizer calculator, sample mandi price insights, and downloadable reports. Built with HTML, CSS and vanilla JavaScript; the demo uses a transparent local knowledge engine behind a clean generateAdvisory() interface designed for LLM API integration with retrieval and safety guardrails. Packaged with client-style requirements, a PDF project brief, screenshots and a demo video. Honest-by-design: sample data is labelled and advisories direct farmers to confirm doses with their local agriculture extension officer.

**Skills:** Generative AI · Artificial Intelligence · JavaScript · HTML/CSS · Responsive Web Design · AI Product Design · Prompt/LLM Architecture · Technical Writing

**Project URL:** [GITHUB_REPO_URL]

**Media:** docs/AgriGen-AI-Project-Brief.pdf + assets/agrigen-ai-demo.mp4 + screenshots

---

## Featured section description

🌱 AgriGen AI — Generative AI Crop Advisor for Pakistani Farmers. Demo video, PDF project brief and full source code: [GITHUB_REPO_URL]
