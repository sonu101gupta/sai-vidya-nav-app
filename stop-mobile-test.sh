#!/bin/bash

# Stop AR Navigation Mobile Test Server

echo "🛑 Stopping Mobile Test Server..."
echo ""

cd "$(dirname "$0")"

# Stop by PID files if they exist
if [ -f .server.pid ]; then
    SERVER_PID=$(cat .server.pid)
    if ps -p $SERVER_PID > /dev/null 2>&1; then
        echo "Stopping HTTP server (PID: $SERVER_PID)..."
        kill $SERVER_PID 2>/dev/null
    fi
    rm .server.pid
fi

if [ -f .ngrok.pid ]; then
    NGROK_PID=$(cat .ngrok.pid)
    if ps -p $NGROK_PID > /dev/null 2>&1; then
        echo "Stopping ngrok tunnel (PID: $NGROK_PID)..."
        kill $NGROK_PID 2>/dev/null
    fi
    rm .ngrok.pid
fi

# Fallback: kill by process name
pkill -f "python3 -m http.server 8080" 2>/dev/null
pkill -f "ngrok http 8080" 2>/dev/null

# Clean up
rm -f .public_url.txt

echo ""
echo "✅ Server stopped successfully"
echo ""
