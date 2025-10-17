import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  const token = localStorage.getItem('token');

  // Nếu có token, cho phép truy cập vào các trang con (Outlet)
  // Nếu không, chuyển hướng về trang đăng nhập
  return token ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
