<script setup>
  import { RouterView, useRoute } from 'vue-router'
  import { computed } from 'vue'

  const route = useRoute()
  const showBackLink = computed(() => route.name !== 'events' && route.path !== '/')
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 font-sans relative">
    <div v-if="showBackLink" class="fixed top-6 left-6 z-50">
      <router-link to="/events"
        class="flex items-center px-5 py-2.5 bg-white/90 backdrop-blur-md shadow-lg rounded-full text-blue-600 font-bold hover:bg-blue-600 hover:text-white transition-all border border-gray-100 group">
        <svg class="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none"
          stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        Etkinliklere Dön
      </router-link>
    </div>

    <main>
      <RouterView />
    </main>
  </div>
</template>
