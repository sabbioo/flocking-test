import { Boid } from "../simulation/Boid.js";
import { GroupTracker } from "./GroupTracker.js";

const boids = [];

for (let i = 0; i < 8; i++) {
    boids.push(new Boid(i * 10, 100));
}

const tracker = new GroupTracker();

// Prima analisi
const groups1 = [
    boids.slice(0, 4),
    boids.slice(4, 8)
];

const result1 = tracker.update(groups1);

console.log("Prima analisi:");

for (const group of result1) {
    console.log(`Gruppo ${group.id} - età ${group.age}`);
}

// Seconda analisi: stessi agenti, ordine invertito
const groups2 = [
    [...boids.slice(4, 8)].reverse(),
    [...boids.slice(0, 4)].reverse()
];

const result2 = tracker.update(groups2);

console.log("\nSeconda analisi:");

for (const group of result2) {
    console.log(`Gruppo ${group.id} - età ${group.age}`);
}