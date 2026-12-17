---
layout: default
title: Catálogo
permalink: /catalogo/
---

<section class="seccion-productos">
  <h1>🛒 Nuestro catálogo</h1>
  <p class="subtitulo">
    Encuentra tus productos favoritos en MINIMARKET JULIACA.
  </p>

  <div class="productos-grid">

    <article class="producto-card">
      <img src="{{ '/assets/images/inca-kola.jpg' | relative_url }}" alt="Inca Kola 500 ml">
      <h3>Inca Kola 500 ml</h3>
      <p>Bebida gaseosa.</p>
      <strong>S/ 2.50</strong>
      <button class="boton-verde agregar-carrito"
        data-id="inca-kola"
        data-nombre="Inca Kola 500 ml"
        data-precio="2.50">
        Agregar al carrito
      </button>
    </article>

    <article class="producto-card">
      <img src="{{ '/assets/images/arroz-costeno.jpg' | relative_url }}" alt="Arroz Costeño 1 kg">
      <h3>Arroz Costeño 1 kg</h3>
      <p>Arroz extra.</p>
      <strong>S/ 4.50</strong>
      <button class="boton-verde agregar-carrito"
        data-id="arroz-costeno"
        data-nombre="Arroz Costeño 1 kg"
        data-precio="4.50">
        Agregar al carrito
      </button>
    </article>

    <article class="producto-card">
      <img src="{{ '/assets/images/leche-gloria.jpg' | relative_url }}" alt="Leche Gloria 400 g">
      <h3>Leche Gloria 400 g</h3>
      <p>Leche evaporada.</p>
      <strong>S/ 4.20</strong>
      <button class="boton-verde agregar-carrito"
        data-id="leche-gloria"
        data-nombre="Leche Gloria 400 g"
        data-precio="4.20">
        Agregar al carrito
      </button>
    </article>

    <article class="producto-card">
      <img src="{{ '/assets/images/galletas-casino.jpg' | relative_url }}" alt="Galletas Casino">
      <h3>Galletas Casino</h3>
      <p>Galletas de chocolate.</p>
      <strong>S/ 1.50</strong>
      <button class="boton-verde agregar-carrito"
        data-id="galletas-casino"
        data-nombre="Galletas Casino"
        data-precio="1.50">
        Agregar al carrito
      </button>
    </article>

  </div>
</section>

<section class="seccion-carrito" id="carrito">
  <h2>🛒 Mi carrito de compras</h2>

  <div id="lista-carrito">
    <p>Tu carrito está vacío.</p>
  </div>

  <h3 id="total-carrito">Total: S/ 0.00</h3>

  <div class="acciones-carrito">
    <button id="vaciar-carrito" class="boton-vaciar">
      Vaciar carrito
    </button>

    <button id="enviar-whatsapp" class="boton-pedido">
      Enviar pedido por WhatsApp
    </button>
  </div>
</section>

<script src="{{ '/assets/carrito.js' | relative_url }}" defer></script>
