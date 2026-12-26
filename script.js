// Indique au CSS que JavaScript fonctionne
document.documentElement.classList.add("js");

const bouton = document.querySelector(".bouton-menu");
const menu = document.querySelector("#menu");
const liens = [...menu.querySelectorAll("a")];
const sections = [...document.querySelectorAll("main section")];

// 1. Ouvrir et fermer le menu sur téléphone
function afficherMenu(ouvert) {
  menu.classList.toggle("ouvert", ouvert);
  bouton.setAttribute("aria-expanded", String(ouvert));
  bouton.textContent = ouvert ? "Fermer" : "Menu";
}

bouton.addEventListener("click", () => {
  afficherMenu(!menu.classList.contains("ouvert"));
});

liens.forEach((lien) => lien.addEventListener("click", () => afficherMenu(false)));

document.addEventListener("keydown", (evenement) => {
  if (evenement.key === "Escape" && menu.classList.contains("ouvert")) {
    afficherMenu(false);
    bouton.focus();
  }
});

// 2. Souligner dans le menu la section affichée
function marquerSection() {
  const repere = window.innerHeight * 0.35;
  const basDePage =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

  let active = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= repere) active = section;
  });
  if (basDePage) active = sections[sections.length - 1];

  liens.forEach((lien) => {
    if (lien.hash === "#" + active.id) lien.setAttribute("aria-current", "true");
    else lien.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", marquerSection, { passive: true });
window.addEventListener("resize", marquerSection);
marquerSection();

// 3. Faire apparaître doucement les sections situées plus bas dans la page
const animationsReduites = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !animationsReduites) {
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      entree.target.classList.remove("attend");
      observateur.unobserve(entree.target);
    });
  });

  document.querySelectorAll(".apparait").forEach((bloc) => {
    if (bloc.getBoundingClientRect().top > window.innerHeight) {
      bloc.classList.add("attend");
      observateur.observe(bloc);
    }
  });
}
