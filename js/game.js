/* =============================================================
   KOPPLA – spellogik
   Beror på: puzzles.js (BUILTIN_PUZZLES) och storage.js (allaPussel)
   ============================================================= */

const MAX_FEL = 4;

let pussellista = [];
let pusselIndex = 0;
let brickor = [];     // { ord, gruppId }
let valda = [];       // valda ord
let lösta = 0;
let fel = 0;

const gridEl    = document.getElementById("grid");
const lostaEl   = document.getElementById("solved");
const dotsEl    = document.getElementById("dots");
const pickerEl  = document.getElementById("picker");
const submitBtn = document.getElementById("submit");
const deselBtn  = document.getElementById("deselect");
const shuffleBtn= document.getElementById("shuffle");
const toastEl   = document.getElementById("toast");
const overlay   = document.getElementById("overlay");

function blanda(a){
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function byggPicker(){
  pickerEl.innerHTML = "";
  pussellista.forEach((p, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = p.namn + (p.eget ? "  ★" : "");
    pickerEl.appendChild(opt);
  });
  pickerEl.value = pusselIndex;
}

function startaPussel(){
  const p = pussellista[pusselIndex];
  brickor = [];
  p.grupper.forEach((g, gi) => {
    g.ord.forEach(ord => brickor.push({ ord, gruppId: gi }));
  });
  blanda(brickor);
  valda = [];
  lösta = 0;
  fel = 0;
  lostaEl.innerHTML = "";
  overlay.classList.remove("show");
  pickerEl.value = pusselIndex;
  ritaDots();
  ritaGrid();
  uppdateraKnappar();
}

function ritaGrid(){
  gridEl.innerHTML = "";
  brickor.forEach(t => {
    const el = document.createElement("button");
    el.className = "tile";
    el.textContent = t.ord;
    if (valda.includes(t.ord)) el.classList.add("selected");
    el.addEventListener("click", () => vaxla(t.ord));
    gridEl.appendChild(el);
  });
}

function vaxla(ord){
  if (valda.includes(ord)){
    valda = valda.filter(o => o !== ord);
  } else if (valda.length < 4){
    valda.push(ord);
  }
  ritaGrid();
  uppdateraKnappar();
}

function uppdateraKnappar(){
  submitBtn.disabled = valda.length !== 4;
  deselBtn.disabled  = valda.length === 0;
}

function ritaDots(){
  dotsEl.innerHTML = "";
  for (let i = 0; i < MAX_FEL; i++){
    const d = document.createElement("div");
    d.className = "dot" + (i < fel ? " spent" : "");
    dotsEl.appendChild(d);
  }
}

function toast(msg, typ){
  toastEl.textContent = msg;
  toastEl.className = "toast show" + (typ ? " " + typ : "");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove("show"), 1600);
}

function skickaIn(){
  const ids = valda.map(ord => brickor.find(t => t.ord === ord).gruppId);
  const allaLika = ids.every(id => id === ids[0]);

  if (allaLika){
    visaGrupp(ids[0]);
  } else {
    const antal = {};
    ids.forEach(id => antal[id] = (antal[id] || 0) + 1);
    const bäst = Math.max(...Object.values(antal));
    fel++;
    ritaDots();
    skaka();
    if (bäst === 3) toast("En bort!", "bad");
    else toast("Inte riktigt – försök igen", "bad");
    if (fel >= MAX_FEL) setTimeout(() => avsluta(false), 700);
  }
}

function skaka(){
  [...gridEl.children].forEach(el => {
    if (valda.includes(el.textContent)) el.classList.add("shake");
  });
  setTimeout(() => {
    [...gridEl.children].forEach(el => el.classList.remove("shake"));
  }, 450);
}

function visaGrupp(gruppId){
  const grupp = pussellista[pusselIndex].grupper[gruppId];
  brickor = brickor.filter(t => t.gruppId !== gruppId);
  valda = [];
  lösta++;

  const row = document.createElement("div");
  row.className = "solved-row lvl" + (gruppId + 1);
  row.innerHTML = `<div class="cat">${grupp.cat}</div>
                   <div class="words">${grupp.ord.join("  ·  ")}</div>`;
  lostaEl.appendChild(row);

  ritaGrid();
  uppdateraKnappar();
  toast("Rätt!", "ok");

  if (lösta === 4) setTimeout(() => avsluta(true), 500);
}

function avsluta(vann){
  document.getElementById("modal-title").textContent =
    vann ? "Snyggt löst!" : "Det tog slut på försök";
  document.getElementById("modal-sub").textContent =
    vann ? "Du hittade alla fyra grupperna." : "Här var grupperna:";

  const mini = document.getElementById("mini-board");
  mini.innerHTML = "";
  pussellista[pusselIndex].grupper.forEach((g, gi) => {
    const r = document.createElement("div");
    r.className = "mini-row lvl" + (gi + 1);
    r.textContent = g.cat + ": " + g.ord.join(", ");
    mini.appendChild(r);
  });

  const nextBtn = document.getElementById("next");
  nextBtn.textContent =
    (pusselIndex + 1 < pussellista.length) ? "Nästa pussel" : "Börja om";
  overlay.classList.add("show");
}

/* ---------- Knappar ---------- */
submitBtn.addEventListener("click", skickaIn);
deselBtn.addEventListener("click", () => { valda = []; ritaGrid(); uppdateraKnappar(); });
shuffleBtn.addEventListener("click", () => { blanda(brickor); ritaGrid(); });
pickerEl.addEventListener("change", () => {
  pusselIndex = parseInt(pickerEl.value, 10);
  startaPussel();
});
document.getElementById("next").addEventListener("click", () => {
  pusselIndex = (pusselIndex + 1) % pussellista.length;
  startaPussel();
});

/* ---------- Igång ---------- */
pussellista = allaPussel();

// Öppna ett visst pussel om ?p=INDEX finns i adressen (från generatorn)
const params = new URLSearchParams(window.location.search);
const valt = parseInt(params.get("p"), 10);
if (!isNaN(valt) && valt >= 0 && valt < pussellista.length){
  pusselIndex = valt;
}

byggPicker();
startaPussel();
