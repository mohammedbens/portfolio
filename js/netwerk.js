const melding = document.getElementById("netwerk-melding");
const netwerk = document.getElementById("netwerk");
const sjabloon = document.getElementById("netwerk-sjabloon");

fetch("https://api.ipapi.is/")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        if (data.ip === "") {
            melding.textContent = "Geen netwerkgegevens gevonden.";
            return;
        }

        melding.textContent = "";
        const kaartje = sjabloon.content.cloneNode(true);

        kaartje.querySelector('[data-veld="ip"]').textContent = data.ip;
        kaartje.querySelector('[data-veld="region"]').textContent = data.region;
        kaartje.querySelector('[data-veld="company"]').textContent = data.company;

        netwerk.append(kaartje);
    })
    .catch(fout => {
        melding.textContent = "We konden je internetgegevens momenteel niet ophalen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });