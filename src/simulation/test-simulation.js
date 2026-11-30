import { Simulation } from "./Simulation.js";

const simulation = new Simulation(800, 600, 100);

console.log("Agenti:", simulation.boids.length);

simulation.update();

console.log("Prima posizione:", simulation.boids[0].position);

simulation.resize(1200, 800);

console.log("Nuove dimensioni:", simulation.width, simulation.height);
console.log("Posizione ridimensionata:", simulation.boids[0].position);