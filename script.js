// Data doa yang muncul pada balon udara. Silakan ubah atau tambah kalimat di daftar ini.
const wishes = [
  "Semoga aku bisa membuat Mama bangga.",
  "Semoga Mama selalu diberi kesehatan.",
  "Aku ingin menjadi anak yang berguna.",
  "Semoga Papa, Mama, dan keluarga selalu bahagia.",
  "Semoga setiap usaha Mama berbuah kebaikan.",
  "Aku akan terus belajar dan berusaha.",
  "Semoga hari-hari Mama dipenuhi ketenangan.",
  "Terima kasih sudah selalu mendoakanku."
];

const book = document.getElementById("book");
const pages = [...document.querySelectorAll(".message-page")];
const openBook = document.getElementById("openBook");
const controls = document.getElementById("bookControls");
const prev = document.getElementById("prevPage");
const next = document.getElementById("nextPage");
const status = document.getElementById("pageStatus");
const finish = document.getElementById("finishBook");
const hint = document.getElementById("hint");
const wishesSection = document.getElementById("wishes");
const balloonLayer = document.getElementById("balloonLayer");
let currentPage = 0;
let touchStartX = 0;

function showPage(index) {
  currentPage = Math.max(0, Math.min(pages.length - 1, index));
  pages.forEach((page, i) => page.classList.toggle("active", i === currentPage));
  status.textContent = `${String(currentPage + 1).padStart(2, "0")} / 06`;
  prev.disabled = currentPage === 0;
  next.textContent = currentPage === pages.length - 1 ? "✓" : "→";
  finish.hidden = currentPage !== pages.length - 1;
}

openBook.addEventListener("click", () => {
  book.classList.add("is-open");
  openBook.closest(".front-cover").style.display = "none";
  controls.hidden = false;
  hint.textContent = "Gunakan panah atau geser halaman untuk membaca.";
  showPage(0);
});

prev.addEventListener("click", () => showPage(currentPage - 1));
next.addEventListener("click", () => {
  if (currentPage < pages.length - 1) showPage(currentPage + 1);
  else finishBook();
});

function finishBook() {
  book.classList.add("dissolving");
  book.style.transition = "opacity 1.8s ease, filter 1.8s ease, transform 1.8s ease";
  book.style.opacity = "0";
  book.style.filter = "blur(18px)";
  book.style.transform = "scale(.88) translateY(-18px)";
  controls.hidden = true;
  finish.hidden = true;
  hint.hidden = true;
  window.setTimeout(() => {
    document.querySelector(".stage").style.display = "none";
    wishesSection.hidden = false;
    startBalloons();
  }, 1900);
}
finish.addEventListener("click", finishBook);

// Gestur geser untuk layar sentuh dan mouse.
const swipeArea = document.getElementById("insidePages");
swipeArea.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, {passive:true});
swipeArea.addEventListener("touchend", e => {
  const delta = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) showPage(currentPage + (delta < 0 ? 1 : -1));
}, {passive:true});

let mouseDownX = 0;
swipeArea.addEventListener("mousedown", e => { mouseDownX = e.clientX; });
swipeArea.addEventListener("mouseup", e => {
  const delta = e.clientX - mouseDownX;
  if (Math.abs(delta) > 70) showPage(currentPage + (delta < 0 ? 1 : -1));
});

function startBalloons() {
  let count = 0;
  const maxBalloons = 34;
  const timer = window.setInterval(() => {
    createBalloon(count);
    count++;
    if (count >= maxBalloons) window.clearInterval(timer);
  }, 420);
}

function createBalloon(index) {
  const balloon = document.createElement("div");
  balloon.className = "balloon";
  balloon.textContent = wishes[index % wishes.length];
  const colors = [
    "linear-gradient(145deg,#ff9dcc,#df5b9c)",
    "linear-gradient(145deg,#d7b5ff,#a77bdb)",
    "linear-gradient(145deg,#a9e8df,#56bda9)",
    "linear-gradient(145deg,#ffe5a6,#e7a95d)",
    "linear-gradient(145deg,#a9d9ff,#6f9fe1)"
  ];
  balloon.style.background = colors[index % colors.length];
  balloon.style.left = `${7 + Math.random() * 86}%`;
  balloon.style.setProperty("--duration", `${9 + Math.random() * 8}s`);
  balloon.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);
  balloon.style.setProperty("--tilt", `${-12 + Math.random() * 24}deg`);
  balloon.style.animationDelay = `${Math.random() * 1.2}s`;
  const string = document.createElement("span");
  string.className = "string";
  balloon.appendChild(string);
  balloonLayer.appendChild(balloon);
  balloon.addEventListener("animationend", () => balloon.remove());
}
