// Gestione dell'insieme degli agenti e aggiornamento sincrono del flock.


import { Boid } from "./Boid.js";
import { Vector2D } from "./Vector2D.js";

export class Flock {

    constructor(count, width, height) {

        this.width = width;
        this.height = height;

        this.boids = [];

        // Creazione iniziale degli agenti
        for (let i = 0; i < count; i++) {

            const x = Math.random() * width;
            const y = Math.random() * height;

            this.boids.push(new Boid(x, y));
        }

        // Parametri globali dello stormo
        this.perceptionRadius = 70;

        this.weights = {
            separation: 1.5,
            alignment: 1.0,
            cohesion: 1.0
        };
    }

    // Calcolo delle forze per tutti gli agenti
    calculateBehaviors() {

        for (const boid of this.boids) {

            const neighbors = boid.getNeighbors(
                this.boids,
                this.perceptionRadius,
                this.width,
                this.height
            );

            boid.applyBehaviors(
                neighbors,
                this.width,
                this.height,
                this.weights
            );
        }
    }

    // Aggiornamento delle posizioni
    updatePositions(dt) {

        for (const boid of this.boids) {

            boid.update(dt);
            this.wrapEdges(boid);
        }
    }

    // Collegamento dei bordi opposti
    wrapEdges(boid) {

        boid.position = new Vector2D(
            (boid.position.x % this.width + this.width) % this.width,
            (boid.position.y % this.height + this.height) % this.height
        );
    }

    // Aggiornamento completo dello stormo
    update(dt = 1) {

        this.calculateBehaviors();

        this.updatePositions(dt);
    }
}
