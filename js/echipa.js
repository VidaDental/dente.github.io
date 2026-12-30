const doctors = [
  { id: 1, name: "Dr. Armand Dragon", specialty: "", image: "", bio: "" },
  { id: 2, name: "", specialty: "", image: "", bio: "" },
  { id: 3, name: "", specialty: "", image: "", bio: "" },
  { id: 4, name: "", specialty: "", image: "", bio: "" },
  { id: 5, name: "", specialty: "", image: "", bio: "" },
  { id: 6, name: "", specialty: "", image: "", bio: "" },
  { id: 7, name: "", specialty: "", image: "", bio: "" },
  { id: 8, name: "", specialty: "", image: "", bio: "" },
  { id: 9, name: "", specialty: "", image: "", bio: "" },
  { id: 10, name: "", specialty: "", image: "", bio: "" }
];

const track = document.getElementById("doctorsTrack");
const dotsContainer = document.getElementById("doctorsDots");
const modal = document.getElementById("doctorModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let currentIndex = 0;

if (track && dotsContainer) {
  doctors.forEach((doc, index) => {
    // Creare card medic
    const card = document.createElement("div");
    card.className = "doc-card" + (index === 0 ? " active" : "");
    card.innerHTML = `
      <div class="doc-photo"><img src="${doc.image}" alt="${doc.name}"></div>
      <div class="doc-info">
        <h3>${doc.name}</h3>
        <p>${doc.specialty}</p>
      </div>
    `;
    card.addEventListener("click", () => {
      if (currentIndex === index && doc.bio) {
        modalBody.innerHTML = `<h3>${doc.name}</h3><p><strong>${doc.specialty}</strong></p><p>${doc.bio}</p>`;
        modal.classList.add("open");
      } else {
        goToSlide(index);
      }
    });
    track.appendChild(card);

    // Creare bulinuță dedesubt
    const dot = document.createElement("button");
    dot.className = "doc-dot";
    dot.setAttribute("aria-label", `Medic ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  updateActiveUI(0);
}

function updateActiveUI(activeIdx) {
  currentIndex = activeIdx;
  const cards = document.querySelectorAll(".doc-card");
  const dots = document.querySelectorAll(".doc-dot");

  cards.forEach((c, i) => c.classList.toggle("active", i === activeIdx));

  dots.forEach((d, i) => {
    d.classList.remove("active", "near");
    if (i === activeIdx) {
      d.classList.add("active");
    } else if (Math.abs(i - activeIdx) === 1) {
      d.classList.add("near");
    }
  });
}

function goToSlide(index) {
  const cards = document.querySelectorAll(".doc-card");
  if (!cards.length) return;
  const target = (index + cards.length) % cards.length;
  updateActiveUI(target);
  cards[target].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}

// Sincronizare automată cu bulinuțele când glisezi cu degetul / mouse-ul
if (track) {
  track.addEventListener("scroll", () => {
    const cards = document.querySelectorAll(".doc-card");
    const center = track.scrollLeft + track.offsetWidth / 2;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      if (Math.abs(center - cardCenter) < 150 && currentIndex !== i) {
        updateActiveUI(i);
      }
    });
  });
}

if (closeModal && modal) {
  closeModal.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
}
