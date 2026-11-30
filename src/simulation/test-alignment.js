
import { Boid } from "./Boid.js";
import { Vector2D } from "./Vector2D.js";

const boidA = new Boid(100, 100);

const boidB = new Boid(110, 100);
const boidC = new Boid(100, 120);
const boidD = new Boid(120, 120);

// Impostiamo velocità deterministiche
boidB.velocity = new Vector2D(2, 0);
boidC.velocity = new Vector2D(0, 2);
boidD.velocity = new Vector2D(1, 1);

const neighbors = [boidB, boidC, boidD];

const result = boidA.alignment(neighbors);

console.log("Velocità media:", result);
console.log("Modulo:", result.magnitude());
