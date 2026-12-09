// Mission décollage — ton fichier JavaScript.
// Avant chaque exercice, remplis le tableau du TP.
// Enregistre, recharge la page et vérifie ton résultat.

// Exercice 1 — Mettre le contact.

const buttonContact = document.querySelector(".contact");

function allumerPastille() {
  console.log("j'ai été cliqué");
  const pastille = document.querySelector(".pastille");
  pastille.classList.toggle("contact allumé");
  pastille.style.backgroundColor = "#008000";
}

buttonContact.addEventListener("click", allumerPastille);
// Exercice 2 — Afficher « Contact établi ».

// Exercice 3 — Installer un écouteur sur chaque commande.

// Exercice 4 — Allumer uniquement la navigation.

// Exercice 5 — Allumer uniquement la propulsion.

// Exercice 6 — Déclencher le décollage.

// Exercice 7 — Réinitialiser le cockpit.

// Exercice 8 — Activer uniquement Radio et Radar.
