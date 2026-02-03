import api from './api';

export const productService = {
  getAll: (page = 0, size = 10, search = '') => {
    return api.get(`/products?page=${page}&size=${size}&search=${search}`);
  },

  getById: (id) => {
    return api.get(`/products/${id}`);
  },

  create: (data) => {
    return api.post('/products', data);
  },

  update: (id, data) => {
    return api.put(`/products/${id}`, data);
  },

  delete: (id) => {
    return api.delete(`/products/${id}`);
  }
};