var contenedor = document.getElementById("contenedor-conversor");

var divCaja = document.createElement("div");
divCaja.className = "caja-conversor";

var labelBaseOrigen = document.createElement("label");
labelBaseOrigen.innerHTML = "Base de Origen (Ej. 10):";
var inputBaseOrigen = document.createElement("input");
inputBaseOrigen.type = "text";
inputBaseOrigen.id = "baseOrigen";
inputBaseOrigen.placeholder = "Escribe la base de origen";

var labelNumero = document.createElement("label");
labelNumero.innerHTML = "Número a Convertir:";
var inputNumero = document.createElement("input");
inputNumero.type = "text";
inputNumero.id = "numEntrada";
inputNumero.placeholder = "Escribe el número";

var labelBaseDestino = document.createElement("label");
labelBaseDestino.innerHTML = "Base de Destino (Ej. 2):";
var inputBaseDestino = document.createElement("input");
inputBaseDestino.type = "text";
inputBaseDestino.id = "baseDestino";
inputBaseDestino.placeholder = "Escribe la base de destino";

var botonCalcular = document.createElement("button");
botonCalcular.type = "button";
botonCalcular.innerHTML = "Convertir Número";

var labelResultado = document.createElement("label");
labelResultado.innerHTML = "Resultado:";
var inputResultado = document.createElement("input");
inputResultado.type = "text";
inputResultado.id = "numSalida";
inputResultado.readOnly = true;

divCaja.appendChild(labelBaseOrigen);
divCaja.appendChild(inputBaseOrigen);
divCaja.appendChild(labelNumero);
divCaja.appendChild(inputNumero);
divCaja.appendChild(labelBaseDestino);
divCaja.appendChild(inputBaseDestino);
divCaja.appendChild(botonCalcular);
divCaja.appendChild(labelResultado);
divCaja.appendChild(inputResultado);

contenedor.appendChild(divCaja);

botonCalcular.onclick = function() {
    var numero = document.getElementById("numEntrada").value;
    var bOrigen = parseInt(document.getElementById("baseOrigen").value);
    var bDestino = parseInt(document.getElementById("baseDestino").value);

    if (numero == "" || isNaN(bOrigen) || isNaN(bDestino)) {
        alert("Por favor, llene todos los campos con valores válidos.");
        return;
    }

    var numeroDecimal = parseInt(numero, bOrigen);

    if (isNaN(numeroDecimal)) {
        alert("El número ingresado no es válido para la base de origen indicada.");
        document.getElementById("numSalida").value = "";
    } else {
        var resultado = numeroDecimal.toString(bDestino).toUpperCase();
        document.getElementById("numSalida").value = resultado;
    }
};