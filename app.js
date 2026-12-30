"use strict";
/* AgriGen AI demo engine.
   Transparent local knowledge/rule engine so the portfolio demo works offline
   with no API key. In production this module is the swap point for an LLM API:
   generateAdvisory(input) -> structured advisory object (see README). */

const SYMPTOMS = [
  { id: "yellow", en: "Yellowing leaves", ur: "Patte peele ho rahe hain" },
  { id: "spots", en: "Brown / black spots", ur: "Patton par dhabbay" },
  { id: "wilting", en: "Wilting / drooping", ur: "Poda murjha raha hai" },
  { id: "stunted", en: "Stunted growth", ur: "Barhotri ruki hui hai" },
  { id: "holes", en: "Holes in leaves", ur: "Patton mein surakh" },
  { id: "whitefly", en: "White insects under leaves", ur: "Patton ke neeche safed keeray" },
  { id: "rust", en: "Orange powder on leaves", ur: "Patton par narangi powder (kungi)" },
  { id: "dry", en: "Dry, cracked soil", ur: "Mitti khushk aur phati hui" },
  { id: "waterlog", en: "Standing water", ur: "Khet mein khara pani" },
  { id: "curl", en: "Leaf curling", ur: "Patte mur rahe hain" }
];

const CROPS = {
  wheat:     { en: "Wheat", ur: "Gandum", urea: 2, dap: 1, potash: 0.5, waterDays: "every 18–22 days at crown-root, tillering, booting and grain filling" },
  cotton:    { en: "Cotton", ur: "Kapas", urea: 3, dap: 1, potash: 1, waterDays: "every 12–15 days, lighter and more frequent in sandy soil" },
  rice:      { en: "Rice", ur: "Chawal", urea: 2, dap: 1, potash: 1, waterDays: "keep 2–3 inches standing water, drain briefly before fertilizer" },
  maize:     { en: "Maize", ur: "Makai", urea: 3, dap: 1.5, potash: 1, waterDays: "every 10–14 days; never stress at tasseling/silking" },
  sugarcane: { en: "Sugarcane", ur: "Ganna", urea: 4, dap: 2, potash: 1.5, waterDays: "every 12–18 days depending on season and soil" },
  vegetables:{ en: "Vegetables", ur: "Sabzi", urea: 2.5, dap: 1.5, potash: 1, waterDays: "frequent light irrigation, every 5–8 days" }
};

