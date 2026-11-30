// Stato e comportamento individuale di un agente Boid.
// Da implementare: position, velocity, acceleration e steering behaviors.


import { Vector2D } from "./Vector2D.js";

export class Boid {

    constructor(x, y) {

        // Stato cinematico
        this.position = new Vector2D(x, y);

        this.velocity = new Vector2D(
            Math.random() * 2 - 1,
            Math.random() * 2 - 1
        );

        this.acceleration = new Vector2D(0, 0);

        // Parametri di movimento
        this.maxSpeed = 3.0;
        this.maxForce = 0.08;
        this.maxAcceleration = 0.08;
    }

    // Aggiornamento della velocità
    updateVelocity(dt) {

        this.velocity = this.velocity
            .add(this.acceleration.multiply(dt))
            .limit(this.maxSpeed);
    }

    // Aggiornamento della posizione
    updatePosition(dt) {

        this.position = this.position.add(
            this.velocity.multiply(dt)
        );
    }

    // Aggiornamento completo dello stato
    update(dt) {

        this.updateVelocity(dt);
        this.updatePosition(dt);

        // Azzeramento dell'accelerazione
        this.acceleration = new Vector2D(0, 0);
    }
    
    
getNeighbors(boids, perceptionRadius, width, height) {

    const neighbors = [];

    for (const other of boids) {

        if (other === this) continue;

        const displacement = Vector2D.toroidalDisplacement(
            this.position,
            other.position,
            width,
            height
        );

        if (displacement.magnitude() < perceptionRadius) {
            neighbors.push(other);
        }
    }

    return neighbors;
}
    
    
separation(neighbors, width, height) {

    let steering = new Vector2D(0, 0);

    for (const neighbor of neighbors) {

        // Vettore dal vicino verso questo Boid
        const difference = Vector2D.toroidalDisplacement(
            neighbor.position,
            this.position,
            width,
            height
        );

        if (difference.magnitudeSquared() === 0) continue;

        steering = steering.add(difference.normalize());
    }

    return steering;
}


alignment(neighbors) {

    // Se non ci sono vicini, non esiste una velocità media
    if (neighbors.length === 0) {
        return new Vector2D(0, 0);
    }

    let averageVelocity = new Vector2D(0, 0);

    // Sommiamo le velocità dei vicini
    for (const neighbor of neighbors) {

        averageVelocity = averageVelocity.add(
            neighbor.velocity
        );
    }

    // Calcoliamo la media
    averageVelocity = averageVelocity.divide(
        neighbors.length
    );

    return averageVelocity;
}


cohesion(neighbors, width, height) {

    if (neighbors.length === 0) {
        return new Vector2D(0, 0);
    }

    let centerOffset = new Vector2D(0, 0);

    for (const neighbor of neighbors) {

        const displacement = Vector2D.toroidalDisplacement(
            this.position,
            neighbor.position,
            width,
            height
        );

        centerOffset = centerOffset.add(displacement);
    }

    return centerOffset.divide(neighbors.length);
}


steer(desiredDirection) {

    // Nessuna direzione desiderata: nessuna correzione
    if (desiredDirection.magnitudeSquared() === 0) {
        return new Vector2D(0, 0);
    }

    // Velocità desiderata
    const desiredVelocity = desiredDirection
        .normalize()
        .multiply(this.maxSpeed);

    // Differenza tra velocità desiderata e attuale
    const steering = desiredVelocity.subtract(
        this.velocity
    );

    // Limitiamo la forza di steering
    return steering.limit(this.maxForce);
}


applyBehaviors(neighbors, width, height, weights = {}) {

    const separationWeight = weights.separation ?? 1.5;
    const alignmentWeight = weights.alignment ?? 1.0;
    const cohesionWeight = weights.cohesion ?? 1.0;

    const separationDirection = this.separation(
        neighbors, width, height
    );

    const alignmentDirection = this.alignment(neighbors);

    const cohesionDirection = this.cohesion(
        neighbors, width, height
    );

    const separationForce = this.steer(separationDirection);
    const alignmentForce = this.steer(alignmentDirection);
    const cohesionForce = this.steer(cohesionDirection);

    const totalForce = separationForce
        .multiply(separationWeight)
        .add(alignmentForce.multiply(alignmentWeight))
        .add(cohesionForce.multiply(cohesionWeight));

    this.acceleration = this.acceleration
        .add(totalForce)
        .limit(this.maxAcceleration);
}
    
}

