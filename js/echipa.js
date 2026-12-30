const doctors = [
  { id: 1, name: "", specialty: "", image: "", bio: "" },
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

const doctorsWrapper = document.getElementById("doctorsWrapper");
const modal = document.getElementById("doctorModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

// 1. Generează slide-urile pentru cei 10 medici
if (doctorsWrapper) {
  doctors.forEach(doc => {
    const slide = document.createElement("div");
    slide.className = "swiper-slide";
    slide.innerHTML = `
      <div class="doctor-photo">
        <img src="${doc.image}" alt="${doc.name}">
      </div>
      <div class="doctor-caption">
        <h3>${doc.name}</h3>
        <p>${doc.specialty}</p>
      </div>
    `;
    // La click pe cardul activ se deschide descrierea medicului
    slide.addEventListener("click", () => {
      if (slide.classList.contains("swiper-slide-active") && doc.bio) {
        openDoctorModal(doc);
      }
    });
    doctorsWrapper.appendChild(slide);
  });
}

// 2. Pornește caruselul Swiper cu efect 3D pe un singur rând
const swiper = new Swiper(".doctorsSwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,
  initialSlide: 2,
  coverflowEffect: {
    rotate: 0,
    stretch: 35,
    depth: 160,
    modifier: 1.5,
    slideShadows: false
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  }
});

// 3. Fereastră pop-up cu detalii
function openDoctorModal(doc) {
  if (!modal || !modalBody) return;
  modalBody.innerHTML = `
    <span class="modal-spec">${doc.specialty}</span>
    <h3>${doc.name}</h3>
    <p>${doc.bio}</p>
  `;
  modal.classList.add("open");
}

if (closeModal && modal) {
  closeModal.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}
