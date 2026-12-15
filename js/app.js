fetch("header.html") // betölti az oldalt 
    .then(response => response.text()) // a fetch amikor visszaad egy választ (response), akkor lefut egy függvény, ami a response.text() értéket adja vissza 
    .then(data => {
        document.getElementById("js-navbar").innerHTML = data;
    })
    .catch(error => console.error("Hiba a menü betöltődésekor!", error));

fetch("footer.html") // betölti az oldalt 
    .then(response => response.text()) // a fetch amikor visszaad egy választ (response), akkor lefut egy függvény, ami a response.text() értéket adja vissza 
    .then(data => {
        document.getElementById("js-footer").innerHTML = data;
    })
    .catch(error => console.error("Hiba a menü betöltődésekor!", error));

// Géza része





// Adrián része




// Gergő része
function IPFmodalmentes() {
    const valasztott = document.querySelector('input[name="loterValasztas"]:checked');
    const szovegElem = document.getElementById("kivalasztott-loter-szoveg");
    const inputElem = document.getElementById("kivalasztott-loter-input");

    if (!szovegElem || !inputElem) return;

    if (valasztott) {
        szovegElem.textContent = valasztott.value;
        szovegElem.classList.remove("text-secondary");
        szovegElem.classList.add("text-warning");
        inputElem.value = valasztott.value;
    } else {
        szovegElem.textContent = "Még nincs kiválasztva";
        szovegElem.classList.remove("text-warning");
        szovegElem.classList.add("text-secondary");
        inputElem.value = "";
    }
}

function NavActive(oldalnev){
    const oldal = document.getElementById(oldalnev);
    if (oldal){
        oldal.classList.add("NavbarActive")
    }
    else{
        console.log("Baj van")
        console.log(oldalnev)
        console.log(oldal)
    }
}
