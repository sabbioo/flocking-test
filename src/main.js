
import "./styles/main.css";

import { Simulation } from "./simulation/Simulation.js";
import { CanvasRenderer } from "./visualization/CanvasRenderer.js";
import { MetricsPanel } from "./visualization/MetricsPanel.js";

import { StrudelEngine } from "./music/StrudelEngine.js";

import { GroupAnalyzer } from "./analysis/GroupAnalyzer.js";
import { GroupTracker } from "./analysis/GroupTracker.js";
import { FlockMetrics } from "./analysis/FlockMetrics.js";
import { MusicalMapping } from "./music/MusicalMapping.js";

// --------------------------------------------------
// ELEMENTI HTML
// --------------------------------------------------

const canvas = document.querySelector("#flock-canvas");
const playButton = document.querySelector("#play-audio");
const stopButton = document.querySelector("#stop-audio");

playButton.textContent = "PLAY";

// --------------------------------------------------
// SIMULAZIONE E VISUALIZZAZIONE
// --------------------------------------------------

const renderer = new CanvasRenderer(canvas);
const metricsPanel = new MetricsPanel();

let dimensions = renderer.resize();

const simulation = new Simulation(
    dimensions.width,
    dimensions.height,
    160
);

// --------------------------------------------------
// ANALISI DEL FLOCK
// --------------------------------------------------

const groupAnalyzer = new GroupAnalyzer(100, 3);
const groupTracker = new GroupTracker();
const flockMetrics = new FlockMetrics();

let currentGroups = [];

// --------------------------------------------------
// MOTORE MUSICALE
// --------------------------------------------------

const musicalMapping = new MusicalMapping();
const audioEngine = new StrudelEngine();

let musicalState = {
    activeVoices: 0,
    voices: []
};

let audioPlaying = false;
let audioStarting = false;
let updatingAudio = false;

let musicalTimer = null;

// --------------------------------------------------
// ANALISI E MAPPATURA
// --------------------------------------------------

function updateMusicalState() {

    const groups = groupAnalyzer.analyze(
        simulation.boids,
        dimensions.width,
        dimensions.height
    );

    currentGroups = groupTracker.update(groups);

    const metrics = flockMetrics.analyze(
        currentGroups,
        dimensions.width,
        dimensions.height
    );

    metricsPanel.update(metrics);

    musicalState = musicalMapping.map(
        metrics,
        dimensions.width,
        dimensions.height
    );

    return metrics;
}

// --------------------------------------------------
// AGGIORNAMENTO MUSICALE
// --------------------------------------------------

function startMusicalUpdates() {

    if (musicalTimer !== null) return;

    musicalTimer = setInterval(async () => {

        if (!audioPlaying || updatingAudio) return;

        updatingAudio = true;

        try {

            updateMusicalState();

            if (audioPlaying) {
                await audioEngine.update(musicalState);
            }

        } catch (error) {

            console.error("Musical update error:", error);

        } finally {

            updatingAudio = false;
        }

    }, 3000);
}

function stopMusicalUpdates() {

    if (musicalTimer !== null) {
        clearInterval(musicalTimer);
        musicalTimer = null;
    }
}

// --------------------------------------------------
// PLAY
// --------------------------------------------------

playButton.addEventListener("click", async () => {

    if (audioPlaying || audioStarting) return;

    audioStarting = true;

    try {

        updateMusicalState();

        await audioEngine.play(musicalState);

        audioPlaying = audioEngine.playing;

        if (audioPlaying) {
            startMusicalUpdates();
        }

    } catch (error) {

        audioPlaying = false;

        console.error("Audio error:", error);

    } finally {

        audioStarting = false;
    }
});

// --------------------------------------------------
// STOP
// --------------------------------------------------

stopButton.addEventListener("click", async () => {

    // Prima fermiamo il ciclo di aggiornamento.
    audioPlaying = false;
    stopMusicalUpdates();

    // Poi fermiamo Strudel.
    try {

        await audioEngine.stop();

    } catch (error) {

        console.error("Audio stop error:", error);
    }
});

// --------------------------------------------------
// CICLO GRAFICO
// --------------------------------------------------

function animate() {

    simulation.update();

    renderer.render(
        simulation.boids,
        currentGroups
    );

    requestAnimationFrame(animate);
}

// --------------------------------------------------
// RIDIMENSIONAMENTO
// --------------------------------------------------

const observer = new ResizeObserver(() => {

    dimensions = renderer.resize();

    simulation.resize(
        dimensions.width,
        dimensions.height
    );

});

observer.observe(canvas);

// --------------------------------------------------
// AVVIO
// --------------------------------------------------

updateMusicalState();
animate();
