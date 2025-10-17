import axios from 'axios';

// Lấy URL của backend từ biến môi trường của Vite, hoặc dùng localhost nếu không có
const baseURL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

const apiClient = axios.create({
    baseURL: baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Tự động đính kèm token vào mỗi yêu cầu nếu đã đăng nhập
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default apiClient;

