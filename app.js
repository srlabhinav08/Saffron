// Saffron — AI cooking coach (built-in recipe brain, no API key required)
const STAPLES = ["onion","tomato","garlic","ginger","rice","potato","egg","paneer","chicken","dal / lentils","carrot","peas","spinach","milk","flour","oil","butter","lemon","chilli","coriander","cheese","pasta","bread","beans","coconut milk"];
// where: where to find it in a typical kitchen
const WHERE = {
  onion:"veggie basket / counter bowl", tomato:"counter (not fridge — keeps flavour)", garlic:"small bowl by the stove",
  ginger:"veggie drawer, top shelf", rice:"jar/canister in the pantry", potato:"dark cupboard away from onions",
  egg:"fridge door shelf", paneer:"fridge, dairy shelf", chicken:"fridge bottom shelf (raw meat zone)",
  "dal / lentils":"pantry jars", carrot:"veggie drawer", peas:"freezer bag", spinach:"fridge veggie drawer",
  milk:"fridge door", flour:"pantry canister", oil:"beside the stove", butter:"fridge door",
  lemon:"fridge veggie drawer", chilli:"fridge door / spice jar", coriander:"fridge, wrapped in damp cloth",
  cheese:"fridge cheese drawer", pasta:"pantry box", bread:"bread box / freezer", beans:"pantry tin shelf",
  "coconut milk":"pantry tin shelf"
};
// amount guide per 2 servings, so "is this enough?" has a real answer
const AMOUNT = { onion:"1 medium onion (≈1 cup chopped)", garlic:"3–4 cloves", ginger:"1 thumb-sized piece (1 tbsp grated)",
  tomato:"2 medium tomatoes", rice:"1 cup raw (≈2 cups cooked)", potato:"2 medium", egg:"2 eggs",
  paneer:"200 g", chicken:"300 g", "dal / lentils":"¾ cup raw", carrot:"2 medium", peas:"1 cup", spinach:"2 big handfuls",
  oil:"2 tbsp", butter:"1 tbsp", lemon:"½ lemon", chilli:"1–2", cheese:"½ cup grated", pasta:"200 g", "coconut milk":"1 tin (400 ml)" };
const SWAPS = { paneer:"firm tofu or halloumi", chicken:"paneer, chickpeas or mushrooms", "coconut milk":"milk + 1 tsp butter", butter:"oil or ghee", cheese:"any melting cheese, or skip", lemon:"a splash of vinegar", egg:"flax egg (1 tbsp ground flax + 3 tbsp water) or extra veggies" };

