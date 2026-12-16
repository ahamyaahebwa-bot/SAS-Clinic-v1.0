// Side bar menu: opens and closes by adding/removing the class "menu-open" on <body>
const btn = document.getElementById("menuBtn");
const panel = document.getElementById("menuPanel");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("menuClose");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  btn.setAttribute("aria-expanded", open);
  if (open) closeBtn.focus();   // keyboard users land inside the side bar
  else btn.focus();             // and return to the menu button when it closes
}

btn.addEventListener("click", () => setMenu(true));
closeBtn.addEventListener("click", () => setMenu(false));
overlay.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false);
});

// Booking strip: do not allow dates in the past
const dateInput = document.getElementById("dateInput");
if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

// Footer year updates itself
document.getElementById("year").textContent = new Date().getFullYear();

// Nav bar: add the class "scrolled" once the visitor scrolls past the hero
const topBar = document.querySelector(".top");
const heroSection = document.querySelector(".hero, .page-hero");

function updateNavStyle() {
  const limit = heroSection ? heroSection.offsetHeight - 68 : 80;
  topBar.classList.toggle("scrolled", window.scrollY > limit);
}
window.addEventListener("scroll", updateNavStyle, { passive: true });
updateNavStyle();

// Bottom bar (phones): clear glass over the hero, milky look once the hero has scrolled past it
const bottomBar = document.querySelector(".bottom");
const heroEl = document.querySelector(".hero");

function updateBottomBar() {
  if (!bottomBar) return;
  const heroEnd = heroEl ? heroEl.getBoundingClientRect().bottom : 0;   // where the hero ends on screen
  bottomBar.classList.toggle("light", heroEnd < window.innerHeight - 40);
}
window.addEventListener("scroll", updateBottomBar, { passive: true });
window.addEventListener("resize", updateBottomBar);
updateBottomBar();