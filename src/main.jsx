import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';

// Import các trang và component cần thiết
import RegisterPage from './pages/RegisterPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Cấu hình các đường dẫn (routes) cho ứng dụng
const router = createBrowserRouter([
  // Route cho trang đăng nhập và đăng ký (ai cũng vào được)
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  // Đây là nhóm các route được bảo vệ
  {
    path: '/',
    element: <ProtectedRoute />, // "Người gác cổng" sẽ kiểm tra ở đây
    children: [
      {
        path: '/', // Trang chủ, chỉ người đã đăng nhập mới vào được
        element: <DashboardPage />,
      },
      // Trong tương lai, bạn có thể thêm các trang được bảo vệ khác ở đây
      // ví dụ: { path: '/profile', element: <ProfilePage /> }
    ],
  },
]);

// Render ứng dụng React
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

