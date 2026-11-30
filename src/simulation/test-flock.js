import { Flock } from "./Flock.js";

const flock = new Flock(100, 800, 600);

console.log("Numero di Boid:", flock.boids.length);

console.log(
    "Prima dell'aggiornamento:",
    flock.boids[0].position
);

flock.update();

console.log(
    "Dopo l'aggiornamento:",
    flock.boids[0].position
);

console.log(
    "Accelerazione:",
    flock.boids[0].acceleration
);