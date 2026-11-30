
import { Boid } from "./Boid.js";

const boidA = new Boid(100, 100);
const boidB = new Boid(110, 100);
const boidC = new Boid(100, 120);

const neighbors = [boidB, boidC];

const result = boidA.separation(neighbors);

console.log("Vettore di separazione:", result);
console.log("Modulo:", result.magnitude());
