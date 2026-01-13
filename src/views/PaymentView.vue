<template>
   <div class="container mx-auto px-4 py-8 max-w-4xl">
      <h1 class="text-3xl font-bold mb-8 text-center">Ödeme Bilgileri</h1>

      <div v-if="cartStore.selection.seats.length === 0" class="text-center">
         <div class="bg-yellow-50 text-yellow-800 p-4 rounded mb-4">
            Sepetiniz boş. Lütfen önce koltuk seçiniz.
         </div>
         <router-link to="/events" class="text-blue-600 hover:underline">Etkinliklere Git</router-link>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-8">

         <!-- Left Column: Visual Card -->
         <div class="space-y-6 perspective-[1000px]">
            <!-- Card Preview Container -->
            <div class="relative w-full h-56 transition-transform duration-700 preserve-3d"
               :class="{ 'rotate-y-180': isFlipped }">
               <!-- FRONT FACE -->
               <div
                  class="absolute w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl text-white p-6 flex flex-col justify-between overflow-hidden backface-hidden">
                  <!-- Background Decoration -->
                  <div class="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                  <div class="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl">
                  </div>

                  <div class="flex justify-between items-start z-10">
                     <div class="w-12 h-8 bg-gradient-to-r from-yellow-400 to-yellow-200 rounded-md shadow-inner"></div>
                     <div class="text-xl font-bold italic opacity-80">RastgeleBank</div>
                  </div>

                  <div class="z-10 mt-4">
                     <label class="text-xs text-gray-400 uppercase tracking-widest block mb-1">Kart Numarası</label>
                     <div class="text-2xl font-mono tracking-widest shadow-black drop-shadow-md">
                        {{ formattedCardNumber || '#### #### #### ####' }}
                     </div>
                  </div>

                  <div class="flex justify-between items-end z-10">
                     <div>
                        <label class="text-xs text-gray-400 uppercase tracking-widest block mb-1">Kart Sahibi</label>
                        <div class="font-medium uppercase tracking-wider truncate w-48">
                           {{ (form.customer_name && form.customer_surname) ? form.customer_name + ' ' +
                              form.customer_surname : 'AD SOYAD' }}
                        </div>
                     </div>
                     <div class="flex flex-col items-end">
                        <label class="text-xs text-gray-400 uppercase tracking-widest block mb-1">SKT</label>
                        <div class="font-mono">
                           {{ String(form.cc_exp_month).padStart(2, '0') || 'MM' }}/{{
                              String(form.cc_exp_year).slice(-2) || 'YY' }}
                        </div>
                     </div>
                  </div>
               </div>

               <div
                  class="absolute w-full h-full bg-gradient-to-bl from-gray-800 to-gray-900 rounded-2xl shadow-2xl text-white overflow-hidden backface-hidden rotate-y-180">
                  <div class="w-full h-10 bg-black mt-6 opacity-80"></div>
                  <div class="px-6 mt-6">
                     <label class="text-xs text-gray-400 uppercase tracking-widest block mb-1 text-right">CVV</label>
                     <div
                        class="w-full h-10 bg-white text-gray-900 flex items-center justify-end px-3 font-mono text-xl font-bold rounded">
                        {{ form.cc_cvv || '***' }}
                     </div>
                  </div>
                  <div class="px-6 mt-4 opacity-50 text-xs">
                     Bu kart sadece test amaçlıdır. Geçerli bir ödeme aracı değildir.
                  </div>
               </div>
            </div>

            <div class="bg-gray-50 p-6 rounded-xl border border-gray-200">
               <h3 class="font-bold text-gray-700 mb-4">Sipariş Özeti</h3>

               <!-- Active Ticket List -->
               <div class="mb-4 max-h-48 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                  <div v-for="(seat, index) in filteredSeats" :key="seat.id"
                     class="flex justify-between items-center bg-white p-2 rounded border border-gray-100 text-sm shadow-sm group">
                     <div class="flex items-center">
                        <span
                           class="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold mr-2">{{
                              index + 1 }}</span>
                        <span class="text-gray-700">Sıra {{ seat.row }}, Koltuk {{ seat.number }}</span>
                     </div>
                     <div class="flex items-center gap-3">
                        <span class="font-bold text-gray-900">{{ seat.price || "-" }} {{ seat.currency || 'TRY'
                        }}</span>
                        <button @click="removeTicket(seat)" class="text-gray-400 hover:text-red-500 transition p-1"
                           title="Bileti Sil">
                           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                 d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16">
                              </path>
                           </svg>
                        </button>
                     </div>
                  </div>
                  <div v-if="filteredSeats.length === 0" class="text-gray-500 text-center py-2 text-sm italic">
                     Sepette bilet kalmadı.
                  </div>
               </div>

               <!-- Removed Tickets Section -->
               <div v-if="filteredRemovedSeats.length > 0" class="mb-4 pt-4 border-t border-gray-200">
                  <h4 class="text-xs font-bold text-red-500 uppercase tracking-widest mb-2">Silinen Biletler</h4>
                  <div class="space-y-2">
                     <div v-for="(seat, index) in filteredRemovedSeats" :key="seat.id"
                        class="flex justify-between items-center bg-red-50 p-2 rounded border border-red-100 text-sm opacity-75 hover:opacity-100 transition">
                        <div class="flex items-center">
                           <span class="text-gray-500 line-through">Sıra {{ seat.row }}, Koltuk {{ seat.number
                              }}</span>
                        </div>
                        <button @click="restoreTicket(seat)"
                           class="text-blue-600 hover:text-blue-800 text-xs font-bold px-2 py-1 bg-white rounded border border-blue-200 hover:bg-blue-50 transition flex items-center">
                           <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                 d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"></path>
                           </svg>
                           Geri Al
                        </button>
                     </div>
                  </div>
               </div>

               <div class="flex justify-between text-sm text-gray-600 mb-1 pt-2 border-t border-gray-200">
                  <span>Toplam Bilet</span>
                  <span>{{ cartStore.selection.seats.length }} Adet</span>
               </div>
               <div class="flex justify-between font-bold text-lg text-gray-900 pt-1">
                  <span>Toplam Tutar</span>
                  <span>{{ cartStore.selection.totalPrice }} TRY</span>
               </div>
            </div>

            <button @click="fillRandomData" type="button"
               class="w-full py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2">
               <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                     d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z">
                  </path>
               </svg>
               Rastgele Kart Oluştur
            </button>
         </div>

         <!-- Right Column: Form -->
         <div class="bg-white p-8 rounded-xl shadow-lg border">
            <form @submit.prevent="submitPayment" class="space-y-5">
               <div v-if="error" class="bg-red-50 text-red-700 p-4 rounded border border-red-200 text-sm">
                  {{ error }}
               </div>

               <div class="grid grid-cols-2 gap-4">
                  <div class="col-span-1">
                     <label class="block text-sm font-medium text-gray-700 mb-1">Ad</label>
                     <input v-model="form.customer_name" required type="text"
                        class="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border uppercase"
                        placeholder="AHMET">
                  </div>
                  <div class="col-span-1">
                     <label class="block text-sm font-medium text-gray-700 mb-1">Soyad</label>
                     <input v-model="form.customer_surname" required type="text"
                        class="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border uppercase"
                        placeholder="YILMAZ">
                  </div>
               </div>

               <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">E-posta</label>
                  <input v-model="form.customer_email" @input="handleEmailInput" required type="email"
                     class="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border"
                     placeholder="ornek@email.com">
               </div>

               <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Kart Numarası</label>
                  <input v-model="form.cc_number" @input="formatCardNumber" maxlength="19" required type="text"
                     class="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border font-mono tracking-wide"
                     placeholder="0000 0000 0000 0000">
               </div>

               <div class="grid grid-cols-3 gap-4">
                  <div class="col-span-1">
                     <label class="block text-sm font-medium text-gray-700 mb-1">Ay</label>
                     <select v-model="form.cc_exp_month" required
                        class="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border">
                        <option value="" disabled>Ay</option>
                        <option v-for="n in 12" :key="n" :value="n">{{ String(n).padStart(2, '0') }}</option>
                     </select>
                  </div>

                  <div class="col-span-1">
                     <label class="block text-sm font-medium text-gray-700 mb-1">Yıl</label>
                     <select v-model="form.cc_exp_year" required
                        class="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border">
                        <option value="" disabled>Yıl</option>
                        <option v-for="n in 10" :key="n" :value="new Date().getFullYear() + n - 1">{{ new
                           Date().getFullYear() + n - 1 }}</option>
                     </select>
                  </div>

                  <div class="col-span-1">
                     <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                     <input v-model="form.cc_cvv" @focus="isFlipped = true" @blur="isFlipped = false" required
                        type="text" maxlength="3"
                        class="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border text-center font-mono"
                        placeholder="123">
                  </div>
               </div>

               <button type="submit" :disabled="loading"
                  class="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:opacity-50 transition shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5">
                  <span v-if="loading">İşleniyor...</span>
                  <span v-else>Ödeme Yap ({{ cartStore.selection.totalPrice }} TRY)</span>
               </button>
            </form>
         </div>
      </div>
   </div>
