if (boutonFait === null) {
  console.log("Pas de bouton fait sur cette page");
} else {
  boutonFait.addEventListener("click", afficherFait);
}

if (titreProjets === null) {
  console.log("Pas de titre projets sur cette page");
} else {
  titreProjets.textContent = `Mes projets (${projets.length})`;
}
