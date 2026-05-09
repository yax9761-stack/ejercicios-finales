    const prompt = require("prompt-sync")();

    console.log("Calculadora chafa de JavaScrip");
    console.log();
    let numero1 = Number(prompt("Ingresa un numero: "));
    let numero2 = Number(prompt("Ingresa un numero: "));
    console.log("Tipos de opciones de signos");
    console.log("Suma = +");
    console.log("Resta = -");
    console.log("Multiplicacion = *");
    console.log("Division = /");
    let signo = String(prompt("Ingresa el signo de tu operacion: "));


switch (signo) {
    case "+":
        console.log("El total de la suma es de: ",numero1 + numero2);
        break;
    case "-":
        console.log("El total de la resta es de: ", numero1 - numero2);
        break;
    case "*":
        console.log("El total de la multiplicacion es de: ",numero1 * numero2);
        break;
    case "/":
        console.log("El total de la division es de: ",numero1 / numero2);
        break;

    default:
        console.log("Ese signo de operacion no esta en las opciones");

}