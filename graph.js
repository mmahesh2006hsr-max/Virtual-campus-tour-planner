
// ==========================================
// DISTANCE CALCULATION
// ==========================================

function calculateDistance(locationA, locationB) {

    const earthRadius = 6371;

    const lat1 = locationA.lat * Math.PI / 180;
    const lat2 = locationB.lat * Math.PI / 180;

    const differenceLat =
        (locationB.lat - locationA.lat) * Math.PI / 180;

    const differenceLng =
        (locationB.lng - locationA.lng) * Math.PI / 180;

    const a =
        Math.sin(differenceLat / 2) ** 2 +
        Math.cos(lat1) *
        Math.cos(lat2) *
        Math.sin(differenceLng / 2) ** 2;

    const c = 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );

    return earthRadius * c;
}


// ==========================================
// BUILD CAMPUS GRAPH
// ==========================================

function buildCampusGraph(locations) {

    const graph = {};

    // Create nodes
    locations.forEach(location => {
        graph[location.id] = [];
    });

    // Create connections
    locations.forEach(location => {

        location.connections.forEach(connectionId => {

            const connectedLocation = locations.find(
                item => item.id === connectionId
            );

            if (!connectedLocation) {
                console.warn(
                    "Location connection not found:",
                    connectionId
                );
                return;
            }

            const distance = calculateDistance(
                location,
                connectedLocation
            );

            // Connection A to B
            if (!graph[location.id].some(
                edge => edge.node === connectionId
            )) {
                graph[location.id].push({
                    node: connectionId,
                    weight: distance
                });
            }

            // Connection B to A
            if (!graph[connectionId].some(
                edge => edge.node === location.id
            )) {
                graph[connectionId].push({
                    node: location.id,
                    weight: distance
                });
            }

        });

    });

    return graph;
}


// ==========================================
// DIJKSTRA SHORTEST PATH ALGORITHM
// ==========================================

function dijkstra(graph, start, destination) {

    const distances = {};
    const previous = {};
    const visited = new Set();

    // Initialize distances
    Object.keys(graph).forEach(node => {

        distances[node] = Infinity;
        previous[node] = null;

    });

    if (!graph[start] || !graph[destination]) {
        return null;
    }

    distances[start] = 0;

    while (true) {

        let currentNode = null;
        let smallestDistance = Infinity;

        // Find nearest unvisited node
        Object.keys(graph).forEach(node => {

            if (
                !visited.has(node) &&
                distances[node] < smallestDistance
            ) {

                smallestDistance = distances[node];
                currentNode = node;

            }

        });

        // No reachable node remains
        if (currentNode === null) {
            break;
        }

        // Destination reached
        if (currentNode === destination) {
            break;
        }

        visited.add(currentNode);

        // Check neighbouring nodes
        graph[currentNode].forEach(edge => {

            const neighbour = edge.node;

            if (visited.has(neighbour)) {
                return;
            }

            const newDistance =
                distances[currentNode] + edge.weight;

            // Update if shorter path is found
            if (newDistance < distances[neighbour]) {

                distances[neighbour] = newDistance;
                previous[neighbour] = currentNode;

            }

        });

    }

    // Check whether destination is reachable
    if (distances[destination] === Infinity) {
        return null;
    }

    // Reconstruct shortest path
    const path = [];

    let current = destination;

    while (current !== null) {

        path.unshift(current);
        current = previous[current];

    }

    return {
        path: path,
        distance: distances[destination]
    };
}

console.log("Dijkstra graph loaded successfully!");
