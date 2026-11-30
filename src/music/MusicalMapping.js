
export class MusicalMapping {

    constructor() {
        this.maxVoices = 4;
        this.maxSpeed = 3.0;
        this.maxGroupSize = 30;
        this.maxDispersion = 55;

        this.smoothing = 0.25;
        this.previousVoices = new Map();
    }

    normalize(value, reference) {
        return Math.max(0, Math.min(1, value / reference));
    }

    smooth(previous, current) {
        if (previous === undefined) return current;

        return previous + (
            current - previous
        ) * this.smoothing;
    }

    map(metrics, width, height) {

        const activeIds = new Set();

        const voices = metrics.groups
            .slice(0, this.maxVoices)
            .map(group => {

                activeIds.add(group.id);

                const previous = this.previousVoices.get(group.id);

                const targetDensity = this.normalize(
                    group.size,
                    this.maxGroupSize
                );

                const targetSpeed = this.normalize(
                    group.averageSpeed,
                    this.maxSpeed
                );

                const targetDispersion = this.normalize(
                    group.dispersion,
                    this.maxDispersion
                );

                const targetCoherence = this.normalize(
                    group.polarization,
                    1
                );

                const targetPan = Math.max(
                    0,
                    Math.min(1, group.center.x / width)
                );

                const density = this.smooth(
                    previous?.density,
                    targetDensity
                );

                const speed = this.smooth(
                    previous?.speed,
                    targetSpeed
                );

                const dispersion = this.smooth(
                    previous?.dispersion,
                    targetDispersion
                );

                const coherence = this.smooth(
                    previous?.coherence,
                    targetCoherence
                );

                const pan = this.smooth(
                    previous?.pan,
                    targetPan
                );

                const fragmentation = 1 - coherence;

                // Finestra di lettura più corta.
                const grainWindow =
                    0.04 + coherence * 0.12;

                const targetScrub = Math.max(
                    0,
                    Math.min(
                        1 - grainWindow,
                        group.center.y / height * (1 - grainWindow)
                    )
                );

                const scrub = this.smooth(
                    previous?.scrub,
                    targetScrub
                );

                // Da 12 a 48 suddivisioni.
                const grainCount = Math.round(
                    12 + density * 24 + fragmentation * 12
                );

                const rate = 0.65 + speed * 0.95;

                const filter = Math.round(
                    900 + dispersion * 6500
                );

                const gain = 0.12 + density * 0.20;

                // Riverbero proporzionale alla dimensione.
                const room = this.smooth(
                    previous?.room,
                    0.12 + density * 0.45
                );

                const roomSize = this.smooth(
                    previous?.roomSize,
                    0.65 + density * 0.30
                );

                const voice = {
                    id: group.id,
                    size: group.size,
                    density,
                    speed,
                    dispersion,
                    coherence,
                    fragmentation,
                    grainCount,
                    grainWindow,
                    rate,
                    filter,
                    gain,
                    pan,
                    scrub,
                    room,
                    roomSize
                };

                this.previousVoices.set(group.id, voice);

                return voice;
            });

        for (const id of this.previousVoices.keys()) {
            if (!activeIds.has(id)) {
                this.previousVoices.delete(id);
            }
        }

        return {
            activeVoices: voices.length,
            voices
        };
    }
}
