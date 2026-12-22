import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { useCartaStore } from "@/store/carta";
import { storeToRefs } from "pinia";
import { getCoffeePrice } from "@/constants/coffeePrices";
import { getCart, deleteCart } from "@/api/cart.js";
import { removeCart, addProduct, removeProduct } from "@/api/cart";
export const useCartStore = defineStore("cart", () => {
  const carrito = ref([]);
  const cartaStore = useCartaStore();
  const { carta } = storeToRefs(cartaStore);

  const itemsCarrito = computed(() => {
    if (carta.value?.length == 0) return [];

    return carrito.value.map((item) => {
      const pos = carta.value.findIndex((producto) => producto.id === item.id);
      if (pos === -1) {
        console.warn("No encuentro el producto en la carta");
        return;
      }
      let productoCarrito = {
        id: item.id,
        image: carta.value[pos].imageUrl,
        title: carta.value[pos].title,
        price: item.price,
        amount: item.amount,
      };
      return productoCarrito;
    });
  });
  const totalPrice = computed(() => {
    let precioTotal = 0;
    for (const producto of carrito.value) {
      precioTotal += getCoffeePrice(producto.id) * producto.amount;
    }
    return precioTotal;
  });
  function initCarrito() {
    carrito.value = getCart();
  }
  function eliminarCarrito() {
    deleteCart();
    initCarrito();
  }
  function agregarProducto(id) {
    addProduct(id);
    initCarrito();
  }
  function eliminarProducto(id) {
    removeProduct(id);
    initCarrito();
  }
  function eliminar(id) {
    removeCart(id);
    initCarrito();
  }

  const cantidad = computed(() => {
    return carrito.value.reduce(
      (accumulator, currentValue) => accumulator + currentValue.amount,
      0
    );
  });
  return {
    carrito,
    itemsCarrito,
    totalPrice,
    initCarrito,
    eliminarCarrito,
    cantidad,
    agregarProducto,
    eliminarProducto,
    eliminar,
  };
});
