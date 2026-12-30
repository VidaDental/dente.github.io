const doctors = [
  { id: 1, name: "Dr.Armand Dragon", specialty: "", image: "", bio: "" },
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
const prevBtn = document.getElementById("prevDoc");
const nextBtn = document.getElementById("nextDoc");
const modal = document.getElementById("doctorModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let currentIndex = 0;

if (track) {
  doctors.forEach((doc, index) => {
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
  });
}

function goToSlide(index) {
  const cards = document.querySelectorAll(".doc-card");
  if (!cards.length) return;
  currentIndex = (index + cards.length) % cards.length;
  cards.forEach((c, i) => c.classList.toggle("active", i === currentIndex));
  cards[currentIndex].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}

if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

// Actualizează cardul activ la glisare cu degetul / mouse-ul
if (track) {
  track.addEventListener("scroll", () => {
    const cards = document.querySelectorAll(".doc-card");
    const center = track.scrollLeft + track.offsetWidth / 2;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      if (Math.abs(center - cardCenter) < 150) {
        currentIndex = i;
        cards.forEach((c, j) => c.classList.toggle("active", j === i));
      }
    });
  });
}

if (closeModal && modal) {
  closeModal.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
}
