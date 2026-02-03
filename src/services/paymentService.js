import api from './api';

export const paymentService = {
    // Record a new payment (Admin only)
    recordPayment: (data) => {
        return api.post('/payments', data);
    },

    // Get payments for a specific order
    getPaymentsByOrder: (orderId) => {
        return api.get(`/payments/order/${orderId}`);
    }
};
