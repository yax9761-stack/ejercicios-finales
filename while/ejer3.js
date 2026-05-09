


const prompt = require("prompt-sync")();

console.log("Suma de numeros hasta llegar a 100");
let suma = 0

while (suma < 100) {

    numeros = Number(prompt("ingresa un numero : "));

    suma = suma + numeros
}

console.log("el total de la suma es de: ", suma);