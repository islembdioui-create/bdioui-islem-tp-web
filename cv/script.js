const boutonHaut = document.getElementById("bouton-haut");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    boutonHaut.hidden = false;
  } else {
    boutonHaut.hidden = true;
  }
});

// Au clic, on remonte en haut
boutonHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//....//
const formulaire = document.getElementById("formulaire-contact");
const messageSucces = document.getElementById("succes");
formulaire.addEventListener("submit", function (evenement) {
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  let toutEstBon = true;
  if (nom === "") {
    document.getElementById("erreur-nom").textContent = "Le nom est obligatoire.";
    toutEstBon = false;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("erreur-email").textContent = "L'e-mail n'est pas valide.";
    toutEstBon = false;
  }
  if (message.length < 10) {
    document.getElementById("erreur-message").textContent = "Le message doit avoir au moins 10 caractères.";
    toutEstBon = false;
  }
  if (toutEstBon === true) {
    messageSucces.hidden = false;
    formulaire.reset();
  }
});
