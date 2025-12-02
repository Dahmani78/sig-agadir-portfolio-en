// CARTE
const map = L.map('map').setView([30.4279, -9.5981], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// COUCHE DES MARQUEURS
const markersLayer = L.layerGroup().addTo(map);

// ICÔNES PROFESSIONNELLES (Font Awesome)
const icons = {
    hospital: L.divIcon({ 
        html: '<i class="fas fa-hospital" style="color: #e74c3c; font-size: 18px; background: white; padding: 8px; border-radius: 50%; border: 2px solid #e74c3c; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></i>', 
        className: 'custom-icon', 
        iconSize: [35, 35] 
    }),
    clinic: L.divIcon({ 
        html: '<i class="fas fa-clinic-medical" style="color: #c0392b; font-size: 18px; background: white; padding: 8px; border-radius: 50%; border: 2px solid #c0392b; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></i>', 
        className: 'custom-icon', 
        iconSize: [35, 35] 
    }),
    doctors: L.divIcon({ 
        html: '<i class="fas fa-user-md" style="color: #a93226; font-size: 18px; background: white; padding: 8px; border-radius: 50%; border: 2px solid #a93226; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></i>', 
        className: 'custom-icon', 
        iconSize: [35, 35] 
    }),
    school: L.divIcon({ 
        html: '<i class="fas fa-graduation-cap" style="color: #2ecc71; font-size: 18px; background: white; padding: 8px; border-radius: 50%; border: 2px solid #2ecc71; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></i>', 
        className: 'custom-icon', 
        iconSize: [35, 35] 
    }),
    kindergarten: L.divIcon({ 
        html: '<i class="fas fa-child" style="color: #f1c40f; font-size: 18px; background: white; padding: 8px; border-radius: 50%; border: 2px solid #f1c40f; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></i>', 
        className: 'custom-icon', 
        iconSize: [35, 35] 
    }),
    library: L.divIcon({ 
        html: '<i class="fas fa-book" style="color: #3498db; font-size: 18px; background: white; padding: 8px; border-radius: 50%; border: 2px solid #3498db; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></i>', 
        className: 'custom-icon', 
        iconSize: [35, 35] 
    }),
    place_of_worship: L.divIcon({ 
        html: '<i class="fas fa-place-of-worship" style="color: #9b59b6; font-size: 18px; background: white; padding: 8px; border-radius: 50%; border: 2px solid #9b59b6; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></i>', 
        className: 'custom-icon', 
        iconSize: [35, 35] 
    })
};

// FONCTION PRINCIPALE
async function loadData() {
    try {
        const response = await fetch('./equipements.geojson');
        if (!response.ok) throw new Error("Fichier non trouvé");
        
        const data = await response.json();
        markersLayer.clearLayers();
        
        let visible = 0;
        
        data.features.forEach(feature => {
            const amenity = feature.properties.amenity;
            const coords = feature.geometry.coordinates;
            const name = feature.properties.name || 'Sans nom';
            
            let category = 'other';
            if (['hospital', 'clinic', 'doctors'].includes(amenity)) {
                category = 'hospitals';
            } else if (['school', 'kindergarten'].includes(amenity)) {
                category = 'schools';
            } else if (amenity === 'library') {
                category = 'libraries';
            } else if (amenity === 'place_of_worship') {
                category = 'worships';
            }
            
            if (!document.getElementById(category).checked) return;
            
            const marker = L.marker([coords[1], coords[0]], { icon: icons[amenity] });
            marker.bindPopup(`<strong>${name}</strong><br>Type: ${amenity}`);
            marker.addTo(markersLayer);
            visible++;
        });
        
        document.getElementById('total').textContent = data.features.length;
        document.getElementById('visible').textContent = visible;
        
    } catch (error) {
        console.error("Erreur:", error);
        alert("❌ Erreur: " + error.message);
    }
}

// CHARGER AU DÉMARRAGE
loadData();

// ÉCOUTER LES CHANGEMENTS
document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', loadData);
});