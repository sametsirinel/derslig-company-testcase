import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://d706d748-0586-4c2b-9d30-288f5d3b0630.mock.pstmn.io',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default {
    getEvents() {
        return apiClient.get('/events');
    },
    getEvent(id) {
        return apiClient.get(`/events/${id}`);
    },
    getSeatPlan(eventId, categoryId) {
        return apiClient.get(`/seat-plans/${eventId}/${categoryId}`);
    },
    makePayment(paymentData) {
        return apiClient.post('/payment', paymentData);
    },
};
