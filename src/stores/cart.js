import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

export const useCartStore = defineStore('cart', () => {
    const savedCart = localStorage.getItem('cart_selection');
    const initialState = savedCart ? JSON.parse(savedCart) : {
        eventId: null,
        categoryId: null,
        seats: [],
        removedSeats: [], 
        totalPrice: 0
    };

    const selection = ref(initialState);

    watch(selection, (newVal) => {
        localStorage.setItem('cart_selection', JSON.stringify(newVal));
    }, { deep: true });

    function setSelection(data) {
        selection.value = { ...selection.value, ...data };
    }

    function clearCart() {
        selection.value = {
            eventId: null,
            categoryId: null,
            seats: [],
            removedSeats: [],
            totalPrice: 0
        };
        localStorage.removeItem('cart_selection');
    }

    return { selection, setSelection, clearCart };
});
