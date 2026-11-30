
import { Vector2D } from "./Vector2D.js";

const a = new Vector2D(3, 4);
const b = new Vector2D(1, 2);

console.log("Somma:", a.add(b));

console.log("Differenza:", a.subtract(b));

console.log("Modulo:", a.magnitude());

console.log("Normalizzazione:", a.normalize());

console.log("Limitazione:", a.limit(2));

console.log("Prodotto scalare:", a.dot(b));

console.log("Distanza:", a.distanceTo(b));