const CAUSES = [
  { id: "nitrogen", symptoms: ["yellow", "stunted"],
    en: { title: "Likely nitrogen deficiency", why: "Yellowing that starts on older leaves with slow growth usually points to low nitrogen, especially after heavy irrigation or rain.",
      actions: ["Check if yellowing starts from the older, lower leaves — that confirms the pattern.", "Apply the next split dose of urea (see fertilizer plan) on moist soil, ideally just before light irrigation.", "Avoid a single heavy urea dose; splitting improves uptake and reduces loss."] },
    ur: { title: "Mumkin wajah: nitrogen ki kami", why: "Purane patton se shuru honay wala peela-pan aur sust barhotri aam tor par nitrogen ki kami ki alamat hai.",
      actions: ["Dekhen ke peela-pan neeche walay purane patton se shuru ho raha hai ya nahi.", "Urea ki agli qist (fertilizer plan dekhen) nam mitti par dalen, halki sinchai se pehle behtar hai.", "Ek hi dafa zyada urea na dalen; qiston mein dena zyada faida deta hai."] } },
  { id: "rust", symptoms: ["rust", "spots", "yellow"],
    en: { title: "Likely rust / fungal leaf disease", why: "Orange powdery pustules or spreading spots in humid weather are classic signs of rust and other fungal diseases.",
      actions: ["Scout the field today and mark how far it has spread (few plants vs whole field).", "Remove and bury heavily infected leaves where practical; do not compost them.", "Ask the extension officer about a recommended fungicide for your crop and stage before spraying — dose and timing matter."] },
    ur: { title: "Mumkin wajah: kundi (rust) / fungal bimari", why: "Narangi powder ya phailtay dhabbay, khaas tor par nami walay mosam mein, rust ki alamat hain.",
      actions: ["Aaj hi khet ka muaina karen aur dekhen bimari kitni phaili hai.", "Zyada mutasir patte tor kar zameen mein daba den.", "Spray se pehle mahkama-e-zaraat ke officer se apni fasal ke liye munasib fungicide aur miqdar confirm karen."] } },
  { id: "pests", symptoms: ["holes", "whitefly", "curl"],
    en: { title: "Likely insect pest attack", why: "Holes, curling and white insects under leaves point to chewing/sucking pests such as whitefly, aphids or caterpillars.",
      actions: ["Turn leaves over in 5 spots of the field and count insects to judge severity.", "Use yellow sticky traps for whitefly/aphid monitoring where available.", "Spray only if pest numbers cross the economic threshold — ask the extension officer for the crop-specific recommendation and rotate chemistry."] },
    ur: { title: "Mumkin wajah: keeray makoray ka hamla", why: "Surakh, patton ka murna aur safed keeray whitefly, tela ya sundi ki taraf ishara karte hain.",
      actions: ["Khet ki 5 jaghon par patte ulta kar keeray ginen taake shiddat ka andaza ho.", "Whitefly/telay ke liye peelay sticky traps lagayen agar dastiyab hon.", "Spray sirf tab karen jab keeray had se zyada hon — officer se fasal ke hisab se dawa confirm karen."] } },
  { id: "water-stress", symptoms: ["wilting", "dry", "curl"],
    en: { title: "Likely water stress", why: "Wilting with dry, cracked soil means roots cannot take up enough water; heat makes it worse at midday.",
      actions: ["Irrigate in the early morning or evening, not at midday.", "Mulch or keep crop residue on the soil to slow evaporation where possible.", "Check for blocked channels or uneven levelling causing dry patches."] },
    ur: { title: "Mumkin wajah: pani ki kami", why: "Murjhana aur khushk phati mitti batati hai ke jarron ko pani nahi mil raha.",
      actions: ["Sinchai subah sawere ya shaam ko karen, dopahar ko nahi.", "Mitti par bhoosa/mulch rakhen taake nami der tak rahe.", "Naalon ki rukawat aur khet ki na-hamwari check karen."] } },
  { id: "waterlog", symptoms: ["waterlog", "yellow", "wilting"],
    en: { title: "Likely waterlogging / root stress", why: "Standing water starves roots of oxygen, causing yellowing and wilting even though the soil is wet.",
      actions: ["Drain standing water from the field as soon as possible.", "Do not apply urea until the field drains; it will be lost.", "After drainage, watch for root rot signs and discuss with the extension officer if plants keep wilting."] },
    ur: { title: "Mumkin wajah: khara pani / jarron ka dabao", why: "Khara pani jarron ko hawa nahi deta, is liye geeli mitti ke bawajood patte peele aur murjha jate hain.",
      actions: ["Khet se khara pani jald az jald nikaalen.", "Pani nikalne tak urea na dalen, zaya ho jayegi.", "Agar poday phir bhi murjhayen to officer ko dikhayen, jar galne ka khatra hota hai."] } },
  { id: "general", symptoms: [],
    en: { title: "General crop care advisory", why: "No strong symptom pattern was selected, so this advisory focuses on stage-wise care, balanced nutrition and scouting.",
      actions: ["Scout the field twice a week: leaves (top and underside), stem and soil moisture.", "Keep fertilizer balanced — nitrogen alone weakens plants; include phosphorus and potash as planned.", "Record irrigation and fertilizer dates in a notebook or phone note."] },
    ur: { title: "Aam fasal ki dekh bhaal ki hidayat", why: "Koi wazeh alamat muntakhib nahi hui, is liye ye hidayat marhala-war dekh bhaal par hai.",
      actions: ["Haftay mein do dafa khet ka muaina karen: patte (upar aur neeche), tana aur mitti ki nami.", "Khad mutawazan rakhen — sirf urea poday ko kamzor karti hai.", "Sinchai aur khad ki tareekhen note karte rahen."] } }
];

const STAGE_TIPS = {
  germination: { en: "Keep soil moist but not flooded; protect seedlings from crusting and birds.", ur: "Mitti nam rakhen, pani khara na ho; chhote podon ki hifazat karen." },
  vegetative: { en: "This is the main feeding stage — split nitrogen doses work best now.", ur: "Ye khurak ka aham marhala hai — urea qiston mein dena behtareen hai." },
  flowering: { en: "Avoid water stress and avoid spraying insecticide during peak pollinator activity.", ur: "Pani ki kami na honay den; phoolon ke waqt spray ehtiyat se karen." },
  grain: { en: "Steady moisture now directly affects grain/fruit weight; avoid late heavy nitrogen.", ur: "Is marhalay mein nami dana/phhal ke wazan par seedha asar dalti hai." },
  maturity: { en: "Plan harvest timing, stop late irrigation and prepare clean storage.", ur: "Katai ki tayyari karen, aakhri sinchai waqt par band karen, saaf godam tayyar rakhen." }
};

