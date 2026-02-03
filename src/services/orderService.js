import api from './api';

export const orderService = {
    // Admin only - get all orders
    getAll: () => {
        return api.get('/orders');
    },

    // Get single order details
    getById: (id) => {
        return api.get(`/orders/${id}`);
    },

    // Create a new order
    create: (data) => {
        return api.post('/orders', data);
    },

    // Update order status (Admin only)
    updateStatus: (id, status) => {
        return api.patch(`/orders/${id}/status?status=${status}`);
    }
};
