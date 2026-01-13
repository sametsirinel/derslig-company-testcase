import { createRouter, createWebHistory } from 'vue-router'
import EventsView from '../views/EventsView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            redirect: '/events'
        },
        {
            path: '/events',
            name: 'events',
            component: EventsView
        },
        {
            path: '/events/:id',
            name: 'event-detail',
            component: () => import('../views/EventDetailView.vue')
        },
        {
            path: '/seat-plan/:eventId/:categoryId',
            name: 'seat-plan',
            component: () => import('../views/SeatPlanView.vue')
        },
        {
            path: '/payment',
            name: 'payment',
            component: () => import('../views/PaymentView.vue')
        },
        {
            path: '/payment-success',
            name: 'payment-success',
            component: () => import('../views/PaymentSuccessView.vue')
        }
    ]
})

export default router