const RECIPES = [
 {id:"dal-tadka", emoji:"🍲", name:"Dal Tadka with Jeera Rice", time:35, veg:true, spice:"mild",
  need:["dal / lentils","rice","onion","tomato","garlic","ginger"],
  steps:[
   ["Rinse & soak","Rinse the dal 2–3 times until the water runs clearer, then soak 15 minutes. Weekday shortcut: skip soaking, add 5 extra minutes of cooking.","SCALE_NOTE"],
   ["Boil the dal","Add dal to 3 cups water with a pinch of turmeric and salt. Simmer 20 minutes until completely soft and porridge-like. Skim any foam.","dal / lentils"],
   ["Make the tadka base","Heat 2 tbsp oil. Add chopped onion and cook 5 minutes until soft and golden at the edges — this sweetness is your base.","onion"],
   ["Add ginger, garlic & tomato","Stir in ginger and garlic for 30 seconds until fragrant, then tomato. Cook 4–5 minutes until the tomato breaks down into a sauce.","garlic"],
   ["Marry them","Pour the soft dal into the tadka pan. Stir, add salt, simmer 5 more minutes. It should pour like thick soup — add a splash of hot water if stiff.","dal / lentils"],
   ["Jeera rice in parallel","While dal simmers: rinse 1 cup rice, cook with 1.5 cups water. In a tiny pan, sizzle 1 tsp cumin seeds in ghee/oil for 20 seconds and pour over.","rice"],
   ["Finish & serve","Squeeze lemon over, scatter coriander, serve dal over jeera rice. Comfort in a bowl."]]},
 {id:"paneer-bhurji", emoji:"🍳", name:"Paneer Bhurji (scrambled paneer)", time:18, veg:true, spice:"medium",
  need:["paneer","onion","tomato","garlic","chilli"],
  steps:[
   ["Crumble the paneer","Crumble 200 g paneer with your fingers into pea-sized bits. Crumbly, not mashed — texture is the whole point.","paneer"],
   ["Soften the aromatics","Heat 1 tbsp oil, add onion and cook 3 minutes until translucent. Add garlic and chilli, 30 seconds.","onion"],
   ["Tomato masala","Add chopped tomato + salt. Cook 4 minutes until jammy and the oil separates at the edges.","tomato"],
   ["The scramble","Lower heat, add paneer, toss 2 minutes just until evenly coated and warmed through. Overcooking makes it rubbery.","paneer"],
   ["Serve","Lemon wedge, coriander, and scooped onto toast or with roti. Breakfast-lunch-dinner hero."]]},
 {id:"chicken-curry", emoji:"🍗", name:"Home-Style Chicken Curry", time:45, veg:false, spice:"hot",
  need:["chicken","onion","tomato","garlic","ginger","rice"],
  steps:[
   ["Brown the onions — patiently","Heat 2 tbsp oil, cook 2 sliced onions 8–10 minutes until deep golden. This is where the flavour lives; don't rush it.","onion"],
   ["Ginger-garlic first","Add 1 tbsp each ginger & garlic paste, fry 1 minute until the raw smell disappears.","ginger"],
   ["Tomato gravy","Add 3 chopped tomatoes + salt & spices. Cook 6–8 minutes, mashing, until thick and oily at the edges.","tomato"],
   ["Chicken in, sear","Add 500 g chicken pieces. Stir-fry 5 minutes until the outside turns opaque and grabs the masala.","chicken"],
   ["Simmer to tender","Add 1 cup hot water, cover, simmer 15 minutes. Chicken is done when a thigh piece cuts cleanly and juices run clear, not pink.","chicken"],
   ["Rest & serve","Rest 5 minutes off heat (sauce thickens). Serve over rice with lemon and coriander."]]},
 {id:"veg-pasta", emoji:"🍝", name:"15-Minute Veggie Pasta", time:15, veg:true, spice:"mild",
  need:["pasta","tomato","garlic","cheese","carrot"],
  steps:[
   ["Boil pasta, save the water","Cook 200 g pasta in well-salted water. Before draining, scoop out a mug of pasta water — liquid gold for the sauce.","pasta"],
   ["Garlic oil","Heat 3 tbsp olive oil on low, add sliced garlic, gentle 2 minutes until pale gold. Burnt garlic = bitter sauce.","garlic"],
   ["Blister the tomatoes","Add halved cherry tomatoes (or chopped tomato) + salt, cook 4 minutes until they slump into a sauce.","tomato"],
   ["Marry pasta + sauce","Add pasta with a splash of pasta water, toss 1 minute until glossy. Loosen with more water as needed.","parm_note"],
   ["Cheese & serve","Off heat, shower with cheese, toss, taste for salt/lemon. Done."]]},
 {id:"fried-rice", emoji:"🍚", name:"Egg Fried Rice (clean-out-the-fridge version)", time:12, veg:true, spice:"mild",
  need:["rice","egg","carrot","peas","onion"],
  steps:[
   ["Cold rice is the secret","Use day-old cooked rice, or spread fresh rice on a tray 10 minutes to steam-dry. Wet rice = mushy rice.","rice"],
   ["Scramble the egg soft","Hot wok/pan, oil, pour in 2 beaten eggs, scramble to just-set soft ribbons, slide out.","egg"],
   ["Veg fast, high heat","Same pan, more oil: onion, carrot (small dice), peas — 2–3 minutes, still bright and crisp.","carrot"],
   ["Rice + egg reunite","Add rice, break clumps with a spatula, soy sauce around the pan edge so it sizzles. Toss egg back in, 1 more minute.","egg"],
   ["Serve immediately","Fried rice waits for no one. Lemon/chilli crisp on top if you like."]]},
 {id:"palak-paneer", emoji:"🥬", name:"Palak Paneer", time:25, veg:true, spice:"medium",
  need:["spinach","paneer","onion","tomato","garlic"],
  steps:[
   ["Blanch the spinach","Boil/steam 2 big handfuls spinach 1 minute, shock in cold water, squeeze dry. Keeps it vivid green.","spinach"],
   ["Blend smooth","Blend spinach with a splash of water + green chilli to a smooth purée. Don't over-blend or it turns dull.","spinach"],
   ["Masala base","Oil + onion 4 minutes, then ginger-garlic 30 seconds, then tomato 4 minutes until jammy.","onion"],
   ["The green goes in","Add spinach purée + salt, simmer gently 3 minutes. Low heat keeps the colour bright.","spinach"],
   ["Paneer last","Add paneer cubes, simmer 2 minutes only. Swirl of cream/butter on top, serve."]]}
];

