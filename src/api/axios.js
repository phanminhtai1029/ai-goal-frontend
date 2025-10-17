import axios from 'axios';

// Tạo một instance của axios với cấu hình sẵn
const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000', // Địa chỉ backend của bạn
  headers: {
    'Content-Type': 'application/json',
  },
});

// Thêm một "interceptor" để tự động đính kèm token vào mỗi yêu cầu
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;

