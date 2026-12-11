"use strict";

const DOSSIER = "ressources/animauxdomestiques/";
const images = [
  [DOSSIER + "1.jpg", "lama"], [DOSSIER + "2.jpg", "âne"],
  [DOSSIER + "3.jpg", "buffle"], [DOSSIER + "4.jpg", "coq"],
  [DOSSIER + "5.jpg", "mouton"], [DOSSIER + "6.jpg", "canard"],
  [DOSSIER + "7.jpg", "âne"], [DOSSIER + "8.jpg", "chat"],
  [DOSSIER + "9.jpg", "mouton"], [DOSSIER + "10.jpg", "paon"],
  ["ressources/animaux/12.webp", "paon"], ["ressources/animaux/17.webp", "crocodile"]
];

const grille = document.querySelector(".grille");
const score = document.getElementById("score");
const message = document.getElementById("message");

let premiere = null;
let bloque = false;
let paires = 0;
let attente;

// Mélange de Fisher-Yates
function melanger(liste) {
  for (let i = liste.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [liste[i], liste[j]] = [liste[j], liste[i]];
  }
  return liste;
}

function nouvellePartie() {
  clearTimeout(attente);
  premiere = null;
  bloque = false;
  paires = 0;
  score.textContent = "0";
  message.textContent = "";
  grille.innerHTML = "";

  melanger([...images, ...images]).forEach(([src, nom]) => {
    const carte = document.createElement("button");
    carte.type = "button";
    carte.className = "carte";
    carte.dataset.image = src;
    carte.setAttribute("aria-label", "Carte cachée");
    carte.innerHTML =
      `<span class="face face-front"><img src="${src}" alt="${nom}"></span>` +
      `<span class="face face-back">?</span>`;
    carte.addEventListener("click", () => retourner(carte, nom));
    grille.appendChild(carte);
  });
}

function retourner(carte, nom) {
  if (bloque || carte.classList.contains("retournee")) return;

  carte.classList.add("retournee");
  carte.setAttribute("aria-label", nom);

  if (!premiere) {
    premiere = carte;
    return;
  }

  if (premiere.dataset.image === carte.dataset.image) {
    premiere = null;
    paires++;
    score.textContent = paires;
    if (paires === images.length) message.textContent = "Bravo, tu as trouvé toutes les paires !";
    return;
  }

  bloque = true;
  attente = setTimeout(() => {
    [premiere, carte].forEach((c) => {
      c.classList.remove("retournee");
      c.setAttribute("aria-label", "Carte cachée");
    });
    premiere = null;
    bloque = false;
  }, 900);
}

document.getElementById("rejouer").addEventListener("click", nouvellePartie);

nouvellePartie();