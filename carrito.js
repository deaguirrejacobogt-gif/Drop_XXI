//
const NUMERO_WHATSAPP = "502";

//   
let carrito =[];

try {
    carrito =JSON.parse(localStorage.getItem("carrito_drop_xxi")) || [];
} catch (error) {
    carrito =[];
}

const contador= document.getElementById("contador");
const panel = document.getElementById("panel-carrito");
const lista = document.getElementById("lista-carrito");
const totalTexto = document.getElementById("total-carrito");

function formatoQ(numero){
    return "Q" + numero.toFixed(2);
}

function guardar(){
    try{
        localStorage.setItem("carrito_drop_xxi", JSON.stringify(carrito));
    } catch (error){
}
}

function agregar(nombre, precio){
    const existente = carrito.find(function (p){
        return p.nombre === nombre;
    });
    if (existente) {
        existente.cantidad++;
    } else{
       carrito.push({nombre: nombre, precio: precio, cantidad: 1 });
    }
    actualizar();
}

function quitar (nombre){
    carrito = carrito.filter(function (p){
        return p.nombre !== nombre;
    });
    actualizar();
}

function actualizar (){
    lista.innerHTML = "";
    let total = 0;
    let unidades = 0;
    
    carrito.forEach (function (producto) {
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        unidades += producto.cantidad;
        const fila = document. createElement ("li");
        
        const texto = document.createElement("span");
        texto.textContent =
                producto.nombre + " x" + producto.cantidad + " - " + formatoQ(subtotal);
        
        const botonQuitar = document.createElement("button");
        botonQuitar.textContent = "Quitar";
        botonQuitar.className = "btn-quitar";
        botonQuitar.addEventListener("click", function (){
            quitar(producto.nombre);
        });
        
        fila.appendChild(texto);
        fila.appendChild(botonQuitar);
        lista.appendChild(fila);
});
if (carrito.length === 0) {
    const vacio = document.createElement("li");
    vacio.textContent = "Tu carrito está vacío.";
    lista.appendChild(vacio);
}
contador.textContent = unidades;
        totalTexto.textContent = "Total: " + formatoQ(total);
        guardar();
    }
    
    // BOTONES DE COMPRA
    
document.querySelectorAll(".boton-compra").forEach(function (boton){
    boton.addEventListener("click", function(){
        agregar(boton.dataset.nombre, Number(boton.dataset.precio));
        
        boton.textContent = "Agregado";
        setTimeout(function(){
            boton.textContent = "Comprar";
    }, 1000);
});
});

document.getElementById("btn-carrito").addEventListener("click", function(){
    panel.hidden = !panel.hidden;
});
document.getElementById("cerrar-carrito").addEventListener("click", function (){
    panel.hidden = true;
});

document.getElementById("vaciar-carrito").addEventListener("click", function (){
    carrito = [];
    actualizar ();
});

document.getElementById("pedir-whatsapp").addEventListener("click", function(){
    if (carrito.length === 0){
        alert("tu carrito está vacío. Agrega algo antes de pedir.");
        return;
    }
    let mensaje = "Hola, quiero hacer el siguiente pedido de Drop_XXI:\n\n";
    let total = 0;
    
    carrito.forEach(function (producto){
        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        mensaje += " - " + producto.nombre + " x " + producto.cantidad + " - " + formatoQ(subtotal) + "\n";
    });
 mensaje += "\nTotal:" + formatoQ(total);
 const enlace = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensaje);
 window.open(enlace, "_blank");
});
actualizar();

