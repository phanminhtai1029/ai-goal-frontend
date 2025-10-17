import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../api/axios.js';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // --- BƯỚC KIỂM TRA MỚI ---
    // Kiểm tra ngay tại frontend trước khi gửi đi
    if (password.length < 8) {
      setError('Mật khẩu phải có ít nhất 8 ký tự.');
      return; // Dừng lại, không gửi yêu cầu
    }
    // --- KẾT THÚC BƯỚC KIỂM TRA ---

    try {
      await apiClient.post('/auth/register', { email, password });
      // Nếu thành công, chuyển hướng đến trang đăng nhập
      navigate('/login');
    } catch (err) {
      console.error("Lỗi đăng ký:", err.response); // Giữ lại để debug
      let errorMessage = 'Đã có lỗi xảy ra. Vui lòng thử lại.';

      // Xử lý lỗi từ server một cách an toàn
      if (err.response && err.response.data && err.response.data.detail) {
        const detail = err.response.data.detail;
        
        // Trường hợp lỗi là một chuỗi (ví dụ: "Email already registered")
        if (typeof detail === 'string') {
          errorMessage = detail;
        } 
        // Trường hợp lỗi validation từ Pydantic (là một mảng các đối tượng)
        else if (Array.isArray(detail) && detail[0] && detail[0].msg) {
          // Hiển thị thông báo lỗi thân thiện hơn
          if (detail[0].loc.includes('password')) {
            errorMessage = "Mật khẩu không hợp lệ. Phải có từ 8-72 ký tự.";
          } else {
            errorMessage = detail[0].msg;
          }
        }
      }
      
      setError(errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Tạo tài khoản</h2>
        <form onSubmit={handleSubmit}>
          {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</p>}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="nhapemail@cuaban.com"
              required // Thêm thuộc tính required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Ít nhất 8 ký tự"
              required // Thêm thuộc tính required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Đăng ký
            </button>
            <Link to="/login" className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800">
              Đã có tài khoản?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;

