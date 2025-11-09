# AprilTag-Based AR Navigation WebApp

Professional indoor navigation system using AprilTag markers for real-time location detection at SAI VIDYA Institution of Technology - Second Floor.

## Features

- **AprilTag-Based Location Detection** - Scan physical AprilTag markers to identify current location
- **5 Strategic Locations** mapped with AprilTags (IDs 0-4)
- **Real-Time Camera Scanning** - Live camera feed for tag detection
- **Automatic Route Calculation** - BFS pathfinding algorithm
- **Turn-by-Turn Directions** - Step-by-step navigation instructions
- **Visual Route Display** - Path overlaid on actual floor plan
- **Modern Responsive UI** - Professional design, works on mobile and desktop
- **Multi-Page Structure** - Organized app with dedicated pages for each function

## Project Structure

```
NavigationAPP/
├── app/
│   ├── index.html          # Home/landing page
│   ├── scan.html           # Camera scanner page
│   └── navigate.html       # Navigation display page
├── assets/
│   ├── css/
│   │   └── main.css        # Complete styling for all pages
│   ├── js/
│   │   ├── app.js          # Home page logic
│   │   ├── scanner.js      # Camera & AprilTag detection
│   │   ├── navigate.js     # Navigation display logic
│   │   └── navigation-engine.js  # Core pathfinding engine
│   ├── images/
│   │   └── floor-plan.png  # Second floor plan image
│   └── apriltags/
│       ├── 0.png           # AprilTag ID 0 (Library)
│       ├── 1.png           # AprilTag ID 1 (Main Stairs)
│       ├── 2.png           # AprilTag ID 2 (Computer Lab)
│       ├── 3.png           # AprilTag ID 3 (Seminar Hall)
│       └── 4.png           # AprilTag ID 4 (CAD Lab)
└── lib/
    └── apriltag.js         # AprilTag detection library (placeholder)
```

## AprilTag to Location Mapping

| Tag ID | Location | Description |
|--------|----------|-------------|
| 0 | Library | Main Library (27.17 x 7.16m) - Top center |
| 1 | Main Stairs | Central staircase - Main hub |
| 2 | Computer Lab (ISE) | Information Science & Engineering |
| 3 | Seminar Hall | Large event space (7.00 x 14.36m) |
| 4 | CAD Lab | Civil & Mechanical Lab |

## How to Use

### 1. Setup Physical AprilTags

1. Print the AprilTag images from `assets/apriltags/` folder
2. Recommended print size: 10cm x 10cm or larger
3. Mount tags at eye level at each location:
   - Tag 0 → Library entrance
   - Tag 1 → Central staircase area
   - Tag 2 → Computer Lab entrance
   - Tag 3 → Seminar Hall entrance
   - Tag 4 → CAD Lab entrance

### 2. Running the WebApp

1. Open `app/index.html` in a web browser
2. Click "Start Navigation" button
3. Grant camera permissions when prompted
4. Point camera at any AprilTag marker
5. Wait for automatic detection (location will be identified)
6. Select your destination from the dropdown
7. Click "Start Navigation" to see the route
8. Follow turn-by-turn directions

### 3. Testing Without Physical Tags

For development/testing without printed AprilTags:

1. Open scanner page (`app/scan.html`)
2. Open browser developer console (F12)
3. Type: `detectTag(1)` (replace 1 with any tag ID 0-4)
4. Press Enter
5. The system will simulate detecting that tag

## Technical Details

### Navigation Engine

**Core Algorithm:** Breadth-First Search (BFS)
- Guarantees shortest path between any two locations
- Handles 5 locations with corridor-based connectivity
- Calculates optimal routes in real-time

**Connectivity Graph:**
```
Library (0) ←→ Stairs (1) ←→ Computer Lab (2)
                    ↕              ↕
               Seminar (3)    CAD Lab (4)
                              Computer Lab (2) ←→ CAD Lab (4)
```

### AprilTag Integration

**Current Status:** Placeholder implementation
- Camera access: ✅ Implemented
- Video capture: ✅ Implemented
- Tag detection: ⚠️ Requires library integration
- Location mapping: ✅ Implemented

**To Integrate Real AprilTag Detection:**

1. Install an AprilTag detection library:
   - [apriltag.js](https://github.com/AprilRobotics/apriltag)
   - [OpenCV.js](https://docs.opencv.org/4.x/d5/d07/tutorial_js_setup.html)
   - [AR.js](https://github.com/AR-js-org/AR.js)

2. Replace placeholder in `lib/apriltag.js`

3. Update `assets/js/scanner.js` → `startDetection()` function:
```javascript
function startDetection() {
    const video = document.getElementById('cameraVideo');
    const canvas = document.getElementById('detectionCanvas');
    const ctx = canvas.getContext('2d');

    detectionInterval = setInterval(() => {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

        // Use actual library here
        const detections = apriltagDetector.detect(imageData);

        if (detections.length > 0) {
            onTagDetected(detections[0].id);
        }
    }, 100);
}
```

## Browser Compatibility

- **Chrome/Edge:** ✅ Full support
- **Firefox:** ✅ Full support
- **Safari:** ✅ Full support (iOS 11+)
- **Mobile Browsers:** ✅ Optimized for mobile

**Requirements:**
- Camera access permission
- JavaScript enabled
- Modern browser (ES6+ support)

## UI/UX Features

- **Modern Design:** Gradient backgrounds, smooth animations
- **Responsive Layout:** Adapts to any screen size
- **Touch-Friendly:** Large buttons, easy navigation
- **Visual Feedback:** Loading states, success animations
- **Clear Instructions:** Step-by-step guidance
- **Accessible:** High contrast, readable fonts

## Development Notes

### Session Storage

The app uses `sessionStorage` to maintain navigation state across pages:
```javascript
{
    startTagId: 1,
    endLocationId: 'seminar',
    routeData: { /* complete route information */ },
    timestamp: 1234567890
}
```

### Adding New Locations

To add a new location:

1. Create and mount a new AprilTag (next sequential ID)
2. Update `navigation-engine.js` → `locations` object
3. Update connectivity `graph` object
4. Add direction instructions for new connections
5. Update floor plan coordinates

### Customization

**Colors:** Edit CSS variables in `assets/css/main.css` (lines 1-16)
**Locations:** Edit `assets/js/navigation-engine.js`
**Floor Plan:** Replace `assets/images/floor-plan.png`
**AprilTags:** Replace images in `assets/apriltags/`

## Deployment

### Local Server

```bash
# Using Python 3
cd NavigationAPP
python3 -m http.server 8000

# Navigate to: http://localhost:8000/app/
```

### Web Server

Upload entire `NavigationAPP/` folder to web server. Ensure:
- HTTPS enabled (required for camera access)
- Proper MIME types configured
- Directory structure maintained

## Future Enhancements

- [ ] Integrate real AprilTag detection library
- [ ] Add multiple floors support
- [ ] Implement AR overlay with 3D directions
- [ ] Add offline PWA support
- [ ] Multi-language support
- [ ] Accessibility improvements (screen reader support)
- [ ] Analytics tracking
- [ ] QR code fallback option

## License

This project is created for SAI VIDYA Institution of Technology.

## Support

For issues or questions, refer to the inline code comments or console logs for debugging information.
