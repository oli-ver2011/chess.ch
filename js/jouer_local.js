// ===== Page « jouer en local » =====

// 1. On récupère les éléments de la page grâce à leur id
const bouton_ami = document.getElementById("bouton_ami");
const bouton_ia = document.getElementById("bouton_ia");
const bouton_changer = document.getElementById("bouton_changer");
const choix_adversaire = document.getElementById("choix_adversaire");
const chois_couleur = document.getElementById("chois_couleur");
const personnalisation = document.getElementById("personnalisation")
const joueur_1 = document.getElementById("joueur_1"); // champ des blancs
const joueur_2 = document.getElementById("joueur_2"); // champ des noirs

// Retient le choix ("ami" ou "ia"). Servira quand le jeu existera.
let adversaire = "";

// 2. Les fonctions

// Cache l'étape 1 et affiche l'étape 2
function afficher_personnalisation() {
    choix_adversaire.style.display = "none";
    personnalisation.style.display = "flex";
}

function choisir_ami() {
    adversaire = "ami";
    afficher_personnalisation();
}

function choisir_ia() {
    adversaire = "ia";
    joueur_2.value = "Mon IA"; // nom rempli automatiquement
    afficher_personnalisation();
}

// Échange les deux noms, donc les couleurs
function changer_de_couleur() {
    const ancien_nom = joueur_1.value; // on garde le 1er nom de côté
    joueur_1.value = joueur_2.value;
    joueur_2.value = ancien_nom;
}

// 3. On lance la bonne fonction à chaque clic
bouton_ami.addEventListener("click", choisir_ami);
bouton_ia.addEventListener("click", choisir_ia);
bouton_changer.addEventListener("click", changer_de_couleur);
