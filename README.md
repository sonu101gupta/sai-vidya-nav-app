# Indoor Navigation WebApp

Point-to-point navigation system for SAI VIDYA Institution of Technology - Second Floor

## Features

- **5 Strategic Locations**:
  - Library (Top center)
  - Main Stairs (Central hub)
  - Computer Lab (ISE Dept)
  - Seminar Hall (Bottom right)
  - CAD Lab (Bottom left)

- **BFS Pathfinding Algorithm** - Calculates shortest route
- **Visual Route Display** - Path drawn on floor plan
- **Turn-by-Turn Directions** - Step-by-step navigation
- **Responsive Design** - Works on desktop and mobile

## How to Use

1. Open `index.html` in a web browser
2. Select your **Starting Point** from dropdown
3. Select your **Destination** from dropdown
4. Click **Find Route** button
5. View the route on the floor plan and follow turn-by-turn directions
6. Click **Clear Route** to start over

## Files

- `index.html` - Main webapp interface
- `navigation.js` - BFS pathfinding logic and location data
- `styles.css` - Visual styling
- `floor-plan.png` - Second floor plan image
- `fll2 (1).pdf` - Original floor plan PDF

## Technology

- Pure HTML/CSS/JavaScript (no frameworks)
- Canvas API for route visualization
- BFS algorithm for shortest path calculation
- Client-side only (no server required)
