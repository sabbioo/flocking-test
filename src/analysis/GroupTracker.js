// Persistenza delle identità dei gruppi tra analisi successive.


export class GroupTracker {

    constructor() {

        this.tracks = [];
        this.nextId = 1;

        this.matchThreshold = 0.2;
    }

    // Calcola la similarità tra due gruppi
    similarity(groupA, groupB) {

        const setA = new Set(groupA);
        const setB = new Set(groupB);

        let intersection = 0;

        for (const boid of setA) {

            if (setB.has(boid)) {
                intersection++;
            }
        }

        const union = new Set([...setA, ...setB]).size;

        return union === 0 ? 0 : intersection / union;
    }

    // Associa i nuovi gruppi alle identità precedenti
    update(groups) {

        const candidates = [];

        // Confrontiamo ogni nuovo gruppo con quelli precedenti
        for (let i = 0; i < groups.length; i++) {

            for (const track of this.tracks) {

                const score = this.similarity(
                    groups[i],
                    track.boids
                );

                if (score >= this.matchThreshold) {

                    candidates.push({
                        groupIndex: i,
                        track,
                        score
                    });
                }
            }
        }

        // Prima consideriamo le corrispondenze migliori
        candidates.sort((a, b) => b.score - a.score);

        const assignments = new Map();
        const usedTracks = new Set();

        // Ogni vecchia identità può essere assegnata una sola volta
        for (const candidate of candidates) {

            if (assignments.has(candidate.groupIndex)) continue;
            if (usedTracks.has(candidate.track.id)) continue;

            assignments.set(
                candidate.groupIndex,
                candidate.track
            );

            usedTracks.add(candidate.track.id);
        }

        const newTracks = [];
        const trackedGroups = [];

        // Costruiamo i gruppi aggiornati
        for (let i = 0; i < groups.length; i++) {

            const boids = groups[i];
            const previousTrack = assignments.get(i);

            const track = {
                id: previousTrack
                    ? previousTrack.id
                    : this.nextId++,

                boids: [...boids],

                size: boids.length,

                age: previousTrack
                    ? previousTrack.age + 1
                    : 1
            };

            newTracks.push(track);
            trackedGroups.push(track);
        }

        this.tracks = newTracks;

        return trackedGroups;
    }
}