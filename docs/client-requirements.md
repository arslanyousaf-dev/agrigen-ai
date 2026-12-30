# AgriGen AI — Client Requirements

*Realistic product brief / use-case requirements written for this portfolio project. This describes the intended product and its acceptance criteria; it is not a record of a real client engagement.*

## 1. Background

Smallholder farmers in Pakistan frequently face crop problems — nutrient deficiency, rust and other fungal diseases, whitefly and other pests, water stress and waterlogging — but expert help is not always reachable in time. Existing digital tools often assume English literacy and technical vocabulary.

## 2. Product vision

A mobile-first web app where a farmer describes their field in plain words and receives a complete, bilingual (English / Roman Urdu), step-by-step crop advisory they can act on the same day.

## 3. Target users

- Smallholder farmers (primary), especially wheat, cotton, rice, maize, sugarcane and vegetable growers.
- Agriculture extension workers who want a quick structured advisory to share.
- Agri-input retailers and cooperatives (future channel partners).

## 4. Functional requirements

| # | Requirement | Acceptance criteria |
|---|---|---|
| FR1 | Farm dashboard | Shows crop health score, irrigation and fertilizer guidance, and a risk alert; sample data is labelled. |
| FR2 | AI Crop Advisor form | Crop (6 options), growth stage, soil type, irrigation availability, selectable symptoms, severity, language toggle (English/Roman Urdu). |
| FR3 | Generated advisory | Contains: likely issue + reasoning, immediate actions, fertilizer plan, irrigation plan, pest/disease prevention, stage tip, 7-day checklist, safety disclaimer. |
| FR4 | Symptom checker | User selects symptoms; system ranks likely causes with a match indicator; selections can be sent into the advisor. |
| FR5 | Fertilizer calculator | Inputs: acres, crop, soil fertility. Output: urea/DAP/potash bags per acre and total, labelled as estimates. |
| FR6 | Mandi price insight | Sample trend chart per commodity, clearly labelled sample/demo data. |
| FR7 | Report export | Advisory can be downloaded (text), copied, and printed/saved as PDF. |
| FR8 | Bilingual output | Full advisory available in English and Roman Urdu. |

## 5. Non-functional requirements

- **Performance:** loads instantly; no build step; works offline as static files.
- **Responsive:** fully usable on a low-end Android phone and desktop.
- **Accessibility:** labelled form controls, sufficient contrast, keyboard-operable symptom chips.
- **Honesty & safety:** no invented accuracy claims, no fake live data, sample data labelled, every advisory recommends confirming doses with the local agriculture extension officer.
- **GenAI-ready architecture:** advisory generation sits behind one interface (`generateAdvisory`) so a local demo engine can be replaced by an LLM API with retrieval and guardrails.

## 6. Out of scope (demo)

- Real LLM calls / API keys, user accounts, payments.
- Live weather or mandi price feeds (sample data only, labelled).
- Image-based disease detection (roadmap).
- Medical/veterinary advice of any kind.

## 7. Success criteria for the demo

- A first-time user can generate a complete advisory in under a minute.
- Every control on the page works; no dead buttons.
- The project can be showcased end-to-end: live demo, screenshots, demo video, PDF brief, GitHub README.
