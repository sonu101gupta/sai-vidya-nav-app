// Navigation Page JavaScript
// Displays route, floor plan, and turn-by-turn directions

let routeData = null;
let canvas, ctx, floorPlanImg;

// Initialize navigation display when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadNavigationState();
    initCanvas();
});

/**
 * Load navigation state from session storage
 */
function loadNavigationState() {
    const state = NavigationEngine.getNavigationState();

    if (!state || !state.routeData) {
        // No navigation data, redirect to home
        alert('No navigation data found. Please scan an AprilTag first.');
        window.location.href = 'index.html';
        return;
    }

    routeData = state.routeData;
    displayRouteInformation();
}

/**
 * Display route information in UI
 */
function displayRouteInformation() {
    // Update header
    document.getElementById('routeTitle').textContent = `To ${routeData.end.name}`;

    // Update route overview
    document.getElementById('startLocation').textContent = routeData.start.name;
    document.getElementById('endLocation').textContent = routeData.end.name;
    document.getElementById('routeDistance').textContent =
        `${routeData.distance} ${routeData.distance === 1 ? 'step' : 'steps'}`;

    // Display turn-by-turn directions
    displayDirections();
}

/**
 * Display turn-by-turn directions
 */
function displayDirections() {
    const directionsList = document.getElementById('directionsList');
    directionsList.innerHTML = '';

    routeData.directions.forEach((direction, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'direction-step';
        stepDiv.innerHTML = `
            <div class="step-number">${direction.step}</div>
            <div class="step-content">
                <div class="step-instruction">${direction.instruction}</div>
                <div class="step-detail">${direction.fromIcon} ${direction.from} → ${direction.toIcon} ${direction.to}</div>
            </div>
        `;
        directionsList.appendChild(stepDiv);
    });

    // Add final step
    const finalStep = document.createElement('div');
    finalStep.className = 'direction-step';
    finalStep.style.borderLeftColor = 'var(--success)';
    finalStep.innerHTML = `
        <div class="step-number" style="background: var(--success);">✓</div>
        <div class="step-content">
            <div class="step-instruction">Arrive at ${routeData.end.name}</div>
            <div class="step-detail">${routeData.end.icon} You have reached your destination</div>
        </div>
    `;
    directionsList.appendChild(finalStep);
}

/**
 * Initialize canvas for floor plan
 */
function initCanvas() {
    canvas = document.getElementById('routeCanvas');
    ctx = canvas.getContext('2d');
    floorPlanImg = document.getElementById('floorPlanImage');

    floorPlanImg.onload = function() {
        canvas.width = floorPlanImg.naturalWidth;
        canvas.height = floorPlanImg.naturalHeight;
        drawRoute();
    };

    // Trigger load if image is already cached
    if (floorPlanImg.complete) {
        floorPlanImg.onload();
    }
}

/**
 * Draw route on floor plan
 */
function drawRoute() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw floor plan image
    ctx.drawImage(floorPlanImg, 0, 0, canvas.width, canvas.height);

    if (!routeData || !routeData.pathLocations || routeData.pathLocations.length < 2) {
        return;
    }

    const pathLocations = routeData.pathLocations;

    // Draw path lines
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);

    ctx.beginPath();
    const start = pathLocations[0];
    ctx.moveTo(start.x * canvas.width, start.y * canvas.height);

    for (let i = 1; i < pathLocations.length; i++) {
        const loc = pathLocations[i];
        ctx.lineTo(loc.x * canvas.width, loc.y * canvas.height);
    }

    ctx.stroke();

    // Draw location markers
    pathLocations.forEach((location, index) => {
        const x = location.x * canvas.width;
        const y = location.y * canvas.height;

        // Determine marker color
        let markerColor, markerSize;
        if (index === 0) {
            markerColor = '#10b981'; // Green for start
            markerSize = 22;
        } else if (index === pathLocations.length - 1) {
            markerColor = '#ef4444'; // Red for end
            markerSize = 22;
        } else {
            markerColor = '#f59e0b'; // Orange for waypoints
            markerSize = 16;
        }

        // Draw marker circle
        ctx.fillStyle = markerColor;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(x, y, markerSize, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();

        // Draw label
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(location.name, x, y - 30);
    });
}

/**
 * Scan new location
 */
function scanAgain() {
    window.location.href = 'scan.html';
}

/**
 * Change destination
 */
function changeDestination() {
    // Keep current start location, go back to scanner to choose new destination
    window.location.href = 'scan.html';
}

/**
 * Reset navigation and go back to home
 */
function resetNavigation() {
    NavigationEngine.clearNavigationState();
    window.location.href = 'index.html';
}

/**
 * Go back to scanner
 */
function goBack() {
    window.location.href = 'scan.html';
}
