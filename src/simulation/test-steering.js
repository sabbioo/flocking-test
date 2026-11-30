
import { Boid } from "./Boid.js";
import { Vector2D } from "./Vector2D.js";

const boid = new Boid(100, 100);

// Impostiamo uno stato deterministico
boid.velocity = new Vector2D(1, 0);

boid.maxSpeed = 3;
boid.maxForce = 0.08;

// Direzione desiderata: verso l'alto
const desiredDirection = new Vector2D(0, 1);

const result = boid.steer(desiredDirection);

console.log("Steering:", result);
console.log("Modulo:", result.magnitude());