const state = { lang: "en", symptoms: new Set(["yellow"]), checker: new Set(), lastAdvisoryText: "" };
const $ = (id) => document.getElementById(id);

function chipButton(s, set, onChange) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.textContent = s.en;
  b.setAttribute("aria-pressed", set.has(s.id) ? "true" : "false");
  b.addEventListener("click", () => {
    set.has(s.id) ? set.delete(s.id) : set.add(s.id);
    b.setAttribute("aria-pressed", set.has(s.id) ? "true" : "false");
    if (onChange) onChange();
  });
  return b;
}
function renderChips() {
  const a = $("symptomChips"); a.innerHTML = "";
  SYMPTOMS.forEach(s => a.appendChild(chipButton(s, state.symptoms)));
  const c = $("checkerChips"); c.innerHTML = "";
  SYMPTOMS.forEach(s => c.appendChild(chipButton(s, state.checker)));
}
function rankCauses(selected) {
  return CAUSES.map(c => ({ cause: c, score: c.symptoms.filter(s => selected.has(s)).length }))
    .filter(x => x.score > 0).sort((a, b) => b.score - a.score);
}

function generateAdvisory() {
  const cropKey = $("crop").value, stage = $("stage").value, soil = $("soil").value, water = $("water").value;
  const severity = Number($("severity").value), lang = state.lang;
  const crop = CROPS[cropKey];
  const ranked = rankCauses(state.symptoms);
  const main = ranked.length ? ranked[0].cause : CAUSES[CAUSES.length - 1];
  const t = main[lang];
  const cropName = lang === "ur" ? crop.ur : crop.en;
  const sevWord = lang === "ur" ? ["", "Halki", "Darmiyani", "Shadeed"][severity] : ["", "Mild", "Moderate", "Severe"][severity];
  const confidence = ranked.length && ranked[0].score >= 2 ? (lang === "ur" ? "Alamat ka pattern mazboot hai" : "Strong symptom match")
    : ranked.length ? (lang === "ur" ? "Alamat ka pattern darmiyana hai" : "Moderate symptom match")
    : (lang === "ur" ? "Aam hidayat" : "General guidance");

  const fertFactor = soil === "sandy" ? 1.1 : soil === "saline" ? 0.9 : 1;
  const urea = (crop.urea * fertFactor).toFixed(1), dap = crop.dap.toFixed(1), potash = crop.potash.toFixed(1);
  const L = lang === "ur" ? {
    issue: "Mumkin masla", now: "Fori iqdamat", fert: "Khad ka plan (fi acre, andazan)", irr: "Sinchai ka plan",
    prev: "Bimari/keeray se bachao", week: "7 din ka action plan", stage: "Is marhalay ki khaas hidayat",
    disclaimer: "Ye demo advisory hai, hatmi tashkhees nahi. Dawa ya khad ki hatmi miqdar ke liye apne ilaqay ke mahkama-e-zaraat ke officer se confirm karen aur mumkin ho to mitti ka test karwayen."
  } : {
    issue: "Likely issue", now: "Immediate actions", fert: "Fertilizer plan (per acre, estimate)", irr: "Irrigation plan",
    prev: "Pest & disease prevention", week: "7-day action checklist", stage: "Stage-specific tip",
    disclaimer: "This is a demo advisory, not a final diagnosis. Confirm chemical and fertilizer doses with your local agriculture extension officer, and get a soil test where possible."
  };
  const fertLines = lang === "ur" ? [
    `Urea: taqreeban ${urea} bori fi acre kul, 2–3 qiston mein (sari ek saath nahi).`,
    `DAP: taqreeban ${dap} bori fi acre, bijai/ibtadai marhalay mein behtar.`,
    `Potash (SOP/MOP): taqreeban ${potash} bori fi acre jahan mitti mein kami ho.`,
    soil === "saline" ? "Kallar wali mitti mein gypsum aur achi nikasi par officer se mashwara karen." : "Khad hamesha nam mitti par dalen aur halki sinchai se mila den."
  ] : [
    `Urea: about ${urea} bags/acre in total, split into 2–3 doses (never all at once).`,
    `DAP: about ${dap} bags/acre, best at sowing/early stage.`,
    `Potash (SOP/MOP): about ${potash} bags/acre where soil is deficient.`,
    soil === "saline" ? "For saline soil, discuss gypsum and drainage with the extension officer." : "Apply fertilizer on moist soil and follow with light irrigation."
  ];
  const waterLine = {
    canal: lang === "ur" ? "Neheri pani: apni bari (wari) ke hisab se plan karen, aham marhalon par pani miss na karen." : "Canal water: plan around your turn (wari); never miss irrigation at critical stages.",
    tubewell: lang === "ur" ? "Tubewell: zaroorat ke mutabiq halki aur waqt par sinchai karen, zyada pani bhi nuqsan deta hai." : "Tubewell: irrigate lightly and on time; excess water also harms the crop.",
    limited: lang === "ur" ? "Pani kam hai: aham marhalon (phool/dana) ke liye pani bacha kar rakhen, mulch istemal karen." : "Limited water: save water for critical stages (flowering/grain filling) and use mulch.",
    rainfed: lang === "ur" ? "Barani: barish ka pani rokne ke liye band/watt bandi mazboot rakhen." : "Rainfed: maintain bunds to harvest rainwater and reduce runoff."
  }[water];
  const irrLines = [lang === "ur" ? `${cropName} ke liye aam sinchai ka waqfa: ${crop.waterDays}.` : `Typical irrigation rhythm for ${cropName}: ${crop.waterDays}.`, waterLine];
  const prevLines = lang === "ur" ? [
    "Haftay mein do dafa patton ke neeche keeray aur dhabbay check karen.",
    "Mutasir patte/poday khet se nikaal kar daba den, khet ke kinare na phenken.",
    "Ek hi dawa bar bar na istemal karen; chemistry badal badal kar istemal karen.",
    "Agli fasal ke liye beej ka ilaj (seed treatment) aur faslon ki tabdeeli (rotation) plan karen."
  ] : [
    "Scout twice a week — underside of leaves for insects, whole plant for spots.",
    "Remove and bury infected material; do not leave it at the field edge.",
    "Rotate pesticide chemistry; never repeat the same product all season.",
    "Plan seed treatment and crop rotation for next season."
  ];
  const week = lang === "ur" ? [
    "Din 1: Khet ka muaina, alamat ki tasveer/note, mutasir hisa nishan lagayen.",
    "Din 2: Fori iqdamat shuru karen (upar wali list).",
    "Din 3: Sinchai ka faisla mitti ki nami dekh kar karen.",
    "Din 4: Khad ki qist agar plan mein hai to nam mitti par dalen.",
    "Din 5: Dobara muaina — alamat barhi ya ruki?",
    "Din 6: Agar halat bigray to officer ko khet dikhayen / tasveer bhejen.",
    "Din 7: Haftay ka jaiza note karen aur agla plan banayen."
  ] : [
    "Day 1: Scout the field, note/photograph symptoms, mark affected patches.",
    "Day 2: Start the immediate actions above.",
    "Day 3: Decide irrigation by checking soil moisture by hand.",
    "Day 4: Apply the planned fertilizer split on moist soil.",
    "Day 5: Re-scout — are symptoms spreading or stopping?",
    "Day 6: If worsening, show the field/photos to the extension officer.",
    "Day 7: Review the week in your notebook and plan the next step."
  ];
  if (severity === 3) t.actions.unshift(lang === "ur" ? "Shiddat zyada hai: aaj hi officer se rabta karen, intezar na karen." : "Severity is high: contact the extension officer today, do not wait.");

  const blocks = [
    { h: L.now, items: t.actions }, { h: L.fert, items: fertLines },
    { h: L.irr, items: irrLines }, { h: L.prev, items: prevLines },
    { h: L.stage, items: [STAGE_TIPS[stage][lang]] }, { h: L.week, items: week, ordered: true }
  ];
  $("outputTitle").textContent = `${cropName} — ${t.title}`;
  $("outputMeta").textContent = `${sevWord} · ${confidence} · ${new Date().toLocaleDateString()}`;
  $("outputBadge").textContent = lang === "ur" ? "Roman Urdu advisory" : "English advisory";
  $("outputBody").innerHTML =
    `<div class="issue-banner"><strong>${L.issue}: ${t.title}</strong><p>${t.why}</p><span class="confidence">${confidence}</span></div>` +
    blocks.map(b => `<div class="advice-block"><h4>${b.h}</h4><${b.ordered ? "ol" : "ul"}>${b.items.map(i => `<li>${i}</li>`).join("")}</${b.ordered ? "ol" : "ul"}></div>`).join("") +
    `<p class="disclaimer">⚠️ ${L.disclaimer}</p>`;
  $("outputActions").hidden = false;
  $("copyStatus").textContent = "";
  state.lastAdvisoryText =
    `AgriGen AI Advisory — ${cropName}\n${L.issue}: ${t.title}\n${t.why}\n\n` +
    blocks.map(b => `${b.h}:\n${b.items.map((i, n) => `${b.ordered ? (n + 1) + "." : "-"} ${i}`).join("\n")}`).join("\n\n") +
    `\n\n${L.disclaimer}\nGenerated by AgriGen AI (portfolio demo by Arslan Yousaf).`;
  updateDashboard(cropKey, severity);
}

