const formulaire = document.getElementById("formulaire");
const champ = document.getElementById("tache");
const liste = document.getElementById("liste");
const filtres = document.querySelectorAll("nav button");

let taches = [];
let filtre = "toutes";

// Charger les tâches enregistrées
try {
  taches = JSON.parse(localStorage.getItem("taches")) || [];
} catch (e) {
  taches = [];
}

function enregistrer() {
  try {
    localStorage.setItem("taches", JSON.stringify(taches));
  } catch (e) {
    console.log("Enregistrement impossible");
  }
}

function afficher() {
  liste.innerHTML = "";
  const visibles = taches.filter(t =>
    filtre === "toutes" || (filtre === "actives" ? !t.fait : t.fait)
  );

  visibles.forEach(t => {
    const li = document.createElement("li");
    li.classList.toggle("fait", t.fait);

    const case_ = document.createElement("input");
    case_.type = "checkbox";
    case_.checked = t.fait;
    case_.addEventListener("change", () => {
      t.fait = case_.checked;
      enregistrer();
      afficher();
    });

    const texte = document.createElement("span");
    texte.textContent = t.texte;

    const supprimer = document.createElement("button");
    supprimer.textContent = "×";
    supprimer.setAttribute("aria-label", "Supprimer");
    supprimer.addEventListener("click", () => {
      taches = taches.filter(x => x !== t);
      enregistrer();
      afficher();
    });

    li.append(case_, texte, supprimer);
    liste.append(li);
  });

  document.getElementById("vide").hidden = visibles.length > 0;
  const restantes = taches.filter(t => !t.fait).length;
  document.getElementById("compteur").textContent =
    restantes + (restantes > 1 ? " tâches restantes" : " tâche restante");
}

formulaire.addEventListener("submit", e => {
  e.preventDefault();
  const texte = champ.value.trim();
  if (texte === "") return;
  taches.push({ texte: texte, fait: false });
  champ.value = "";
  enregistrer();
  afficher();
});

filtres.forEach(b => b.addEventListener("click", () => {
  filtre = b.dataset.filtre;
  filtres.forEach(x => x.classList.toggle("actif", x === b));
  afficher();
}));

afficher();
