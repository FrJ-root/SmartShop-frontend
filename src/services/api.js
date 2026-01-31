import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // Matches your Spring Boot port [cite: 114]
  withCredentials: true, // Crucial for HTTP Session authentication [cite: 11, 127]
});

// Helper for error handling [cite: 187, 189]
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || "An unexpected error occurred";
    console.error(`Error ${error.response?.status}: ${message}`);
    return Promise.reject(error);
  }
);

export default api;