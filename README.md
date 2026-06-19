# Koppla – svenskt ordpussel

En svensk version av grupperingspusslet (à la NYT Connections). Hitta de fyra
dolda grupperna om fyra ord. Du har fyra försök.

## Kom igång
Öppna **`index.html`** i en webbläsare. Inget annat behövs – allt körs lokalt.

## Filer
```
koppla/
├── index.html        Spelet
├── generator.html    Bygg egna pussel
├── css/
│   └── styles.css     All stil (delas av båda sidorna)
└── js/
    ├── puzzles.js      22 inbyggda pussel – lägg gärna till fler här
    ├── storage.js      Sparar egna pussel + export/import
    ├── game.js         Spellogiken
    └── generator.js    Generatorns logik
```

## Lägga till pussel
- **Permanent:** skriv in nya pussel i `js/puzzles.js` (följ mallen, fyra grupper
  med fyra ord). Gruppernas ordning styr färg/svårighet: först = gul (lätt),
  sist = lila (klurig).
- **I webbläsaren:** öppna `generator.html`, fyll i och spara. Egna pussel
  sparas i webbläsaren och dyker upp i spelet (märkta med ★).

## Spara, säkerhetskopiera, dela
Egna pussel ligger i webbläsarens localStorage – alltså per dator och webbläsare.
Använd **Exportera till fil** för att spara en `koppla-pussel.json`, och
**Importera från fil** för att läsa in den på en annan dator eller dela med någon.

## Designa bra fällor
Det som gör pusslet kul är överlapp: ett ord som *verkar* höra till en grupp men
hör till en annan. T.ex. i pussel 1 drar *Choklad, Socker, Kola* tanken mot fika,
men hör egentligen till "___ + KAKA".