function updateDashboard(cropKey, severity) {
  const score = Math.max(38, 92 - severity * 14 - state.symptoms.size * 3);
  $("healthNum").textContent = score;
  $("healthRing").style.strokeDashoffset = String(326.7 * (1 - score / 100));
  $("healthNote").textContent = score >= 75 ? "Good, with early signs to watch." : score >= 55 ? "Fair — action needed this week." : "Stressed — act today and seek local advice.";
  $("irrCard").textContent = `For ${CROPS[cropKey].en.toLowerCase()}: irrigate ${CROPS[cropKey].waterDays}.`;
  $("fertCard").textContent = `Split nitrogen: about ${CROPS[cropKey].urea} bags urea/acre in 2–3 doses.`;
  $("riskCard").textContent = severity === 3 ? "High severity reported — contact your extension officer today." : "Scout leaves twice a week; humid mornings raise disease risk.";
}

function runChecker() {
  const box = $("checkerResults");
  if (!state.checker.size) { box.innerHTML = `<p class="muted">Select at least one symptom first.</p>`; return; }
  const ranked = rankCauses(state.checker);
  if (!ranked.length) { box.innerHTML = `<p class="muted">No strong match — use the advisor for general stage-wise care.</p>`; return; }
  box.innerHTML = ranked.map(({ cause, score }) => {
    const pct = Math.round(score / Math.max(cause.symptoms.length, 1) * 100);
    return `<div class="cause"><h3>${cause.en.title}</h3><span class="match">${pct}% symptom match</span><p>${cause.en.why}</p></div>`;
  }).join("") +
  `<div><button class="btn" type="button" id="sendToAdvisor">Use these symptoms in the AI Advisor →</button></div>`;
  $("sendToAdvisor").addEventListener("click", () => {
    state.symptoms = new Set(state.checker); renderChips();
    document.getElementById("advisor").scrollIntoView({ behavior: "smooth" });
    generateAdvisory();
  });
}

