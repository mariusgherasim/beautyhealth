// ============================================================
// PROMOȚII ȘI CODURI DE REDUCERE — fișier editabil de Marius
// ============================================================
// Apar pe pagina /promotii/ (link din sticker-ul „% Promoții” de pe toate paginile).
//
// CÂMPURI:
//   id         unic, fără spații (ex: "drmax-promo-50")
//   magazin    numele afișat (ex: "Dr. Max")
//   domeniu    site-ul magazinului (ex: "drmax.ro")
//   titlu      titlul ofertei
//   descriere  1–2 fraze
//   reducere   textul din eticheta mare (ex: "-50%", "-28 lei", "Ofertă") — sau null
//   cod        codul de reducere, dacă există (ex: "DETOX10") — sau null pentru oferte fără cod.
//              Când există cod, cardul arată „••••10 Afișează codul”: la click apare fereastra
//              cu codul și „Copiază codul”; după copiere revine la card, unde clientul apasă
//              „Vezi oferta” și lipește codul în coș pe site-ul magazinului.
//   cod_text   (opțional) textul de deasupra codului (ex: "Încă 10% reducere EXTRA cu codul")
//   link       linkul de afiliat (quicklink 2Performant)
//   incepe     (opțional) data de început "YYYY-MM-DD" — până atunci oferta nu se vede
//              (o poți pune din timp, apare singură în ziua respectivă, fără push nou)
//   expira     data de final "YYYY-MM-DD" (inclusiv) — sau null dacă nu știm.
//              După această dată oferta dispare singură de pe site.
//   categorii  categoriile site-ului unde e relevantă (pentru filtre)
//   verificat  data la care ai verificat oferta pe site-ul magazinului
//
// Folosește doar coduri primite în 2Performant pentru contul tău și verifică în
// condițiile campaniei că sunt permise site-urile de cupoane.
// ============================================================

