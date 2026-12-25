// Valeur de chaque unité par rapport à l'unité de base (m, kg, TND)
const unites = {
  longueur: { "Mètre": 1, "Kilomètre": 1000, "Centimètre": 0.01, "Mile": 1609.344 },
  masse: { "Kilogramme": 1, "Gramme": 0.001, "Tonne": 1000, "Livre": 0.45359237 },
  temperature: { "Celsius": 0, "Fahrenheit": 0, "Kelvin": 0 },
  // Taux BCT de début décembre 2026
  devises: { "Dinar tunisien": 1, "Euro": 3.3557, "Dollar US": 3.0713, "Livre sterling": 3.9676 }
};

const valeur = document.getElementById("valeur");
const de = document.getElementById("de");
const vers = document.getElementById("vers");
const resultat = document.getElementById("resultat");
const boutons = document.querySelectorAll("#categories button");
let categorie = "longueur";

function choisirCategorie(nom) {
  categorie = nom;
  boutons.forEach(b => b.classList.toggle("actif", b.dataset.cat === nom));
  de.innerHTML = "";
  vers.innerHTML = "";
  for (const u in unites[nom]) {
    de.add(new Option(u));
    vers.add(new Option(u));
  }
  vers.selectedIndex = 1;
  document.getElementById("note").textContent =
    nom === "devises" ? "Taux indicatifs de début décembre 2026." : "";
  convertir();
}

function temperature(v, source, cible) {
  // On passe d'abord par les Celsius
  let c = v;
  if (source === "Fahrenheit") c = (v - 32) * 5 / 9;
  if (source === "Kelvin") c = v - 273.15;

  if (cible === "Fahrenheit") return c * 9 / 5 + 32;
  if (cible === "Kelvin") return c + 273.15;
  return c;
}

function convertir() {
  if (valeur.value === "") {
    resultat.textContent = "0";
    return;
  }
  const v = Number(valeur.value);
  let r;
  if (categorie === "temperature") {
    r = temperature(v, de.value, vers.value);
  } else {
    r = v * unites[categorie][de.value] / unites[categorie][vers.value];
  }
  resultat.textContent = r.toLocaleString("fr-FR", { maximumFractionDigits: 6 });
}

boutons.forEach(b => b.addEventListener("click", () => choisirCategorie(b.dataset.cat)));
valeur.addEventListener("input", convertir);
de.addEventListener("change", convertir);
vers.addEventListener("change", convertir);

document.getElementById("inverser").addEventListener("click", () => {
  const temp = de.value;
  de.value = vers.value;
  vers.value = temp;
  convertir();
});

choisirCategorie("longueur");