function runCalculator() {
  const acres = Math.max(0.25, Number($("acres").value) || 0);
  const crop = CROPS[$("calcCrop").value];
  const factor = { low: 1.15, medium: 1, high: 0.8 }[$("fertility").value];
  const rows = [["Urea (46% N)", crop.urea], ["DAP (18-46)", crop.dap], ["Potash SOP/MOP", crop.potash]]
    .map(([name, perAcre]) => ({ name, perAcre: perAcre * factor, total: perAcre * factor * acres }));
  $("calcResult").innerHTML = `
    <h3>${crop.en} · ${acres} acre${acres === 1 ? "" : "s"}</h3>
    <table><thead><tr><th>Fertilizer</th><th class="num">Bags / acre</th><th class="num">Total bags</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td>${r.name}</td><td class="num">${r.perAcre.toFixed(1)}</td><td class="num"><strong>${Math.ceil(r.total)}</strong> (${r.total.toFixed(1)})</td></tr>`).join("")}</tbody></table>
    <p class="muted small">Planning estimate (50 kg bags), adjusted for soil fertility. Split urea into 2–3 doses. Confirm with a soil test / extension officer before purchase.</p>`;
}

const MANDI = {
  wheat: [3650, 3680, 3620, 3700, 3750, 3720, 3800, 3850],
  cotton: [8200, 8050, 8150, 7900, 8000, 8350, 8500, 8400],
  rice: [3400, 3450, 3520, 3480, 3600, 3650, 3620, 3700],
  maize: [2100, 2150, 2080, 2200, 2250, 2220, 2300, 2280]
};
function drawMandi() {
  const data = MANDI[$("mandiCrop").value];
  const min = Math.min(...data), max = Math.max(...data), pad = (max - min) * 0.25 || 100;
  const x = i => 50 + i * (560 / (data.length - 1));
  const y = v => 200 - ((v - (min - pad)) / ((max + pad) - (min - pad))) * 160;
  const pts = data.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const change = ((data[data.length - 1] - data[0]) / data[0] * 100).toFixed(1);
  $("mandiSummary").textContent = `Sample: Rs ${data[data.length - 1].toLocaleString()} · ${change >= 0 ? "▲" : "▼"} ${Math.abs(change)}% over 8 weeks (demo)`;
  $("mandiChart").innerHTML = `
    ${[0, 1, 2, 3].map(i => `<line x1="50" x2="610" y1="${40 + i * 53}" y2="${40 + i * 53}" stroke="#dfe5d8"/>`).join("")}
    <polyline points="${pts}" fill="none" stroke="#1e7a46" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${data.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="#fff" stroke="#175233" stroke-width="2.5"/><text x="${x(i)}" y="228" text-anchor="middle" font-size="12" fill="#5c6b5f">W${i + 1}</text>`).join("")}
    <text x="50" y="24" font-size="13" fill="#5c6b5f">Rs per 40 kg — SAMPLE DATA</text>`;
}

