import { Vector2D } from "./Vector2D.js";

const A = new Vector2D(790, 300);
const B = new Vector2D(10, 300);

const displacement = Vector2D.toroidalDisplacement(
    A,
    B,
    800,
    600
);

console.log("Spostamento:", displacement);
console.log("Distanza:", displacement.magnitude());