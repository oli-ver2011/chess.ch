// ===== Page « jouer en local » =====

const bouton_ami = document.getElementById("bouton_ami");
const bouton_ia = document.getElementById("bouton_ia");
const bouton_changer = document.getElementById("bouton_changer");
const choix_adversaire = document.getElementById("choix_adversaire");
const personnalisation = document.getElementById("personnalisation");
const joueur_1 = document.getElementById("joueur_1"); 
const joueur_2 = document.getElementById("joueur_2"); 

const bouton_temps = document.getElementById("bouton_temps");
const menu = document.getElementById("menu");
const fleche = document.getElementById("fleche");
const type_de_pendule = document.getElementById("type_de_pendule"); 
const btn_temps = document.querySelectorAll(".btn_temps");
const range_temps = document.getElementById("perso_time"); 
const petit_texte = document.getElementById("the_time");

let adversaire = "";
let temps = 0;       
let menu_ouvert = false;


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
    joueur_2.value = "Mon IA"; 
    afficher_personnalisation();
}


function changer_de_couleur() {
    const ancien_nom = joueur_1.value; 
    joueur_1.value = joueur_2.value;
    joueur_2.value = ancien_nom;
}




function afficher_options_temps() {
    menu_ouvert = !menu_ouvert;
    menu.style.visibility = menu_ouvert ? "visible" : "hidden";
    fleche.style.transform = menu_ouvert ? "rotate(180deg)" : "rotate(0deg)";
}


function enlever_selection() {
    btn_temps.forEach(function (bouton) {
        bouton.style.border = "";
        bouton.style.color = "";

        if (bouton.id === "pas_de_pendule") {
            bouton.style.border = "1px solid #fff";
            bouton.style.color = "#fff";
        }
    });
}

function choisir_bouton(bouton) {
    enlever_selection();
    bouton.style.border = "1px solid #81B64C";
    bouton.style.color = "#81B64C";
    temps = Number(bouton.value);
    type_de_pendule.textContent = bouton.textContent;
}

function glisser_curseur() {
    petit_texte.textContent = range_temps.value;
}

function lacher_curseur() {
    enlever_selection();
    temps = Number(range_temps.value);
    type_de_pendule.textContent = temps + " min";
}


bouton_ami.addEventListener("click", choisir_ami);
bouton_ia.addEventListener("click", choisir_ia);
bouton_changer.addEventListener("click", changer_de_couleur);
bouton_temps.addEventListener("click", afficher_options_temps);

btn_temps.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        choisir_bouton(bouton);
    });
});

range_temps.addEventListener("input", glisser_curseur);   
range_temps.addEventListener("change", lacher_curseur);   