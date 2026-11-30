// Operazioni vettoriali 2D.
// Da implementare: add, subtract, multiply, divide, magnitude,
// normalize, limit, distance e utility per lo spazio toroidale.



export class Vector2D {

    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    // Somma di due vettori
    add(vector) {
        return new Vector2D(
            this.x + vector.x,
            this.y + vector.y
        );
    }

    // Differenza tra due vettori
    subtract(vector) {
        return new Vector2D(
            this.x - vector.x,
            this.y - vector.y
        );
    }

    // Moltiplicazione per uno scalare
    multiply(scalar) {
        return new Vector2D(
            this.x * scalar,
            this.y * scalar
        );
    }

    // Divisione per uno scalare
    divide(scalar) {
        if (scalar === 0) {
            throw new Error("Division by zero");
        }

        return new Vector2D(
            this.x / scalar,
            this.y / scalar
        );
    }

    // Prodotto scalare
    dot(vector) {
        return (
            this.x * vector.x +
            this.y * vector.y
        );
    }

    // Quadrato del modulo
    magnitudeSquared() {
        return (
            this.x * this.x +
            this.y * this.y
        );
    }

    // Modulo del vettore
    magnitude() {
        return Math.sqrt(this.magnitudeSquared());
    }

    // Normalizzazione
    normalize() {
        const mag = this.magnitude();

        if (mag === 0) {
            return new Vector2D(0, 0);
        }

        return this.divide(mag);
    }

    // Limitazione del modulo
    limit(max) {
        const magSq = this.magnitudeSquared();

        if (magSq > max * max) {
            return this.normalize().multiply(max);
        }

        return new Vector2D(this.x, this.y);
    }

    // Distanza euclidea da un altro vettore
    distanceTo(vector) {
        return this.subtract(vector).magnitude();
    }

    // Copia indipendente
    clone() {
        return new Vector2D(this.x, this.y);
    }
    
    static toroidalDisplacement(from, to, width, height) {

    const dx = (
        ((to.x - from.x + width / 2) % width + width) % width
    ) - width / 2;

    const dy = (
        ((to.y - from.y + height / 2) % height + height) % height
    ) - height / 2;

    return new Vector2D(dx, dy);
}
    
}