export const promotii = [
  // ── Dr. Max — colecția de Crăciun, 16.11–31.12.2026 (anunț 2Performant din 14.11.2026). Prețurile sunt cele anunțate de Dr. Max.
  //    Are și pagină proprie, /cadouri-craciun-dr-max/, și sticker pe toate paginile (Layout.astro, #dm-sticker).
  {
    id: "drmax-cadouri-craciun",
    magazin: "Dr. Max",
    domeniu: "drmax.ro",
    titlu: "Cadouri de Crăciun la Dr. Max: parfumuri până la −74%",
    descriere: "Davidoff Champion Man EDT 90 ml la 99,99 lei (−74%), Joop! Homme Wild EDT 125 ml la 119,99 lei (−67%), IDC Institute Candy Set la 19,99 lei (−60%). Plus seturi Korres, Magic Studio și Biovène, pentru ea, pentru el, copii și bunici. În limita stocului.",
    reducere: "-74%",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=6390e3cfb&redirect_to=https%253A//www.drmax.ro/cadouri",
    incepe: "2026-11-16",
    expira: "2026-12-31",
    categorii: ["parfumuri", "machiaj", "ingrijire-ten", "ingrijire-corp", "cosmetice-barbati", "mama-si-copilul"],
    verificat: "2026-11-14",
  },
  // ── 6biologico — rutine complete (seturi de 2–5 produse), anunțate de magazin pe 09.11.2026. Fără dată de final.
  //    „5–10% mai ieftin decât separat" e afirmația magazinului (neverificată) — de aceea apare cu „spune magazinul".
  {
    id: "6biologico-rutine",
    magazin: "6biologico",
    domeniu: "6biologico.ro",
    titlu: "Rutine complete de îngrijire 6biologico: seturi de 2–5 produse, între 101 și 449 lei",
    descriere: "Seturi de produse care se folosesc împreună, pe nevoi: ten acneic, ten matur, ten sensibil, pete pigmentare, păr fragil sau cu tendință de cădere, igienă intimă. Cosmetice vegane italiene. Luate în rutină, produsele costă cu 5–10% mai puțin decât separat, spune magazinul.",
    reducere: "Rutine",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=bd4c71169&redirect_to=https%253A//6biologico.ro/product-category/rutine/",
    incepe: "2026-11-09",
    expira: null,
    categorii: ["ingrijire-ten", "ingrijire-par", "ingrijire-corp"],
    verificat: "2026-11-09",
  },
  // ── Farmec: Christmas Shopping Event, 4–10.12.2026 (anunț 2Performant din 04.12.2026)
  {
    id: "farmec-christmas-shopping",
    magazin: "Farmec",
    domeniu: "farmec.ro",
    titlu: "Christmas Shopping la Farmec: -25% în coș când comanzi minimum 2 produse",
    descriere: "Între 4 și 10 decembrie, reducerea de 25% se aplică automat în coș la orice comandă cu cel puțin 2 produse, pe farmec.ro. Nu se aplică la produsele aflate deja în alte promoții, la cutiile și seturile cadou și nu se cumulează cu alte oferte. Doar online, în limita stocului.",
    reducere: "-25%",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=1dfbc028f&redirect_to=https%253A//www.farmec.ro/",
    incepe: "2026-12-04",
    expira: "2026-12-10",
    categorii: ["ingrijire-ten", "ingrijire-corp", "ingrijire-par", "machiaj", "parfumuri"],
    verificat: "2026-12-04",
  },
  // ── Farmec: Black Friday în Beauty Kingdom — early access 5 nov (BeautyCLUB + newsletter), apoi până pe 23 nov
  //    ⚠️ Data de final pentru clienți nu era în mesajul Farmec: 23 nov e presupusă (= perioada comisionului de 10%).
  {
    id: "farmec-black-friday-teasing",
    magazin: "Farmec",
    domeniu: "farmec.ro",
    titlu: "Black Friday Farmec: early access pe 5 noiembrie pentru membrii BeautyCLUB",
    descriere: "Membrii BeautyCLUB Gerovital abonați la newsletter intră la ofertele de Black Friday pe 5 noiembrie, cu o zi înaintea tuturor. Fă-ți acum cont BeautyCLUB pe farmec.ro, bifează abonarea la newsletter și pune-ți favoritele în Wishlist: stocurile la produsele vedetă sunt limitate.",
    reducere: "BF",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=1dfbc028f&redirect_to=https%253A//www.farmec.ro/teasing-black-friday",
    incepe: "2026-10-30",
    expira: "2026-11-04",
    categorii: ["ingrijire-ten", "ingrijire-corp", "ingrijire-par", "machiaj"],
    verificat: "2026-10-30",
  },
  {
    id: "farmec-black-friday",
    magazin: "Farmec",
    domeniu: "farmec.ro",
    titlu: "Black Friday în Beauty Kingdom la Farmec: Gerovital și seturi cadou",
    descriere: "Black Friday pe farmec.ro: oferte la gamele Gerovital (Equilibrium, Luxury, Derma+, Plant, Beauty, Evolution, Perfect Look, parfumuri) și la seturile, casetele și borsetele cadou. Pe 5 noiembrie, acces prioritar pentru membrii BeautyCLUB abonați la newsletter. În limita stocului.",
    reducere: "BF",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=1dfbc028f&redirect_to=https%253A//www.farmec.ro/teasing-black-friday",
    incepe: "2026-11-05",
    expira: "2026-11-23",
    categorii: ["ingrijire-ten", "ingrijire-corp", "ingrijire-par", "machiaj"],
    verificat: "2026-10-30",
  },
  // ── Longevity BOOST — noiembrie 2026. Reguli: doar mențiunile de pe site, fără „tratează/previne/detox/100% natural",
  //    NU „-40%" pentru 1–5 nov (reducerile se aplică succesiv), fără numele/imaginea cofondatoarelor.
  {
    id: "longevity-oferta-sezon",
    magazin: "Longevity BOOST",
    domeniu: "longevity-boost.com",
    titlu: "Ofertă de sezon: -20% direct în coș + încă 20% la comenzile de minimum 300 lei",
    descriere: "Reducerea de 20% se aplică automat la Antioxidants Boost, Liposomal Vitamin C Boost, Magnesium Bisglycinate Boost, Mind Forte și Se-Inositol Boost. La comenzile de minimum 300 lei se adaugă automat încă 20%, fără cod. Transport gratuit peste 190 lei. Vitamin D3+K2 nu face parte din campanie. Valabil doar pe longevity-boost.com, în limita stocului.",
    reducere: "-20%",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=28cd17dbc&redirect_to=https%253A//longevity-boost.com/collections/produse",
    incepe: "2026-11-01",
    expira: "2026-11-05",
    categorii: ["vitamine-suplimente"],
    verificat: "2026-10-29",
  },
  {
    id: "longevity-black-friday",
    magazin: "Longevity BOOST",
    domeniu: "longevity-boost.com",
    titlu: "Black Friday: -35% direct în coș + 2 produse full size cadou la comenzile de minimum 400 lei",
    descriere: "Reducerea de 35% se aplică automat la Antioxidants Boost, Liposomal Vitamin C Boost, Magnesium Bisglycinate Boost, Mind Forte și Se-Inositol Boost. La comenzile de minimum 400 lei primești două produse full size cadou, pe care le alegi dintre cele 6 produse individuale din gamă. Reducerea și cadourile se aplică automat, fără cod. Transport gratuit peste 190 lei. Valabil doar pe longevity-boost.com, în limita stocului.",
    reducere: "-35%",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=28cd17dbc&redirect_to=https%253A//longevity-boost.com/collections/produse",
    incepe: "2026-11-06",
    expira: "2026-11-20",
    categorii: ["vitamine-suplimente"],
    verificat: "2026-10-29",
  },
  {
    id: "drmax-promo-50",
    magazin: "Dr. Max",
    domeniu: "drmax.ro",
    titlu: "Promo Dr. Max: produse la jumătate de preț",
    descriere: "Selecție de suplimente și produse de îngrijire Dr. Max cu reducere de 50% față de prețul original.",
    reducere: "-50%",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=6390e3cfb&redirect_to=https%253A//www.drmax.ro/promo-dr-max",
    expira: null,
    categorii: ["vitamine-suplimente", "ingrijire-ten", "ingrijire-corp"],
    verificat: "2026-11-14",
  },
  {
    id: "drmax-pachete-de-grija",
    magazin: "Dr. Max",
    domeniu: "drmax.ro",
    titlu: "Pachete de grijă Dr. Max",
    descriere: "Produse care se completează, vândute la pachet mai ieftin. De exemplu, Silimarină Premium + Anghinare 250 mg: 39,98 lei în loc de 67,98 lei.",
    reducere: "-41%",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=6390e3cfb&redirect_to=https%253A//www.drmax.ro/pachete-de-grija",
    expira: "2026-10-31",
    categorii: ["vitamine-suplimente"],
    verificat: "2026-10-22",
  },
  // ── Dr. Max: Ofertele Lunii Decembrie, 1–31.12.2026 (anunț 2Performant din 04.12.2026)
  {
    id: "drmax-ofertele-decembrie",
    magazin: "Dr. Max",
    domeniu: "drmax.ro",
    titlu: "Ofertele lunii decembrie la Dr. Max: -50% la marca proprie și 3 la preț de 2",
    descriere: "Până pe 31 decembrie: produsele marca proprie Dr. Max la jumătate de preț, oferte „3 la preț de 2” și reduceri la cele mai populare branduri naționale, la dermatocosmetice, suplimente, produse pentru mamă și copil, frumusețe și îngrijire.",
    reducere: "-50%",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=6390e3cfb&redirect_to=https%253A//www.drmax.ro/ofertele-lunii",
    incepe: "2026-12-01",
    expira: "2026-12-31",
    categorii: ["vitamine-suplimente", "ingrijire-ten", "ingrijire-corp", "mama-si-copilul", "machiaj"],
    verificat: "2026-12-04",
  },
  // Cardul general „Ofertele lunii” e ascuns în decembrie (îl înlocuiește cel de mai sus) și reapare singur pe 1 ianuarie.
  {
    id: "drmax-ofertele-lunii",
    magazin: "Dr. Max",
    domeniu: "drmax.ro",
    titlu: "Ofertele lunii la Dr. Max",
    descriere: "Produsele de farmacie, dermatocosmetice și suplimentele aflate luna aceasta la preț redus.",
    reducere: "Ofertă",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=6390e3cfb&redirect_to=https%253A//www.drmax.ro/ofertele-lunii",
    incepe: "2027-01-01",
    expira: null,
    categorii: ["vitamine-suplimente", "ingrijire-ten", "mama-si-copilul"],
    verificat: "2026-11-14",
  },
  {
    id: "farmec-complete-care-30",
    magazin: "Farmec",
    domeniu: "farmec.ro",
    titlu: "Complete Care: -30% la îngrijirea tenului",
    descriere: "Reducere de 30% direct în preț la gama Farmec Complete Care pentru îngrijirea tenului.",
    reducere: "-30%",
    cod: null,
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=1dfbc028f&redirect_to=https%253A//www.farmec.ro/promo/complete-care",
    expira: "2026-11-01",
    categorii: ["ingrijire-ten"],
    verificat: "2026-10-22",
  },
  {
    id: "detoxmed-programe-20",
    magazin: "DetoxMed",
    domeniu: "detoxmed.ro",
    titlu: "Programe detox DetoxMed cu 20% reducere",
    descriere: "Programele Intensiv, Moderat și Ușor, cu sucuri crude presate la rece livrate în toată țara, de la 496 lei.",
    reducere: "-20%",
    cod: null, // codul DETOX10 (încă 10%) scos pe 09.11.2026
    link: "https://event.2performant.com/events/click?ad_type=quicklink&aff_code=676a7e7d9&unique=7875d2dab&redirect_to=https%253A//detoxmed.ro/product-category/programe-detoxmed/",
    expira: null,
    categorii: ["wellness"],
    verificat: "2026-11-14",
  },
];
