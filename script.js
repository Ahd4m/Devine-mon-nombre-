const champNombre = document.querySelector(".champ-nombre");
const boutonValider = document.querySelector(".bouton-valider");
const messageIndice = document.querySelector(".message-indice");
const boutonRejouer = document.querySelector(".bouton-rejouer");

function tirerNombreSecret() {
  return Math.floor(Math.random() * 100) + 1;
}

let nombreSecret = tirerNombreSecret();
let essais = 0;

boutonValider.addEventListener("click", function () {
    const proposition = Number(champNombre.value);

    if (proposition < 1 || proposition > 100) {
        messageIndice.textContent ="Entre un nombre entre 1 et 100 !";
        return;
    }

    essais = essais + 1;
        if (proposition < nombreSecret) {
        messageIndice.textContent = "C'est + !";
    } else if (proposition > nombreSecret) {
        messageIndice.textContent = "C'est - !";
    } else {
        messageIndice.textContent ="Bravo tu as trouvé le nombre secret ! Ton nombre d'essais : " + essais;
        boutonValider.disabled = true;
        champNombre.disabled = true;
    }
}); 

boutonRejouer.addEventListener("click", function () {
    nombreSecret = tirerNombreSecret();
    essais = 0;
    boutonValider.disabled = false;
    champNombre.disabled = false;
    champNombre.value = "";
    messageIndice.textContent ="";
});

champNombre.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        boutonValider.click();
    }
});