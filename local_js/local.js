const bouton_ami = document.getElementById("bouton_ami");
const bouton_ai = document.getElementById("bouton_ai");

const changer = document.getElementById("changer_de_couleur");

const perso = document.getElementById("personalisation");

const joueur_2 = document.getElementById("joueur_2");
const joueur_1 = document.getElementById("joueur_1")

let qui_jouer = "?";
let quelle_couleur = "?";

let nom = "";

function click_ai() {
    bouton_ai.style.display = "none";
    bouton_ami.style.display = "none";
    perso.style.display = "flex";
    joueur_2.value = "MON AI";
    qui_jouer = "ai";
}

function click_ami() {
    bouton_ai.style.display = "none";
    bouton_ami.style.display = "none";
    perso.style.display = "flex";
    qui_jouer = "ami";
}

function changer_de_couleur() {
    nom = joueur_1.value;
    joueur_1.value = joueur_2.value;
    joueur_2.value = nom;

}

bouton_ai.addEventListener("click", click_ai);
bouton_ami.addEventListener("click", click_ami);

changer.addEventListener("click", changer_de_couleur);