const $ = s => document.querySelector(s);
const state = { picked:new Set(), recipe:null, step:0, timer:null, timerLeft:0, tourTimer:null };
const norm = s => s.trim().toLowerCase();
const prefs = () => Object.fromEntries(new FormData($("#qForm")).entries());

function whereFor(ing){
  const k = norm(ing);
  for (const key of Object.keys(WHERE)) if (k.includes(key) || key.includes(k)) return WHERE[key];
  if (/egg|milk|cheese|butter|paneer|chicken/.test(k)) return "fridge, dairy/meat shelf";
  if (/rice|dal|flour|pasta|lentil|bean/.test(k)) return "pantry jars/tins";
  if (/onion|tomato|potato|garlic|ginger|carrot|spinach|peas|lemon|chilli|coriander/.test(k)) return "veggie basket or fridge veggie drawer";
  return "pantry / fridge — check the usual spot";
}

function renderChips(){
  const box = $("#chips"); box.innerHTML = "";
  $("#emptyChips")?.remove();
  if (!state.picked.size){ box.innerHTML = '<p class="empty">No ingredients yet — add your first one above.</p>'; }
  for (const ing of [...state.picked].sort()){
    const d = document.createElement("span"); d.className = "picked";
    d.innerHTML = `${ing} <button aria-label="Remove ${ing}">✕</button>`;
    d.querySelector("button").onclick = () => { state.picked.delete(ing); renderChips(); suggest(); };
    d.title = "Usually kept: " + whereFor(ing);
    box.appendChild(d);
  }
  $("#heroCount").textContent = state.picked.size ? `${state.picked.size} picked` : "0 picked";
}
function addIng(raw){
  const v = norm(raw).replace(/\s+/g," "); if(!v) return;
  state.picked.add(v); $("#ingInput").value=""; renderChips(); suggest();
}
$("#addIng").onclick = () => addIng($("#ingInput").value);
$("#ingInput").addEventListener("keydown", e => { if(e.key==="Enter"){ e.preventDefault(); addIng(e.target.value);} });
$("#quickChips").innerHTML = STAPLES.map(s=>`<button type="button" class="chip" data-ing="${s}">${s}</button>`).join("");
$("#quickChips").addEventListener("click", e => { const b=e.target.closest("[data-ing]"); if(b) addIng(b.dataset.ing); });

