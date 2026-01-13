<template>
    <div class="container mx-auto px-4 py-16 text-center max-w-lg">
        <div class="bg-green-100 text-green-600 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
        </div>
        <h1 class="text-4xl font-bold mb-4 text-gray-900">Ödeme Başarılı!</h1>
        <p class="text-gray-600 mb-8 text-lg">Satın alma işleminiz için teşekkür ederiz. Onay e-postası tarafınıza
            gönderilmiştir.</p>
        <router-link to="/events"
            class="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl">
            Diğer Etkinliklere Göz At
        </router-link>
    </div>
</template>

<script setup>
    import { onMounted } from 'vue';
    import { useCartStore } from '../stores/cart';

    const cartStore = useCartStore();

    onMounted(() => {
        cartStore.clearCart();
    });
</script>
