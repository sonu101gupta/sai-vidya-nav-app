// AR Navigation with 3D Floor Arrows
// Uses Three.js to render arrow trail on floor surface in camera view

class ARNavigation3D {
    constructor() {
        this.navigationState = null;
        this.currentWaypointIndex = 0;
        this.isNavigating = false;

        // Three.js components
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.arrows = [];

        // Camera and sensors
        this.video = null;
        this.deviceOrientation = { alpha: 0, beta: 0, gamma: 0 };
        this.currentHeading = 0;

        // UI Elements
        this.canvas = null;
        this.compassSvg = null;
        this.destinationName = null;
        this.destinationIcon = null;
        this.distanceDisplay = null;
        this.directionInstruction = null;
        this.waypointInfo = null;
        this.progressFill = null;
        this.loadingOverlay = null;
        this.calibrationTip = null;
        this.arrivalCelebration = null;

        // Navigation state
        this.userPosition = { x: 0, z: 0 }; // 3D world coordinates
        this.targetBearing = 0;
        this.estimatedDistance = 0;
        this.waypointThreshold = 5; // meters

        // Arrow styling
        this.arrowSpacing = 1.5; // meters between arrows
        this.arrowColor = 0x10b981; // Green
        this.maxArrows = 15; // Maximum arrows to render

        this.init();
    }

    init() {
        console.log('🚀 Initializing AR 3D Navigation...');

        // Load navigation state
        this.navigationState = NavigationEngine.getNavigationState();

        if (!this.navigationState) {
            console.error('❌ No navigation state found');
            alert('Navigation data not found. Please scan a location first.');
            window.location.href = 'scan.html';
            return;
        }

        // Get DOM elements
        this.video = document.getElementById('camera-view');
        this.canvas = document.getElementById('ar-canvas');
        this.compassSvg = document.getElementById('compass-svg');
        this.destinationName = document.getElementById('ar-destination-name');
        this.destinationIcon = document.getElementById('ar-destination-icon');
        this.distanceDisplay = document.getElementById('ar-distance-display');
        this.directionInstruction = document.getElementById('ar-direction-instruction');
        this.waypointInfo = document.getElementById('ar-waypoint-info');
        this.progressFill = document.getElementById('ar-progress-fill');
        this.loadingOverlay = document.getElementById('ar-loading');
        this.calibrationTip = document.getElementById('calibration-tip');
        this.arrivalCelebration = document.getElementById('arrival-celebration');

        // Initialize camera and sensors
        this.initCamera();
        this.initThreeJS();
        this.startOrientationTracking();

        // Setup UI
        this.setupUI();

        // Start navigation
        setTimeout(() => {
            this.startNavigation();
        }, 2000);
    }

