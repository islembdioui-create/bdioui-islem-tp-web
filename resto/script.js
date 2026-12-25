
const bouton = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

bouton.addEventListener("click", function () {
  menu.classList.toggle("ouvert");
});

const formulaire = document.getElementById("form-reservation");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();   // empêche le rechargement de la page

  const nom = document.getElementById("nom").value;
  const date = document.getElementById("date").value;
  const personnes = document.getElementById("personnes").value;
  document.getElementById("erreur-nom").textContent = "";
  document.getElementById("erreur-date").textContent = "";
  document.getElementById("erreur-personnes").textContent = "";
  document.getElementById("message-ok").textContent = "";

  let valide = true;

  if (nom.length < 3) {
    document.getElementById("erreur-nom").textContent = "Entrez votre nom (3 lettres minimum).";
    valide = false;
  }

  if (date === "") {
    document.getElementById("erreur-date").textContent = "Choisissez une date.";
    valide = false;
  }

  if (personnes < 1 || personnes > 12) {
    document.getElementById("erreur-personnes").textContent = "Entrez un nombre entre 1 et 12.";
    valide = false;
  }

  if (valide) {
    document.getElementById("message-ok").textContent = "Merci " + nom + ", votre réservation est enregistrée !";
    formulaire.reset();
  }
});
