var contenedor = document.getElementById("contenedor-formulario");

var formulario = document.createElement("form");
formulario.className = "mi-formulario";

var labelNombre = document.createElement("label");
labelNombre.innerHTML = "Nombre Completo:";
var inputNombre = document.createElement("input");
inputNombre.type = "text";
inputNombre.placeholder = "Escribe tu nombre";
inputNombre.id = "txtNombre";

var labelSucursal = document.createElement("label");
labelSucursal.innerHTML = "Sucursal de BK:";
var inputSucursal = document.createElement("input");
inputSucursal.type = "text";
inputSucursal.placeholder = "Ej. El Alto - Ceja";
inputSucursal.id = "txtSucursal";

var labelMensaje = document.createElement("label");
labelMensaje.innerHTML = "Detalle de su Reclamo:";
var inputMensaje = document.createElement("textarea");
inputMensaje.placeholder = "Escriba aquí lo sucedido...";
inputMensaje.id = "txtMensaje";
inputMensaje.rows = 4;

var botonEnviar = document.createElement("button");
botonEnviar.type = "button";
botonEnviar.innerHTML = "Enviar Reclamo";

formulario.appendChild(labelNombre);
formulario.appendChild(inputNombre);
formulario.appendChild(labelSucursal);
formulario.appendChild(inputSucursal);
formulario.appendChild(labelMensaje);
formulario.appendChild(inputMensaje);
formulario.appendChild(botonEnviar);

contenedor.appendChild(formulario);

botonEnviar.onclick = function() {
    var nom = document.getElementById("txtNombre").value;
    var suc = document.getElementById("txtSucursal").value;
    var men = document.getElementById("txtMensaje").value;

    if(nom == "" || suc == "" || men == "") {
        alert("Por favor, llene todos los campos del formulario.");
    } else {
        alert("Gracias " + nom + ". Su reclamo sobre la sucursal '" + suc + "' fue registrado con éxito.");
        document.getElementById("txtNombre").value = "";
        document.getElementById("txtSucursal").value = "";
        document.getElementById("txtMensaje").value = "";
    }
};