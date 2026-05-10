// 1. Initialiseer de kaart op de coördinaten van Sporthal Linkeroever
// De cijfers [51.2185, 4.3725] zijn de breedte- en lengtegraad
var map = L.map('map').setView([51.2185, 4.3725], 15);

// 2. Voeg de kaarttegels (de afbeelding van de kaart) toe van OpenStreetMap
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// 3. Plaats de marker (de pijl) op de locatie
var marker = L.marker([51.2185, 4.3725]).addTo(map);

// 4. Voeg een tekstwolkje toe dat opent als je op de marker klikt
marker.bindPopup("<b>Sporthal Linkeroever</b><br>Antwerpen 2050").openPopup();