function loadSample() {
  $("crop").value = "wheat"; $("stage").value = "vegetative"; $("soil").value = "loam";
  $("water").value = "tubewell"; $("severity").value = 2; updateSeverity();
  state.symptoms = new Set(["yellow", "stunted"]); renderChips();
  generateAdvisory();
  document.getElementById("advisor").scrollIntoView({ behavior: "smooth" });
}
function updateSeverity() {
  $("severityOut").textContent = ["", "Mild", "Moderate", "Severe"][Number($("severity").value)];
}
function setLang(lang) {
  state.lang = lang;
  $("langEn").classList.toggle("active", lang === "en");
  $("langUr").classList.toggle("active", lang === "ur");
  $("langEn").setAttribute("aria-pressed", lang === "en");
  $("langUr").setAttribute("aria-pressed", lang === "ur");
  if (state.lastAdvisoryText) generateAdvisory();
}

/* init */
renderChips();
$("moistureBars").innerHTML = [42, 55, 61, 58, 70, 66, 74].map((v, i) =>
  `<div class="bar"><i style="height:${v}%"></i><span>${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span></div>`).join("");
runCalculator(); drawMandi();

$("advisorForm").addEventListener("submit", e => { e.preventDefault(); generateAdvisory(); });
$("sampleBtn").addEventListener("click", loadSample);
$("sampleBtn2").addEventListener("click", loadSample);
$("clearBtn").addEventListener("click", () => {
  state.symptoms.clear(); renderChips(); state.lastAdvisoryText = "";
  $("outputTitle").textContent = "Your advisory will appear here";
  $("outputMeta").textContent = "Fill the form and press “Generate advisory”.";
  $("outputBody").innerHTML = `<div class="empty"><span aria-hidden="true">🌾</span><p>Pick your crop and symptoms to begin.</p></div>`;
  $("outputActions").hidden = true;
});
$("severity").addEventListener("input", updateSeverity);
$("langEn").addEventListener("click", () => setLang("en"));
$("langUr").addEventListener("click", () => setLang("ur"));
$("checkBtn").addEventListener("click", runChecker);
$("checkerClearBtn").addEventListener("click", () => { state.checker.clear(); renderChips(); $("checkerResults").innerHTML = `<p class="muted">No symptoms selected yet.</p>`; });
$("calcForm").addEventListener("submit", e => { e.preventDefault(); runCalculator(); });
$("mandiCrop").addEventListener("change", drawMandi);
$("downloadBtn").addEventListener("click", () => {
  const blob = new Blob([state.lastAdvisoryText], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "agrigen-ai-advisory.txt"; a.click();
  URL.revokeObjectURL(a.href);
});
$("printBtn").addEventListener("click", () => window.print());
$("copyBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(state.lastAdvisoryText); $("copyStatus").textContent = "Advisory copied ✓"; }
  catch { $("copyStatus").textContent = "Copy not available in this browser — use Download instead."; }
});

/* ---------- Ask AgriGen AI chat ----------
   Conversational front-end over the same transparent local knowledge engine.
   In production this is the LLM swap point: same input/output contract,
   with retrieval over verified agronomy references and safety guardrails. */
const chatState = { crop: null, acres: null, busy: false };

