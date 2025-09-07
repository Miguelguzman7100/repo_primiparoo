var map = L.map('map').setView([4.72373312034438, -74.21661816270439], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
var marker = L.marker([4.72373312034438, -74.21661816270439]).addTo(map);