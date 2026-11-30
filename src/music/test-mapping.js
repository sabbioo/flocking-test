import { MusicalMapping } from "./MusicalMapping.js";

const metrics = {

    groupCount: 2,
    totalAgents: 14,

    groups: [

        {
            id: 1,
            size: 10,
            center: { x: 200, y: 150 },
            averageSpeed: 1.5,
            dispersion: 20
        },

        {
            id: 2,
            size: 4,
            center: { x: 600, y: 400 },
            averageSpeed: 2.5,
            dispersion: 40
        }
    ]
};

const mapping = new MusicalMapping();

const musicalState = mapping.map(metrics, 800);

console.log(
    JSON.stringify(musicalState, null, 2)
);