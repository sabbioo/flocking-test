
import {
    initStrudel,
    evaluate,
    hush
} from "@strudel/web";

export class StrudelEngine {

    constructor() {
        this.initialization = null;
        this.playing = false;
        this.session = 0;
    }

    async initialize() {
        if (!this.initialization) {
            this.initialization = initStrudel({
                prebake: () => samples(
                    "github:tidalcycles/Dirt-Samples"
                )
            });
        }

        await this.initialization;
    }

    buildPattern(state) {

        const voices = state.voices ?? [];

        const averageDensity = voices.length
            ? voices.reduce(
                (sum, voice) => sum + voice.density,
                0
            ) / voices.length
            : 0;

        const layers = voices.map(voice => {

            const sources = ["birds3", "crow", "wind"];

            const source = sources[
                Math.abs(voice.id) % sources.length
            ];

            const start = voice.scrub;
            const end = Math.min(
                1,
                start + voice.grainWindow
            );

            const grainCount = voice.grainCount;

            // Tre velocità di lettura simultanee.
            const streams = [
                { factor: 0.5, gain: 0.38 },
                { factor: 1.0, gain: 0.32 },
                { factor: 1.5, gain: 0.22 }
            ];

            const playbackLayers = streams.map(stream => {

                const playbackRate = Math.max(
                    0.1,
                    voice.rate * stream.factor
                );

                const layerGain = (
                    voice.gain * stream.gain
                );

                return `
                    s("${source}")
                        .begin(${start.toFixed(3)})
                        .end(${end.toFixed(3)})
                        .chop(${grainCount})
                        .loopAt(2)
                        .speed(${playbackRate.toFixed(3)})
                        .lpf(${voice.filter})
                        .gain(${layerGain.toFixed(3)})
                        .pan(${voice.pan.toFixed(2)})
                        .room(${voice.room.toFixed(3)})
                        .size(${voice.roomSize.toFixed(3)})
                `;
            });

            return `stack(${playbackLayers.join(",")})`;
        });

        const granularVoices = layers.length
            ? layers.join(",")
            : `
                s("wind")
                    .chop(24)
                    .loopAt(2)
                    .gain(0.12)
                    .lpf(2500)
                    .room(0.30)
                    .size(0.80)
            `;

        // Strato ambientale rallentato:
        // materiale audio, non oscillatore sintetico.
        const ambientGain = (
            0.09 + averageDensity * 0.04
        ).toFixed(3);

        return `
            stack(

                s("wind")
                    .loopAt(8)
                    .speed(0.35)
                    .gain(${ambientGain})
                    .lpf(1800)
                    .room(0.65)
                    .size(1.0),

                ${granularVoices}

            )
        `;
    }

    async play(state) {

        const currentSession = ++this.session;

        this.playing = false;

        await this.initialize();

        if (currentSession !== this.session) return;

        await evaluate(this.buildPattern(state));

        if (currentSession !== this.session) {
            hush();
            return;
        }

        this.playing = true;
    }

    async update(state) {

        if (!this.playing) return;

        const currentSession = this.session;

        await evaluate(this.buildPattern(state));

        if (currentSession !== this.session) {
            hush();
        }
    }

    async stop() {

        // Invalida tutte le operazioni precedenti.
        this.session++;
        this.playing = false;

        // Arresto diretto del trasporto Strudel.
        hush();
    }
}
