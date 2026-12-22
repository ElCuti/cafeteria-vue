<script setup>
import { ingredientsGet } from "@/api/coffee";
import { onBeforeMount, ref } from "vue";
import cardcoffee from "@/components/cardcoffee.vue";
import { useCartaStore } from "@/store/carta";
import { storeToRefs } from "pinia";
const emit = defineEmits(["add"]);
const cartaStore = useCartaStore();

const { carta } = storeToRefs(cartaStore);
const { inicializarCarta } = cartaStore;

const ingredients = ref({});
onBeforeMount(async () => {
  await inicializarCarta();
  ingredients.value = await ingredientsGet();
  carta.value = carta.value.map((coffee) => {
    return {
      ...coffee,
      ingredients: coffee.ingredients.map((ingredient) => ingredients.value[ingredient]),
    };
  });
});
</script>

<template>
  <div class="container py-5">
    <h1>Carta</h1>
    <div class="row justify-content-center g-4">
      <div v-for="cafe in carta" :key="cafe.id" class="col-md-4 d-flex">
        <cardcoffee
          :id="cafe.id"
          :image="cafe.imageUrl"
          :title="cafe.title"
          :description="cafe.description"
          :ingredients="cafe.ingredients"
          :is-new="cafe.id == 2"
          :price="cafe.price"
          @add="() => emit('add')"
        />
      </div>
    </div>
  </div>
</template>
