
import { Vector2D } from "../simulation/Vector2D.js";

export class FlockMetrics {

    analyze(groups, width, height) {

        const groupMetrics = groups.map(group => {

            const boids = group.boids;
            const anchor = boids[0].position;

            let centerOffset = new Vector2D(0, 0);
            let directionSum = new Vector2D(0, 0);
            let totalSpeed = 0;

            for (const boid of boids) {

                const displacement = Vector2D.toroidalDisplacement(
                    anchor,
                    boid.position,
                    width,
                    height
                );

                centerOffset = centerOffset.add(displacement);

                const speed = boid.velocity.magnitude();
                totalSpeed += speed;

                // Direzione normalizzata di ciascun Boid.
                if (speed > 0) {
                    directionSum = directionSum.add(
                        boid.velocity.clone().normalize()
                    );
                }
            }

            centerOffset = centerOffset.divide(boids.length);

            const center = new Vector2D(
                (anchor.x + centerOffset.x + width) % width,
                (anchor.y + centerOffset.y + height) % height
            );

            const averageSpeed = totalSpeed / boids.length;

            // Polarizzazione: 0 = direzioni disordinate,
            // 1 = tutti i Boid si muovono nella stessa direzione.
            const polarization = Math.min(
                1,
                directionSum.magnitude() / boids.length
            );

            // Dispersione spaziale.
            let totalDispersion = 0;

            for (const boid of boids) {

                const displacement = Vector2D.toroidalDisplacement(
                    center,
                    boid.position,
                    width,
                    height
                );

                totalDispersion += displacement.magnitude();
            }

            const dispersion = totalDispersion / boids.length;

            return {
                id: group.id,
                size: boids.length,
                center,
                averageSpeed,
                dispersion,
                polarization
            };
        });

        return {
            groupCount: groupMetrics.length,
            totalAgents: groupMetrics.reduce(
                (sum, group) => sum + group.size,
                0
            ),
            groups: groupMetrics
        };
    }
}
