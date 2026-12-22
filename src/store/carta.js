import { ref } from "vue";
import { defineStore } from "pinia";
import { coffeGet } from "@/api/coffee";

export const useCartaStore = defineStore("carta", () => {
  const carta = ref([]);
  async function inicializarCarta() {
    if (carta.value.length === 0) carta.value = await coffeGet();
  }
  return { carta, inicializarCarta };
});
