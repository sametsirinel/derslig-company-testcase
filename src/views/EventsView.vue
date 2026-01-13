<template>
  <div>
    <div class="container mx-auto px-4 py-12">
      <h2 class="text-3xl font-bold mb-8 text-gray-800 border-l-4 border-blue-600 pl-4">Yaklaşan Etkinlikler</h2>
      <div v-if="loading" class="flex justify-center py-20">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="event in events" :key="event.id"
          class="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col">
          <div class="relative overflow-hidden h-48">
            <img :src="event.image_url" :alt="event.title"
              class="w-full h-full object-cover transform group-hover:scale-110 transition duration-500">
            <div class="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 m-2 rounded text-sm font-bold">
              {{ formatDate(event.event_date) }}
            </div>
          </div>

          <div class="p-6 flex-grow flex flex-col">
            <div class="text-sm text-blue-600 font-semibold mb-2 uppercase tracking-wide">{{ event.venue_name }}</div>
            <h3 class="text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition">{{ event.title }}</h3>
            <p class="text-gray-600 mb-6 line-clamp-2">{{ event.description }}</p>

            <div class="mt-auto">
              <router-link :to="{ name: 'event-detail', params: { id: event.id } }"
                class="block w-full text-center bg-gray-100 hover:bg-blue-600 text-gray-800 hover:text-white font-semibold py-3 rounded-lg transition-colors border border-gray-200 hover:border-blue-600">
                Bilet Al
              </router-link>
            </div>
          </div>
        </div>
      </div>
      <div v-if="!loading && events.length === 0" class="text-center text-gray-500 py-12">
        Etkinlik bulunamadı.
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue';
  import api from '../services/api';

  const events = ref([]);
  const loading = ref(true);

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
      const response = await api.getEvents();
      const eventsData = response.data.data || [];

      events.value = response.data.data.map(event => {
        const images = [
          'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1459749411177-8c29142af60e?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=800&q=80'
        ];
        const safeImage = images[event.id % images.length];

        return {
          id: event.id,
          title: event.name,
          description: event.description,
          image_url: safeImage,
          event_date: event.event_date || event.start || event.created_at,
          venue_name: event.venue_name || (event.venue ? event.venue.name : 'Vadi İstanbul')
        };
      });
    } catch (error) {
      console.error('Error fetching events, using mock data:', error);
      events.value = [
        { id: 1, title: 'Tarkan Concert', description: 'Megastar Tarkan is back on stage!', image_url: 'https://placehold.co/600x400', event_date: '2026-06-15', venue_name: 'Harbiye Open Air' },
        { id: 2, title: 'Football Match: GS vs FB', description: 'The biggest derby of the year.', image_url: 'https://placehold.co/600x400', event_date: '2026-05-20', venue_name: 'RAMS Park' },
        { id: 3, title: 'Stand-up Night', description: 'Laugh out loud with top comedians.', image_url: 'https://placehold.co/600x400', event_date: '2026-04-10', venue_name: 'BKM Mutfak' }
      ];
    } finally {
      loading.value = false;
    }
  });
</script>
