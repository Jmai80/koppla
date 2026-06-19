/* =============================================================
   KOPPLA – lagring av egna pussel
   -------------------------------------------------------------
   Egna pussel sparas i webbläsarens localStorage på din dator.
   De försvinner alltså om du tömmer webbläsardatan eller byter
   dator/webbläsare. Använd Exportera/Importera för att säkerhets-
   kopiera eller flytta dina pussel mellan datorer.
   ============================================================= */

const STORAGE_KEY = "koppla_egna_pussel_v1";

/* localStorage kan vara avstängt (t.ex. privat läge eller vissa
   file://-lägen). Då faller vi tillbaka på minnet under sessionen. */
let minnesfallback = [];

function harLocalStorage(){
  try {
    const t = "__koppla_test__";
    localStorage.setItem(t, "1");
    localStorage.removeItem(t);
    return true;
  } catch (e){
    return false;
  }
}

function laddaEgna(){
  if (!harLocalStorage()) return [...minnesfallback];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e){
    console.warn("Kunde inte läsa sparade pussel:", e);
    return [];
  }
}

function sparaEgna(lista){
  if (!harLocalStorage()){
    minnesfallback = [...lista];
    return false; // sparades bara i minnet
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    return true;
  } catch (e){
    console.warn("Kunde inte spara pussel:", e);
    return false;
  }
}

function laggTillEget(pussel){
  const lista = laddaEgna();
  lista.push(pussel);
  return sparaEgna(lista);
}

function taBortEget(index){
  const lista = laddaEgna();
  lista.splice(index, 1);
  return sparaEgna(lista);
}

/* Alla pussel = inbyggda + egna (egna får en flagga och visningsnamn) */
function allaPussel(){
  const egna = laddaEgna().map((p, i) => ({
    ...p,
    namn: p.namn || ("Eget pussel #" + (i + 1)),
    eget: true
  }));
  return [...BUILTIN_PUZZLES, ...egna];
}

/* ---------- Export / import som JSON-fil ---------- */
function exporteraEgna(){
  const data = JSON.stringify(laddaEgna(), null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "koppla-pussel.json";
  a.click();
  URL.revokeObjectURL(url);
}

/* Returnerar antal importerade pussel via callback */
function importeraEgna(file, klar){
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const inkommande = JSON.parse(reader.result);
      if (!Array.isArray(inkommande)) throw new Error("Fel format");
      const giltiga = inkommande.filter(giltigtPussel);
      const lista = laddaEgna().concat(giltiga);
      sparaEgna(lista);
      klar(null, giltiga.length);
    } catch (e){
      klar(e, 0);
    }
  };
  reader.onerror = () => klar(reader.error, 0);
  reader.readAsText(file);
}

/* Enkel validering så vi inte sparar trasiga pussel */
function giltigtPussel(p){
  return p && Array.isArray(p.grupper) && p.grupper.length === 4 &&
    p.grupper.every(g => g && typeof g.cat === "string" &&
      Array.isArray(g.ord) && g.ord.length === 4 &&
      g.ord.every(o => typeof o === "string" && o.trim().length > 0));
}
