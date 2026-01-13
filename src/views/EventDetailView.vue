<template>
  <div class="container mx-auto px-4 py-8">
    <div v-if="loading">Yükleniyor...</div>
    <div v-else-if="event" class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="md:col-span-2">
        <img :src="event.image_url" alt="Etkinlik Resmi" class="w-full h-96 object-cover rounded-xl shadow-lg mb-8">
        <h1 class="text-4xl font-bold mb-4">{{ event.title }}</h1>
        <div class="flex items-center text-gray-600 mb-6">
          <span class="mr-6">{{ formatDate(event.event_date) }}</span>
          <span>{{ event.venue_name }}</span>
        </div>
        <p class="text-gray-700 leading-relaxed mb-8">{{ event.description }}</p>

        <div class="bg-gray-50 rounded-xl p-6 border border-gray-100">
          <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center">
            <svg class="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            Etkinlik Mekanı
          </h3>
          <div class="font-semibold text-gray-800 text-lg">{{ event.venue_name }}</div>
          <div class="text-gray-600 mt-1">{{ event.venue_address }}</div>
        </div>
      </div>

      <div class="md:col-span-1">
        <div class="bg-white p-6 rounded-xl shadow border sticky top-24">
          <h3 class="text-xl font-bold mb-4">Bilet Al</h3>
          <p class="mb-2 text-gray-600 font-medium">Kategori Seçin:</p>
          <select v-model="selectedCategory"
            class="w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 mb-6 p-2 border">
            <option :value="null" disabled>Kategori seçiniz</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }} - {{ category.price }} TRY
            </option>
          </select>

          <button @click="proceedToSeatSelection" :disabled="!selectedCategory"
            class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
            Koltuk Seç
          </button>
        </div>
      </div>
    </div>
    <div v-else>Etkinlik bulunamadı.</div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import api from '../services/api';

  const route = useRoute();
  const router = useRouter();
  const event = ref(null);
  const loading = ref(true);
  const selectedCategory = ref(null);

  const categories = ref([
    { id: 1, name: 'General Admission', price: 50 },
    { id: 2, name: 'VIP', price: 150 },
  ]);

  const formatDate = (dateString) => {
    if (!dateString) return 'Tarih Belirtilmemiş';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Tarih Belirtilmemiş';
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  onMounted(async () => {
    try {
      const response = await api.getEvent(route.params.id);
      const eventData = response.data.data;

      if (eventData) {
        const images = [
          'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1459749411177-8c29142af60e?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=800&q=80'
        ];
        const safeImage = images[eventData.id % images.length];

        event.value = {
          id: eventData.id,
          title: eventData.name,
          description: eventData.description,
          image_url: safeImage,
          event_date: eventData.event_date || eventData.start || eventData.created_at,
          venue_name: eventData.venue_name || (eventData.venue ? eventData.venue.name : 'Vadi İstanbul'),
          venue_address: eventData.venue_address || (eventData.venue ? eventData.venue.address : 'Ayazağa, Cendere Cd. No:109/C, 34396 Sarıyer/İstanbul')
        };

        if (eventData.event_categories && eventData.event_categories.length > 0) {
          categories.value = eventData.event_categories;
        }
      }
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      loading.value = false;
    }
  });

  const proceedToSeatSelection = () => {
    if (selectedCategory.value) {
      router.push({
        name: 'seat-plan',
        params: {
          eventId: event.value.id,
          categoryId: selectedCategory.value
        }
      });
    }
  };
</script>
