
import { Boid } from "./Boid.js";
import { Vector2D } from "./Vector2D.js";

// Agente principale
const boidA = new Boid(100, 100);

// Due vicini
const boidB = new Boid(110, 100);
const boidC = new Boid(100, 120);

// Velocità deterministiche
boidA.velocity = new Vector2D(1, 0);

boidB.velocity = new Vector2D(2, 0);
boidC.velocity = new Vector2D(0, 2);

// Insieme dei vicini
const neighbors = [boidB, boidC];

// Pesi
const weights = {
    separation: 1.5,
    alignment: 1.0,
    cohesion: 1.0
};

// Applichiamo i comportamenti
boidA.applyBehaviors(neighbors, weights);

console.log("Accelerazione risultante:", boidA.acceleration);
console.log("Modulo:", boidA.acceleration.magnitude());
