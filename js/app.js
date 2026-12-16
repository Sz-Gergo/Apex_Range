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


function udvozles(){
const ora = new Date().getHours();
const udvozles = document.getElementById("udvozles");

if (ora < 10) 
{
    udvozles.textContent = "Jó reggelt kívánunk!"
} 
else if (ora < 18) 
{
    udvozles.textContent = "Jó napot kívánunk!"
} else 
{
    udvozles.textContent = "Jó estét kívánunk!"
}
}


function napok() {

    const datum = new Date();

    const ev = datum.getFullYear();
    const honap = datum.getMonth() + 1;
    const nap = datum.getDate();

    const ido = document.getElementById("ido");

    let napok = 24 - nap;

    console.log(napok);

    if (honap == 12 && nap <= 24) {
        ido.textContent = `Már csak ${napok} nap van hátra a leárazásból.`;
    }

};








// Gergő része
function IPFmodalmentes() {
    const valasztott = document.querySelector('input[name="loterValasztas"]:checked')
    const szovegElem = document.getElementById("kivalasztott-loter-szoveg")
    const inputElem = document.getElementById("kivalasztott-loter-input")


    if (valasztott) {
        szovegElem.textContent = valasztott.value
        szovegElem.classList.remove("text-secondary")
        szovegElem.classList.add("text-warning")
        inputElem.value = valasztott.value
    } 
    else {
        szovegElem.textContent = "Még nincs kiválasztva"
        szovegElem.classList.remove("text-warning")
        szovegElem.classList.add("text-secondary")
        inputElem.value = ""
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
    let jo = 3
    if (ido1 && ido2){
        if (ido1 > ido2){
            jo = 1
        }
        else if (ido1 == ido2){
            jo = 2
        }
        else{
         jo = 3

        }
    }
    else{
        console.log("error")
    }
    return jo
}

function IPFmezocsekk(){
    const urlap = document.getElementById("foglalas-form")
    const nev = urlap.nev.value
    const email = urlap.email.value
    const telefonszam = urlap.telefonszam.value
    const SMS =  urlap.ertesites
    const datum = urlap.datum.value
    const ido1 = urlap.ido1.value
    const ido2 = urlap.ido2.value
    const loter = document.querySelector('input[name="loterValasztas"]:checked')
    const modal = document.getElementById("IPF-osszesites")
    const modaltitle = document.getElementById("IPF-osszesites-title")
    const modalbody = document.getElementById("IPF-osszesites-body")
    const modalfooter = document.getElementById("IPF-osszesites-footer")
    idovalid = IPFidocsekk()

    if (nev == ""){
        modalbody.innerHTML = "Kérjük adja meg a nevét a foglaláshoz!"
    }
    else if (email == ""){
        modalbody.innerHTML = "Kérjük adjon meg az email címét a foglaláshoz!"
    }
    else if (telefonszam == ""){
        modalbody.innerHTML = "Kérjük adja meg a telefonszámát a foglaláshoz!"
    }
    else if (datum == ""){
        modalbody.innerHTML = "Kérjük adjon meg egy dátumot a foglaláshoz!"
    }
    else if (loter.value == null){
        modalbody.innerHTML = "Kérjük válasszon lőteret a foglaláshoz!"
    }
    else if (idovalid == 1){
        modalbody.innerHTML = "Hibás idősáv: A kezdési időpont nem lehet a befejezési időpont után!"
    }
    else if (idovalid == 2){
        modalbody.innerHTML = "Hibás idősáv: A kezdési és a befejezési időpont nem egyezhet!"
    }
    else{
        modaltitle.textContent = "Összesítés"
        modalbody.innerHTML = `Név: ${nev}<br>Email cím: ${email}<br>Telefonszám: ${telefonszam}<br>Dátum: ${datum}<br>Kezdési időpont: ${ido1}:00<br>Befejezési időpont: ${ido2}:00<br>Helyszín: ${loter.value}`
        modalfooter.innerHTML = '<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button><button type="submit" class="bg-gold IPF-kuldes">Küldés</button>'
    }

    let modalEl = document.getElementById('IPF-osszesites');
    let modalmodal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalmodal.toggle(); // Opens if closed, closes if open
}
    