    async initCamera() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'environment',
                    width: { ideal: 1920 },
                    height: { ideal: 1080 }
                }
            });

            this.video.srcObject = stream;
            console.log('✅ Camera initialized');
        } catch (error) {
            console.error('❌ Camera error:', error);
            alert('Unable to access camera. Please grant permissions.');
        }
    }

    initThreeJS() {
        // Create scene
        this.scene = new THREE.Scene();

        // Create camera with perspective matching device
        this.camera = new THREE.PerspectiveCamera(
            75, // FOV
            window.innerWidth / window.innerHeight,
            0.1, // Near plane
            1000 // Far plane
        );
        this.camera.position.set(0, 1.6, 0); // Eye height ~1.6m

        // Create renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);

        // Add lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight.position.set(0, 10, 5);
        this.scene.add(directionalLight);

        // Handle window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });

        console.log('✅ Three.js initialized');
    }

    startOrientationTracking() {
        if (window.DeviceOrientationEvent) {
            const handleOrientation = (event) => {
                this.deviceOrientation.alpha = event.alpha || 0;
                this.deviceOrientation.beta = event.beta || 0;
                this.deviceOrientation.gamma = event.gamma || 0;

                // Update heading
                if (event.alpha !== null) {
                    this.currentHeading = event.webkitCompassHeading || event.alpha;
                }

                this.updateCameraOrientation();
            };

            // Request permission on iOS 13+
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                DeviceOrientationEvent.requestPermission()
                    .then(permissionState => {
                        if (permissionState === 'granted') {
                            window.addEventListener('deviceorientation', handleOrientation);
                        }
                    })
                    .catch(console.error);
            } else {
                window.addEventListener('deviceorientation', handleOrientation);
            }

            console.log('🧭 Orientation tracking started');
        }
    }

    updateCameraOrientation() {
        if (!this.camera) return;

        // Convert device orientation to camera rotation
        const { alpha, beta, gamma } = this.deviceOrientation;

        // Apply rotations (order matters!)
        this.camera.rotation.set(
            THREE.MathUtils.degToRad(beta - 90),  // Pitch
            THREE.MathUtils.degToRad(alpha),       // Yaw
            THREE.MathUtils.degToRad(-gamma),      // Roll
            'YXZ'
        );
    }

    setupUI() {
        const route = this.navigationState.routeData;

        // Set destination
        this.destinationName.textContent = route.end.name;
        this.destinationIcon.textContent = route.end.icon;

        // Set initial instruction
        if (route.directions.length > 0) {
            this.directionInstruction.textContent = route.directions[0].instruction;
        }

        // Set initial position
        const startLocation = route.pathLocations[0];
        this.userPosition = {
            x: (startLocation.x - 0.5) * 100, // Convert to meters
            z: (startLocation.y - 0.5) * 100
        };

        console.log('📍 Starting at:', startLocation.name);
    }

    createArrowMesh() {
        // Create arrow shape (chevron/triangle)
        const arrowShape = new THREE.Shape();

        // Arrow pointing forward (V-shape)
        arrowShape.moveTo(0, 0.3);      // Top center
        arrowShape.lineTo(-0.4, -0.3);  // Bottom left
        arrowShape.lineTo(-0.2, -0.3);  // Inner left
        arrowShape.lineTo(0, -0.1);     // Center point
        arrowShape.lineTo(0.2, -0.3);   // Inner right
        arrowShape.lineTo(0.4, -0.3);   // Bottom right
        arrowShape.closePath();

        // Extrude settings for 3D depth
        const extrudeSettings = {
            depth: 0.1,
            bevelEnabled: true,
            bevelThickness: 0.05,
            bevelSize: 0.05,
            bevelSegments: 2
        };

        const geometry = new THREE.ExtrudeGeometry(arrowShape, extrudeSettings);

        // Material with emission for glow effect
        const material = new THREE.MeshStandardMaterial({
            color: this.arrowColor,
            emissive: this.arrowColor,
            emissiveIntensity: 0.5,
            metalness: 0.3,
            roughness: 0.4
        });

        const arrow = new THREE.Mesh(geometry, material);

        // Rotate to lay flat on ground
        arrow.rotation.x = -Math.PI / 2;

        return arrow;
    }

    generateArrowTrail() {
        // Clear existing arrows
        this.arrows.forEach(arrow => {
            this.scene.remove(arrow);
            arrow.geometry.dispose();
            arrow.material.dispose();
        });
        this.arrows = [];

        const route = this.navigationState.routeData;
        const nextWaypoint = route.pathLocations[this.currentWaypointIndex + 1];

        if (!nextWaypoint) {
            return; // No more waypoints
        }

        // Calculate direction to next waypoint
        const targetX = (nextWaypoint.x - 0.5) * 100;
        const targetZ = (nextWaypoint.y - 0.5) * 100;

        const dx = targetX - this.userPosition.x;
        const dz = targetZ - this.userPosition.z;
        const distance = Math.sqrt(dx * dx + dz * dz);

        this.estimatedDistance = distance;
        this.targetBearing = Math.atan2(dx, -dz) * (180 / Math.PI);
        if (this.targetBearing < 0) this.targetBearing += 360;

        // Calculate number of arrows
        const numArrows = Math.min(
            Math.floor(distance / this.arrowSpacing),
            this.maxArrows
        );

        // Generate arrows along path
        for (let i = 0; i < numArrows; i++) {
            const t = (i + 1) / (numArrows + 1);

            // Position along path
            const x = this.userPosition.x + dx * t;
            const z = this.userPosition.z + dz * t;

            // Create arrow
            const arrow = this.createArrowMesh();
            arrow.position.set(x, 0, z); // y=0 for ground level

            // Rotate to point toward destination
            const angle = Math.atan2(dx, -dz);
            arrow.rotation.z = angle;

            // Fade arrows based on distance
            const alpha = 1.0 - (i / numArrows) * 0.3;
            arrow.material.opacity = alpha;
            arrow.material.transparent = true;

            // Add to scene
            this.scene.add(arrow);
            this.arrows.push(arrow);
        }

        console.log(`🎯 Generated ${numArrows} arrows to ${nextWaypoint.name}`);
    }

    startNavigation() {
        // Hide loading
        this.loadingOverlay.classList.add('hidden');

        // Show calibration tip briefly
        this.calibrationTip.classList.remove('hidden');
        setTimeout(() => {
            this.calibrationTip.classList.add('hidden');
        }, 4000);

        // Generate initial arrows
        this.generateArrowTrail();

        // Update UI
        this.updateUI();

        // Start navigation
        this.isNavigating = true;

        // Start render loop
        this.animate();

        // Start update loop
        setInterval(() => this.updateNavigation(), 500);

        console.log('🎯 Navigation started!');
    }

    updateNavigation() {
        if (!this.isNavigating) return;

        // Simulate movement toward waypoint (for testing)
        // In production, update position based on AprilTag detection
        const route = this.navigationState.routeData;
        const nextWaypoint = route.pathLocations[this.currentWaypointIndex + 1];

        if (!nextWaypoint) {
            this.showArrival();
            return;
        }

        const targetX = (nextWaypoint.x - 0.5) * 100;
        const targetZ = (nextWaypoint.y - 0.5) * 100;

        const dx = targetX - this.userPosition.x;
        const dz = targetZ - this.userPosition.z;
        const distance = Math.sqrt(dx * dx + dz * dz);

        // Simulate movement (5% closer per update)
        if (distance > 0.1) {
            this.userPosition.x += dx * 0.05;
            this.userPosition.z += dz * 0.05;

            // Update camera position
            this.camera.position.x = this.userPosition.x;
            this.camera.position.z = this.userPosition.z;

            // Regenerate arrows
            this.generateArrowTrail();
        }

        // Update distance
        this.estimatedDistance = distance;

        // Check if waypoint reached
        if (distance < this.waypointThreshold) {
            this.onWaypointReached();
        }

        // Update UI
        this.updateUI();
    }

    updateUI() {
        // Update distance
        this.distanceDisplay.textContent = `${Math.round(this.estimatedDistance)}m`;

        // Update compass
        let relativeBearing = this.targetBearing - this.currentHeading;
        while (relativeBearing > 180) relativeBearing -= 360;
        while (relativeBearing < -180) relativeBearing += 360;
        this.compassSvg.style.transform = `rotate(${relativeBearing}deg)`;

        // Update progress
        const route = this.navigationState.routeData;
        const progress = ((this.currentWaypointIndex + 1) / route.pathLocations.length) * 100;
        this.progressFill.style.width = `${progress}%`;

        // Update waypoint info
        const current = this.currentWaypointIndex + 1;
        const total = route.pathLocations.length - 1;
        if (current <= total) {
            const nextLocation = route.pathLocations[current];
            this.waypointInfo.textContent = `Waypoint ${current}/${total}: ${nextLocation.icon} ${nextLocation.name}`;
        }
    }

    onWaypointReached() {
        console.log('✅ Waypoint reached!');

        const route = this.navigationState.routeData;
        this.currentWaypointIndex++;

        // Check if final destination
        if (this.currentWaypointIndex >= route.pathLocations.length - 1) {
            this.showArrival();
            return;
        }

        // Update instruction
        if (route.directions[this.currentWaypointIndex]) {
            this.directionInstruction.textContent = route.directions[this.currentWaypointIndex].instruction;
        }

        // Regenerate arrow trail
        this.generateArrowTrail();
    }

    showArrival() {
        if (!this.isNavigating) return;

        console.log('🎉 Destination reached!');
        this.isNavigating = false;

        // Clear arrows
        this.arrows.forEach(arrow => {
            this.scene.remove(arrow);
        });

        // Show celebration
        const arrivalLocation = document.getElementById('arrival-location');
        arrivalLocation.textContent = this.navigationState.routeData.end.name;
        this.arrivalCelebration.classList.add('show');
    }

    animate() {
        if (!this.isNavigating) return;

        requestAnimationFrame(() => this.animate());

        // Render scene
        this.renderer.render(this.scene, this.camera);
    }
}

// Global functions
function goHome() {
    if (confirm('Exit navigation?')) {
        NavigationEngine.clearNavigationState();
        window.location.href = 'index.html';
    }
}

function finishNavigation() {
    NavigationEngine.clearNavigationState();
    window.location.href = 'index.html';
}

// Initialize when DOM is ready
let arNav;
window.addEventListener('DOMContentLoaded', () => {
    arNav = new ARNavigation3D();
});

// Cleanup
window.addEventListener('beforeunload', () => {
    if (arNav && arNav.video && arNav.video.srcObject) {
        arNav.video.srcObject.getTracks().forEach(track => track.stop());
    }
});
