const doctors = [
  {
    id: 1,
    name: "Dr. Armand Dragon",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 2,
    name: "Dr.",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 3,
    name: "",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 4,
    name: "",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 5,
    name: "",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 6,
    name: "",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 7,
    name: "",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 8,
    name: "",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 9,
    name: "",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  },
  {
    id: 10,
    name: "",
    specialty: "",
    clinic: "",
    image: "",
    shortBio: "",
    fullBio: ""
  }
];

const teamGrid = document.getElementById("teamGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("doctorModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

// Afișare carduri medici
function renderDoctors(filter = "all") {
  if (!teamGrid) return;
  teamGrid.innerHTML = "";

  const filteredDoctors = filter === "all"
    ? doctors
    : doctors.filter(doc => doc.specialty === filter);

  filteredDoctors.forEach(doc => {
    const card = document.createElement("div");
    card.className = "doctor-card";
    card.innerHTML = `
      <div class="doctor-img-wrapper">
        <img src="${doc.image}" alt="${doc.name}">
        ${doc.clinic ? `<span class="clinic-badge">${doc.clinic}</span>` : ""}
      </div>
      <div class="doctor-info">
        <div>
          <div class="doctor-specialty">${doc.specialty}</div>
          <h3 class="doctor-name">${doc.name}</h3>
          <p class="doctor-bio">${doc.shortBio}</p>
        </div>
        <button class="btn-profile" onclick="openDoctorModal(${doc.id})">Vezi profilul</button>
      </div>
    `;
    teamGrid.appendChild(card);
  });
}

// Filtrare la click pe butoane
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const activeBtn = document.querySelector(".filter-btn.active");
    if (activeBtn) activeBtn.classList.remove("active");
    btn.classList.add("active");
    renderDoctors(btn.getAttribute("data-filter"));
  });
});

// Deschidere modal profil medic
function openDoctorModal(id) {
  const doc = doctors.find(d => d.id === id);
  if (!doc || !modal || !modalBody) return;

  modalBody.innerHTML = `
    <span class="modal-spec">${doc.specialty}${doc.clinic ? ` • ${doc.clinic}` : ""}</span>
    <h3>${doc.name}</h3>
    <p>${doc.fullBio}</p>
  `;
  modal.classList.add("open");
}

// Închidere modal
if (closeModal && modal) {
  closeModal.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

// Inițializare la încărcarea paginii
renderDoctors();
