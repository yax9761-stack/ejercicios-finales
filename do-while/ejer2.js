const prompt = require("prompt-sync")();
console.log("Bienvenido user, Ingresa tu contraseña: ");
 let contraseña = 5

do {

    user = Number(prompt("Ingresa tu contraseña : "));

} while (user !== contraseña);

console.log("Correcto la contraseña era: ", contraseña);