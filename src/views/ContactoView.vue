<script setup>
import { computed, ref } from "vue";
import btncoffee from "../components/btncoffee.vue";

const nombre = ref("");
const email = ref("");
const mensaje = ref("");

const nombreEnviado = ref("");
const emailEnviado = ref("");

const formularioEnviado = ref(false);
const errorFormulario = ref(false);
const colorTextForm = computed(() => (!errorFormulario.value ? "green" : "red"));

const enviarFormulario = () => {
  if (nombre.value !== "" && email.value !== "" && mensaje.value !== "") {
    nombreEnviado.value = nombre.value;
    emailEnviado.value = email.value;

    formularioEnviado.value = true;
    errorFormulario.value = false;

    nombre.value = "";
    email.value = "";
    mensaje.value = "";
  } else {
    errorFormulario.value = true;
    formularioEnviado.value = false;
  }
};
</script>

<template>
  <div class="container">
    <div class="row text-start pt-5">
      <div class="col-12 col-sm-6 mb-4 d-flex flex-column">
        <h1>
          <b>Hablemos</b>
        </h1>
        <p>
          ¿Tienes alguna pregunta sobre nuestros orígenes, quieres reservar un espacio para un
          evento o simplemente saludarnos? Escríbenos.
        </p>
        <div>
          <p v-if="formularioEnviado" class="textForm">
            ¡Formulario enviado! Muchas gracias {{ nombreEnviado }} por enviar su formulario, le
            comunicaremos nuestra respuesta a
            {{ emailEnviado }}
          </p>
          <p v-else-if="errorFormulario" class="textForm">
            ¡Error en el formulario! Has dejado un campo sin rellenar, procure rellenar todos los
            parametros
          </p>
        </div>

        <div class="contact-brand my-auto py-4 d-flex justify-content-center align-items-center">
          <div class="contact-logo-ring">
            <svg
              class="contact-logo"
              width="210"
              height="210"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Logo de Slow Roast"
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
          </div>
        </div>
      </div>
      <div class="col-12 col-sm-6 mb-4">
        <div class="card">
          <div class="card-body">
            <div class="mb-3">
              <label for="NombreInput" class="form-label">Nombre</label>
              <input id="NombreInput" v-model="nombre" type="text" class="form-control" />
            </div>
            <div class="mb-3">
              <label for="EmailInput" class="form-label">Email</label>
              <input id="EmailInput" v-model="email" type="email" class="form-control" />
            </div>
            <div class="mb-3">
              <label for="MensajeInput" class="form-label">Mensaje</label>
              <textarea id="MensajeInput" v-model="mensaje" class="form-control" rows="6" />
            </div>
            <btncoffee color="Primary" size="lg" @click="enviarFormulario">
              Enviar <i class="bi bi-arrow-down" />
            </btncoffee>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.textForm {
  color: v-bind(colorTextForm);
}

.contact-logo-ring {
  padding: 20px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(241, 233, 215, 0.9) 0%, rgba(245, 242, 237, 0.35) 65%, transparent 100%);
  border: 1px dashed rgba(201, 138, 88, 0.55);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.contact-logo-ring:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 14px 28px rgba(62, 39, 35, 0.12);
}

.contact-logo {
  display: block;
  max-width: 100%;
  height: auto;
  filter: drop-shadow(0 8px 16px rgba(62, 39, 35, 0.14));
}
</style>
