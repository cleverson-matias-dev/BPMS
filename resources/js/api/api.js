import axios from 'axios';

const api = axios.create({
    // Use a URL completa do seu ambiente Laravel
    baseURL: 'http://localhost:8000/api', 
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Adicione este interceptor para debug: ele vai te mostrar se alguma 
// requisição está vindo com erro e por que.
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.error("Token inválido ou expirado. Verifique o prefixo Bearer.");
        }
        return Promise.reject(error);
    }
);

export default api;
