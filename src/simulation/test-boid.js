
import { Boid } from "./Boid.js";

const boid = new Boid(100, 100);

// Impostiamo uno stato deterministico
boid.velocity = { x: 0, y: 0 };

// Per questo test utilizziamo un Vector2D
import { Vector2D } from "./Vector2D.js";

boid.velocity = new Vector2D(1, 0);
boid.acceleration = new Vector2D(0, 2);

console.log("Stato iniziale:", boid);

boid.update(0.5);

console.log("Stato aggiornato:", boid);
