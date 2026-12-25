const emojis = { pierre: "✊", feuille: "✋", ciseaux: "✌️" };
// Chaque choix bat la valeur indiquée
const bat = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };

const boutons = document.querySelectorAll(".choix button");
const message = document.getElementById("message");
const historique = document.getElementById("historique");
const rejouer = document.getElementById("rejouer");

let scoreJoueur = 0;
let scoreOrdi = 0;
let manche = 0;

function afficherScores() {
  document.getElementById("scoreJoueur").textContent = scoreJoueur;
  document.getElementById("scoreOrdi").textContent = scoreOrdi;
}

function jouer(joueur) {
  const liste = Object.keys(emojis);
  const ordi = liste[Math.floor(Math.random() * 3)];
  let resultat;

  if (joueur === ordi) {
    resultat = "Égalité !";
  } else if (bat[joueur] === ordi) {
    resultat = "Vous gagnez la manche !";
    scoreJoueur++;
  } else {
    resultat = "L'ordinateur gagne la manche.";
    scoreOrdi++;
  }

  manche++;
  document.getElementById("mainJoueur").textContent = emojis[joueur];
  document.getElementById("mainOrdi").textContent = emojis[ordi];
  message.textContent = resultat;
  afficherScores();

  const ligne = document.createElement("li");
  ligne.textContent = "Manche " + manche + " : " + emojis[joueur] + " contre " + emojis[ordi] + ". " + resultat;
  historique.prepend(ligne);

  if (scoreJoueur === 5 || scoreOrdi === 5) {
    message.textContent = scoreJoueur === 5 ? "Bravo, vous avez gagné la partie !" : "L'ordinateur a gagné la partie.";
    boutons.forEach(b => b.disabled = true);
    rejouer.hidden = false;
  }
}

boutons.forEach(b => b.addEventListener("click", () => jouer(b.dataset.choix)));

rejouer.addEventListener("click", () => {
  scoreJoueur = scoreOrdi = manche = 0;
  afficherScores();
  historique.innerHTML = "";
  message.textContent = "Faites votre choix.";
  document.getElementById("mainJoueur").textContent = "❔";
  document.getElementById("mainOrdi").textContent = "❔";
  boutons.forEach(b => b.disabled = false);
  rejouer.hidden = true;
});