const CHAT_CROP_WORDS = {
  wheat: ["gandum", "wheat"], cotton: ["kapas", "cotton"],
  rice: ["chawal", "dhan", "rice", "paddy"], maize: ["makai", "makki", "maize", "corn"],
  sugarcane: ["ganna", "sugarcane"], vegetables: ["sabzi", "vegetable", "tamatar", "aloo", "piyaz"]
};
const CHAT_SYMPTOM_WORDS = {
  yellow: ["peele", "peela", "yellow", "yellowing"],
  spots: ["dhabb", "spots", "spot"],
  wilting: ["murjha", "wilt", "droop"],
  stunted: ["barhotri", "stunted", "nahi barh", "ruki hui"],
  holes: ["surakh", "holes"],
  whitefly: ["safed keer", "white insect", "whitefly", "safed makhi", "tela"],
  rust: ["narangi", "orange powder", "rust", "kungi"],
  dry: ["khushk", "phati", "dry", "cracked"],
  waterlog: ["khara pani", "standing water", "waterlog"],
  curl: ["mur rahe", "curl"]
};
const URDU_HINTS = ["meri", "mera", "kya", "karoon", "karun", "kitni", "kitna", "daloon", "dalu", "hai", "hain", "ho rahe", "ke liye", "patte", "bori", "khad", "pani", "sinchai", "aap", "mujhe"];

function chatDetectLang(q) {
  const low = " " + q.toLowerCase() + " ";
  return URDU_HINTS.some(w => low.includes(w)) ? "ur" : "en";
}
function chatFindCrop(q) {
  const low = q.toLowerCase();
  for (const [key, words] of Object.entries(CHAT_CROP_WORDS)) {
    if (words.some(w => low.includes(w))) return key;
  }
  return null;
}
function chatFindSymptoms(q) {
  const low = q.toLowerCase();
  const found = new Set();
  for (const [id, words] of Object.entries(CHAT_SYMPTOM_WORDS)) {
    if (words.some(w => low.includes(w))) found.add(id);
  }
  return found;
}

function chatAnswer(question) {
  const q = question.trim();
  const lang = chatDetectLang(q);
  const cropKey = chatFindCrop(q) || chatState.crop || "wheat";
  if (chatFindCrop(q)) chatState.crop = cropKey;
  const crop = CROPS[cropKey];
  const cropName = lang === "ur" ? crop.ur : crop.en;
  const acreMatch = q.match(/(\d+(?:\.\d+)?)\s*(acre|acres|ekad|aikar)/i);
  if (acreMatch) chatState.acres = Number(acreMatch[1]);
  const acres = chatState.acres;
  const low = q.toLowerCase();
  const wantsFertilizer = /urea|dap|potash|khad|fertilizer|bori|bag|kitni|kitna|how much|how many/.test(low);
  const wantsWater = /sinchai|irrigat|pani kab|water.*when|kab dun|kab doon/.test(low);
  const symptoms = chatFindSymptoms(q);

  if (wantsFertilizer) {
    const a = acres || 1;
    const urea = crop.urea * a, dap = crop.dap * a, potash = crop.potash * a;
    const fmt = n => (Number.isInteger(n) ? String(n) : n.toFixed(1));
    if (lang === "ur") {
      return `${a} acre ${cropName} ke liye andazan ye khad lagegi (50 kg wali boriyan):\n` +
        `🧪 Urea: kul ${fmt(urea)} boriyan (${crop.urea} bori fi acre) — 2–3 qiston mein dalen, sari ek saath nahi.\n` +
        `🧪 DAP: kul ${fmt(dap)} boriyan (${crop.dap} bori fi acre) — bijai ya ibtadai marhalay mein behtar hai.\n` +
        `🧪 Potash: kul ${fmt(potash)} boriyan jahan mitti mein kami ho.\n` +
        `Urea hamesha nam mitti par dalen aur halki sinchai se mila den, taake khad zaya na ho.\n` +
        `⚠️ Ye planning andaza hai — khareed se pehle mitti ka test ya officer se miqdar confirm kar len.`;
    }
    return `For ${a} acre${a === 1 ? "" : "s"} of ${cropName}, the estimated fertilizer need is (50 kg bags):\n` +
      `🧪 Urea: ${fmt(urea)} bags total (${crop.urea}/acre) — split into 2–3 doses, never all at once.\n` +
      `🧪 DAP: ${fmt(dap)} bags total (${crop.dap}/acre) — best at sowing or early stage.\n` +
      `🧪 Potash: ${fmt(potash)} bags where soil is deficient.\n` +
      `Apply urea on moist soil and follow with light irrigation so it is not wasted.\n` +
      `⚠️ This is a planning estimate — confirm with a soil test or your extension officer before buying.`;
  }

  if (wantsWater && !symptoms.size) {
    return lang === "ur"
      ? `💧 ${cropName} ke liye aam sinchai ka waqfa: ${crop.waterDays}.\nSinchai subah sawere ya shaam ko karen, dopahar ki garmi mein nahi. Mitti ko haath se check karen — agar upar ki 2 inch mitti khushk hai to pani ka waqt hai.\n⚠️ Apne ilaqay ki neher ki bari (wari) aur mosam ke hisab se officer se confirm kar len.`
      : `💧 Typical irrigation rhythm for ${cropName}: ${crop.waterDays}.\nIrrigate early morning or evening, not at midday. Check soil by hand — if the top 2 inches are dry, it is time.\n⚠️ Confirm against your canal turn (wari) and local weather with the extension officer.`;
  }

  if (symptoms.size) {
    const ranked = rankCauses(symptoms);
    const main = ranked.length ? ranked[0].cause : CAUSES[CAUSES.length - 1];
    const t = main[lang];
    if (lang === "ur") {
      return `Samajh gayi — ${cropName} mein ye alamat aam tor par is taraf ishara karti hain:\n` +
        `🔎 ${t.title}\n${t.why}\n` +
        `🌱 Abhi ye karen:\n${t.actions.map(a => "• " + a).join("\n")}\n` +
        `🧪 Khad ka andaza: urea taqreeban ${crop.urea} bori fi acre kul, 2–3 qiston mein; DAP ${crop.dap} bori fi acre.\n` +
        `⚠️ Ye demo advisory hai, hatmi tashkhees nahi — dawa/khad ki miqdar officer se confirm karen.\n` +
        `Aap ke paas kitne acre ${cropName} hai? Main total boriyan bhi hisaab kar deti hoon.`;
    }
    return `I understand — on ${cropName}, those symptoms usually point to this:\n` +
      `🔎 ${t.title}\n${t.why}\n` +
      `🌱 Do this now:\n${t.actions.map(a => "• " + a).join("\n")}\n` +
      `🧪 Fertilizer estimate: about ${crop.urea} bags urea/acre in total, split into 2–3 doses; DAP ${crop.dap} bags/acre.\n` +
      `⚠️ This is a demo advisory, not a final diagnosis — confirm doses with your extension officer.\n` +
      `How many acres of ${cropName} do you have? I can calculate the total bags for you.`;
  }

  return lang === "ur"
    ? `Assalam-o-Alaikum! Main aap ki fasal ke sawalon ka jawab de sakti hoon. Apni fasal aur alamat likhen, masalan:\n• "Meri kapas par safed keeray hain"\n• "5 acre gandum ke liye kitni urea daloon?"\n• "Makai ko pani kab dun?"`
    : `Hello! I can answer questions about your crop. Tell me the crop and what you see, for example:\n• "White insects under my cotton leaves"\n• "How much urea for 5 acres of wheat?"\n• "When should I irrigate maize?"`;
}

