import { Boid } from "../simulation/Boid.js";
import { GroupTracker } from "./GroupTracker.js";
import { FlockMetrics } from "./FlockMetrics.js";

const boids = [
    new Boid(100, 100),
    new Boid(110, 100),
    new Boid(105, 110),
    new Boid(115, 110)
];

// Impostiamo velocità conosciute
boids[0].velocity = { x: 1, y: 0, magnitude: () => 1 };
boids[1].velocity = { x: 2, y: 0, magnitude: () => 2 };
boids[2].velocity = { x: 1, y: 0, magnitude: () => 1 };
boids[3].velocity = { x: 2, y: 0, magnitude: () => 2 };

const tracker = new GroupTracker();
const groups = tracker.update([boids]);

const metrics = new FlockMetrics();

const result = metrics.analyze(groups, 800, 600);

console.log(JSON.stringify(result, null, 2));