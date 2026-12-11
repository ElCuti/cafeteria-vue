<script setup>
import { ref, onMounted, computed } from "vue";
import { RouterLink, RouterView } from "vue-router";
import btncoffee from "./components/btncoffee.vue";
import { getCart } from "@/api/cart.js";
import { provide } from "vue";

provide("refrescarCarrito", initCarrito);

const carrito = ref([]);
onMounted(() => {
  initCarrito();
});

function initCarrito() {
  carrito.value = getCart();
}

const cantidad = computed(() => {
  return carrito.value.reduce((accumulator, currentValue) => accumulator + currentValue.amount, 0);
});

const animando = ref(false);

function onAdd() {
  initCarrito();
  animando.value = false;
  requestAnimationFrame(() => (animando.value = true));
}
</script>

<template>
  <div class="d-flex flex-column min-vh-100">
    <header class="Encabezado sticky-top">
      <nav class="d-flex justify-content-between align-items-center px-4 py-2">
        <div class="p-3">
          <RouterLink to="/" class="brandLink d-inline-flex align-items-center gap-2">
            <svg
              class="brandLogo"
              width="42"
              height="42"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="29" fill="#F1E9D7" stroke="#3E2723" stroke-width="2.5" />
              <circle
                cx="32"
                cy="32"
                r="25"
                stroke="#C98A58"
                stroke-width="1.3"
                stroke-dasharray="3 2"
              />
              <line
                x1="32"
                y1="10"
                x2="32"
                y2="13"
                stroke="#C98A58"
                stroke-width="2.2"
                stroke-linecap="round"
              />
              <line
                x1="21"
                y1="13"
                x2="23"
                y2="15.5"
                stroke="#C98A58"
                stroke-width="2.2"
                stroke-linecap="round"
              />
              <line
                x1="43"
                y1="13"
                x2="41"
                y2="15.5"
                stroke="#C98A58"
                stroke-width="2.2"
                stroke-linecap="round"
              />
              <path
                d="M20 28C20 21.3726 25.3726 16 32 16C38.6274 16 44 21.3726 44 28H20Z"
                fill="#C98A58"
              />
              <path
                d="M15 28H47V33C47 41.8366 39.8366 49 31 49C22.1634 49 15 41.8366 15 33V28Z"
                fill="#3E2723"
              />
              <path
                d="M46 31H49.5C52 31 54 33 54 35.5C54 38 52 40 49.5 40H45.5"
                stroke="#3E2723"
                stroke-width="2.8"
                stroke-linecap="round"
              />
              <text
                x="31"
                y="43"
                text-anchor="middle"
                fill="#F5F2ED"
                font-family="'Libre Caslon Text', Georgia, serif"
                font-weight="700"
                font-size="15.5"
                letter-spacing="1"
              >
                SR
              </text>
            </svg>
            <h3 class="fuenteEncabezado mb-0">Slow Roast</h3>
          </RouterLink>
        </div>
        <div class="p-2 flex-center fuenteEncabezado">
          <RouterLink to="/" class="p-2 navText"> Inicio </RouterLink>
          <RouterLink to="/carta" class="p-2 navText"> Menu </RouterLink>
          <RouterLink to="/contacto" class="p-2 navText"> Contacto </RouterLink>
        </div>
        <div class="p-2">
          <RouterLink to="/carrito">
            <btncoffee
              class="cart-btn"
              :class="{ 'is-bumping': animando }"
              color="Primary"
              size="lg"
              @animationend="animando = false"
            >
              {{ cantidad }} <i class="bi bi-cart" />
            </btncoffee>
          </RouterLink>
        </div>
      </nav>
    </header>

    <main>
      <RouterView @add="onAdd" />
    </main>

    <footer class="mt-auto py-4 text-white">
      <div class="container">
        <div class="row text-start">
          <div class="col-md-4 mb-4 mb-md-0">
            <div class="d-inline-flex align-items-center gap-2 mb-3">
              <svg
                width="36"
                height="36"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle
                  cx="32"
                  cy="32"
                  r="29"
                  fill="#2C1E16"
                  stroke="#C98A58"
                  stroke-width="2.2"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  stroke="#C98A58"
                  stroke-width="1.2"
                  stroke-dasharray="3 2"
                />
                <line
                  x1="32"
                  y1="10"
                  x2="32"
                  y2="13"
                  stroke="#C98A58"
                  stroke-width="2.2"
                  stroke-linecap="round"
                />
                <line
                  x1="21"
                  y1="13"
                  x2="23"
                  y2="15.5"
                  stroke="#C98A58"
                  stroke-width="2.2"
                  stroke-linecap="round"
                />
                <line
                  x1="43"
                  y1="13"
                  x2="41"
                  y2="15.5"
                  stroke="#C98A58"
                  stroke-width="2.2"
                  stroke-linecap="round"
                />
                <path
                  d="M20 28C20 21.3726 25.3726 16 32 16C38.6274 16 44 21.3726 44 28H20Z"
                  fill="#C98A58"
                />
                <path
                  d="M15 28H47V33C47 41.8366 39.8366 49 31 49C22.1634 49 15 41.8366 15 33V28Z"
                  fill="#F5F2ED"
                />
                <path
                  d="M46 31H49.5C52 31 54 33 54 35.5C54 38 52 40 49.5 40H45.5"
                  stroke="#F5F2ED"
                  stroke-width="2.8"
                  stroke-linecap="round"
                />
                <text
                  x="31"
                  y="43"
                  text-anchor="middle"
                  fill="#3E2723"
                  font-family="'Libre Caslon Text', Georgia, serif"
                  font-weight="700"
                  font-size="15.5"
                  letter-spacing="1"
                >
                  SR
                </text>
              </svg>
              <h4 class="fuenteEncabezado fw-bold mb-0">Slow Roast</h4>
            </div>
            <p>
              Artesanía en cada taza. Un espacio para detener el tiempo y disfrutar del buen café.
            </p>
          </div>

          <div class="col-md-4 mb-4 mb-md-0">
            <h6 class="text-uppercase fw-bold mb-3 textFooter">Visítanos</h6>
            <p class="mb-1">Calle del Código 404, Madrid</p>
            <p class="mb-1 pt-3">Lunes a Sábado</p>
            <p class="mb-0">08:00 - 19:00</p>
          </div>

          <div class="col-md-4">
            <h6 class="text-uppercase fw-bold mb-3 textFooter">Legal</h6>
            <a href="#" class="d-block mb-1 legalText">Privacy Policy</a>
            <a href="#" class="d-block mb-1 legalText">Terms of Service</a>
            <a href="#" class="d-block mb-0 legalText">Accessibility</a>
          </div>
        </div>

        <hr class="mt-4 mb-3" style="border-color: #f5f2ed" />
        <div>
          <div class="col-12 text-start textFooter">
            © 2026 Slow Roast Coffee. Crafted for your morning ritual.
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
html {
  scrollbar-gutter: stable;
}
footer {
  text-align: center;
  padding: 5px;
  background-color: #3e2723;
}

