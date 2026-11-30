import { Boid } from "../simulation/Boid.js";
import { GroupAnalyzer } from "./GroupAnalyzer.js";

const boids = [];

// Primo gruppo
boids.push(new Boid(100, 100));
boids.push(new Boid(110, 100));
boids.push(new Boid(105, 110));
boids.push(new Boid(115, 110));

// Secondo gruppo
boids.push(new Boid(400, 300));
boids.push(new Boid(410, 300));
boids.push(new Boid(405, 310));
boids.push(new Boid(415, 310));

// Agente isolato
boids.push(new Boid(650, 500));

const analyzer = new GroupAnalyzer(55, 4);

const groups = analyzer.analyze(
    boids,
    800,
    600
);

console.log("Gruppi individuati:", groups.length);

groups.forEach((group, index) => {

    console.log(
        `Gruppo ${index + 1}:`,
        group.length,
        "agenti"
    );
});