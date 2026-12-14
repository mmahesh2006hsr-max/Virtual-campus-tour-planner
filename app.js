
// ==========================================
// 1. CREATE THE CAMPUS MAP
// ==========================================

const map = L.map("map").setView(
    [12.7301675, 77.708208],
    17
);

// Load OpenStreetMap tiles
L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
    }
).addTo(map);


// ==========================================
// 2. CREATE THE CAMPUS GRAPH
// ==========================================

// Dijkstra uses this graph to calculate routes.
const campusGraph = buildCampusGraph(campusLocations);


// ==========================================
// 3. GET HTML ELEMENTS
// ==========================================

const locationList = document.getElementById("locationList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const startLocation = document.getElementById("startLocation");
const endLocation = document.getElementById("endLocation");

const findRouteBtn = document.getElementById("findRouteBtn");
const clearRouteBtn = document.getElementById("clearRouteBtn");
const routeResult = document.getElementById("routeResult");


// ==========================================
// 4. STORE MAP MARKERS
// ==========================================

const markers = {};

let routeLine = null;


// ==========================================
// 5. ADD CAMPUS MARKERS TO THE MAP
// ==========================================

campusLocations.forEach(location => {

    const marker = L.marker([
        location.lat,
        location.lng
    ]).addTo(map);

    marker.bindPopup(`
        <h3>${location.name}</h3>
        <p>${location.description}</p>
        <b>Category:</b> ${location.category}
    `);

    markers[location.id] = marker;

});


// ==========================================
// 6. DISPLAY LOCATION LIST
// ==========================================

function displayLocations(locations) {

    locationList.innerHTML = "";

    if (locations.length === 0) {

        locationList.innerHTML =
            "<p>No campus locations found.</p>";

        return;
    }

    locations.forEach(location => {

        const card = document.createElement("div");
        card.className = "location-card";

        const heading = document.createElement("h3");
        heading.textContent = location.name;

        const description = document.createElement("p");
        description.textContent =
            location.category + " - " + location.description;

        card.appendChild(heading);
        card.appendChild(description);

        card.addEventListener("click", () => {

            map.setView(
                [location.lat, location.lng],
                18
            );

            markers[location.id].openPopup();

        });

        locationList.appendChild(card);

    });

}


// ==========================================
// 7. SEARCH AND CATEGORY FILTER
// ==========================================

function filterLocations() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const filteredLocations = campusLocations.filter(location => {

        const matchesSearch =
            location.name.toLowerCase().includes(searchText) ||
            location.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            location.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayLocations(filteredLocations);

}

searchInput.addEventListener("input", filterLocations);

categoryFilter.addEventListener("change", filterLocations);


// ==========================================
// 8. FILL START AND DESTINATION DROPDOWNS
// ==========================================

function fillLocationDropdowns() {

    campusLocations.forEach(location => {

        const startOption = document.createElement("option");
        startOption.value = location.id;
        startOption.textContent = location.name;

        const endOption = document.createElement("option");
        endOption.value = location.id;
        endOption.textContent = location.name;

        startLocation.appendChild(startOption);
        endLocation.appendChild(endOption);

    });

    // Set different default locations
    startLocation.value = "gate";
    endLocation.value = "library";

}


// ==========================================
// 9. FIND SHORTEST ROUTE USING DIJKSTRA
// ==========================================

function findShortestRoute() {

    const startId = startLocation.value;
    const endId = endLocation.value;

    // Clear previous route
    clearRoute();

    if (startId === endId) {

        routeResult.textContent =
            "Please select two different locations.";

        return;
    }

    // CALLING DIJKSTRA ALGORITHM
    const result = dijkstra(
        campusGraph,
        startId,
        endId
    );

    if (!result) {

        routeResult.textContent =
            "No route found between these locations.";

        return;
    }

    // Convert path IDs into campus location objects
    const routeLocations = result.path.map(id => {

        return campusLocations.find(
            location => location.id === id
        );

    });

    // Get latitude and longitude of every route location
    const routeCoordinates = routeLocations.map(location => {

        return [
            location.lat,
            location.lng
        ];

    });

    // Draw Dijkstra's shortest path on the map
    routeLine = L.polyline(
        routeCoordinates,
        {
            color: "#e63946",
            weight: 6,
            opacity: 0.9
        }
    ).addTo(map);

    // Zoom map to the route
    map.fitBounds(routeLine.getBounds(), {
        padding: [50, 50]
    });

    // Show the route details
    const routeNames = routeLocations.map(location => {
        return location.name;
    });

    const distanceInKm = result.distance;
    const distanceInMeters = distanceInKm * 1000;

    routeResult.innerHTML = `
        <strong>Shortest Route Found!</strong>
        <br><br>

        <strong>Starting Point:</strong>
        ${routeLocations[0].name}

        <br>

        <strong>Destination:</strong>
        ${routeLocations[routeLocations.length - 1].name}

        <br><br>

        <strong>Shortest Distance:</strong>
        ${
            distanceInMeters < 1000
                ? distanceInMeters.toFixed(1) + " metres"
                : distanceInKm.toFixed(3) + " km"
        }

        <br><br>

        <strong>Route Steps:</strong>
        <br>
        ${routeNames.join(" → ")}

        <br><br>

        <strong>Algorithm Used:</strong>
        Dijkstra's Shortest Path Algorithm
    `;

}


// ==========================================
// 10. CLEAR ROUTE
// ==========================================

function clearRoute() {

    if (routeLine !== null) {

        map.removeLayer(routeLine);
        routeLine = null;

    }

    routeResult.textContent =
        "Select two locations to find the shortest route.";

}


// ==========================================
// 11. BUTTON EVENTS
// ==========================================

findRouteBtn.addEventListener(
    "click",
    findShortestRoute
);

clearRouteBtn.addEventListener(
    "click",
    clearRoute
);


// ==========================================
// 12. INITIALIZE THE APPLICATION
// ==========================================

displayLocations(campusLocations);

fillLocationDropdowns();

// Ensure Leaflet calculates the correct map size
setTimeout(() => {
    map.invalidateSize();
}, 300);
