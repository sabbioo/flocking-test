// Coordinamento della simulazione e timestep fisso.


import { Flock } from "./Flock.js";

export class Simulation {

    constructor(width = 800, height = 600, count = 100) {

        this.width = width;
        this.height = height;

        this.flock = new Flock(
            count,
            this.width,
            this.height
        );

        this.timeStep = 1;
    }

    // Aggiornamento della simulazione
    update() {

        this.flock.update(this.timeStep);
    }

    // Ridimensionamento del mondo
    resize(width, height) {

        const scaleX = width / this.width;
        const scaleY = height / this.height;

        for (const boid of this.flock.boids) {

            boid.position.x *= scaleX;
            boid.position.y *= scaleY;
        }

        this.width = width;
        this.height = height;

        this.flock.width = width;
        this.flock.height = height;
    }

    // Accesso agli agenti
    get boids() {

        return this.flock.boids;
    }
}