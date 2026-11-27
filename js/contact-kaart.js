const kaart = L.map("kaart").setView([51.169363, 4.394281], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

L.marker([51.169363, 4.394281])
    .addTo(kaart)
    .bindPopup("Districtshuis Wilrijk, Bist 1");