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


function IPFidocsekk(){
    const valasz1 = document.getElementById("ido1")
    let ido1 = Number(valasz1.value)
    
    const valasz2 = document.getElementById("ido2")
    let ido2 = Number(valasz2.value)
    if (ido1 && ido2){
        if (ido1 > ido2){
            alert("Hibás idősáv: a kezdés nem lehet a befejezés után!")
                        console.log(`ido1 ${ido1}`)
            console.log(`ido2 ${ido2}`)
        }
        else if (ido1 == ido2){
            alert("Hibás idősáv: A kezdési és a befejezési időpont nem egyezhet!")
        }
        else{
            alert("Foglalását mentettük!")
                        console.log(`ido1 ${ido1}`)
            console.log(`ido2 ${ido2}`)

        }
    }
    else{
        console.log("error")
    }


    
}
