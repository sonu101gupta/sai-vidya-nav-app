# Quick Start Guide

## Testing the WebApp (Without Physical AprilTags)

### Step 1: Open the App
1. Navigate to the `NavigationAPP` folder
2. Open `app/index.html` in your web browser

### Step 2: Start Navigation
1. Click the **"Start Navigation"** button
2. Grant camera permissions when prompted

### Step 3: Simulate AprilTag Detection
Since you don't have physical AprilTags printed yet:
1. Open Browser Developer Console (Press F12)
2. Type one of these commands:
   ```javascript
   detectTag(0)  // Simulate Library
   detectTag(1)  // Simulate Main Stairs
   detectTag(2)  // Simulate Computer Lab
   detectTag(3)  // Simulate Seminar Hall
   detectTag(4)  // Simulate CAD Lab
   ```
3. Press Enter

### Step 4: Choose Destination
1. After "detecting" a tag, you'll see the location panel
2. Select a destination from the dropdown
3. Click **"Start Navigation"**

### Step 5: View Route
You'll see:
- Route overview with start and end points
- Visual path on the floor plan
- Turn-by-turn directions

---

## Using With Real AprilTags

### Print AprilTags
1. Go to `assets/apriltags/` folder
2. Print each PNG file (0.png through 4.png)
3. Recommended size: 10cm x 10cm or larger
4. Use white paper and black ink for best detection

### Mount Tags
Place printed tags at these locations:
- **Tag 0** → Library entrance
- **Tag 1** → Central stairs area
- **Tag 2** → Computer Lab entrance
- **Tag 3** → Seminar Hall entrance
- **Tag 4** → CAD Lab entrance

### Integrate Detection Library
1. Choose an AprilTag detection library:
   - [apriltag.js](https://github.com/AprilRobotics/apriltag)
   - [OpenCV.js](https://docs.opencv.org/4.x/d5/d07/tutorial_js_setup.html)
   - [AR.js](https://github.com/AR-js-org/AR.js)

2. Replace placeholder code in `lib/apriltag.js`

3. Update detection logic in `assets/js/scanner.js`

4. Test with printed tags!

---

## Troubleshooting

### Camera Not Working
- Grant camera permissions in browser settings
- Use HTTPS (required for camera access in production)
- Try a different browser

### AprilTag Not Detected
- Ensure good lighting
- Hold camera steady
- Keep tag centered in frame
- Distance: 20cm - 1m from tag
- Make sure entire tag is visible

### Page Navigation Issues
- Clear browser cache
- Check browser console for errors (F12)
- Ensure JavaScript is enabled

---

## File Structure

```
app/
├── index.html       ← Start here
├── scan.html        ← Camera scanner
└── navigate.html    ← Route display

assets/
├── css/main.css     ← All styling
├── js/              ← JavaScript logic
└── apriltags/       ← Print these!
```

---

## Quick Commands (Browser Console)

```javascript
// Simulate detecting different tags
detectTag(0)  // Library
detectTag(1)  // Stairs
detectTag(2)  // Computer Lab
detectTag(3)  // Seminar Hall
detectTag(4)  // CAD Lab

// Clear navigation state
sessionStorage.clear()

// View current navigation state
console.log(JSON.parse(sessionStorage.getItem('navigationState')))
```

---

## Next Steps

1. ✅ Test the webapp with simulated tag detection
2. 📷 Print AprilTag markers
3. 🏫 Mount tags in physical locations
4. 🔧 Integrate real AprilTag detection library
5. 📱 Deploy to web server with HTTPS
6. 🎯 Test with real tags in the building!

---

## Questions?

See [README-APRILTAG.md](README-APRILTAG.md) for complete documentation.
