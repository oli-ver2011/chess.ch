const bouton_ami = document.getElementById("bouton_ami")
const bouton_ai = document.getElementById("bouton_ai")

const bouton_noir = document.getElementById("bouton_noir")
const bouton_blanch = document.getElementById("bouton_blanch")

let qui_jouer = "?"
let quelle_couleur = "?"

function click_ai() {
    bouton_ai.style.visibility = "hidden"
    bouton_ami.style.visibility = "hidden"
    bouton_blanch.style.visibility = "visible"
    bouton_noir.style.visibility = "visible"
    qui_jouer = "ai"
}
function click_ami() {
    bouton_ai.style.visibility = "hidden"
    bouton_ami.style.visibility = "hidden"
    bouton_blanch.style.visibility = "visible"
    bouton_noir.style.visibility = "visible"
    qui_jouer = "ami"
}
function click_blanch() {
    bouton_blanch.style.visibility = "hidden"
    bouton_noir.style.visibility = "hidden"
    quelle_couleur = "blanch"
}
function click_noir() {
    bouton_blanch.style.visibility = "hidden"
    bouton_noir.style.visibility = "hidden"
    quelle_couleur = "noir"
}

bouton_ai.addEventListener("click", click_ai)
bouton_ami.addEventListener("click", click_ami)

bouton_blanch.addEventListener("click", click_blanch)
bouton_noir.addEventListener("click", click_noir)