// Navigation Engine - Core pathfinding and location management
// Based on AprilTag IDs mapped to physical locations

const NavigationEngine = {
    // AprilTag ID to Location Mapping
    locations: {
        0: {
            id: 'library',
            tagId: 0,
            name: 'Library',
            x: 0.45,
            y: 0.12,
            description: 'Main Library (27.17 x 7.16m) - Top center of building',
            icon: '📚'
        },
        1: {
            id: 'stairs',
            tagId: 1,
            name: 'Main Stairs (Center)',
            x: 0.52,
            y: 0.35,
            description: 'Central staircase with UP/DN - Main circulation hub',
            icon: '🚶'
        },
        2: {
            id: 'computer-lab',
            tagId: 2,
            name: 'Computer Lab (ISE)',
            x: 0.20,
            y: 0.38,
            description: 'Dept of Information Science & Engineering Computer Lab (14.20 x 7.00m)',
            icon: '💻'
        },
        3: {
            id: 'seminar',
            tagId: 3,
            name: 'Seminar Hall',
            x: 0.72,
            y: 0.82,
            description: 'Seminar Hall (7.00 x 14.36m) - Bottom right section',
            icon: '🎤'
        },
        4: {
            id: 'cad-lab',
            tagId: 4,
            name: 'CAD Lab',
            x: 0.28,
            y: 0.88,
            description: 'CAD Lab - Civil & Mechanical (7.00 x 8.17m) - Bottom left',
            icon: '🔧'
        }
    },

    // Connectivity Graph - Corridor connections
    graph: {
        'library': ['stairs'],
        'stairs': ['library', 'computer-lab', 'seminar', 'cad-lab'],
        'computer-lab': ['stairs', 'cad-lab'],
        'seminar': ['stairs'],
        'cad-lab': ['stairs', 'computer-lab']
    },

    // Turn-by-turn direction templates
    directions: {
        'library-stairs': 'Exit library and walk down through the main corridor to the central staircase',
        'stairs-library': 'Walk up the main corridor towards the Library at the top',
        'stairs-computer-lab': 'Walk left through the corridor to the Computer Lab (ISE Dept)',
        'computer-lab-stairs': 'Exit the lab and walk right through the corridor to the central stairs',
        'stairs-seminar': 'Walk down and then right along the corridor to the Seminar Hall',
        'seminar-stairs': 'Exit the Seminar Hall and walk left, then up the corridor to the central stairs',
        'stairs-cad-lab': 'Walk down and left to reach the CAD Lab wing',
        'cad-lab-stairs': 'Exit CAD Lab and walk right, then up to the central staircase',
        'computer-lab-cad-lab': 'Walk down through the left corridor to the CAD Lab area',
        'cad-lab-computer-lab': 'Walk up through the corridor to reach the Computer Lab'
    },

    /**
     * Get location by AprilTag ID
     */
    getLocationByTagId(tagId) {
        return this.locations[tagId] || null;
    },

    /**
     * Get location by location ID
     */
    getLocationById(locationId) {
        return Object.values(this.locations).find(loc => loc.id === locationId) || null;
    },

    /**
     * Get all available locations
     */
    getAllLocations() {
        return Object.values(this.locations);
    },

    /**
     * Get locations excluding the specified one
     */
    getDestinationOptions(excludeLocationId) {
        return Object.values(this.locations).filter(loc => loc.id !== excludeLocationId);
    },

    /**
     * BFS Pathfinding Algorithm
     * Finds shortest path between two locations
     */
    findPath(startId, endId) {
        if (startId === endId) {
            return { path: [startId], distance: 0 };
        }

        const queue = [[startId]];
        const visited = new Set([startId]);

        while (queue.length > 0) {
            const path = queue.shift();
            const node = path[path.length - 1];

            const neighbors = this.graph[node] || [];

            for (const neighbor of neighbors) {
                if (neighbor === endId) {
                    const finalPath = [...path, neighbor];
                    return {
                        path: finalPath,
                        distance: finalPath.length - 1
                    };
                }

                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push([...path, neighbor]);
                }
            }
        }

        return null; // No path found
    },

    /**
     * Generate turn-by-turn directions from path
     */
    generateDirections(path) {
        const directionsList = [];

        for (let i = 0; i < path.length - 1; i++) {
            const from = path[i];
            const to = path[i + 1];
            const key = `${from}-${to}`;
            const instruction = this.directions[key] || `Walk to ${this.getLocationById(to).name}`;

            directionsList.push({
                step: i + 1,
                from: this.getLocationById(from).name,
                to: this.getLocationById(to).name,
                instruction: instruction,
                fromIcon: this.getLocationById(from).icon,
                toIcon: this.getLocationById(to).icon
            });
        }

        return directionsList;
    },

    /**
     * Calculate and return complete route information
     */
    calculateRoute(startTagId, endLocationId) {
        const startLocation = this.getLocationByTagId(startTagId);
        const endLocation = this.getLocationById(endLocationId);

        if (!startLocation || !endLocation) {
            return null;
        }

        const pathResult = this.findPath(startLocation.id, endLocation.id);

        if (!pathResult) {
            return null;
        }

        const directions = this.generateDirections(pathResult.path);

        return {
            start: startLocation,
            end: endLocation,
            path: pathResult.path,
            distance: pathResult.distance,
            directions: directions,
            pathLocations: pathResult.path.map(id => this.getLocationById(id))
        };
    },

    /**
     * Store current navigation state in sessionStorage
     */
    saveNavigationState(startTagId, endLocationId, routeData) {
        const state = {
            startTagId,
            endLocationId,
            routeData,
            timestamp: Date.now()
        };
        sessionStorage.setItem('navigationState', JSON.stringify(state));
    },

    /**
     * Retrieve navigation state from sessionStorage
     */
    getNavigationState() {
        const state = sessionStorage.getItem('navigationState');
        return state ? JSON.parse(state) : null;
    },

    /**
     * Clear navigation state
     */
    clearNavigationState() {
        sessionStorage.removeItem('navigationState');
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NavigationEngine;
}
