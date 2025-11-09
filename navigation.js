// Navigation Graph Configuration
// Coordinates based on actual floor plan layout (normalized to canvas size)
// Floor plan orientation: North arrow points right
const locations = {
    'library': {
        name: 'Library',
        x: 0.45,
        y: 0.12,
        description: 'Main Library (27.17 x 7.16m) - Top center of building'
    },
    'stairs': {
        name: 'Main Stairs (Center)',
        x: 0.52,
        y: 0.35,
        description: 'Central staircase with UP/DN - Main circulation hub'
    },
    'computer-lab': {
        name: 'Computer Lab (ISE)',
        x: 0.20,
        y: 0.38,
        description: 'Dept of Information Science & Engineering Computer Lab (14.20 x 7.00m)'
    },
    'seminar': {
        name: 'Seminar Hall',
        x: 0.72,
        y: 0.82,
        description: 'Seminar Hall (7.00 x 14.36m) - Bottom right section'
    },
    'cad-lab': {
        name: 'CAD Lab',
        x: 0.28,
        y: 0.88,
        description: 'CAD Lab - Civil & Mechanical (7.00 x 8.17m) - Bottom left'
    }
};

// Connectivity Graph - Adjacency List
// Based on actual 2.50m wide corridors visible in floor plan
const graph = {
    'library': ['stairs'],
    'stairs': ['library', 'computer-lab', 'seminar', 'cad-lab'],
    'computer-lab': ['stairs', 'cad-lab'],
    'seminar': ['stairs'],
    'cad-lab': ['stairs', 'computer-lab']
};

// Direction mappings for navigation instructions
// Based on actual floor plan layout and corridor paths
const directions = {
    'library-stairs': 'Exit library and walk down through the main corridor to the central staircase',
    'stairs-library': 'Walk up the main corridor towards the Library at the top',
    'stairs-computer-lab': 'Walk left through the corridor to the Computer Lab (ISE Dept)',
    'computer-lab-stairs': 'Exit the lab and walk right through the corridor to the central stairs',
    'stairs-seminar': 'Walk down and then right along the corridor to the Seminar Hall',
    'seminar-stairs': 'Exit the Seminar Hall and walk left, then up the corridor to the central stairs',
    'stairs-cad-lab': 'Walk down and left to reach the CAD Lab wing',
    'cad-lab-stairs': 'Exit CAD Lab and walk right, then up to the central staircase',
    'computer-lab-cad-lab': 'Walk down through the left corridor to the CAD Lab area',
    'cad-lab-computer-lab': 'Walk up through the corridor to reach the Computer Lab'
};

// BFS Pathfinding Algorithm
function findPath(start, end) {
    if (start === end) {
        return { path: [start], distance: 0 };
    }

    const queue = [[start]];
    const visited = new Set([start]);

    while (queue.length > 0) {
        const path = queue.shift();
        const node = path[path.length - 1];

        // Get neighbors from the graph
        const neighbors = graph[node] || [];

        for (const neighbor of neighbors) {
            if (neighbor === end) {
                const finalPath = [...path, neighbor];
                return {
                    path: finalPath,
                    distance: finalPath.length - 1
                };
            }

            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push([...path, neighbor]);
            }
        }
    }

    return null; // No path found
}

// Generate turn-by-turn directions
function generateDirections(path) {
    const directionsList = [];

    for (let i = 0; i < path.length - 1; i++) {
        const from = path[i];
        const to = path[i + 1];
        const key = `${from}-${to}`;
        const direction = directions[key] || `Walk to ${locations[to].name}`;

        directionsList.push({
            step: i + 1,
            from: locations[from].name,
            to: locations[to].name,
            instruction: direction
        });
    }

    return directionsList;
}

// Canvas Drawing Functions
let canvas, ctx, floorPlanImg;
let currentPath = null;

function initCanvas() {
    canvas = document.getElementById('floorPlanCanvas');
    ctx = canvas.getContext('2d');
    floorPlanImg = document.getElementById('floorPlanImage');

    floorPlanImg.onload = function() {
        // Set canvas size to match image
        canvas.width = floorPlanImg.naturalWidth;
        canvas.height = floorPlanImg.naturalHeight;
        drawFloorPlan();
    };

    // Trigger load if image is already cached
    if (floorPlanImg.complete) {
        floorPlanImg.onload();
    }
}

