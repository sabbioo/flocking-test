
import { Boid } from "./Boid.js";

const boidA = new Boid(100, 100);
const boidB = new Boid(120, 100);
const boidC = new Boid(130, 100);
const boidD = new Boid(100, 140);

const boids = [boidA, boidB, boidC, boidD];

const neighbors = boidA.getNeighbors(boids, 30);

console.log("Numero di vicini:", neighbors.length);

for (const neighbor of neighbors) {
    console.log(neighbor.position);
}
