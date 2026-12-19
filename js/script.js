console.log("script chargé");

const boutonFait = document.querySelector(".btn-fait");
const messageFait = document.querySelector(".message-fait");
console.log(boutonFait);
console.log(messageFait);

function afficherFait() {
  messageFait.textContent = "Je m'entraîne 5 fois par semaine, et Squall est né de mes propres blessures. Je suis la cible de mon produit.";
  messageFait.classList.toggle("cache");
}

if (boutonFait === null) {
  console.log("Pas de bouton fait sur cette page");
} else {
  boutonFait.addEventListener("click", afficherFait);
}

const projets = ["Squall", "VitrineNow", "Ce portfolio"];
const titreProjets = document.querySelector("#titre-projets");

for (const projet of projets) {
  console.log(projet);
}

if (titreProjets === null) {
  console.log("Pas de titre projets sur cette page");
} else {
  titreProjets.textContent = `Mes projets (${projets.length})`;
}
