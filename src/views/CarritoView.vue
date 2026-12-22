<script setup>
import { onMounted, onBeforeMount } from "vue";
import cardCart from "@/components/cardCart.vue";
import totalCart from "@/components/totalCart.vue";
import { useCartaStore } from "@/store/carta";
import { useCartStore } from "@/store/cart";
import { storeToRefs } from "pinia";

const cartaStore = useCartaStore();

const { inicializarCarta } = cartaStore;
const cartStore = useCartStore();
const { totalPrice, itemsCarrito } = storeToRefs(cartStore);
const { initCarrito, eliminarCarrito } = cartStore;
onBeforeMount(async () => {
  await inicializarCarta();
});

onMounted(() => {
  initCarrito();
});
</script>
<template>
  <div class="container py-5">
    <div class="d-flex align-items-center mb-5">
      <h1 class="">Carrito</h1>
      <button type="button" class="ms-5 btn btn-sm btn-outline-danger" @click="eliminarCarrito()">
        Vaciar carrito
      </button>
    </div>
    <div class="container">
      <div class="row">
        <div class="col-lg-8">
          <p v-if="itemsCarrito.length === 0">Todavía no has añadido nada al carrito!</p>
          <cardCart
            v-for="cafe in itemsCarrito"
            v-else
            :id="cafe.id"
            :key="cafe.id"
            :title="cafe.title"
            :image="cafe.image"
            :price="cafe.price"
            :amount="cafe.amount"
          />
        </div>
        <div class="col-lg-4">
          <totalCart :total="totalPrice" />
        </div>
      </div>
    </div>
  </div>
</template>
