import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // On définit la base ici

const api = axios.create({
  baseURL: API_URL
});

// Intercepteur pour le token (indispensable pour la suite)
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers['x-auth-token'] = token;
  return config;
});

export const loginUser = async (credentials) => {
    // On utilise l'instance "api"
    const response = await api.post('/auth/login', credentials);
    return response.data; 
};

// Ajout de la fonction pour le Register
export const registerUser = async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
};

export default api;