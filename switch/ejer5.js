const prompt = require("prompt-sync")();

let nota = String(prompt("Ingresa tu nota en la evaluacion (A,B,C,D, o F): "));

switch (nota) {
    case "A":
    case "a":
        console.log("Excelente");
        break;
    case "B":
    case "b":
        console.log("Bueno");
        break;
    case "C":
    case "c":
        console.log("Regular");
        break;
    case "D":
    case "d":
        console.log("Deficiente");
        break;
    case "F":
    case "f":
        console.log("Reprobado");
        break

    default:
        console.log("No es una nota existente");
}