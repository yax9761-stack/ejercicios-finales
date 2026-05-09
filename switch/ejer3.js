const prompt = require("prompt-sync")();

let letra = String(prompt("Ingresa la letra que deseas, te dire si es consonate o vocal: "));

switch (letra) {
    case "a":
    case "A":
        console.log("Es una vocal");
        break;
    case "e":
    case "E":

        console.log("Es una vocal");
        break;
    case "i":
    case "I":
        console.log("Es una vocal");
        break;
    case "o": 
    case "O":
        console.log("Es una vocal");
        break;
    case "u":
    case "U":
        console.log("Es una vocal");
        break;
    default:
        console.log("es una consonante");
}
