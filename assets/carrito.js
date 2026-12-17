// ======================================
// CARRITO DE COMPRAS - MINIMARKET JULIACA
// ======================================

// Recuperar carrito guardado en el navegador
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar los cambios del carrito
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Agregar productos al carrito
function agregarProducto(id, nombre, precio) {

    const productoExistente = carrito.find(
        producto => producto.id === id
    );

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

    // Actualizar contador del menú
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
        disminuir.addEventListener("click", () => {
            cambiarCantidad(producto.id, -1);
        });

        const aumentar = document.createElement("button");
        aumentar.textContent = "+";
        aumentar.addEventListener("click", () => {
            cambiarCantidad(producto.id, 1);
        });

        const eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";
        eliminar.addEventListener("click", () => {
            eliminarProducto(producto.id);
        });

        elemento.append(
            nombre,
            detalle,
            disminuir,
            aumentar,
            eliminar
        );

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

    carrito = carrito.filter(
        producto => producto.id !== id
    );

    guardarCarrito();
    mostrarCarrito();
}

// Vaciar carrito
function vaciarCarrito() {

    carrito = [];

    guardarCarrito();
    mostrarCarrito();
}

// Enviar pedido por WhatsApp
function enviarPedido() {

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    let mensaje =
        "Hola, MINIMARKET JULIACA. Quiero realizar este pedido:\n\n";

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

    const url =
        "https://wa.me/" + telefono +
        "?text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank");
}


// ======================================
// BUSCADOR Y FILTRO DE CATEGORÍAS
// ======================================

// Categoría seleccionada inicialmente
let categoriaSeleccionada = "todos";

// Buscar y filtrar productos
function filtrarProductos() {

    const buscador = document.getElementById("buscar-producto");
    const mensaje = document.getElementById("mensaje-busqueda");

    if (!buscador || !mensaje) return;

    const texto = buscador.value.toLowerCase().trim();

    const productos = document.querySelectorAll(".producto-card");

    let encontrados = 0;

    productos.forEach(producto => {

        const nombre = producto.querySelector("h3").textContent.toLowerCase();

        const descripcion = producto.querySelector("p").textContent.toLowerCase();

        const categoria = producto.dataset.categoria;

        // Comprobar si coincide con el texto
        const coincideTexto =
            nombre.includes(texto) ||
            descripcion.includes(texto);

        // Comprobar si coincide con la categoría
        const coincideCategoria =
            categoriaSeleccionada === "todos" ||
            categoria === categoriaSeleccionada;

        // Mostrar u ocultar producto
        if (coincideTexto && coincideCategoria) {

            producto.style.display = "";
            encontrados++;

        } else {

            producto.style.display = "none";

        }
    });

    // Mostrar mensaje de resultados
    if (encontrados === 0) {

        mensaje.textContent =
            "No encontramos productos con esos criterios.";

    } else {

        mensaje.textContent =
            "Productos encontrados: " + encontrados;

    }
}


// ======================================
// ACTIVAR FUNCIONES AL CARGAR LA PÁGINA
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    // Botones para agregar productos
    document.querySelectorAll(".agregar-carrito").forEach(boton => {

        boton.addEventListener("click", function() {

            const id = this.dataset.id;
            const nombre = this.dataset.nombre;
            const precio = Number(this.dataset.precio);

            agregarProducto(id, nombre, precio);
        });
    });

    // Botón para vaciar carrito
    document.getElementById("vaciar-carrito")
        ?.addEventListener("click", vaciarCarrito);

    // Botón para enviar pedido
    document.getElementById("enviar-whatsapp")
        ?.addEventListener("click", enviarPedido);

    // Activar buscador
    const buscador = document.getElementById("buscar-producto");

    if (buscador) {
        buscador.addEventListener("input", filtrarProductos);
    }

    // Activar botones de categorías
    const botones = document.querySelectorAll(".filtro-btn");

    botones.forEach(boton => {

        boton.addEventListener("click", function() {

            categoriaSeleccionada = this.dataset.categoria;

            // Quitar selección anterior
            botones.forEach(btn => {
                btn.classList.remove("activo");
            });

            // Activar botón seleccionado
            this.classList.add("activo");

            // Aplicar filtro
            filtrarProductos();
        });
    });

    // Mostrar carrito al iniciar
    mostrarCarrito();

});