.Encabezado {
  background-color: #f5f2ed;
}

.brandLink {
  color: #2c1e16;
  text-decoration: none;
}

.brandLogo {
  transition: transform 0.25s ease;
}

.brandLink:hover .brandLogo {
  transform: scale(1.06);
}

.fuenteEncabezado {
  font-family: "Libre Caslon Text", serif;
}

.fuenteTexto {
  font-family: "DM Sans", serif;
}

.textFooter {
  font-size: 12px;
  color: gray;
}

.navText {
  color: #2c1e16;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 6px;
  transition:
    color 0.3s ease,
    text-decoration-color 0.3s ease;
}

.navText:hover {
  color: #c98a58;
  text-decoration-color: #c98a58;
}

.legalText {
  color: white;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 6px;
  transition:
    color 0.3s ease,
    text-decoration-color 0.3s ease;
}

.legalText:hover {
  color: #c98a58;
  text-decoration-color: #c98a58;
}

.cart-btn {
  position: relative;
  transform-origin: center;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.cart-btn.is-bumping {
  animation: cart-bump 0.6s cubic-bezier(0.28, 0.84, 0.42, 1);
}

.cart-btn.is-bumping::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 2px solid #c98a58;
  animation: cart-ping 0.6s ease-out;
}

.cart-btn.is-bumping .bi-cart {
  display: inline-block;
  animation: cart-tilt 0.6s ease;
}

@keyframes cart-bump {
  0% {
    transform: scale(1) rotate(0deg);
    box-shadow: 0 0 0 0 rgba(201, 138, 88, 0.65);
  }
  25% {
    transform: scale(0.9) rotate(-6deg);
    box-shadow: 0 0 0 6px rgba(201, 138, 88, 0.28);
  }
  50% {
    transform: scale(1.15) rotate(4deg);
    box-shadow: 0 0 0 12px rgba(201, 138, 88, 0);
  }
  75% {
    transform: scale(1.05) rotate(-2deg);
  }
  100% {
    transform: scale(1) rotate(0deg);
    box-shadow: 0 0 0 0 rgba(201, 138, 88, 0);
  }
}

@keyframes cart-ping {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

@keyframes cart-tilt {
  0%,
  100% {
    transform: rotate(0);
  }
  30% {
    transform: rotate(-15deg);
  }
  60% {
    transform: rotate(10deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cart-btn.is-bumping,
  .cart-btn.is-bumping::after,
  .cart-btn.is-bumping .bi-cart {
    animation: none;
  }
}
</style>
