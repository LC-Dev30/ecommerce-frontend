import axios from 'axios';

const api = axios.create({
    baseURL: 'https://localhost:7083/api',
});

export default api;