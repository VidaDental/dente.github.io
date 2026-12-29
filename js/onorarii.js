const catalog = [
  { id: "gen", titlu: "Generale", servicii: [["Consultație", "150 lei"], ["Tratament urgență", "150 lei"]] },
  { id: "est", titlu: "Estetică", servicii: [["Albire la domiciliu", "800 lei"], ["Fațetă ceramică", "1500 lei"]] }
];
const nav = document.getElementById("vd-nav"), list = document.getElementById("vd-list");
catalog.forEach(c => {
  nav.innerHTML += `<a href="#${c.id}">${c.titlu}</a>`;
  list.innerHTML += `<section id="${c.id}"><h3>${c.titlu}</h3>${c.servicii.map(s => `<div class="vd-row"><span>${s[0]}</span><b>${s[1]}</b></div>`).join("")}</section>`;
});