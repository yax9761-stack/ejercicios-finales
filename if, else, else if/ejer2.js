const prompt = require("prompt-sync")();

    let user = Number(prompt("Ingresa un numero: "));

if (user > 0 ){
    console.log("El numero es positivo: ");
}else{
    console.log("El numero es negativo: ");
}
