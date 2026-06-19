/* =============================================================
   KOPPLA – pusselgenerator
   Beror på: storage.js
   ============================================================= */

const FÄRGNAMN = ["Gul (lätt)", "Grön (medel)", "Blå (svår)", "Lila (klurig)"];

const formEl   = document.getElementById("gen-form");
const msgEl    = document.getElementById("gen-msg");
const namnEl   = document.getElementById("p-namn");
const sparaBtn = document.getElementById("spara");
const rensaBtn = document.getElementById("rensa");
const listaEl  = document.getElementById("saved");
const exportBtn= document.getElementById("export");
const importBtn= document.getElementById("import-knapp");
const importInp= document.getElementById("import-fil");

/* Bygg de fyra gruppkorten med kategori-fält + fyra ordfält */
function byggForm(){
  formEl.innerHTML = "";
  for (let g = 0; g < 4; g++){
    const card = document.createElement("div");
    card.className = "group-card g" + (g + 1);
    card.innerHTML = `
      <div class="group-head"><span class="swatch"></span>${FÄRGNAMN[g]}</div>
      <div class="field">
        <input type="text" data-cat="${g}" placeholder="Ledtråd, t.ex. FIKABRÖD eller ___ + KAKA">
      </div>
      <div class="word-grid">
        ${[0,1,2,3].map(w =>
          `<input type="text" data-grp="${g}" data-ord="${w}" placeholder="Ord ${w + 1}">`
        ).join("")}
      </div>`;
    formEl.appendChild(card);
  }
}

/* Läs av formuläret till ett pusselobjekt */
function lasForm(){
  const grupper = [];
  for (let g = 0; g < 4; g++){
    const cat = document.querySelector(`input[data-cat="${g}"]`).value.trim();
    const ord = [0,1,2,3].map(w =>
      document.querySelector(`input[data-grp="${g}"][data-ord="${w}"]`).value.trim()
    );
    grupper.push({ cat, ord });
  }
  return { namn: namnEl.value.trim(), grupper };
}

/* Validera: alla fält ifyllda + inga dubbletter bland de 16 orden */
function validera(p){
  const fel = [];
  if (!p.namn) fel.push("Ge pusslet ett namn.");

  const alla = [];
  p.grupper.forEach((g, i) => {
    if (!g.cat) fel.push(`Grupp ${i + 1} saknar ledtråd.`);
    g.ord.forEach((o, j) => {
      if (!o) fel.push(`Grupp ${i + 1}, ord ${j + 1} är tomt.`);
      else alla.push(o.toLowerCase());
    });
  });

  const set = new Set(alla);
  if (alla.length === 16 && set.size < 16){
    fel.push("Två ord är likadana – alla 16 ord måste vara unika.");
  }
  return fel;
}

function visaMsg(text, typ){
  msgEl.textContent = text;
  msgEl.className = "gen-msg" + (typ ? " " + typ : "");
}

function spara(){
  const p = lasForm();
  const fel = validera(p);
  if (fel.length){
    visaMsg(fel[0], "bad");
    return;
  }
  const iLocalStorage = laggTillEget(p);
  byggForm();
  namnEl.value = "";
  visaMsg(
    iLocalStorage
      ? `"${p.namn}" sparades och finns nu i spelet.`
      : `"${p.namn}" sparades för den här sessionen. (Webbläsaren tillåter inte permanent lagring – använd Exportera för att behålla pusslet.)`,
    "ok"
  );
  ritaLista();
}

function ritaLista(){
  const egna = laddaEgna();
  listaEl.innerHTML = "";
  if (!egna.length){
    listaEl.innerHTML = `<div class="empty-note">Du har inga egna pussel än. Bygg ett ovan så dyker det upp här – och i spelet.</div>`;
    return;
  }
  egna.forEach((p, i) => {
    const item = document.createElement("div");
    item.className = "saved-item";
    const cats = p.grupper.map(g => g.cat).join(" · ");
    item.innerHTML = `
      <div class="info">
        <div class="name">${p.namn || "Eget pussel #" + (i + 1)}</div>
        <div class="cats">${cats}</div>
      </div>
      <div class="row-actions">
        <button class="small" data-spela="${i}">Spela</button>
        <button class="small danger" data-bort="${i}">Ta bort</button>
      </div>`;
    listaEl.appendChild(item);
  });

  listaEl.querySelectorAll("[data-bort]").forEach(b => {
    b.addEventListener("click", () => {
      taBortEget(parseInt(b.dataset.bort, 10));
      ritaLista();
      visaMsg("Pusslet togs bort.", "ok");
    });
  });
  listaEl.querySelectorAll("[data-spela]").forEach(b => {
    b.addEventListener("click", () => {
      // Egna pussel ligger efter de inbyggda i spelets lista
      const index = BUILTIN_PUZZLES.length + parseInt(b.dataset.spela, 10);
      window.location.href = "index.html?p=" + index;
    });
  });
}

/* ---------- Knappar ---------- */
sparaBtn.addEventListener("click", spara);
rensaBtn.addEventListener("click", () => { byggForm(); namnEl.value = ""; visaMsg("", ""); });
exportBtn.addEventListener("click", exporteraEgna);
importBtn.addEventListener("click", () => importInp.click());
importInp.addEventListener("change", () => {
  const file = importInp.files[0];
  if (!file) return;
  importeraEgna(file, (err, antal) => {
    if (err) visaMsg("Kunde inte läsa filen – är det en giltig koppla-pussel.json?", "bad");
    else { visaMsg(`Importerade ${antal} pussel.`, "ok"); ritaLista(); }
    importInp.value = "";
  });
});

/* ---------- Igång ---------- */
byggForm();
ritaLista();