function chatAddMessage(who, text) {
  const box = $("chatMessages");
  const div = document.createElement("div");
  div.className = "msg " + who;
  const label = document.createElement("span");
  label.className = "msg-who";
  label.textContent = who === "user" ? "You · Farmer" : "AgriGen AI";
  const body = document.createElement("span");
  body.className = "msg-text";
  body.textContent = text;
  div.append(label, body);
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return body;
}

const chatWait = ms => new Promise(r => setTimeout(r, ms));

async function chatSend(question) {
  const q = question.trim();
  if (!q || chatState.busy) return;
  chatState.busy = true;
  $("chatSend").disabled = true;
  chatAddMessage("user", q);
  await chatWait(450);
  const body = chatAddMessage("bot", "");
  body.innerHTML = '<span class="typing-dots" aria-label="AgriGen AI is typing"><i></i><i></i><i></i></span>';
  $("chatMessages").scrollTop = $("chatMessages").scrollHeight;
  await chatWait(1250);
  const answer = chatAnswer(q);
  body.textContent = "";
  body.classList.add("stream-caret");
  const tokens = answer.split(/(?<=\s)/);
  for (const token of tokens) {
    body.textContent += token;
    $("chatMessages").scrollTop = $("chatMessages").scrollHeight;
    await chatWait(token.includes("\n") ? 90 : 34);
  }
  body.classList.remove("stream-caret");
  chatState.busy = false;
  $("chatSend").disabled = false;
  $("chatInput").focus();
}

chatAddMessage("bot", "Assalam-o-Alaikum! 🌱 Main AgriGen AI hoon. Apni fasal ka masla apne alfaaz mein likhen — Roman Urdu ya English — main advisory de deti hoon.\nHello! Ask me about your crop in Roman Urdu or English.");
$("chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const value = $("chatInput").value;
  $("chatInput").value = "";
  chatSend(value);
});
document.querySelectorAll(".suggestion").forEach(btn => {
  btn.addEventListener("click", () => { $("chatInput").value = ""; chatSend(btn.textContent); });
});
