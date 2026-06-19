/*
  KOPPLA – komplett pusselbank (97 pussel)
  Varje pussel: 4 grupper x 4 ord. Gruppordningen styr svarighetsfargen
  (gul, gron, bla, lila). Drop-in-ersattning for js/puzzles.js.
*/

const BUILTIN_PUZZLES = [
  {
    namn: "Pussel #1",
    grupper: [
      { cat: "FIKABRÖD", ord: ["Kanelbulle", "Wienerbröd", "Mazarin", "Semla"] },
      { cat: "BILMÄRKEN", ord: ["Volvo", "Saab", "Toyota", "Renault"] },
      { cat: "SVENSKA SJÖAR", ord: ["Vänern", "Vättern", "Mälaren", "Siljan"] },
      { cat: "___ + KAKA", ord: ["Choklad", "Socker", "Kola", "Ost"] }
    ]
  },
  {
    namn: "Pussel #2",
    grupper: [
      { cat: "HUSDJUR", ord: ["Hund", "Katt", "Hamster", "Marsvin"] },
      { cat: "VÄDER", ord: ["Regn", "Dimma", "Hagel", "Åska"] },
      { cat: "SVENSKA STÄDER", ord: ["Malmö", "Lund", "Uppsala", "Örebro"] },
      { cat: "___ + BOLL", ord: ["Fot", "Hand", "Snö", "Golf"] }
    ]
  },
  {
    namn: "Pussel #3",
    grupper: [
      { cat: "SORTERS BRÖD", ord: ["Limpa", "Fralla", "Bagel", "Baguette"] },
      { cat: "KRYDDOR", ord: ["Kanel", "Saffran", "Vanilj", "Muskot"] },
      { cat: "VERKTYG", ord: ["Hammare", "Tång", "Skruvmejsel", "Vattenpass"] },
      { cat: "___ + KORG", ord: ["Bröd", "Tvätt", "Frukt", "Blom"] }
    ]
  },
  {
    namn: "Pussel #4",
    grupper: [
      { cat: "SVENSKA LANDSKAP", ord: ["Skåne", "Dalarna", "Halland", "Värmland"] },
      { cat: "NORDISKA HUVUDSTÄDER", ord: ["Oslo", "Helsingfors", "Köpenhamn", "Reykjavik"] },
      { cat: "EUROPEISKA FLODER", ord: ["Donau", "Rhen", "Seine", "Volga"] },
      { cat: "___ + LAND", ord: ["Fin", "Is", "Ut", "In"] }
    ]
  },
  {
    namn: "Pussel #5",
    grupper: [
      { cat: "INSEKTER", ord: ["Myra", "Geting", "Mygga", "Fjäril"] },
      { cat: "FISKAR", ord: ["Lax", "Torsk", "Gädda", "Abborre"] },
      { cat: "ROVDJUR", ord: ["Björn", "Varg", "Lo", "Järv"] },
      { cat: "FÅGLAR", ord: ["Mes", "Trana", "Falk", "Korp"] }
    ]
  },
  {
    namn: "Pussel #6",
    grupper: [
      { cat: "BOLLSPORTER", ord: ["Tennis", "Innebandy", "Basket", "Pingis"] },
      { cat: "KAMPSPORTER", ord: ["Boxning", "Judo", "Brottning", "Karate"] },
      { cat: "VINTERSPORTER", ord: ["Skidor", "Skridsko", "Curling", "Backhoppning"] },
      { cat: "FRILUFTSAKTIVITETER", ord: ["Vandring", "Paddling", "Klättring", "Cykling"] }
    ]
  },
  {
    namn: "Pussel #7",
    grupper: [
      { cat: "INSTRUMENT", ord: ["Piano", "Gitarr", "Fiol", "Trumpet"] },
      { cat: "MUSIKGENRER", ord: ["Jazz", "Rock", "Pop", "Reggae"] },
      { cat: "DANSER", ord: ["Vals", "Tango", "Foxtrot", "Salsa"] },
      { cat: "SÅNGRÖSTER", ord: ["Sopran", "Alt", "Tenor", "Bas"] }
    ]
  },
  {
    namn: "Pussel #8",
    grupper: [
      { cat: "KROPPSDELAR", ord: ["Armbåge", "Knä", "Axel", "Häl"] },
      { cat: "ANSIKTSDRAG", ord: ["Näsa", "Haka", "Kind", "Ögonbryn"] },
      { cat: "INRE ORGAN", ord: ["Hjärta", "Lever", "Lunga", "Njure"] },
      { cat: "SINNEN", ord: ["Syn", "Hörsel", "Smak", "Lukt"] }
    ]
  },
  {
    namn: "Pussel #9",
    grupper: [
      { cat: "TYPISKT RÖTT", ord: ["Brandbil", "Tomat", "Jordgubbe", "Stoppskylt"] },
      { cat: "TYPISKT GULT", ord: ["Banan", "Sol", "Citron", "Smör"] },
      { cat: "TYPISKT GRÖNT", ord: ["Gräs", "Groda", "Ärta", "Gurka"] },
      { cat: "TYPISKT VITT", ord: ["Snö", "Mjölk", "Moln", "Svan"] }
    ]
  },
  {
    namn: "Pussel #10",
    grupper: [
      { cat: "VECKODAGAR", ord: ["Måndag", "Onsdag", "Torsdag", "Lördag"] },
      { cat: "ÅRSTIDER", ord: ["Vår", "Sommar", "Höst", "Vinter"] },
      { cat: "MÅNADER", ord: ["Januari", "Februari", "Augusti", "November"] },
      { cat: "PLANETER", ord: ["Mars", "Venus", "Jupiter", "Saturnus"] }
    ]
  },
  {
    namn: "Pussel #11",
    grupper: [
      { cat: "ITALIENSKA RÄTTER", ord: ["Pizza", "Pasta", "Risotto", "Lasagne"] },
      { cat: "SVENSK HUSMANSKOST", ord: ["Köttbullar", "Pyttipanna", "Raggmunk", "Kalops"] },
      { cat: "SOPPOR", ord: ["Gazpacho", "Champinjonsoppa", "Löksoppa", "Pumpasoppa"] },
      { cat: "___ + SÅS", ord: ["Vit", "Brun", "Tomat", "Curry"] }
    ]
  },
  {
    namn: "Pussel #12",
    grupper: [
      { cat: "BLOMMOR", ord: ["Ros", "Tulpan", "Vallmo", "Pion"] },
      { cat: "TRÄD", ord: ["Ek", "Björk", "Tall", "Lönn"] },
      { cat: "SVAMPAR", ord: ["Kantarell", "Champinjon", "Karljohan", "Murkla"] },
      { cat: "___ + SKOG", ord: ["Ur", "Regn", "Löv", "Gran"] }
    ]
  },
  {
    namn: "Pussel #13",
    grupper: [
      { cat: "PLAGG", ord: ["Tröja", "Byxor", "Kjol", "Klänning"] },
      { cat: "SKOR", ord: ["Sneakers", "Sandaler", "Stövlar", "Tofflor"] },
      { cat: "ACCESSOARER", ord: ["Halsduk", "Vante", "Bälte", "Slips"] },
      { cat: "TYGER", ord: ["Bomull", "Siden", "Linne", "Ull"] }
    ]
  },
  {
    namn: "Pussel #14",
    grupper: [
      { cat: "SKOLÄMNEN", ord: ["Matte", "Biologi", "Historia", "Engelska"] },
      { cat: "I PENNFODRALET", ord: ["Penna", "Suddgummi", "Linjal", "Sax"] },
      { cat: "MATEMATIKORD", ord: ["Addition", "Bråk", "Vinkel", "Kvadrat"] },
      { cat: "___ + BOK", ord: ["Kok", "Ord", "Dag", "Sång"] }
    ]
  },
  {
    namn: "Pussel #15",
    grupper: [
      { cat: "RUM I ETT HUS", ord: ["Kök", "Badrum", "Vardagsrum", "Sovrum"] },
      { cat: "MÖBLER", ord: ["Soffa", "Stol", "Bord", "Säng"] },
      { cat: "KÖKSMASKINER", ord: ["Spis", "Ugn", "Diskmaskin", "Mikro"] },
      { cat: "___ + LAMPA", ord: ["Tak", "Golv", "Vägg", "Fick"] }
    ]
  },
  {
    namn: "Pussel #16",
    grupper: [
      { cat: "YRKEN", ord: ["Läkare", "Lärare", "Snickare", "Bagare"] },
      { cat: "VALUTOR", ord: ["Krona", "Euro", "Dollar", "Pund"] },
      { cat: "PÅ ETT KONTOR", ord: ["Skrivbord", "Dator", "Skrivare", "Tangentbord"] },
      { cat: "___ + KORT", ord: ["Bank", "Spel", "Vy", "Jul"] }
    ]
  },
  {
    namn: "Pussel #17",
    grupper: [
      { cat: "FORDON", ord: ["Bil", "Buss", "Tåg", "Cykel"] },
      { cat: "BÅTAR", ord: ["Segelbåt", "Kanot", "Färja", "Kajak"] },
      { cat: "FLYGANDE", ord: ["Flygplan", "Helikopter", "Ballong", "Drake"] },
      { cat: "___ + STATION", ord: ["Bensin", "Brand", "Polis", "Rymd"] }
    ]
  },
  {
    namn: "Pussel #18",
    grupper: [
      { cat: "KUNGLIGHETER", ord: ["Kung", "Drottning", "Prins", "Prinsessa"] },
      { cat: "SAGOVÄSEN", ord: ["Troll", "Tomte", "Älva", "Jätte"] },
      { cat: "I EN SAGOBORG", ord: ["Torn", "Vallgrav", "Tinnar", "Vindbrygga"] },
      { cat: "ÄVENTYRSROLLER", ord: ["Riddare", "Häxa", "Drake", "Trollkarl"] }
    ]
  },
  {
    namn: "Pussel #19",
    grupper: [
      { cat: "KÄNSLOR", ord: ["Glädje", "Sorg", "Ilska", "Avund"] },
      { cat: "POSITIVA OMDÖMEN", ord: ["Härlig", "Underbar", "Lysande", "Toppen"] },
      { cat: "ATT SKRATTA", ord: ["Fnissa", "Gapskratta", "Småle", "Flina"] },
      { cat: "ORD FÖR ARG", ord: ["Förbannad", "Irriterad", "Rasande", "Sur"] }
    ]
  },
  {
    namn: "Pussel #20",
    grupper: [
      { cat: "SÄLLSKAPSSPEL", ord: ["Schack", "Monopol", "Yatzy", "Backgammon"] },
      { cat: "KORTSPEL", ord: ["Poker", "Femkort", "Kasino", "Bridge"] },
      { cat: "UTELEKAR", ord: ["Kurragömma", "Brännboll", "Tafatt", "Hopprep"] },
      { cat: "___ + SPEL", ord: ["Data", "TV", "Bräd", "Skåde"] }
    ]
  },
  {
    namn: "Pussel #21",
    grupper: [
      { cat: "VATTENDRAG", ord: ["Flod", "Bäck", "Å", "Älv"] },
      { cat: "HAVSDJUR", ord: ["Haj", "Val", "Bläckfisk", "Säl"] },
      { cat: "VID STRANDEN", ord: ["Sand", "Snäcka", "Solstol", "Parasoll"] },
      { cat: "___ + BAD", ord: ["Sol", "Skum", "Bubbel", "Ång"] }
    ]
  },
  {
    namn: "Pussel #22",
    grupper: [
      { cat: "JULSAKER", ord: ["Tomte", "Gran", "Ljusstake", "Pepparkaka"] },
      { cat: "PÅ MIDSOMMAR", ord: ["Majstång", "Krans", "Sillbricka", "Snaps"] },
      { cat: "HÖGTIDER", ord: ["Valborg", "Lucia", "Trettondedag", "Allhelgona"] },
      { cat: "___ + AFTON", ord: ["Jul", "Pingst", "Påsk", "Midsommar"] }
    ]
  },
  {
    namn: "Pussel #23",
    grupper: [
      { cat: "I RYMDEN", ord: ["Stjärna", "Komet", "Asteroid", "Galax"] },
      { cat: "STJÄRNTECKEN", ord: ["Väduren", "Lejonet", "Tvillingarna", "Skorpionen"] },
      { cat: "RYMDFARKOSTER", ord: ["Raket", "Satellit", "Sond", "Månlandare"] },
      { cat: "___ + LJUS", ord: ["Sol", "Mån", "Stjärn", "Dags"] }
    ]
  },
  {
    namn: "Pussel #24",
    grupper: [
      { cat: "VARMA DRYCKER", ord: ["Kaffe", "Te", "Glögg", "Kakao"] },
      { cat: "SVENSKA LÄSKEDRYCKER", ord: ["Champis", "Pommac", "Trocadero", "Julmust"] },
      { cat: "KAFFE PÅ CAFÉ", ord: ["Espresso", "Cappuccino", "Latte", "Macchiato"] },
      { cat: "___ + VATTEN", ord: ["Mineral", "Kran", "Salt", "Regn"] }
    ]
  },
  {
    namn: "Pussel #25",
    grupper: [
      { cat: "VÄRLDSDELAR", ord: ["Europa", "Asien", "Afrika", "Oceanien"] },
      { cat: "HAVSOMRÅDEN", ord: ["Atlanten", "Medelhavet", "Östersjön", "Nordsjön"] },
      { cat: "ÖKNAR", ord: ["Sahara", "Gobi", "Kalahari", "Atacama"] },
      { cat: "BERGSKEDJOR", ord: ["Alperna", "Anderna", "Himalaya", "Uralbergen"] }
    ]
  },
  {
    namn: "Pussel #26",
    grupper: [
      { cat: "KLOCKDELAR", ord: ["Visare", "Urtavla", "Pendel", "Fjäder"] },
      { cat: "TIDSENHETER", ord: ["Sekund", "Minut", "Timme", "Dygn"] },
      { cat: "TIDER PÅ DYGNET", ord: ["Gryning", "Förmiddag", "Skymning", "Midnatt"] },
      { cat: "___ + TID", ord: ["Fri", "Mat", "Sommar", "Vinter"] }
    ]
  },
  {
    namn: "Pussel #27",
    grupper: [
      { cat: "PÅ SJUKHUSET", ord: ["Sjuksköterska", "Operation", "Akuten", "Ambulans"] },
      { cat: "FÖRSTA HJÄLPEN", ord: ["Plåster", "Kompress", "Pincett", "Förband"] },
      { cat: "SYMPTOM", ord: ["Feber", "Hosta", "Snuva", "Yrsel"] },
      { cat: "___ + VÄRK", ord: ["Huvud", "Tand", "Mag", "Led"] }
    ]
  },
  {
    namn: "Pussel #28",
    grupper: [
      { cat: "I TRÄDGÅRDEN", ord: ["Gräsmatta", "Rabatt", "Häck", "Kompost"] },
      { cat: "TRÄDGÅRDSREDSKAP", ord: ["Spade", "Kratta", "Sekatör", "Vattenkanna"] },
      { cat: "KRYDDVÄXTER", ord: ["Basilika", "Timjan", "Dill", "Persilja"] },
      { cat: "___ + GÅRD", ord: ["Träd", "Bond", "Kyrko", "Inner"] }
    ]
  },
  {
    namn: "Pussel #29",
    grupper: [
      { cat: "I PLÅNBOKEN", ord: ["Sedlar", "Mynt", "Kvitto", "Legitimation"] },
      { cat: "BANKORD", ord: ["Ränta", "Lån", "Konto", "Aktie"] },
      { cat: "OM PRIS", ord: ["Dyr", "Billig", "Gratis", "Rabatterad"] },
      { cat: "SÄTT ATT BETALA", ord: ["Swish", "Kontant", "Kort", "Faktura"] }
    ]
  },
  {
    namn: "Pussel #30",
    grupper: [
      { cat: "PÅ EN DATOR", ord: ["Mus", "Bildskärm", "Hårddisk", "Processor"] },
      { cat: "PÅ INTERNET", ord: ["Webbläsare", "Sökmotor", "Länk", "Nedladdning"] },
      { cat: "SOCIALA MEDIER", ord: ["Inlägg", "Gilla", "Följare", "Delning"] },
      { cat: "HÖR TILL MOBILEN", ord: ["App", "Laddare", "Skal", "Sim-kort"] }
    ]
  },
  {
    namn: "Pussel #31",
    grupper: [
      { cat: "DJUR PÅ BONDGÅRDEN", ord: ["Ko", "Gris", "Höna", "Får"] },
      { cat: "DJURLJUD", ord: ["Mu", "Nöff", "Kuckeliku", "Vov"] },
      { cat: "LANTBRUKSMASKINER", ord: ["Traktor", "Skördetröska", "Plog", "Harv"] },
      { cat: "FRÅN GÅRDEN", ord: ["Mjölk", "Ägg", "Ull", "Honung"] }
    ]
  },
  {
    namn: "Pussel #32",
    grupper: [
      { cat: "FRUKOSTRÄTTER", ord: ["Gröt", "Müsli", "Yoghurt", "Omelett"] },
      { cat: "BESTICK", ord: ["Sked", "Gaffel", "Kniv", "Tårtspade"] },
      { cat: "SMÖRGÅSPÅLÄGG", ord: ["Skinka", "Leverpastej", "Kaviar", "Marmelad"] },
      { cat: "___ + MJÖLK", ord: ["Havre", "Ko", "Sur", "Choklad"] }
    ]
  },
  {
    namn: "Pussel #33",
    grupper: [
      { cat: "FRIIDROTTSGRENAR", ord: ["Höjdhopp", "Längdhopp", "Stavhopp", "Kulstötning"] },
      { cat: "I ETT GYM", ord: ["Skivstång", "Hantlar", "Löpband", "Romaskin"] },
      { cat: "LAGSPORTER", ord: ["Hockey", "Bandy", "Rugby", "Vattenpolo"] },
      { cat: "VINTERSPORT", ord: ["Slalom", "Längdåkning", "Skidskytte", "Rodel"] }
    ]
  },
  {
    namn: "Pussel #34",
    grupper: [
      { cat: "KONSTFORMER", ord: ["Måleri", "Skulptur", "Teater", "Dans"] },
      { cat: "MÅLARENS UTRUSTNING", ord: ["Pensel", "Palett", "Staffli", "Duk"] },
      { cat: "TEATERORD", ord: ["Scen", "Replik", "Ridå", "Kuliss"] },
      { cat: "MÅLARTEKNIKER", ord: ["Akvarell", "Olja", "Akryl", "Pastell"] }
    ]
  },
  {
    namn: "Pussel #35",
    grupper: [
      { cat: "DELAR AV EN BOK", ord: ["Kapitel", "Sida", "Förord", "Register"] },
      { cat: "BOKGENRER", ord: ["Deckare", "Fantasy", "Romantik", "Skräck"] },
      { cat: "PÅ BIBLIOTEKET", ord: ["Hylla", "Lånekort", "Bibliotekarie", "Tystnad"] },
      { cat: "TEXTTYPER", ord: ["Dikt", "Novell", "Roman", "Essä"] }
    ]
  },
  {
    namn: "Pussel #36",
    grupper: [
      { cat: "STRÅKINSTRUMENT", ord: ["Violin", "Cello", "Altfiol", "Kontrabas"] },
      { cat: "SÅNGTYPER", ord: ["Opera", "Ballad", "Schlager", "Aria"] },
      { cat: "NOTVÄRDEN", ord: ["Helnot", "Halvnot", "Fjärdedel", "Åttondel"] },
      { cat: "TEMPON", ord: ["Largo", "Adagio", "Allegro", "Presto"] }
    ]
  },
  {
    namn: "Pussel #37",
    grupper: [
      { cat: "FILMGENRER", ord: ["Komedi", "Thriller", "Drama", "Skräckfilm"] },
      { cat: "PÅ BIO", ord: ["Popcorn", "Salong", "Biljett", "Trailer"] },
      { cat: "FILMINSPELNING", ord: ["Regissör", "Manus", "Klippning", "Statist"] },
      { cat: "FOTOGRAFERING", ord: ["Bländare", "Slutartid", "Zoom", "Stativ"] }
    ]
  },
  {
    namn: "Pussel #38",
    grupper: [
      { cat: "SMYCKEN", ord: ["Ring", "Halsband", "Örhänge", "Brosch"] },
      { cat: "HUVUDBONADER", ord: ["Mössa", "Keps", "Hatt", "Hjälm"] },
      { cat: "KLÄDDETALJER", ord: ["Krage", "Ärm", "Ficka", "Knapp"] },
      { cat: "___ + REM", ord: ["Klock", "Sko", "Kamera", "Liv"] }
    ]
  },
  {
    namn: "Pussel #39",
    grupper: [
      { cat: "NATURTYPER", ord: ["Skog", "Äng", "Myr", "Hed"] },
      { cat: "GEOGRAFISKA FORMER", ord: ["Berg", "Dal", "Slätt", "Kust"] },
      { cat: "VID HAVET", ord: ["Klippa", "Strand", "Vik", "Skär"] },
      { cat: "___ + MARK", ord: ["Ängs", "Åker", "Betes", "Sank"] }
    ]
  },
  {
    namn: "Pussel #40",
    grupper: [
      { cat: "BAKINGREDIENSER", ord: ["Mjöl", "Jäst", "Bakpulver", "Florsocker"] },
      { cat: "SORTERS MJÖL", ord: ["Vete", "Råg", "Dinkel", "Durum"] },
      { cat: "BAKVERK", ord: ["Tårta", "Muffins", "Scones", "Längd"] },
      { cat: "___ + DEG", ord: ["Pizza", "Bröd", "Pepparkaks", "Sur"] }
    ]
  },
  {
    namn: "Pussel #41",
    grupper: [
      { cat: "PÅ FLYGPLATSEN", ord: ["Gate", "Incheckning", "Bagageband", "Tullen"] },
      { cat: "SEMESTERPACKNING", ord: ["Resväska", "Solkräm", "Pass", "Karta"] },
      { cat: "JÄRNVÄGSORD", ord: ["Perrong", "Spår", "Konduktör", "Kupé"] },
      { cat: "___ + BILJETT", ord: ["Tåg", "Flyg", "Bio", "Konsert"] }
    ]
  },
  {
    namn: "Pussel #42",
    grupper: [
      { cat: "DJURUNGAR", ord: ["Valp", "Kattunge", "Kalv", "Föl"] },
      { cat: "DÄR DJUR BOR", ord: ["Bo", "Stall", "Kennel", "Akvarium"] },
      { cat: "AFRIKANSKA DJUR", ord: ["Zebra", "Giraff", "Lejon", "Gepard"] },
      { cat: "___ + DJUR", ord: ["Vild", "Rov", "Sällskaps", "Bytes"] }
    ]
  },
  {
    namn: "Pussel #43",
    grupper: [
      { cat: "HISTORISKA EPOKER", ord: ["Stenåldern", "Bronsåldern", "Vikingatiden", "Medeltiden"] },
      { cat: "VIKINGAORD", ord: ["Drakskepp", "Runor", "Sköld", "Yxa"] },
      { cat: "I ETT SLOTT", ord: ["Tron", "Rustning", "Gobeläng", "Balsal"] },
      { cat: "HÄRSKARTITLAR", ord: ["Kejsare", "Kung", "Tsar", "Farao"] }
    ]
  },
  {
    namn: "Pussel #44",
    grupper: [
      { cat: "GRUNDÄMNEN", ord: ["Väte", "Syre", "Kol", "Järn"] },
      { cat: "PÅ ETT LABB", ord: ["Provrör", "Mikroskop", "Bägare", "Pipett"] },
      { cat: "AGGREGATIONSTILLSTÅND", ord: ["Fast", "Flytande", "Gas", "Plasma"] },
      { cat: "___ + SYRA", ord: ["Citron", "Salt", "Svavel", "Mjölk"] }
    ]
  },
  {
    namn: "Pussel #45",
    grupper: [
      { cat: "CAMPINGUTRUSTNING", ord: ["Tält", "Sovsäck", "Liggunderlag", "Stormkök"] },
      { cat: "VID LÄGERELDEN", ord: ["Pinnbröd", "Gnistor", "Glöd", "Rök"] },
      { cat: "I SKOGEN", ord: ["Mossa", "Kotte", "Stubbe", "Stig"] },
      { cat: "___ + STOL", ord: ["Fäll", "Camping", "Köks", "Barn"] }
    ]
  },
  {
    namn: "Pussel #46",
    grupper: [
      { cat: "DESSERTER", ord: ["Glass", "Pannacotta", "Tiramisu", "Sorbet"] },
      { cat: "GODIS", ord: ["Lakrits", "Klubba", "Skumtomte", "Polkagris"] },
      { cat: "FREDAGSMYS", ord: ["Chips", "Dip", "Läsk", "Tacos"] },
      { cat: "___ + GODIS", ord: ["Lös", "Plock", "Sur", "Jul"] }
    ]
  },
  {
    namn: "Pussel #47",
    grupper: [
      { cat: "BYGGNADER", ord: ["Skola", "Kyrka", "Fabrik", "Slott"] },
      { cat: "DELAR AV ETT HUS", ord: ["Tak", "Vägg", "Golv", "Fönster"] },
      { cat: "HANTVERKARE", ord: ["Murare", "Målare", "Elektriker", "Rörmokare"] },
      { cat: "___ + HUS", ord: ["Växt", "Sjuk", "Rad", "Trä"] }
    ]
  },
  {
    namn: "Pussel #48",
    grupper: [
      { cat: "PÅ GRILLEN", ord: ["Korv", "Hamburgare", "Grillspett", "Majskolv"] },
      { cat: "GRILLTILLBEHÖR", ord: ["Ketchup", "Senap", "Bröd", "Lök"] },
      { cat: "SALLADER", ord: ["Potatissallad", "Pastasallad", "Coleslaw", "Grönsallad"] },
      { cat: "___ + KÖTT", ord: ["Nöt", "Fläsk", "Kyckling", "Lamm"] }
    ]
  },
  {
    namn: "Pussel #49",
    grupper: [
      { cat: "VID SJÖN", ord: ["Brygga", "Roddbåt", "Badring", "Solstol"] },
      { cat: "FISKEREDSKAP", ord: ["Spö", "Krok", "Flöte", "Mete"] },
      { cat: "SIMSÄTT", ord: ["Crawl", "Bröstsim", "Ryggsim", "Fjärilsim"] },
      { cat: "___ + BÅT", ord: ["Segel", "Motor", "Liv", "Fiske"] }
    ]
  },
  {
    namn: "Pussel #50",
    grupper: [
      { cat: "PÅ EN SCEN", ord: ["Mikrofon", "Strålkastare", "Publik", "Applåder"] },
      { cat: "TV-PROGRAM", ord: ["Nyheter", "Talkshow", "Frågesport", "Naturprogram"] },
      { cat: "MEDIAYRKEN", ord: ["Skådespelare", "Sångare", "Programledare", "Komiker"] },
      { cat: "___ + STJÄRNA", ord: ["Sjö", "Pop", "Film", "Rock"] }
    ]
  },
  {
    namn: "Pussel #51",
    grupper: [
      { cat: "I VARDAGSRUMMET", ord: ["Soffa", "TV", "Soffbord", "Bokhylla"] },
      { cat: "I KÖKET", ord: ["Spis", "Kylskåp", "Diskbänk", "Skafferi"] },
      { cat: "I BADRUMMET", ord: ["Dusch", "Handfat", "Spegel", "Tandborste"] },
      { cat: "___ + RUM", ord: ["Bad", "Sov", "Gäst", "Sjuk"] }
    ]
  },
  {
    namn: "Pussel #52",
    grupper: [
      { cat: "HÖGTIDSDAGAR", ord: ["Födelsedag", "Namnsdag", "Bröllopsdag", "Examen"] },
      { cat: "MÄTA TID", ord: ["Timglas", "Solur", "Stoppur", "Armbandsur"] },
      { cat: "FORT ELLER LÅNGSAMT", ord: ["Snabb", "Långsam", "Rask", "Trög"] },
      { cat: "___ + KLOCKA", ord: ["Ring", "Dörr", "Vägg", "Larm"] }
    ]
  },
  {
    namn: "Pussel #53",
    grupper: [
      { cat: "SVENSKA STÄDER", ord: ["Stockholm", "Göteborg", "Linköping", "Helsingborg"] },
      { cat: "SEVÄRT I STOCKHOLM", ord: ["Skansen", "Vasamuseet", "Globen", "Slottet"] },
      { cat: "SVENSKA ÄLVAR", ord: ["Klarälven", "Dalälven", "Indalsälven", "Torneälven"] },
      { cat: "___ + STAD", ord: ["Hem", "Stor", "Små", "Fri"] }
    ]
  },
  {
    namn: "Pussel #54",
    grupper: [
      { cat: "TAMDJUR", ord: ["Häst", "Get", "Anka", "Kanin"] },
      { cat: "SKOGSDJUR", ord: ["Räv", "Hjort", "Igelkott", "Ekorre"] },
      { cat: "DJUR I VATTEN", ord: ["Groda", "Sköldpadda", "Bäver", "Utter"] },
      { cat: "DJURGRUPPER", ord: ["Flock", "Hjord", "Stim", "Svärm"] }
    ]
  },
  {
    namn: "Pussel #55",
    grupper: [
      { cat: "VINTERKLÄDER", ord: ["Täckjacka", "Vantar", "Skidbyxor", "Pannband"] },
      { cat: "SOMMARKLÄDER", ord: ["Shorts", "Linne", "Solhatt", "Sandaler"] },
      { cat: "___ + STRUMPA", ord: ["Knä", "Nylon", "Jul", "Lång"] },
      { cat: "___ + JACKA", ord: ["Regn", "Skinn", "Dun", "Vind"] }
    ]
  },
  {
    namn: "Pussel #56",
    grupper: [
      { cat: "REGNBÅGENS FÄRGER", ord: ["Röd", "Orange", "Gul", "Indigo"] },
      { cat: "TECKNINGSMATERIAL", ord: ["Krita", "Kol", "Tusch", "Blyerts"] },
      { cat: "NYANSER", ord: ["Ljus", "Mörk", "Klar", "Matt"] },
      { cat: "___ + FÄRG", ord: ["Vatten", "Hår", "Vägg", "Grund"] }
    ]
  },
  {
    namn: "Pussel #57",
    grupper: [
      { cat: "SKOLPERSONAL", ord: ["Rektor", "Vaktmästare", "Skolsköterska", "Kurator"] },
      { cat: "PÅ RASTEN", ord: ["Gunga", "Klätterställning", "Kingrutor", "Studsmatta"] },
      { cat: "SKOLÄMNEN", ord: ["Kemi", "Fysik", "Geografi", "Religion"] },
      { cat: "I SKOLVÄSKAN", ord: ["Pennfodral", "Matlåda", "Gympapåse", "Kalkylator"] }
    ]
  },
  {
    namn: "Pussel #58",
    grupper: [
      { cat: "TÄNDER", ord: ["Framtand", "Hörntand", "Visdomstand", "Mjölktand"] },
      { cat: "TRÄNINGSFORMER", ord: ["Yoga", "Löpning", "Styrketräning", "Spinning"] },
      { cat: "HÄLSOSAMT", ord: ["Grönsaker", "Motion", "Sömn", "Vatten"] },
      { cat: "___ + LÄKARE", ord: ["Tand", "Barn", "Djur", "Ögon"] }
    ]
  },
  {
    namn: "Pussel #59",
    grupper: [
      { cat: "LÄNDER I EUROPA", ord: ["Spanien", "Italien", "Tyskland", "Grekland"] },
      { cat: "TRANSPORTMEDEL", ord: ["Spårvagn", "Tunnelbana", "Taxi", "Färja"] },
      { cat: "PÅ HOTELLET", ord: ["Reception", "Rumsnyckel", "Frukostbuffé", "Pool"] },
      { cat: "___ + VÄSKA", ord: ["Res", "Hand", "Sport", "Dator"] }
    ]
  },
  {
    namn: "Pussel #60",
    grupper: [
      { cat: "SNABBMAT", ord: ["Kebab", "Pommes", "Hotdog", "Nuggets"] },
      { cat: "FISKRÄTTER", ord: ["Fiskpinnar", "Laxfilé", "Räkor", "Sushi"] },
      { cat: "TILLBEHÖR", ord: ["Potatis", "Ris", "Bulgur", "Couscous"] },
      { cat: "___ + SOPPA", ord: ["Tomat", "Fisk", "Lök", "Pumpa"] }
    ]
  },
  {
    namn: "Pussel #61",
    grupper: [
      { cat: "VÅRTECKEN", ord: ["Snödroppe", "Tussilago", "Fågelkvitter", "Knopp"] },
      { cat: "HÖSTTECKEN", ord: ["Lövfällning", "Skörd", "Mörker", "Rimfrost"] },
      { cat: "SOMMARAKTIVITETER", ord: ["Bad", "Glass", "Picknick", "Solbada"] },
      { cat: "___ + SNÖ", ord: ["Puder", "Ny", "Kram", "Blöt"] }
    ]
  },
  {
    namn: "Pussel #62",
    grupper: [
      { cat: "I SJUKVÅRDEN", ord: ["Kirurg", "Narkosläkare", "Barnmorska", "Fysioterapeut"] },
      { cat: "I RÄTTSVÄSENDET", ord: ["Domare", "Advokat", "Åklagare", "Polis"] },
      { cat: "KREATIVA YRKEN", ord: ["Författare", "Fotograf", "Designer", "Arkitekt"] },
      { cat: "___ + ARBETARE", ord: ["Med", "Hamn", "Bygg", "Industri"] }
    ]
  },
  {
    namn: "Pussel #63",
    grupper: [
      { cat: "I MOBILEN", ord: ["App", "Kamera", "Batteri", "Högtalare"] },
      { cat: "DATORDELAR", ord: ["Grafikkort", "Moderkort", "Minne", "Fläkt"] },
      { cat: "INTERNETORD", ord: ["Lösenord", "Wifi", "Molnet", "Streaming"] },
      { cat: "___ + SKÄRM", ord: ["Bild", "Sol", "Rök", "Vind"] }
    ]
  },
  {
    namn: "Pussel #64",
    grupper: [
      { cat: "KAKOR", ord: ["Chokladboll", "Kladdkaka", "Rulltårta", "Havrekaka"] },
      { cat: "BAKINGREDIENSER", ord: ["Vaniljsocker", "Strösocker", "Vetemjöl", "Bikarbonat"] },
      { cat: "BAKREDSKAP", ord: ["Degskrapa", "Bakplåt", "Brödform", "Kavel"] },
      { cat: "___ + TÅRTA", ord: ["Choklad", "Marsipan", "Frukt", "Glass"] }
    ]
  },
  {
    namn: "Pussel #65",
    grupper: [
      { cat: "HUVUDSTÄDER", ord: ["Paris", "London", "Rom", "Berlin"] },
      { cat: "BERÖMDA BYGGNADER", ord: ["Eiffeltornet", "Colosseum", "Frihetsgudinnan", "Pyramiderna"] },
      { cat: "KONTINENTER", ord: ["Nordamerika", "Sydamerika", "Antarktis", "Australien"] },
      { cat: "___ + RIKE", ord: ["Djur", "Växt", "Frank", "Mineral"] }
    ]
  },
  {
    namn: "Pussel #66",
    grupper: [
      { cat: "FOTBOLLSTERMER", ord: ["Mål", "Hörna", "Frispark", "Straff"] },
      { cat: "HOCKEYTERMER", ord: ["Tackling", "Utvisning", "Puck", "Klubba"] },
      { cat: "TENNISTERMER", ord: ["Serve", "Ess", "Game", "Set"] },
      { cat: "OS-SPORTER", ord: ["Simning", "Gymnastik", "Rodd", "Fäktning"] }
    ]
  },
  {
    namn: "Pussel #67",
    grupper: [
      { cat: "BLÅSINSTRUMENT", ord: ["Saxofon", "Klarinett", "Tuba", "Valthorn"] },
      { cat: "SLAGINSTRUMENT", ord: ["Trummor", "Cymbal", "Maracas", "Triangel"] },
      { cat: "MUSIKORD", ord: ["Melodi", "Ackord", "Takt", "Refräng"] },
      { cat: "___ + GITARR", ord: ["El", "Bas", "Solo", "Rytm"] }
    ]
  },
  {
    namn: "Pussel #68",
    grupper: [
      { cat: "STÄDREDSKAP", ord: ["Sopborste", "Dammsugare", "Mopp", "Hink"] },
      { cat: "I TVÄTTSTUGAN", ord: ["Tvättmaskin", "Torktumlare", "Tvättmedel", "Sköljmedel"] },
      { cat: "RENGÖRINGSMEDEL", ord: ["Diskmedel", "Fönsterputs", "Allrengöring", "Klorin"] },
      { cat: "___ + BORSTE", ord: ["Tand", "Hår", "Sko", "Nagel"] }
    ]
  },
  {
    namn: "Pussel #69",
    grupper: [
      { cat: "NEDERBÖRD", ord: ["Regn", "Snö", "Hagel", "Snöblandat"] },
      { cat: "VINDSTYRKA", ord: ["Bris", "Kuling", "Storm", "Orkan"] },
      { cat: "PÅ HIMLEN", ord: ["Sol", "Moln", "Regnbåge", "Blixt"] },
      { cat: "VÄDERINSTRUMENT", ord: ["Termometer", "Barometer", "Vindflöjel", "Vindstrut"] }
    ]
  },
  {
    namn: "Pussel #70",
    grupper: [
      { cat: "I MATAFFÄREN", ord: ["Kundvagn", "Kassa", "Varuband", "Frukthylla"] },
      { cat: "MAN HANDLAR", ord: ["Bröd", "Frukt", "Grönsaker", "Mejeri"] },
      { cat: "PÅ KVITTOT", ord: ["Summa", "Moms", "Datum", "Växel"] },
      { cat: "___ + PÅSE", ord: ["Plast", "Godis", "Te", "Frys"] }
    ]
  },
  {
    namn: "Pussel #71",
    grupper: [
      { cat: "LÄSAS FÖR BARN", ord: ["Bilderbok", "Godnattsaga", "Ramsa", "Pekbok"] },
      { cat: "PENNOR", ord: ["Bläckpenna", "Reservoarpenna", "Kulspetspenna", "Fjäderpenna"] },
      { cat: "DELAR AV EN BERÄTTELSE", ord: ["Inledning", "Handling", "Vändpunkt", "Slut"] },
      { cat: "___ + SAGA", ord: ["Folk", "Konst", "Vinter", "Hjälte"] }
    ]
  },
  {
    namn: "Pussel #72",
    grupper: [
      { cat: "TRAFIKSKYLTAR", ord: ["Stopp", "Stannaförbud", "Övergångsställe", "Rondell"] },
      { cat: "I BILEN", ord: ["Ratt", "Växelspak", "Handbroms", "Säkerhetsbälte"] },
      { cat: "TRAFIKLJUS", ord: ["Rött", "Gult", "Grönt", "Blinkande"] },
      { cat: "___ + SKYLT", ord: ["Väg", "Reklam", "Namn", "Neon"] }
    ]
  },
  {
    namn: "Pussel #73",
    grupper: [
      { cat: "SMAKER", ord: ["Söt", "Salt", "Surt", "Beskt"] },
      { cat: "ÖRTER", ord: ["Oregano", "Rosmarin", "Mynta", "Salvia"] },
      { cat: "ASIATISKA SMAKER", ord: ["Soja", "Ingefära", "Citrongräs", "Sambal"] },
      { cat: "___ + PEPPAR", ord: ["Svart", "Vit", "Chili", "Cayenne"] }
    ]
  },
  {
    namn: "Pussel #74",
    grupper: [
      { cat: "SKALDJUR", ord: ["Krabba", "Hummer", "Mussla", "Ostron"] },
      { cat: "PÅ STRANDEN", ord: ["Badboll", "Frisbee", "Sandslott", "Strandhandduk"] },
      { cat: "SAKER I VATTNET", ord: ["Boj", "Vågbrytare", "Fyr", "Pir"] },
      { cat: "___ + VAKT", ord: ["Liv", "Natt", "Bad", "Gräns"] }
    ]
  },
  {
    namn: "Pussel #75",
    grupper: [
      { cat: "BILMÄRKEN", ord: ["BMW", "Audi", "Ford", "Kia"] },
      { cat: "BILDELAR", ord: ["Bromsar", "Däck", "Vindruta", "Kofångare"] },
      { cat: "ATT KÖRA BIL", ord: ["Gasa", "Bromsa", "Blinka", "Backa"] },
      { cat: "___ + HJUL", ord: ["Bak", "Fram", "Reserv", "Pariser"] }
    ]
  },
  {
    namn: "Pussel #76",
    grupper: [
      { cat: "RÄDD", ord: ["Skräckslagen", "Nervös", "Orolig", "Ängslig"] },
      { cat: "GLAD", ord: ["Lycklig", "Munter", "Upprymd", "Pigg"] },
      { cat: "TRÖTT", ord: ["Sömnig", "Utmattad", "Slö", "Dåsig"] },
      { cat: "ÖVERRASKAD", ord: ["Häpen", "Förbluffad", "Chockad", "Mållös"] }
    ]
  },
  {
    namn: "Pussel #77",
    grupper: [
      { cat: "MÅNADER", ord: ["April", "Maj", "Juni", "Oktober"] },
      { cat: "VECKODAGAR", ord: ["Tisdag", "Fredag", "Söndag", "Onsdag"] },
      { cat: "KALENDERORD", ord: ["Vecka", "Månad", "Kvartal", "Sekel"] },
      { cat: "___ + ÅR", ord: ["Skott", "Ljus", "Ny", "Halv"] }
    ]
  },
  {
    namn: "Pussel #78",
    grupper: [
      { cat: "SÄTT ATT GÅ", ord: ["Promenera", "Marschera", "Smyga", "Stappla"] },
      { cat: "GÖRA MED ARMEN", ord: ["Vinka", "Klappa", "Peka", "Krama"] },
      { cat: "KROPPSHÅLLNINGAR", ord: ["Stå", "Sitta", "Ligga", "Huka"] },
      { cat: "___ + BÅGE", ord: ["Arm", "Regn", "Pil", "Triumf"] }
    ]
  },
  {
    namn: "Pussel #79",
    grupper: [
      { cat: "TROPISKA FRUKTER", ord: ["Mango", "Ananas", "Papaya", "Passionsfrukt"] },
      { cat: "RÖDA BÄR", ord: ["Körsbär", "Vinbär", "Tranbär", "Nypon"] },
      { cat: "ROTFRUKTER", ord: ["Morot", "Rödbeta", "Palsternacka", "Rättika"] },
      { cat: "___ + SAFT", ord: ["Hallon", "Päron", "Fläder", "Citron"] }
    ]
  },
  {
    namn: "Pussel #80",
    grupper: [
      { cat: "OS-SPORTER", ord: ["Bordtennis", "Badminton", "Bågskytte", "Skytte"] },
      { cat: "VATTENSPORTER", ord: ["Dykning", "Surfing", "Vindsurfing", "Kanot"] },
      { cat: "BOLLSPORTER", ord: ["Volleyboll", "Squash", "Padel", "Bowling"] },
      { cat: "___ + HALL", ord: ["Sim", "Sport", "Konsert", "Mat"] }
    ]
  },
  {
    namn: "Pussel #81",
    grupper: [
      { cat: "BYGGMATERIAL", ord: ["Cement", "Gips", "Betong", "Stål"] },
      { cat: "BYGGVERKTYG", ord: ["Borrmaskin", "Vinkelslip", "Tumstock", "Skiftnyckel"] },
      { cat: "I ETT RUM", ord: ["Lampa", "Matta", "Gardin", "Tavla"] },
      { cat: "___ + TAK", ord: ["Plåt", "Tegel", "Halm", "Glas"] }
    ]
  },
  {
    namn: "Pussel #82",
    grupper: [
      { cat: "DJUNGELDJUR", ord: ["Apa", "Orm", "Papegoja", "Jaguar"] },
      { cat: "POLARDJUR", ord: ["Isbjörn", "Pingvin", "Valross", "Polarräv"] },
      { cat: "ÖKENDJUR", ord: ["Kamel", "Skorpion", "Ödla", "Kobra"] },
      { cat: "___ + UNGE", ord: ["Björn", "Lejon", "Varg", "Tiger"] }
    ]
  },
  {
    namn: "Pussel #83",
    grupper: [
      { cat: "KALLA DRYCKER", ord: ["Iste", "Smoothie", "Milkshake", "Lemonad"] },
      { cat: "I EN BAR", ord: ["Bartender", "Cocktail", "Sugrör", "Isbitar"] },
      { cat: "KAFFETILLBEHÖR", ord: ["Sockerbit", "Grädde", "Kanel", "Sirap"] },
      { cat: "___ + GLAS", ord: ["Vin", "Öl", "Vatten", "Snaps"] }
    ]
  },
  {
    namn: "Pussel #84",
    grupper: [
      { cat: "SITTMÖBLER", ord: ["Fåtölj", "Pall", "Bänk", "Gungstol"] },
      { cat: "I SOVRUMMET", ord: ["Garderob", "Nattduksbord", "Sänggavel", "Kudde"] },
      { cat: "MÖBELMATERIAL", ord: ["Furu", "Läder", "Rotting", "Metall"] },
      { cat: "___ + SKÅP", ord: ["Kyl", "Bok", "Vitrin", "Vapen"] }
    ]
  },
  {
    namn: "Pussel #85",
    grupper: [
      { cat: "PÅ KONTORET", ord: ["Möte", "Mejl", "Kalender", "Deadline"] },
      { cat: "KONTORSMATERIAL", ord: ["Häftapparat", "Gem", "Pärm", "Post-it"] },
      { cat: "MÖTESORD", ord: ["Agenda", "Protokoll", "Beslut", "Paus"] },
      { cat: "YRKESTITLAR", ord: ["Chef", "Sekreterare", "Konsult", "Praktikant"] }
    ]
  },
  {
    namn: "Pussel #86",
    grupper: [
      { cat: "VÅRBLOMMOR", ord: ["Krokus", "Påsklilja", "Hyacint", "Vintergäck"] },
      { cat: "TRÄDGÅRDSBLOMMOR", ord: ["Pelargon", "Petunia", "Dahlia", "Lavendel"] },
      { cat: "DELAR AV EN BLOMMA", ord: ["Kronblad", "Stjälk", "Blad", "Pollen"] },
      { cat: "___ + ROS", ord: ["Sol", "Vild", "Klätter", "Stock"] }
    ]
  },
  {
    namn: "Pussel #87",
    grupper: [
      { cat: "MEJERIPRODUKTER", ord: ["Smör", "Fil", "Kvarg", "Keso"] },
      { cat: "OSTSORTER", ord: ["Brie", "Cheddar", "Mozzarella", "Parmesan"] },
      { cat: "GÖRA MED OST", ord: ["Riva", "Smälta", "Skiva", "Gratinera"] },
      { cat: "___ + OST", ord: ["Hård", "Mes", "Färsk", "Get"] }
    ]
  },
  {
    namn: "Pussel #88",
    grupper: [
      { cat: "SVENSKA FJÄLL", ord: ["Kebnekaise", "Åreskutan", "Sylarna", "Helags"] },
      { cat: "SVENSKA ÖAR", ord: ["Gotland", "Öland", "Orust", "Tjörn"] },
      { cat: "I FJÄLLEN", ord: ["Renar", "Lavin", "Vandringsled", "Fjällstuga"] },
      { cat: "NATIONALPARKER", ord: ["Abisko", "Sarek", "Tyresta", "Tiveden"] }
    ]
  },
  {
    namn: "Pussel #89",
    grupper: [
      { cat: "TV-GENRER", ord: ["Dokusåpa", "Deckarserie", "Komediserie", "Realityshow"] },
      { cat: "I EN BIOSALONG", ord: ["Filmduk", "Stolsrader", "Godishylla", "Mörker"] },
      { cat: "ROLLER I EN FILM", ord: ["Huvudroll", "Biroll", "Statist", "Stuntman"] },
      { cat: "___ + RULLE", ord: ["Film", "Toa", "Kanel", "Spring"] }
    ]
  },
  {
    namn: "Pussel #90",
    grupper: [
      { cat: "GLASSMAKER", ord: ["Pistage", "Hallon", "Päron", "Lakrits"] },
      { cat: "TÅRTOR", ord: ["Prinsesstårta", "Gräddtårta", "Smörgåstårta", "Marängtårta"] },
      { cat: "PÅ GLASSEN", ord: ["Strössel", "Chokladsås", "Nötter", "Maräng"] },
      { cat: "___ + KRÄM", ord: ["Vanilj", "Hand", "Sol", "Citron"] }
    ]
  },
  {
    namn: "Pussel #91",
    grupper: [
      { cat: "SNICKARVERKTYG", ord: ["Hyvel", "Stämjärn", "Vinkelhake", "Fogsvans"] },
      { cat: "TRÄDGÅRDSARBETE", ord: ["Rensa", "Beskära", "Vattna", "Plantera"] },
      { cat: "HANTVERK", ord: ["Keramik", "Vävning", "Smide", "Snickeri"] },
      { cat: "___ + SMED", ord: ["Guld", "Silver", "Hov", "Konst"] }
    ]
  },
  {
    namn: "Pussel #92",
    grupper: [
      { cat: "KORTSPELSTERMER", ord: ["Trumf", "Giv", "Stick", "Bluff"] },
      { cat: "I SPELREGLER", ord: ["Slå", "Flytta", "Dra", "Passa"] },
      { cat: "UTOMHUSSPEL", ord: ["Kubb", "Boule", "Krocket", "Bangolf"] },
      { cat: "___ + LEK", ord: ["Sång", "Kort", "Ring", "Vatten"] }
    ]
  },
  {
    namn: "Pussel #93",
    grupper: [
      { cat: "VAD ÖGON GÖR", ord: ["Blinka", "Blunda", "Kisa", "Glo"] },
      { cat: "VAD MUNNEN GÖR", ord: ["Tugga", "Svälja", "Vissla", "Gäspa"] },
      { cat: "LJUD MAN GÖR", ord: ["Nysa", "Hicka", "Rapa", "Snarka"] },
      { cat: "SINNESINTRYCK", ord: ["Doft", "Smak", "Ljud", "Beröring"] }
    ]
  },
  {
    namn: "Pussel #94",
    grupper: [
      { cat: "MEXIKANSK MAT", ord: ["Taco", "Burrito", "Guacamole", "Quesadilla"] },
      { cat: "INDISK MAT", ord: ["Naan", "Samosa", "Dal", "Raita"] },
      { cat: "JAPANSK MAT", ord: ["Ramen", "Tempura", "Edamame", "Miso"] },
      { cat: "___ + RÄTT", ord: ["Huvud", "För", "Efter", "Varm"] }
    ]
  },
  {
    namn: "Pussel #95",
    grupper: [
      { cat: "NATURKATASTROFER", ord: ["Jordbävning", "Översvämning", "Vulkanutbrott", "Skogsbrand"] },
      { cat: "VATTNETS FORMER", ord: ["Is", "Ånga", "Snö", "Frost"] },
      { cat: "VID EN SJÖ", ord: ["Vass", "Näckros", "Säv", "Strandkant"] },
      { cat: "___ + DROPPE", ord: ["Regn", "Dagg", "Blod", "Ögon"] }
    ]
  },
  {
    namn: "Pussel #96",
    grupper: [
      { cat: "FAMILJEMEDLEMMAR", ord: ["Mamma", "Pappa", "Syster", "Bror"] },
      { cat: "SLÄKTINGAR", ord: ["Moster", "Farbror", "Kusin", "Mormor"] },
      { cat: "ÅLDERSGRUPPER", ord: ["Bebis", "Barn", "Tonåring", "Vuxen"] },
      { cat: "LIVSHÄNDELSER", ord: ["Födsel", "Bröllop", "Dop", "Begravning"] }
    ]
  },
  {
    namn: "Pussel #97",
    grupper: [
      { cat: "SLANG FÖR PENGAR", ord: ["Stålar", "Deg", "Spänn", "Cash"] },
      { cat: "SLANG FÖR BRA", ord: ["Najs", "Asbra", "Grymt", "Sjukt"] },
      { cat: "SÄTT ATT SÄGA HEJ", ord: ["Hej", "Tjena", "Tja", "Hallå"] },
      { cat: "SÄTT ATT SÄGA JA", ord: ["Japp", "Jovisst", "Absolut", "Visst"] }
    ]
  }
];