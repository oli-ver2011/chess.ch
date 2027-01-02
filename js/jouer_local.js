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



const bouton_afficher_opption_temps = document.getElementById("bouton_temps")
const menu = document.getElementById("menu")
const fleche = document.getElementById("fleche")
let menu_ouverts = false


function affiche_les_opption_temps() {
    if (menu_ouverts == false) {
        menu.style.visibility = "visible"
        fleche.style.transform = "rotate(180deg)";
        menu_ouverts = true
    }else {
        menu.style.visibility = "hidden"
        fleche.style.transform = "rotate(0deg)";
        menu_ouverts = false
    }
    
}

bouton_afficher_opption_temps.addEventListener("click", affiche_les_opption_temps)



const pendule_par_defaut = document.getElementById("pas_de_pendule")
const btn_temps = document.querySelectorAll(".btn_temps");
let temps;

btn_temps.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        // enlève le contour vert de tous les boutons
        btn_temps.forEach(function (autre) {
            autre.style.border = "";
            autre.style.color = "";
            pendule_par_defaut.style.border = "#fff 1px solid";
            pendule_par_defaut.style.color = "#fff";
        });

        // le met seulement sur le bouton cliqué
        bouton.style.border = "1px solid #81B64C";
        bouton.style.color = "#81B64C";

        temps = bouton.value;
    });
});

const range_temps = document.getElementById("perso_time")
const nb_a_mettre_a_jour = document.getElementById("the_time")

function mis_a_jour_temps() {
    let nb_temps = range_temps.value
    nb_a_mettre_a_jour.textContent = nb_temps
    pendule_par_defaut.style.border = "#fff 1px solid";
    pendule_par_defaut.style.color = "#fff"; 
    btn_temps.forEach(function (autre) {
            autre.style.border = "";
            autre.style.color = "";
            pendule_par_defaut.style.border = "#fff 1px solid";
            pendule_par_defaut.style.color = "#fff"; 
    })
}

range_temps.addEventListener("input", mis_a_jour_temps)

