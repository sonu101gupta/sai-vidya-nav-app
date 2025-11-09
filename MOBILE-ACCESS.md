# 📱 Mobile Access via ngrok

## 🌐 Your Public URLs

**Main App:**
```
https://edgier-jess-ungleaned.ngrok-free.dev/app/
```

**Direct Pages:**
- Home: https://edgier-jess-ungleaned.ngrok-free.dev/app/index.html
- Demo: https://edgier-jess-ungleaned.ngrok-free.dev/app/demo.html
- Scanner: https://edgier-jess-ungleaned.ngrok-free.dev/app/scan.html

---

## 📋 Quick Start on Mobile

### Option 1: Demo Mode (Easiest)
1. Open the main URL on your phone browser
2. Click **"Try Demo / Testing Mode"**
3. Click any location button to simulate tag detection
4. Select destination and see the route!

### Option 2: Camera Scanning
1. Open the main URL on your phone
2. Click **"Start Navigation"**
3. Grant camera permission when prompted
4. Point camera at AprilTag (or use console commands)

---

## 🎮 Simulate Tag Detection on Mobile

Since you may not have physical AprilTags yet, use the **Demo Mode**:

1. Click "Try Demo / Testing Mode" button
2. You'll see 5 buttons for each location:
   - 📚 Tag 0: Library
   - 🚶 Tag 1: Main Stairs
   - 💻 Tag 2: Computer Lab
   - 🎤 Tag 3: Seminar Hall
   - 🔧 Tag 4: CAD Lab
3. Click any button to simulate scanning that tag
4. Select your destination
5. View the route with turn-by-turn directions!

---

## 🔧 Technical Details

**Local Server:** Python HTTP server on port 8080
**Ngrok Tunnel:** HTTPS tunnel to localhost:8080
**Why HTTPS:** Required for camera access on mobile browsers

---

## ⚠️ Important Notes

1. **Ngrok Free Tier:** The URL will change each time you restart ngrok
2. **Session Duration:** Tunnel stays active as long as ngrok is running
3. **Camera Access:** First time may require permission grant
4. **Network:** Both computer and phone can be on different networks

---

## 🛑 Stopping the Server

To stop the server and ngrok:

```bash
# Find and kill processes
pkill -f "python3 -m http.server"
pkill -f ngrok
```

Or use the commands provided at the end of the setup.

---

## 🔄 Restarting

If you need to restart:

```bash
# In NavigationAPP directory
python3 -m http.server 8080 &
ngrok http 8080
```

Then get the new URL from ngrok dashboard: http://localhost:4040

---

## 📊 Monitor Traffic

View ngrok traffic dashboard at:
```
http://localhost:4040
```

This shows all requests, useful for debugging!

---

## 🎯 Testing Checklist

- [ ] Open URL on mobile browser
- [ ] Home page loads with gradient design
- [ ] Click "Try Demo / Testing Mode"
- [ ] Click a location button (e.g., Tag 1: Main Stairs)
- [ ] Scanner page shows location detected
- [ ] Select a destination from dropdown
- [ ] Click "Start Navigation"
- [ ] Navigation page shows route on floor plan
- [ ] Turn-by-turn directions are visible
- [ ] Can click "Scan Again" to test another route

---

## 💡 Tips

1. **Test Demo Mode First:** Easiest way to see the full workflow
2. **Save URL:** Bookmark on your phone for quick access
3. **Share URL:** Anyone can access while ngrok is running
4. **Test Camera:** Try "Start Navigation" to test camera access
5. **Landscape Mode:** Better viewing experience for floor plan

---

## 🐛 Troubleshooting

**Page Won't Load:**
- Check if ngrok is still running
- Verify URL hasn't changed
- Try refreshing the page

**Camera Not Working:**
- Grant camera permissions in browser settings
- Ensure HTTPS URL is being used (ngrok provides this)
- Try a different browser (Chrome/Safari)

**Slow Loading:**
- Normal for ngrok free tier
- Wait a few seconds for initial load

---

**Current Session Active! Access the app on your phone now! 📱**
