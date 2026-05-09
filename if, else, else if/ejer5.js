const prompt = require("prompt-sync")();

    let pago = Number(prompt("Ingresa tu pago del mes: "));
    let porcentaje = (pago * 0.1);
    let aumento = porcentaje + pago

    if(pago < 3000){
        console.log("Ganas menos de 3000 te dare un aumento del 10% de tu pago");
        console.log("El pago total con aumento es de", aumento );

    }else{
        console.log("Ganas mas de 3000 no puedes tener un aumento");
    }
