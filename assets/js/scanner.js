// Scanner Page JavaScript
// Handles camera access, AprilTag detection, and location identification

let videoStream = null;
let detectionInterval = null;
let currentDetectedTag = null;

// Initialize scanner when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Check for simulated tag from demo page
    const simulatedTag = sessionStorage.getItem('simulatedTag');
    if (simulatedTag !== null) {
        sessionStorage.removeItem('simulatedTag');
        // Simulate camera initialization but auto-detect
        setTimeout(() => {
            onTagDetected(parseInt(simulatedTag));
        }, 500);
    } else {
        initScanner();
    }
    populateDestinationDropdown();
});

/**
 * Initialize camera and start scanning
 */
async function initScanner() {
    try {
        const video = document.getElementById('cameraVideo');
        const canvas = document.getElementById('detectionCanvas');

        // Request camera access
        videoStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'environment', // Use back camera on mobile
                width: { ideal: 1280 },
                height: { ideal: 720 }
            }
        });

        video.srcObject = videoStream;

        // Wait for video to be ready
        video.onloadedmetadata = () => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            startDetection();
        };

    } catch (error) {
        console.error('Camera access error:', error);
        showError('Unable to access camera. Please grant camera permissions and try again.');
    }
}

/**
 * Start AprilTag detection loop
 * Note: This is a simulation. In production, integrate actual AprilTag.js library
 */
function startDetection() {
    // Simulate AprilTag detection
    // In production, replace this with actual AprilTag detection library
    // such as: https://github.com/AprilRobotics/apriltag

    detectionInterval = setInterval(() => {
        simulateTagDetection();
    }, 500);
}

/**
 * Simulate AprilTag detection (for demo purposes)
 * In production, replace with actual AprilTag detection logic
 */
function simulateTagDetection() {
    // This is a placeholder for actual AprilTag detection
    // The actual implementation would use the AprilTag.js library to:
    // 1. Capture video frame
    // 2. Process frame for AprilTag markers
    // 3. Extract tag ID if detected
    // 4. Call onTagDetected(tagId) when tag is found

    // Example: Uncomment to simulate detection after 3 seconds
    // if (!currentDetectedTag) {
    //     setTimeout(() => {
    //         onTagDetected(1); // Simulate detecting tag ID 1 (Main Stairs)
    //     }, 3000);
    // }
}

/**
 * Handle successful tag detection
 */
function onTagDetected(tagId) {
    if (currentDetectedTag === tagId) {
        return; // Already detected this tag
    }

    // Stop detection loop
    if (detectionInterval) {
        clearInterval(detectionInterval);
    }

    currentDetectedTag = tagId;

    // Get location information
    const location = NavigationEngine.getLocationByTagId(tagId);

    if (!location) {
        showError(`Unknown AprilTag ID: ${tagId}`);
        return;
    }

    // Hide manual detection buttons
    const manualButtons = document.getElementById('manualDetection');
    if (manualButtons) {
        manualButtons.style.display = 'none';
    }

    // Update UI
    updateDetectionStatus('detected', `AprilTag #${tagId} Detected!`);
    showLocationPanel(location);
}

/**
 * Update detection status indicator
 */
function updateDetectionStatus(status, message) {
    const statusElement = document.getElementById('detectionStatus');
    const indicator = statusElement.querySelector('.status-indicator');

    indicator.className = `status-indicator ${status}`;
    indicator.innerHTML = status === 'scanning'
        ? '<div class="spinner"></div><span>' + message + '</span>'
        : '<span>' + message + '</span>';
}

/**
 * Show location information panel
 */
function showLocationPanel(location) {
    const panel = document.getElementById('locationPanel');
    const detectedLocationEl = document.getElementById('detectedLocation');
    const descriptionEl = document.getElementById('locationDescription');
    const tagBadgeEl = document.getElementById('tagBadge');

    detectedLocationEl.textContent = location.name;
    descriptionEl.textContent = location.description;
    tagBadgeEl.textContent = `Tag #${location.tagId}`;

    panel.style.display = 'block';
    panel.style.animation = 'scaleIn 0.5s ease-out';

    // Update destination options (exclude current location)
    populateDestinationDropdown(location.id);
}

/**
 * Populate destination dropdown
 */
function populateDestinationDropdown(excludeLocationId = null) {
    const select = document.getElementById('destinationSelect');
    const navigateBtn = document.getElementById('navigateBtn');

    // Clear existing options except first one
    select.innerHTML = '<option value="">-- Choose a destination --</option>';

    // Get available destinations
    const destinations = excludeLocationId
        ? NavigationEngine.getDestinationOptions(excludeLocationId)
        : NavigationEngine.getAllLocations();

    // Add options
    destinations.forEach(location => {
        const option = document.createElement('option');
        option.value = location.id;
        option.textContent = `${location.icon} ${location.name}`;
        select.appendChild(option);
    });

    // Enable navigate button when destination is selected
    select.addEventListener('change', function() {
        navigateBtn.disabled = !this.value;
    });
}

/**
 * Navigate to destination
 */
function navigateToDestination() {
    const destinationId = document.getElementById('destinationSelect').value;

    if (!destinationId || !currentDetectedTag) {
        return;
    }

    // Calculate route
    const routeData = NavigationEngine.calculateRoute(currentDetectedTag, destinationId);

    if (!routeData) {
        showError('Unable to find route to destination.');
        return;
    }

    // Save navigation state
    NavigationEngine.saveNavigationState(currentDetectedTag, destinationId, routeData);

    // Navigate to AR navigation page
    window.location.href = 'ar-navigate.html';
}

/**
 * Reset scanner
 */
function resetScanner() {
    currentDetectedTag = null;
    document.getElementById('locationPanel').style.display = 'none';

    // Show manual detection buttons again
    const manualButtons = document.getElementById('manualDetection');
    if (manualButtons) {
        manualButtons.style.display = 'block';
    }

    updateDetectionStatus('scanning', 'Searching for AprilTag...');
    startDetection();
}

/**
 * Go back to home
 */
function goBack() {
    // Stop camera stream
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
    }

    // Clear detection interval
    if (detectionInterval) {
        clearInterval(detectionInterval);
    }

    window.location.href = 'index.html';
}

/**
 * Show error message
 */
function showError(message) {
    alert(message); // In production, use a better error UI
}

// Manual tag detection for testing
// You can call this function from browser console to simulate tag detection
// Example: detectTag(1) to simulate detecting tag #1
window.detectTag = function(tagId) {
    onTagDetected(tagId);
};

// Make onTagDetected globally accessible for manual detection buttons
window.onTagDetected = onTagDetected;

// Cleanup on page unload
window.addEventListener('beforeunload', function() {
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
    }
    if (detectionInterval) {
        clearInterval(detectionInterval);
    }
});
