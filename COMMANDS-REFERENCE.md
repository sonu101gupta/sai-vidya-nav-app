# 📋 Commands Reference

Quick reference for all important commands and URLs.

---

## 🌐 Current URLs

**Mobile Access (Main):**
```
https://edgier-jess-ungleaned.ngrok-free.dev/app/
```

**Direct Pages:**
- Home: https://edgier-jess-ungleaned.ngrok-free.dev/app/index.html
- Demo: https://edgier-jess-ungleaned.ngrok-free.dev/app/demo.html
- Scanner: https://edgier-jess-ungleaned.ngrok-free.dev/app/scan.html
- Navigate: https://edgier-jess-ungleaned.ngrok-free.dev/app/navigate.html

**QR Code:**
```
https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=https%3A//edgier-jess-ungleaned.ngrok-free.dev/app/
```

**Local Access:**
```
http://localhost:8080/app/
```

**Monitoring:**
- Ngrok Dashboard: http://localhost:4040
- Server Log: tail -f server.log

---

## 🚀 Start/Stop Commands

### Start Everything (Automated):
```bash
cd /Users/sonugupta/Desktop/NavigationAPP
./start-mobile-test.sh
```

### Stop Everything:
```bash
./stop-mobile-test.sh
```

### Manual Start:
```bash
# Start HTTP server
python3 -m http.server 8080 &

# Start ngrok
ngrok http 8080
```

### Manual Stop:
```bash
# Stop HTTP server
pkill -f "python3 -m http.server 8080"

# Stop ngrok
pkill -f ngrok
```

---

## 🔍 Monitoring Commands

### View Server Logs:
```bash
tail -f server.log
```

### View Ngrok Logs:
```bash
tail -f ngrok.log
```

### Check Running Processes:
```bash
ps aux | grep "http.server"
ps aux | grep "ngrok"
```

### Check Port Usage:
```bash
lsof -i :8080
lsof -i :4040
```

### Get Current Public URL:
```bash
curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; print(json.load(sys.stdin)['tunnels'][0]['public_url'])"
```

---

## 📱 Mobile Testing Commands

### Simulate Tag Detection (Browser Console):
```javascript
// On scanner page, press F12 and type:
detectTag(0)  // Library
detectTag(1)  // Main Stairs
detectTag(2)  // Computer Lab
detectTag(3)  // Seminar Hall
detectTag(4)  // CAD Lab
```

### Clear Navigation State:
```javascript
sessionStorage.clear()
location.reload()
```

### View Current State:
```javascript
console.log(JSON.parse(sessionStorage.getItem('navigationState')))
```

---

## 🛠️ Development Commands

### Test Local Server:
```bash
curl http://localhost:8080/app/
```

### Open in Browser:
```bash
# Mac
open http://localhost:8080/app/

# Linux
xdg-open http://localhost:8080/app/

# Windows
start http://localhost:8080/app/
```

### Check File Structure:
```bash
tree app assets lib
```

### Find All HTML Files:
```bash
find . -name "*.html"
```

### Find All JavaScript Files:
```bash
find . -name "*.js"
```

---

## 🎨 File Locations

### Main Application:
```
app/
├── index.html      # Home page
├── scan.html       # Scanner
├── navigate.html   # Navigation
└── demo.html       # Demo mode
```

### JavaScript:
```
assets/js/
├── app.js                # Home logic
├── scanner.js            # Scanner logic
├── navigate.js           # Navigation logic
└── navigation-engine.js  # Core engine
```

### Styling:
```
assets/css/
└── main.css        # All styles
```

### Assets:
```
assets/
├── images/
│   └── floor-plan.png
└── apriltags/
    ├── 0.png       # Library
    ├── 1.png       # Main Stairs
    ├── 2.png       # Computer Lab
    ├── 3.png       # Seminar Hall
    └── 4.png       # CAD Lab
```

---

## 📊 Useful Shortcuts

### Quick Test Workflow:
```bash
# 1. Start server
./start-mobile-test.sh

# 2. Open on mobile (scan QR or type URL)
# URL: https://edgier-jess-ungleaned.ngrok-free.dev/app/

# 3. Test demo mode

# 4. When done
./stop-mobile-test.sh
```

### Quick Edit & Reload:
```bash
# Edit files
code assets/js/scanner.js

# No restart needed - just refresh browser!
# (Static files served directly)
```

### Quick Debug:
```bash
# Check if server is running
curl -I http://localhost:8080

# Check if ngrok is running
curl -I http://localhost:4040

# View last 20 log lines
tail -20 server.log
```

---

## 🔧 Troubleshooting Commands

### Port Already in Use:
```bash
# Find process using port 8080
lsof -ti:8080

# Kill it
kill $(lsof -ti:8080)
```

### Restart Everything:
```bash
./stop-mobile-test.sh
sleep 2
./start-mobile-test.sh
```

### Clear All Logs:
```bash
rm -f server.log ngrok.log
```

### Reset State Files:
```bash
rm -f .server.pid .ngrok.pid .public_url.txt
```

---

## 📚 Documentation Files

- `README-APRILTAG.md` - Complete documentation
- `QUICK-START.md` - Quick start guide
- `PROJECT-OVERVIEW.md` - Project structure
- `MOBILE-TESTING-SUMMARY.md` - Mobile testing guide
- `MOBILE-ACCESS.md` - Access instructions
- `COMMANDS-REFERENCE.md` - This file

---

## 💡 Pro Tips

1. **Bookmark these URLs:**
   - http://localhost:4040 (ngrok dashboard)
   - Your mobile URL

2. **Keep terminals open:**
   - One for server logs
   - One for commands

3. **Save the public URL:**
   - Changes each ngrok restart
   - Check `.public_url.txt`

4. **Test incrementally:**
   - Test locally first
   - Then test on mobile

---

## 🎯 Quick Access

**Most Used:**
- Start: `./start-mobile-test.sh`
- Stop: `./stop-mobile-test.sh`
- Logs: `tail -f server.log`
- Dashboard: http://localhost:4040

**Your Mobile URL:**
```
https://edgier-jess-ungleaned.ngrok-free.dev/app/
```

---

**All systems ready! Use these commands as needed. 🚀**
