import api from './api';

export const productService = {
  getAll: (page = 0, size = 10, search = '') => {
    return api.get(`/products?page=${page}&size=${size}&search=${search}`);
  },

  delete: (id) => {
    return api.delete(`/products/${id}`);
  }
};