<template>
   <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-8">Koltuk Seçimi</h1>
      <div class="flex flex-col md:flex-row gap-8">
         <!-- Seat Map -->
         <div class="flex-grow bg-white p-8 rounded-xl shadow border overflow-auto">
            <div class="mb-8 text-center">
               <div class="w-full h-4 bg-gray-300 rounded mb-2"></div>
               <span class="text-sm text-gray-500 uppercase tracking-widest">Sahne</span>
            </div>

            <div class="grid gap-4 justify-center" v-if="!loading">
               <!-- Simplified Seat Grid -->
               <div v-for="row in seatRows" :key="row.name" class="flex gap-2 items-center">
                  <span class="w-8 font-bold text-gray-400">{{ row.name }}</span>
                  <div class="flex gap-2">
                     <button v-for="seat in row.seats" :key="seat.id" @click="toggleSeat(seat)"
                        :disabled="seat.isBooked" :class="[
                           'w-10 h-10 rounded-t-lg transition-colors border',
                           seat.isBooked ? 'bg-gray-300 cursor-not-allowed border-gray-300' :
                              isSelected(seat) ? 'bg-green-500 border-green-600 text-white' : 'bg-white border-blue-200 hover:border-blue-500 hover:bg-blue-50'
                        ]">
                        {{ seat.number }}
                     </button>
                  </div>
               </div>
            </div>
            <div v-else class="text-center py-12">Koltuklar Yükleniyor...</div>
         </div>

         <!-- Summary Side Panel -->
         <div class="w-full md:w-80">
            <div class="bg-white p-6 rounded-xl shadow border sticky top-24">
               <h3 class="text-xl font-bold mb-4">Seçiminiz</h3>
               <ul class="mb-6 space-y-2">
                  <li v-for="seat in selectedSeats" :key="seat.id"
                     class="flex justify-between items-center bg-gray-50 p-2 rounded">
                     <span>Sıra {{ seat.row }} - Koltuk {{ seat.number }}</span>
                     <button @click="toggleSeat(seat)" class="text-red-500 hover:text-red-700">&times;</button>
                  </li>
                  <li v-if="selectedSeats.length === 0" class="text-gray-500">Henüz koltuk seçilmedi</li>
               </ul>

               <div class="border-t pt-4 mb-6">
                  <div class="flex justify-between font-bold text-lg">
                     <span>Toplam</span>
                     <span>{{ totalPrice }} TRY</span>
                  </div>
               </div>

               <button @click="proceedToPayment" :disabled="selectedSeats.length === 0"
                  class="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
                  Ödemeye Geç
               </button>
            </div>
         </div>
      </div>
   </div>
</template>

<script setup>
   import { ref, computed, onMounted, watch } from 'vue';
   import { useRoute, useRouter } from 'vue-router';
   import { useCartStore } from '../stores/cart';
   import api from '../services/api';

   const route = useRoute();
   const router = useRouter();
   const cartStore = useCartStore();

   const loading = ref(true);
   const seats = ref([]);

   const selectedSeats = ref([]);

   const seatRows = computed(() => {
      const rows = {};
      seats.value.forEach(seat => {
         if (!rows[seat.row]) {
            rows[seat.row] = { name: seat.row, seats: [] };
         }
         rows[seat.row].seats.push(seat);
      });
      return Object.values(rows).sort((a, b) => a.name.localeCompare(b.name));
   });

   const fetchedPrice = ref(null);

   const TICKET_PRICE = computed(() => {
      return fetchedPrice.value;
   });

   const totalPrice = computed(() => {
      if (!TICKET_PRICE.value) {
         return selectedSeats.value.reduce((sum, seat) => sum + (seat.price || 0), 0);
      }
      return selectedSeats.value.length * TICKET_PRICE.value;
   });

   onMounted(async () => {
      if (cartStore.selection.eventId &&
         (cartStore.selection.eventId != route.params.eventId ||
            cartStore.selection.categoryId != route.params.categoryId)) {
         cartStore.clearCart();
      }

      if (cartStore.selection.seats.length > 0) {
         selectedSeats.value = [...cartStore.selection.seats];
      }

      try {
         const eventResponse = await api.getEvent(route.params.eventId);
         const eventData = eventResponse.data.data ? eventResponse.data.data : eventResponse.data;

         let priceFound = null;

         if (eventData && eventData.event_categories) {
            const category = eventData.event_categories.find(c => c.id == route.params.categoryId);
            if (category) {
               priceFound = category.price;
            }
         }

         if (priceFound === null) {
            const mockCategories = [
               { id: 1, name: 'General Admission', price: 50 },
               { id: 2, name: 'VIP', price: 150 },
            ];
            const mockCat = mockCategories.find(c => c.id == route.params.categoryId);
            if (mockCat) {
               priceFound = mockCat.price;
            }
         }

         fetchedPrice.value = priceFound !== null ? priceFound : 50;
      } catch (err) {
         console.error('Error fetching event details for price', err);
         const mockCategories = [
            { id: 1, name: 'General Admission', price: 50 },
            { id: 2, name: 'VIP', price: 150 },
         ];
         const mockCat = mockCategories.find(c => c.id == route.params.categoryId);
         fetchedPrice.value = mockCat ? mockCat.price : 50;
      }

      try {
         const response = await api.getSeatPlan(route.params.eventId, route.params.categoryId);
         const seatsData = response.data.data || [];
         seats.value = seatsData.map(item => ({
            id: item.id,
            row: item.row,
            number: item.seat,
            isBooked: item.isBooked
         }));
      } catch (error) {
         console.error('Error fetching seats', error);
         seats.value = [
            { id: 1, row: 'A', number: 1, isBooked: false },
            { id: 2, row: 'A', number: 2, isBooked: true },
            { id: 3, row: 'A', number: 3, isBooked: false },
            { id: 4, row: 'A', number: 4, isBooked: false },
            { id: 5, row: 'B', number: 1, isBooked: false },
            { id: 6, row: 'B', number: 2, isBooked: false },
            { id: 7, row: 'B', number: 3, isBooked: false },
            { id: 8, row: 'B', number: 4, isBooked: true },
         ];
      } finally {
         loading.value = false;
      }
   });

   watch(selectedSeats, (newSeats) => {
      const seatsWithPrice = newSeats.map(s => ({
         ...s,
         price: TICKET_PRICE.value !== null ? TICKET_PRICE.value : (s.price || 50),
         currency: 'TRY',
         eventId: route.params.eventId,
         categoryId: route.params.categoryId
      }));

      const currentTotal = TICKET_PRICE.value !== null
         ? newSeats.length * TICKET_PRICE.value
         : seatsWithPrice.reduce((acc, seat) => acc + seat.price, 0);

      cartStore.setSelection({
         eventId: route.params.eventId,
         categoryId: route.params.categoryId,
         seats: seatsWithPrice,
         totalPrice: currentTotal,
      });
   }, { deep: true });

   watch(fetchedPrice, (newPrice) => {
      if (newPrice !== null && selectedSeats.value.length > 0) {
         selectedSeats.value.forEach(seat => {
            seat.price = newPrice;
         });
      }
   });

   const isSelected = (seat) => {
      return selectedSeats.value.find(s => s.id === seat.id);
   };

   const toggleSeat = (seat) => {
      if (seat.isBooked) return;

      if (isSelected(seat)) {
         selectedSeats.value = selectedSeats.value.filter(s => s.id !== seat.id);
      } else {
         selectedSeats.value.push(seat);
      }
   };

   const proceedToPayment = () => {
      router.push({ name: 'payment' });
   };
</script>
