// ======================================
// CARRITO DE COMPRAS - MINIMARKET JULIACA
// ======================================

// Recuperar el carrito guardado en el navegador
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar los cambios del carrito
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Agregar productos al carrito
function agregarProducto(id, nombre, precio) {

    const productoExistente = carrito.find(producto => producto.id === id);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            id: id,
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }

    guardarCarrito();
    mostrarCarrito();

    alert(nombre + " agregado al carrito.");
}

// Mostrar productos del carrito
function mostrarCarrito() {

    const lista = document.getElementById("lista-carrito");
    const totalElemento = document.getElementById("total-carrito");
// Actualizar contador de productos del menú
const contador = document.getElementById("contador-carrito");

if (contador) {
    const cantidadTotal = carrito.reduce(
        (suma, producto) => suma + producto.cantidad,
        0
    );

    contador.textContent = cantidadTotal;
}

    if (!lista || !totalElemento) return;

    lista.innerHTML = "";

    if (carrito.length === 0) {
        lista.innerHTML = "<p>Tu carrito está vacío.</p>";
        totalElemento.textContent = "Total: S/ 0.00";
        return;
    }

    let total = 0;

    carrito.forEach(producto => {

        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;

        const elemento = document.createElement("div");
        elemento.className = "item-carrito";

        const nombre = document.createElement("strong");
        nombre.textContent = producto.nombre;

        const detalle = document.createElement("p");
        detalle.textContent =
            "S/ " + producto.precio.toFixed(2) +
            " x " + producto.cantidad +
            " = S/ " + subtotal.toFixed(2);

        const disminuir = document.createElement("button");
        disminuir.textContent = "−";
        disminuir.addEventListener("click", () => cambiarCantidad(producto.id, -1));

        const aumentar = document.createElement("button");
        aumentar.textContent = "+";
        aumentar.addEventListener("click", () => cambiarCantidad(producto.id, 1));

        const eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";
        eliminar.addEventListener("click", () => eliminarProducto(producto.id));

        elemento.append(nombre, detalle, disminuir, aumentar, eliminar);
        lista.appendChild(elemento);
    });

    totalElemento.textContent = "Total: S/ " + total.toFixed(2);
}

// Aumentar o disminuir cantidades
function cambiarCantidad(id, cambio) {

    const producto = carrito.find(item => item.id === id);

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        carrito = carrito.filter(item => item.id !== id);
    }

    guardarCarrito();
    mostrarCarrito();
}

// Eliminar un producto
function eliminarProducto(id) {

    carrito = carrito.filter(producto => producto.id !== id);

    guardarCarrito();
    mostrarCarrito();
}

// Vaciar todo el carrito
function vaciarCarrito() {

    carrito = [];

    guardarCarrito();
    mostrarCarrito();
}

// Enviar pedido completo por WhatsApp
function enviarPedido() {

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    let mensaje = "Hola, MINIMARKET JULIACA. Quiero realizar este pedido:\n\n";

    let total = 0;

    carrito.forEach(producto => {

        const subtotal = producto.precio * producto.cantidad;
        total += subtotal;

        mensaje +=
            producto.nombre +
            " - Cantidad: " + producto.cantidad +
            " - Subtotal: S/ " + subtotal.toFixed(2) + "\n";
    });

    mensaje += "\nTOTAL: S/ " + total.toFixed(2);
    mensaje += "\n\nPor favor, confirmen mi pedido. Gracias.";

    const telefono = "51974293013";

    const url = "https://wa.me/" + telefono +
        "?text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank");
}

// Activar los botones y mostrar el carrito
document.addEventListener("DOMContentLoaded", function() {

    document.querySelectorAll(".agregar-carrito").forEach(boton => {

        boton.addEventListener("click", function() {

            const id = this.dataset.id;
            const nombre = this.dataset.nombre;
            const precio = Number(this.dataset.precio);

            agregarProducto(id, nombre, precio);
        });
    });

    document.getElementById("vaciar-carrito")
        ?.addEventListener("click", vaciarCarrito);

    document.getElementById("enviar-whatsapp")
        ?.addEventListener("click", enviarPedido);

    mostrarCarrito();
});
