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


function IPFidocsekk(ido1, ido2){
    console.log("IPFidocsekk kapta:", ido1, ido2, typeof ido1, typeof ido2);
    let jo = 1
    if (ido1 && ido2){
        console.log(ido1, ido2, typeof(ido1), typeof(ido2))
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
    const ido1 = Number(urlap.ido1.value)
    const ido2 = Number(urlap.ido2.value)
    const loter = document.querySelector('input[name="loterValasztas"]:checked')
    const modal = document.getElementById("IPF-osszesites")
    const modaltitle = document.getElementById("IPF-osszesites-title")
    const modalbody = document.getElementById("IPF-osszesites-body")
    const modalfooter = document.getElementById("IPF-osszesites-footer")
    let idovalid = IPFidocsekk(ido1, ido2)

    if (nev == ""){
        modaltitle.textContent = "Hiba történt"
        modalbody.innerHTML = "Kérjük adja meg a nevét a foglaláshoz!"
        modalfooter.innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button>`
    }
    else if (email == ""){
        modaltitle.textContent = "Hiba történt"
        modalbody.innerHTML = "Kérjük adja meg az email címét a foglaláshoz!"
        modalfooter.innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button>`
    }
    else if (telefonszam == ""){
        modaltitle.textContent = "Hiba történt"
        modalbody.innerHTML = "Kérjük adja meg a telefonszámát a foglaláshoz!"
        modalfooter.innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button>`
    }
    else if (datum == ""){
        modaltitle.textContent = "Hiba történt"
        modalbody.innerHTML = "Kérjük adjon meg egy dátumot a foglaláshoz!"
        modalfooter.innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button>`
    }
    else if (!loter){
        modaltitle.textContent = "Hiba történt"
        modalbody.innerHTML = "Kérjük válasszon lőteret a foglaláshoz!"
        modalfooter.innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button>`
    }
    else if (idovalid == 1){
        modaltitle.textContent = "Hiba történt"
        modalbody.innerHTML = "Hibás idősáv: A kezdési időpont nem lehet a befejezési időpont után!"
        modalfooter.innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button>`
    }
    else if (idovalid == 2){
        modaltitle.textContent = "Hiba történt"
        modalbody.innerHTML = "Hibás idősáv: A kezdési és a befejezési időpont nem egyezhet!"
        modalfooter.innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button>`
    }
    else{
        modaltitle.textContent = "Összesítés"
        modalbody.innerHTML = `<b>Név:</b> ${nev}<br><b>Email cím:</b> ${email}<br><b>Telefonszám:</b> ${telefonszam}<br><b>Dátum:</b> ${datum}<br><b>Kezdési időpont:</b> ${ido1}:00<br><b>Befejezési időpont:</b> ${ido2}:00<br><b>Helyszín:</b> ${loter.value}`
        modalfooter.innerHTML = '<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Vissza</button><button type="submit" class="bg-gold IPF-kuldes" onclick="IPFfoglalaskuldes()">Küldés</button>'
    }

    let modalEl = document.getElementById('IPF-osszesites');
    let modalmodal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalmodal.show(); // Opens if closed, closes if open
}

function IPFfoglalaskuldes() {
    const modaltitle = document.getElementById("IPF-osszesites-title")
    const modalbody = document.getElementById("IPF-osszesites-body")
    const modalfooter = document.getElementById("IPF-osszesites-footer")
    const kod = "APX-" + Math.floor(1000 + Math.random() * 9000)

    modaltitle.textContent = "Foglalás rögzítve"
    modalbody.innerHTML = `Sikeres foglalás!<br><b>Foglalási azonosító:</b> ${kod}<br>A visszaigazolást hamarosan küldjük a megadott elérhetőségekre.</span>`
    modalfooter.innerHTML = `<button type="button" class="bg-gold IPF-kuldes" data-bs-dismiss="modal">Bezárás</button>`

    document.getElementById("foglalas-form").reset();
    document.getElementById("kivalasztott-loter-szoveg").textContent = "Még nincs kiválasztva"
    document.getElementById("kivalasztott-loter-input").value = ""
}
    