</template>

<script setup>
   import { ref, reactive, computed, onMounted } from 'vue';
   import { useRouter } from 'vue-router';
   import { useCartStore } from '../stores/cart';
   import api from '../services/api';

   const router = useRouter();
   const cartStore = useCartStore();

   const loading = ref(false);
   const error = ref(null);
   const isFlipped = ref(false);

   const filteredSeats = computed(() => {
      return cartStore.selection.seats.filter(s =>
         (!s.eventId || s.eventId == cartStore.selection.eventId) &&
         (!s.categoryId || s.categoryId == cartStore.selection.categoryId)
      );
   });

   const filteredRemovedSeats = computed(() => {
      if (!cartStore.selection.removedSeats) return [];
      return cartStore.selection.removedSeats.filter(s =>
         (!s.eventId || s.eventId == cartStore.selection.eventId) &&
         (!s.categoryId || s.categoryId == cartStore.selection.categoryId)
      );
   });

   const removeTicket = (seat) => {
      const index = cartStore.selection.seats.findIndex(s => s.id === seat.id);
      if (index === -1) return;

      const price = seat.price || 50;

      cartStore.selection.seats.splice(index, 1);
      cartStore.selection.totalPrice -= price;

      cartStore.selection.removedSeats.push(seat);
   };

   const restoreTicket = (seat) => {
      const index = cartStore.selection.removedSeats.findIndex(s => s.id === seat.id);
      if (index === -1) return;

      const price = seat.price || 50;

      cartStore.selection.removedSeats.splice(index, 1);

      cartStore.selection.seats.push(seat);
      cartStore.selection.totalPrice += price;
   };

   const form = reactive({
      customer_name: '',
      customer_surname: '',
      customer_email: '',
      cc_number: '',
      cc_exp_month: '',
      cc_exp_year: '',
      cc_cvv: ''
   });

   const formatCardNumber = (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 16) value = value.slice(0, 16);
      form.cc_number = value.replace(/(.{4})/g, '$1 ').trim();
   };

   const formattedCardNumber = computed(() => {
      return form.cc_number;
   });

   const isValidLuhn = (val) => {
      let value = val.replace(/\D/g, '');
      if (value.length !== 16) return false;
      let sum = 0;
      let shouldDouble = false;
      for (let i = value.length - 1; i >= 0; i--) {
         let digit = parseInt(value.charAt(i));
         if (shouldDouble) {
            if ((digit *= 2) > 9) digit -= 9;
         }
         sum += digit;
         shouldDouble = !shouldDouble;
      }
      return (sum % 10) === 0;
   };

   const validateCard = () => {
      if (!isValidLuhn(form.cc_number)) {
         return 'Geçersiz Kredi Kartı Numarası. Lütfen kontrol ediniz.';
      }
      const today = new Date();
      const expDate = new Date(form.cc_exp_year, form.cc_exp_month - 1);
      if (form.cc_exp_year < today.getFullYear() || (form.cc_exp_year === today.getFullYear() && form.cc_exp_month < today.getMonth() + 1)) {
         return 'Kartın son kullanma tarihi geçmiş.';
      }
      return null;
   };

   const sanitizeTurkishChars = (text) => {
      return text
         .replace(/ğ/g, 'g').replace(/Ğ/g, 'G')
         .replace(/ü/g, 'u').replace(/Ü/g, 'U')
         .replace(/ş/g, 's').replace(/Ş/g, 'S')
         .replace(/ı/g, 'i').replace(/İ/g, 'I')
         .replace(/ö/g, 'o').replace(/Ö/g, 'O')
         .replace(/ç/g, 'c').replace(/Ç/g, 'C');
   };

   const handleEmailInput = (e) => {
      form.customer_email = sanitizeTurkishChars(e.target.value);
   };

   const fillRandomData = () => {
      const names = ['Ahmet', 'Mehmet', 'Ayşe', 'Fatma', 'Can', 'Zeynep'];
      const surnames = ['Yılmaz', 'Demir', 'Kaya', 'Çelik', 'Koç', 'Öztürk'];

      form.customer_name = names[Math.floor(Math.random() * names.length)];
      form.customer_surname = surnames[Math.floor(Math.random() * surnames.length)];

      const safeName = sanitizeTurkishChars(form.customer_name.toLowerCase());
      const safeSurname = sanitizeTurkishChars(form.customer_surname.toLowerCase());
      form.customer_email = `${safeName}.${safeSurname}@ornek.com`;

      let cc = "4";
      while (cc.length < 15) {
         cc += Math.floor(Math.random() * 10);
      }
      let sum = 0;
      let shouldDouble = true;
      for (let i = cc.length - 1; i >= 0; i--) {
         let digit = parseInt(cc.charAt(i));
         if (shouldDouble) {
            if ((digit *= 2) > 9) digit -= 9;
         }
         sum += digit;
         shouldDouble = !shouldDouble;
      }
      let checkDigit = (10 - (sum % 10)) % 10;
      cc += checkDigit;

      form.cc_number = cc.replace(/(.{4})/g, '$1 ').trim();

      form.cc_exp_month = Math.floor(Math.random() * 12) + 1;
      form.cc_exp_year = new Date().getFullYear() + Math.floor(Math.random() * 5);
      form.cc_cvv = Math.floor(Math.random() * 900) + 100;
   };

   const submitPayment = async () => {
      loading.value = true;
      error.value = null;

      const validationError = validateCard();
      if (validationError) {
         error.value = validationError;
         loading.value = false;
         return;
      }

      try {
         const paymentPayload = {
            eventId: cartStore.selection.eventId,
            eventCategoryId: cartStore.selection.categoryId,
            seats: cartStore.selection.seats.map(s => s.id),
            ...form
         };

         await api.makePayment(paymentPayload);

         cartStore.clearCart();
         router.push({ name: 'payment-success' });

      } catch (err) {
         console.error('Payment error:', err);
         error.value = err.response?.data?.message || 'Ödeme başarısız oldu. Lütfen bilgilerinizi kontrol ediniz.';
      } finally {
         loading.value = false;
      }
   };
</script>
