const kaart = L.map("kaart").setView([51.169363, 4.394281], 11);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    minZoom:6,
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

var myIcon = L.icon({
    iconUrl: "assets/images/logo.png",
    iconSize: [48, 20],
    iconAnchor: [24, 0]
});

L.marker([51.169363, 4.394281], {
    icon: myIcon,
    alt: "2610 Wilrijk",
    title: "2610 Wilrijk"
})
    .addTo(kaart)
    .bindPopup("2610 Wilrijk");