function photoToPreview(input, imgEl, wrapEl){
  const f = input.files?.[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => { imgEl.src = r.result; wrapEl.classList.remove("hidden"); };
  r.readAsDataURL(f); // stays on-device, never uploaded
}
$("#ingPhoto").addEventListener("change", e => {
  photoToPreview(e.target, $("#ingPhotoImg"), $("#photoPreview"));
  $("#photoName").textContent = `Photo received: ${e.target.files[0]?.name||""}. Tap what you can see in it below (or type it) — Saffron matches recipes from those words.`;
  $("#heroStep").textContent = "Tag items from your photo ↓";
});
$("#checkPhoto").addEventListener("change", e => photoToPreview(e.target, $("#checkImg"), $("#checkAnswer").parentElement.querySelector("img") ? $("#checkImg") : $("#checkImg")));
$("#checkImg").addEventListener("load", () => $("#checkImg").classList.remove("hidden"));

function matches(){
  const p = prefs();
  return RECIPES.map(r=>{
    const have = r.need.filter(n=>[...state.picked].some(x=>x.includes(n)||n.includes(x)));
    const missing = r.need.filter(n=>!have.includes(n));
    let score = have.length*2 - missing.length;
    if (p.diet==="veg" && r.veg===false) score -= 99;
    if (p.diet==="vegan" && (r.veg===false || /paneer|cheese|egg|milk|butter|chicken/.test(r.need.join()))) score -= 99;
    if (Number(p.time) < r.time) score -= 3;
    if (p.spice!==r.spice) score -= (p.spice==="mild"&&r.spice==="hot")?2:0.5;
    return {...r, have, missing, score};
  }).filter(r=>r.score>-50 && (state.picked.size? r.have.length>0 : true)).sort((a,b)=>b.score-a.score);
}
function suggest(){
  const grid = $("#recipeGrid"); const p = prefs();
  const list = matches();
  $("#heroRecipes").textContent = state.picked.size ? `${list.length} match${list.length===1?"":"es"}` : "—";
  if(!state.picked.size){ grid.innerHTML = '<p class="empty">Add ingredients above and Saffron will match recipes to them.</p>'; return; }
  if(!list.length){ grid.innerHTML = '<p class="empty">Nothing matches with those filters yet — try “Everything” diet or a longer time, or add 1–2 more staples like onion/rice.</p>'; return; }
  $("#recipeHint").textContent = `Matched to ${[...state.picked].slice(0,4).join(", ")}${state.picked.size>4?"…":""} · ${p.servings||2} serving(s) · ${p.spice} spice.`;
  grid.innerHTML = list.map(r=>`
    <article class="recipe">
      <div class="art">${r.emoji}</div><div class="body">
      <h3>${r.name}</h3><p class="meta">⏱ ~${r.time} min · ${r.veg?"vegetarian":"non-veg"} · ${r.spice}</p>
      <p class="have">You have: ${r.have.join(", ")||"—"}</p>
      ${r.missing.length?`<p class="missing">Missing: ${r.missing.map(m=> p.flex==="strict"? m : `${m} <em>(try ${SWAPS[m]||"a close cousin"})</em>`).join(", ")}</p>`:'<p class="have">✓ Everything needed is in your list</p>'}
      <button class="cta small" data-cook="${r.id}">Cook this →</button></div>
    </article>`).join("");
  grid.querySelectorAll("[data-cook]").forEach(b=>b.onclick=()=>startCook(b.dataset.cook));
}
$("#qForm").addEventListener("change", suggest);

function scaledAmount(need){
  const servings = Number(prefs().servings||2); const base = AMOUNT[need]; if(!base) return "";
  if (servings===2) return ` For ${servings} people: ${base}.`;
  const text = base.replace(/(\d+)(\s*(?:cloves|medium|eggs|tbsp|cup|g|ml|tin|thumb|handfuls|lemons?))/gi,
    (m,n,u)=> `${Math.max(1,Math.round(n*servings/2*2)/2)}${u}`);
  return ` For ${servings} people: ${text}.`;
}
function stepWhere(step, recipe){
  const hay = (step[1]+" "+step[0]).toLowerCase();
  const hits = recipe.need.filter(n=>hay.includes(n.split(" ")[0]));
  if(!hits.length) return "";
  return `<strong>Where to find it:</strong> ${hits.map(h=>`${h} — ${whereFor(h)}`).join(" · ")}${scaledAmount(hits[0])}`;
}

function startCook(id){
  state.recipe = RECIPES.find(r=>r.id===id); state.step = 0;
  $("#cookPanel").classList.remove("hidden");
  $("#cookTitle").textContent = `${state.recipe.emoji} ${state.recipe.name}`;
  $("#cookSub").textContent = `~${state.recipe.time} min · ${prefs().servings} serving(s) · ${prefs().spice} spice — adjust chilli to taste as you go.`;
  $("#whereList").innerHTML = state.recipe.need.map(n=>{
    const owned = [...state.picked].some(x=>x.includes(n)||n.includes(x));
    return `<li><strong>${n}</strong> — ${owned?"you've got it ✓":"missing: try "+(SWAPS[n]||"a swap")} · usually in: ${whereFor(n)}${scaledAmount(n)}</li>`;
  }).join("");
  $("#allSteps").innerHTML = state.recipe.steps.map(s=>`<li><strong>${s[0]}</strong> — ${s[1]}</li>`).join("");
  renderStep();
  $("#cookPanel").scrollIntoView({behavior:"smooth"});
  $("#heroStep").textContent = `Step 1: ${state.recipe.steps[0][0]}`;
}
function stepMinutes(title, body){
  const m = (title+" "+body).match(/(\d+)\s*(?:-|–|to)?\s*(\d+)?\s*minutes/);
  if(m) return Number(m[2]||m[1]);
  const m2 = (title+" "+body).match(/(\d+)\s*seconds/);
  return m2 ? Math.round(Number(m2[1])/60*10)/10 : null;
}
function renderStep(){
  const r = state.recipe, s = r.steps[state.step];
  $("#progressBar").style.width = `${(state.step+1)/r.steps.length*100}%`;
  $("#stepCount").textContent = `Step ${state.step+1} of ${r.steps.length}`;
  $("#currentStepTitle").textContent = s[0];
  $("#currentStepBody").textContent = s[1];
  $("#currentStepWhere").innerHTML = stepWhere(s, r) || `<strong>Where to find it:</strong> everything for this step is already in play — pan, spatula and your ${r.emoji} recipe are right here.`;
  const mins = stepMinutes(s[0], s[1]);
  stopTimer();
  $("#timerDisplay").textContent = mins!=null ? fmt(mins*60) : "00:00";
  $("#timerBtn").disabled = mins==null;
  $("#timerBtn").textContent = mins!=null ? `Start ${mins}-min timer for this step` : "No timer needed";
  $("#timerHint").textContent = mins!=null ? "Timer beeps — well, buzzes — when done." : "";
  $("#prevStep").disabled = state.step===0;
  $("#nextStep").textContent = state.step===r.steps.length-1 ? "Finish — you're done! 🎉" : "Next step →";
  $("#heroStep").textContent = `Step ${state.step+1}: ${s[0]}`;
}
const fmt = sec => `${String(Math.floor(sec/60)).padStart(2,"0")}:${String(sec%60).padStart(2,"0")}`;
function stopTimer(){ clearInterval(state.timer); state.timer=null; }
$("#timerBtn").onclick = () => {
  if(state.timer){ stopTimer(); renderStep(); return; }
  const mins = stepMinutes(state.recipe.steps[state.step][0], state.recipe.steps[state.step][1]);
  state.timerLeft = Math.round(mins*60);
  $("#timerBtn").textContent = "Stop timer";
  state.timer = setInterval(()=>{ state.timerLeft--; $("#timerDisplay").textContent=fmt(Math.max(0,state.timerLeft));
    if(state.timerLeft<=0){ stopTimer(); $("#timerDisplay").textContent="⏰ Done!"; $("#timerHint").textContent="Time's up — check the pan, then Next step."; if(navigator.vibrate) navigator.vibrate([200,100,200]); } },1000);
};
$("#prevStep").onclick = () => { if(state.step>0){state.step--; renderStep();} };
$("#nextStep").onclick = () => {
  if(state.step < state.recipe.steps.length-1){ state.step++; renderStep(); }
  else { $("#currentStepTitle").textContent="You did it! 🎉"; $("#currentStepBody").textContent=`${state.recipe.name} is ready. Plate it, taste, adjust salt/lemon, and take that hero photo. Cook it again any time from the recipes above.`; $("#nextStep").textContent="Back to recipes ↑"; $("#nextStep").onclick=()=>{ $("#recipes").scrollIntoView({behavior:"smooth"}); $("#nextStep").onclick=arguments.callee; }; }
};

// ---- Mid-cook photo check (on-device heuristic + the real amounts; live vision needs an API key) ----
$("#checkBtn").onclick = () => {
  const q = norm($("#checkQ").value||"enough");
  const ans = $("#checkAnswer"); ans.classList.remove("hidden");
  const hasKey = !!localStorage.getItem("saffronApiKey");
  let found = Object.keys(AMOUNT).find(k=>q.includes(k)) || Object.keys(WHERE).find(k=>q.includes(k));
  let text;
  if(/enough|much|quantity|amount/.test(q) && found){
    const servings = Number(prefs().servings||2);
    text = `<strong>For “${found}”, ${servings} serving(s):</strong> ${AMOUNT[found]||"a small handful"}${scaledAmount(found)}<br>From your photo: compare against a normal handful / the pan surface — if it's roughly that spread, you're good. If your photo shows much less, add a bit more; too much, hold some back (you can always add, never take out).`;
  } else if(/done|ready|cooked|soft|burn/.test(q)){
    text = `<strong>Quick doneness check:</strong> look for the cue in the current step (“${state.recipe?.steps[state.step]?.[1]||""}”). Colour + texture beats the clock: golden edges, no raw shine, and it should yield easily to a spatula. Taste a tiny bite — that's the honest test.`;
  } else if(found){
    text = `<strong>${found}:</strong> usually kept ${whereFor(found)}. Amount for ${prefs().servings||2} serving(s): ${AMOUNT[found]||"a small handful"}.`;
  } else {
    text = `I can't see into the photo without a vision AI key (below), but here's the reliable test: use the step cue — "${state.recipe?.steps[state.step]?.[1]||"follow the step text"}" — plus taste. Tell me the ingredient in your question (e.g. “is this much garlic enough?”) and I'll give the exact amount.`;
  }
  ans.innerHTML = text + (hasKey ? `<br><span class="hint">API key saved — connect your vision provider to enable true photo recognition here.</span>` : `<br><span class="hint">Tip: this check currently uses built-in amount guides. Adding your own free AI API key (section below) unlocks real photo recognition later.</span>`);
};

// ---- Short video tour (auto-playing animated tour — no paid video generation needed) ----
const TOUR = [
 ["🧺","1 · Tell Saffron what you've got","Type ingredients, tap fridge staples, or snap a photo of your counter."],
 ["❓","2 · Answer its questions","Servings, time, spice, diet — so suggestions fit your actual kitchen."],
 ["🥘","3 · Pick a matched recipe","Saffron scores every recipe against your ingredients and suggests swaps for gaps."],
 ["📍","4 · Know where everything is","Each step tells you where to find things and exactly how much you need."],
 ["📸","5 · Check mid-cook","Stuck on “is this enough?” Upload a photo, ask, and keep cooking."],
 ["🎉","6 · Plate it up","Timers, big friendly steps, and a finish worth photographing."]];
let tourIdx = 0;
function showTour(){
  const [e,t,b] = TOUR[tourIdx];
  $("#tourEmoji").textContent=e; $("#tourTitle").textContent=t; $("#tourBody").textContent=b;
  $("#tourCount").textContent=`${tourIdx+1} / ${TOUR.length}`;
  $("#tourBar").style.width=`${(tourIdx+1)/TOUR.length*100}%`;
  $("#tourNext").textContent = tourIdx===TOUR.length-1 ? "Start cooking" : "Next →";
}
function openTour(){ $("#tourModal").classList.remove("hidden"); tourIdx=0; showTour();
  clearInterval(state.tourTimer);
  state.tourTimer=setInterval(()=>{ tourIdx<TOUR.length-1 ? (tourIdx++,showTour()) : closeTour(); }, 3400); }
function closeTour(){ clearInterval(state.tourTimer); $("#tourModal").classList.add("hidden"); $("#ingredients").scrollIntoView({behavior:"smooth"}); }
$("#tourIntro").onclick = openTour;
$("#closeTour").onclick = closeTour;
$("#tourNext").onclick = () => tourIdx<TOUR.length-1 ? (tourIdx++,showTour()) : closeTour();
$("#tourPrev").onclick = () => { if(tourIdx>0){tourIdx--;showTour();} };
$("#playTour").onclick = () => { // tour through the actual recipe steps
  if(!state.recipe) return;
  let saved = state.step; state.step=0; openTourSteps(saved);
};
function openTourSteps(savedAtEnd){
  $("#tourModal").classList.remove("hidden");
  let i=0; const steps=state.recipe.steps;
  clearInterval(state.tourTimer);
  const show=()=>{ const s=steps[i]; $("#tourEmoji").textContent=state.recipe.emoji; $("#tourTitle").textContent=`Step ${i+1}: ${s[0]}`; $("#tourBody").textContent=s[1]; $("#tourCount").textContent=`${i+1} / ${steps.length}`; $("#tourBar").style.width=`${(i+1)/steps.length*100}%`; state.step=i; };
  show();
  state.tourTimer=setInterval(()=>{ if(i<steps.length-1){i++;show();} else { closeTour(); renderStep(); } },3600);
  $("#tourNext").onclick=()=>{ if(i<steps.length-1){i++;show();} else { closeTour(); renderStep(); } };
  $("#tourPrev").onclick=()=>{ if(i>0){i--;show();} };
}

// API key (optional, stored only in this browser)
$("#saveKey").onclick = () => {
  const v = $("#apiKey").value.trim();
  if(v){ localStorage.setItem("saffronApiKey", v); $("#keyMsg").textContent="✓ Saved on this device only."; }
  else { localStorage.removeItem("saffronApiKey"); $("#keyMsg").textContent="Cleared."; }
};
if(localStorage.getItem("saffronApiKey")) $("#keyMsg").textContent="✓ A key is saved on this device.";

renderChips(); suggest();

// ---- Installable on mobile (PWA) ----
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstall = e;
  if (!isStandalone) {
    ["installBtn", "installBtnHero"].forEach((id) => document.getElementById(id)?.classList.remove("hidden"));
  }
});
async function promptInstall() {
  if (deferredInstall) {
    deferredInstall.prompt();
    await deferredInstall.userChoice.catch(() => {});
    deferredInstall = null;
  } else {
    document.getElementById("installHint")?.classList.remove("hidden");
    document.getElementById("installHint")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}
document.getElementById("installBtn")?.addEventListener("click", promptInstall);
document.getElementById("installBtnHero")?.addEventListener("click", promptInstall);
if (!isStandalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
  document.getElementById("installBtnHero")?.classList.remove("hidden");
  document.getElementById("installHint")?.classList.remove("hidden");
}
