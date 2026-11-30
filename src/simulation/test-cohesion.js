
import { Boid } from "./Boid.js";

const boidA = new Boid(100, 100);

const boidB = new Boid(120, 100);
const boidC = new Boid(140, 120);
const boidD = new Boid(130, 140);

const neighbors = [boidB, boidC, boidD];

const result = boidA.cohesion(neighbors);

console.log("Vettore di coesione:", result);
console.log("Modulo:", result.magnitude());
