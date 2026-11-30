// Clustering spaziale degli agenti (prima ipotesi: DBSCAN).


import { Vector2D } from "../simulation/Vector2D.js";

export class GroupAnalyzer {

    constructor(radius = 55, minPoints = 4) {

        this.radius = radius;
        this.minPoints = minPoints;
    }

    // Ricerca dei vicini di un agente
    regionQuery(boids, target, width, height) {

        const neighbors = [];

        for (const other of boids) {

            const displacement = Vector2D.toroidalDisplacement(
                target.position,
                other.position,
                width,
                height
            );

            if (displacement.magnitude() <= this.radius) {
                neighbors.push(other);
            }
        }

        return neighbors;
    }

    // Individuazione dei gruppi tramite DBSCAN
    analyze(boids, width, height) {

        const visited = new Set();
        const assigned = new Set();
        const groups = [];

        for (const boid of boids) {

            if (visited.has(boid)) continue;

            visited.add(boid);

            const neighbors = this.regionQuery(
                boids,
                boid,
                width,
                height
            );

            // Non è un punto centrale di un gruppo
            if (neighbors.length < this.minPoints) {
                continue;
            }

            const group = [];
            const queue = [...neighbors];
            const queued = new Set(queue);

            while (queue.length > 0) {

                const candidate = queue.shift();

                if (!visited.has(candidate)) {

                    visited.add(candidate);

                    const candidateNeighbors = this.regionQuery(
                        boids,
                        candidate,
                        width,
                        height
                    );

                    // Espansione del gruppo
                    if (candidateNeighbors.length >= this.minPoints) {

                        for (const neighbor of candidateNeighbors) {

                            if (!queued.has(neighbor)) {
                                queue.push(neighbor);
                                queued.add(neighbor);
                            }
                        }
                    }
                }

                if (!assigned.has(candidate)) {

                    group.push(candidate);
                    assigned.add(candidate);
                }
            }

            groups.push(group);
        }

        return groups;
    }
}