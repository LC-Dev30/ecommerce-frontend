import axios from 'axios'

const URL_Server = 'https://ecommercetest2-production.up.railway.app/api'
const URL_Local = 'https://localhost:7083/api'

const api = axios.create({
    baseURL: URL_Server,
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export default api