function drawFloorPlan() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw floor plan image
    ctx.drawImage(floorPlanImg, 0, 0, canvas.width, canvas.height);

    // Draw location markers
    drawLocationMarkers();

    // Draw path if exists
    if (currentPath) {
        drawPath(currentPath);
    }
}

function drawLocationMarkers() {
    Object.keys(locations).forEach(key => {
        const loc = locations[key];
        const x = loc.x * canvas.width;
        const y = loc.y * canvas.height;

        // Draw marker circle
        ctx.fillStyle = '#4CAF50';
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, 15, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();

        // Draw label
        ctx.fillStyle = '#000';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(loc.name, x, y - 25);
    });
}

function drawPath(path) {
    if (path.length < 2) return;

    // Draw path lines
    ctx.strokeStyle = '#FF5722';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);

    ctx.beginPath();
    const start = locations[path[0]];
    ctx.moveTo(start.x * canvas.width, start.y * canvas.height);

    for (let i = 1; i < path.length; i++) {
        const loc = locations[path[i]];
        ctx.lineTo(loc.x * canvas.width, loc.y * canvas.height);
    }

    ctx.stroke();

    // Draw start marker (green)
    const startLoc = locations[path[0]];
    ctx.fillStyle = '#4CAF50';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(startLoc.x * canvas.width, startLoc.y * canvas.height, 20, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();

    // Draw end marker (red)
    const endLoc = locations[path[path.length - 1]];
    ctx.fillStyle = '#FF5722';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(endLoc.x * canvas.width, endLoc.y * canvas.height, 20, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();

    // Draw intermediate points
    for (let i = 1; i < path.length - 1; i++) {
        const loc = locations[path[i]];
        ctx.fillStyle = '#FFC107';
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(loc.x * canvas.width, loc.y * canvas.height, 12, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
    }
}

// UI Functions
function displayRoute(result, start, end) {
    const routeDetails = document.getElementById('routeDetails');
    const directionsList = document.getElementById('directionsList');

    if (!result) {
        routeDetails.innerHTML = '<p class="error">No route found between selected locations.</p>';
        directionsList.innerHTML = '';
        return;
    }

    // Display route summary
    routeDetails.innerHTML = `
        <div class="route-summary">
            <p><strong>From:</strong> ${locations[start].name}</p>
            <p><strong>To:</strong> ${locations[end].name}</p>
            <p><strong>Distance:</strong> ${result.distance} connection(s)</p>
            <p><strong>Route:</strong> ${result.path.map(p => locations[p].name).join(' → ')}</p>
        </div>
    `;

    // Generate and display directions
    const directions = generateDirections(result.path);
    directionsList.innerHTML = directions.map(dir => `
        <li>
            <strong>${dir.instruction}</strong>
            <span class="step-detail">${dir.from} → ${dir.to}</span>
        </li>
    `).join('');

    // Add final destination message
    directionsList.innerHTML += `<li><strong>Arrive at ${locations[end].name}</strong></li>`;
}

function clearRoute() {
    currentPath = null;
    document.getElementById('startPoint').value = '';
    document.getElementById('destination').value = '';
    document.getElementById('routeDetails').innerHTML = '<p>Select starting point and destination to find a route.</p>';
    document.getElementById('directionsList').innerHTML = '';
    drawFloorPlan();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    initCanvas();

    document.getElementById('findRoute').addEventListener('click', function() {
        const start = document.getElementById('startPoint').value;
        const end = document.getElementById('destination').value;

        if (!start || !end) {
            alert('Please select both starting point and destination.');
            return;
        }

        if (start === end) {
            alert('Starting point and destination cannot be the same.');
            return;
        }

        // Find path using BFS
        const result = findPath(start, end);
        currentPath = result ? result.path : null;

        // Update UI
        displayRoute(result, start, end);
        drawFloorPlan();
    });

    document.getElementById('clearRoute').addEventListener('click', clearRoute);
});
