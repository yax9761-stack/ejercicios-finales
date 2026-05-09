

const prompt = require("prompt-sync")();
console.log("Ingresa numeros positivos");
do {

    user = Number(prompt("Ingresa un numero positivo : "));

} while (user < 0);
