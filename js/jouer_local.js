// ===== Page « jouer en local » =====

// 1. On récupère les éléments de la page grâce à leur id
const bouton_ami = document.getElementById("bouton_ami");
const bouton_ia = document.getElementById("bouton_ia");
const bouton_changer = document.getElementById("bouton_changer");
const choix_adversaire = document.getElementById("choix_adversaire");
const personnalisation = document.getElementById("personnalisation");
const joueur_1 = document.getElementById("joueur_1"); // champ des blancs
const joueur_2 = document.getElementById("joueur_2"); // champ des noirs

const bouton_temps = document.getElementById("bouton_temps");
const menu = document.getElementById("menu");
const fleche = document.getElementById("fleche");
const type_de_pendule = document.getElementById("type_de_pendule"); // grand affichage
const btn_temps = document.querySelectorAll(".btn_temps");
const range_temps = document.getElementById("perso_time"); // le curseur
const petit_texte = document.getElementById("the_time");

// Les choix du joueur. Serviront quand le jeu existera.
let adversaire = ""; // "ami" ou "ia"
let temps = 0;       // en minutes, 0 = pas de pendule
let menu_ouvert = false;

// 2. Choix de l'adversaire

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

// 3. Choix du temps

// Ouvre ou ferme le menu
function afficher_options_temps() {
    menu_ouvert = !menu_ouvert;
    menu.style.visibility = menu_ouvert ? "visible" : "hidden";
    fleche.style.transform = menu_ouvert ? "rotate(180deg)" : "rotate(0deg)";
    menu.classList.toggle("ouvert", menu_ouvert); // utilisé par le CSS mobile
}

// Enlève le contour vert de tous les boutons
function enlever_selection() {
    btn_temps.forEach(function (bouton) {
        bouton.style.border = "";
        bouton.style.color = "";
        // "Pas de pendule" garde un contour blanc
        if (bouton.id === "pas_de_pendule") {
            bouton.style.border = "1px solid #fff";
            bouton.style.color = "#fff";
        }
    });
}

// Clic sur un bouton de temps
function choisir_bouton(bouton) {
    enlever_selection();
    bouton.style.border = "1px solid #81B64C";
    bouton.style.color = "#81B64C";
    temps = Number(bouton.value);
    type_de_pendule.textContent = bouton.textContent;
}

// Pendant qu'on glisse : seulement le petit texte
function glisser_curseur() {
    petit_texte.textContent = range_temps.value;
}

// Quand on lâche : le grand affichage
function lacher_curseur() {
    enlever_selection();
    temps = Number(range_temps.value);
    type_de_pendule.textContent = temps + " min";
}

// 4. On lance la bonne fonction à chaque action
bouton_ami.addEventListener("click", choisir_ami);
bouton_ia.addEventListener("click", choisir_ia);
bouton_changer.addEventListener("click", changer_de_couleur);
bouton_temps.addEventListener("click", afficher_options_temps);

btn_temps.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        choisir_bouton(bouton);
    });
});

range_temps.addEventListener("input", glisser_curseur);   // pendant
range_temps.addEventListener("change", lacher_curseur);   // au lâcher