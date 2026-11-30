
export class CanvasRenderer {

    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.width = 0;
        this.height = 0;

        this.background = "#080b12";

        this.connectionRadius = 100;
        this.maxConnections = 4;

        this.palette = [
            "#8ecbff",
            "#b5a2ff",
            "#70e1d0",
            "#f2b8d5",
            "#c4d9ff",
            "#a8e6a3"
        ];

        this.resize();

        this.ctx.fillStyle = this.background;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    resize() {

        const rect = this.canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        this.width = rect.width;
        this.height = rect.height;

        this.canvas.width = Math.round(rect.width * dpr);
        this.canvas.height = Math.round(rect.height * dpr);

        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        return {
            width: this.width,
            height: this.height
        };
    }

    getGroupColor(groupId) {
        return this.palette[
            Math.abs(groupId) % this.palette.length
        ];
    }

    drawConnections(groups) {

        const ctx = this.ctx;

        for (const group of groups) {

            const boids = group.boids;
            const color = this.getGroupColor(group.id);

            ctx.lineWidth = 0.8;

            for (let i = 0; i < boids.length; i++) {

                const a = boids[i];

                const nearby = [];

                for (let j = 0; j < boids.length; j++) {

                    if (i === j) continue;

                    const b = boids[j];

                    const dx = b.position.x - a.position.x;
                    const dy = b.position.y - a.position.y;

                    const distance = Math.sqrt(
                        dx * dx + dy * dy
                    );

                    if (distance < this.connectionRadius) {
                        nearby.push({
                            boid: b,
                            distance
                        });
                    }
                }

                // Colleghiamo solo i vicini più prossimi.
                nearby.sort(
                    (a, b) => a.distance - b.distance
                );

                for (const neighbor of nearby.slice(
                    0,
                    this.maxConnections
                )) {

                    const b = neighbor.boid;

                    const alpha = (
                        1 - neighbor.distance / this.connectionRadius
                    ) * 0.30;

                    ctx.beginPath();

                    ctx.strokeStyle = color;
                    ctx.globalAlpha = alpha;

                    ctx.moveTo(a.position.x, a.position.y);
                    ctx.lineTo(b.position.x, b.position.y);

                    ctx.stroke();
                }
            }
        }

        ctx.globalAlpha = 1;
    }

    drawParticle(boid, color) {

        const ctx = this.ctx;

        const x = boid.position.x;
        const y = boid.position.y;

        const velocity = boid.velocity;
        const speed = velocity.magnitude();

        const direction = speed > 0
            ? velocity.clone().normalize()
            : { x: 0, y: 0 };

        // Scia direzionale.
        if (speed > 0.1) {

            const tailLength = Math.min(12, speed * 4);

            ctx.beginPath();

            ctx.moveTo(x, y);

            ctx.lineTo(
                x - direction.x * tailLength,
                y - direction.y * tailLength
            );

            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.35;
            ctx.lineWidth = 1.2;

            ctx.stroke();
        }

        // Alone luminoso.
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);

        ctx.fillStyle = color;
        ctx.globalAlpha = 0.10;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;

        ctx.fill();

        ctx.shadowBlur = 0;

        // Nucleo della particella.
        ctx.beginPath();
        ctx.arc(x, y, 1.7, 0, Math.PI * 2);

        ctx.fillStyle = color;
        ctx.globalAlpha = 0.95;

        ctx.fill();

        // Piccolo punto centrale.
        ctx.beginPath();
        ctx.arc(x, y, 0.7, 0, Math.PI * 2);

        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = 0.8;

        ctx.fill();

        ctx.globalAlpha = 1;
    }

    render(boids, groups = []) {

        const ctx = this.ctx;

        // Persistenza delle particelle.
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgba(8, 11, 18, 0.22)";
        ctx.fillRect(0, 0, this.width, this.height);

        // Connessioni tra agenti appartenenti allo stesso gruppo.
        this.drawConnections(groups);

        // Particelle.
        const groupedBoids = new Map();

        for (const group of groups) {
            for (const boid of group.boids) {
                groupedBoids.set(
                    boid,
                    this.getGroupColor(group.id)
                );
            }
        }

        for (const boid of boids) {

            const color = groupedBoids.get(boid) || "#b8d8ff";

            this.drawParticle(boid, color);
        }

        ctx.globalAlpha = 1;
    }
}
