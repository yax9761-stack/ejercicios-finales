const prompt = require("prompt-sync")();

    let nota = Number(prompt("Ingresa tu nota: "));
    if(nota >= 60){
        console.log("Aprobado");
    }else{
        console.log("Reprobado");
    }
