const prompt = require("prompt-sync")();

    let user = Number(prompt("Ingresa tu edad : "));

if (user >= 18 ){
    console.log("Eres mayor de edad: ");
}else{
    console.log("Eres menor de edad");
}
