// ===== Page « jouer en local » =====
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

// 3. On lance la bonne fonction à chaque clic
bouton_ami.addEventListener("click", choisir_ami);
bouton_ia.addEventListener("click", choisir_ia);
bouton_changer.addEventListener("click", changer_de_couleur);
bouton_temps.addEventListener("click", afficher_options_temps);

btn_temps.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        choisir_bouton(bouton);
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

