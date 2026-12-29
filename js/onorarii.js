const catalog = [
 {
  id: "gen",
  titlu: "Generale",
  servicii: [
    ["Consultație stomatologică", "150 lei"],
    ["Urgență dentară (drenaj, pansament calmant, incizie abces)", "150 lei"],
    ["Cimentare lucrare realizată extern", "150 lei"]
  ]
},
  {
  id: "est",
  titlu: "Estetică",
  servicii: [
    ["Albire profesională la domiciliu – OPALESCENCE", "800 lei"],
    ["Albire cu lampă realizată în cabinet", "1000 lei"],
    ["Albire dinte devital – OPALESCENCE – ULTRADENT USA", "100 lei/dinte"],
    ["Fațetă compozit realizată în cabinet total fizionomică", "250 lei/dinte"],
    ["Fațetă ceramică – EMAX", "1500 lei"],
    ["Aplicare bijuterie dentară", "180 lei"],
    ["Albire cu lampă Zoom", "1200 lei"]
  ]
},
 {
  id: "ter",
  titlu: "Terapie",
  servicii: [
    ["Coafaj dentar", "80 lei"],
    ["Obturație compozit", "200 lei"],
    ["Reconstrucție bont", "250 lei"]
  ]
},
  {
  id: "endo",
  titlu: "Endodonție",
  servicii: [
    ["Pansament calmant", "100 lei"],
    ["Tratament canal microscop", "500 lei"],
    ["Retratament molar minte", "900 lei"]
  ]
},
  {
  id: "chir",
  titlu: "Chirurgie",
  servicii: [
    ["Anestezie prin infiltrație", "70 lei"],
    ["Extracție dinte monoradicular", "200 lei"],
    ["Extracție molar de minte inclus", "600 lei"]
  ]
},
  {
  id: "imp",
  titlu: "Implantologie",
  servicii: [
    ["Consultație implantologie", "200 lei"],
    ["Implant dentar MIS", "550 euro"],
    ["Coroană ceramică pe suport Zirconiu CAD-CAM", "1600 lei"]
  ]
},
  {
  id: "paro",
  titlu: "Parodontologie",
  servicii: [
    ["Chiuretaj subgingival pe dinte", "120 lei"],
    ["Operație cu lambou simplă/dinte", "450 lei"],
    ["Grefă gingivală", "500 euro"]
  ]
},
  {
  id: "prof",
  titlu: "Profilaxie",
  servicii: [
    ["Air Flow", "100 lei"],
    ["Detartraj + periaj", "200 lei"],
    ["Ședință completă profilaxie", "300 lei"],
    ["Profilaxie GBT EMS", "400 lei"]
  ]
},
  {
  id: "prot",
  titlu: "Protetică",
  servicii: [
    ["Coroană metalo-ceramică", "500 lei"],
    ["Coroană integral zirconiu", "1000 lei"],
    ["Proteză acrilică totală", "2000 lei"]
  ]
},
  {
  id: "orto",
  titlu: "Ortodonție",
  servicii: [
    ["Consultație ortodonție", "200 lei"],
    ["Tratament fix/arcadă - aparat metalic", "3000 lei"],
    ["Tratament fix/arcadă - aparat safir", "4500 lei"]
  ]
},
];
const nav = document.getElementById("vd-nav"), list = document.getElementById("vd-list");
catalog.forEach(c => {
  nav.innerHTML += `<a href="#${c.id}">${c.titlu}</a>`;
  list.innerHTML += `<section id="${c.id}"><h3>${c.titlu}</h3>${c.servicii.map(s => `<div class="vd-row"><span>${s[0]}</span><b>${s[1]}</b></div>`).join("")}</section>`;
});
