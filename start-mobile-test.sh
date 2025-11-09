#!/bin/bash

# AR Navigation Mobile Testing Script
# Starts local server and ngrok tunnel

echo "🚀 Starting AR Navigation Mobile Test Server..."
echo ""

# Change to script directory
cd "$(dirname "$0")"

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo "❌ Error: ngrok is not installed"
    echo "Install from: https://ngrok.com/download"
    exit 1
fi

# Check if port 8080 is already in use
if lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 8080 is already in use"
    echo "Stopping existing server..."
    pkill -f "python3 -m http.server 8080"
    sleep 2
fi

# Start Python HTTP server
echo "📡 Starting local HTTP server on port 8080..."
python3 -m http.server 8080 > server.log 2>&1 &
SERVER_PID=$!
echo "   Server PID: $SERVER_PID"
sleep 2

# Check if server started successfully
if ! lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null ; then
    echo "❌ Failed to start HTTP server"
    exit 1
fi

echo "✅ HTTP server running on http://localhost:8080"
echo ""

# Start ngrok tunnel
echo "🌐 Starting ngrok tunnel..."
ngrok http 8080 > /dev/null &
NGROK_PID=$!
echo "   Ngrok PID: $NGROK_PID"
sleep 4

# Get public URL
PUBLIC_URL=$(curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; print(json.load(sys.stdin)['tunnels'][0]['public_url'])" 2>/dev/null)

if [ -z "$PUBLIC_URL" ]; then
    echo "❌ Failed to get ngrok URL"
    echo "Check ngrok dashboard at: http://localhost:4040"
    exit 1
fi

# Display information
echo ""
echo "════════════════════════════════════════════════════════════"
echo "✅ MOBILE TEST SERVER ACTIVE!"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "📱 OPEN ON YOUR MOBILE PHONE:"
echo ""
echo "   $PUBLIC_URL/app/"
echo ""
echo "════════════════════════════════════════════════════════════"
echo "🎯 QUICK LINKS:"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "🏠 Home Page:"
echo "   $PUBLIC_URL/app/index.html"
echo ""
echo "🎮 Demo Mode (Recommended):"
echo "   $PUBLIC_URL/app/demo.html"
echo ""
echo "📷 Scanner:"
echo "   $PUBLIC_URL/app/scan.html"
echo ""
echo "════════════════════════════════════════════════════════════"
echo "📊 MONITORING:"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "Ngrok Dashboard: http://localhost:4040"
echo "Server Logs:     tail -f server.log"
echo ""
echo "════════════════════════════════════════════════════════════"
echo "⚠️  TO STOP THE SERVER:"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "   ./stop-mobile-test.sh"
echo ""
echo "   OR manually:"
echo "   kill $SERVER_PID $NGROK_PID"
echo ""
echo "════════════════════════════════════════════════════════════"
echo ""
echo "💡 TIP: Use Demo Mode for easiest testing without physical tags!"
echo ""
echo "Press Ctrl+C to stop (or use stop script)"
echo ""

# Save PIDs for stop script
echo "$SERVER_PID" > .server.pid
echo "$NGROK_PID" > .ngrok.pid
echo "$PUBLIC_URL" > .public_url.txt

# Keep script running
wait
