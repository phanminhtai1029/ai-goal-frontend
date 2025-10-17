import React, { useState, useEffect } from 'react';
import apiClient from '../api/axios.js';
import Header from '../components/Header.jsx';
import { CheckCircle, Trash } from 'lucide-react'; // Import icon

function DashboardPage() {
  const [goals, setGoals] = useState([]);
  const [newGoalContent, setNewGoalContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchGoals = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await apiClient.get('/goals/');
      setGoals(response.data);
    } catch (err) {
      setError('Không thể tải danh sách mục tiêu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleAddGoal = async (e) => {
    e.preventDefault();
    if (!newGoalContent.trim()) return;
    setError('');

    try {
      const response = await apiClient.post('/goals/', { content: newGoalContent });
      setGoals([...goals, response.data]);
      setNewGoalContent('');
    } catch (err) {
      setError('Không thể thêm mục tiêu mới.');
    }
  };

  // HÀM MỚI: Đánh dấu hoàn thành
  const handleCompleteGoal = async (goalId) => {
    try {
      await apiClient.put(`/goals/${goalId}/complete`);
      // Cập nhật trạng thái của mục tiêu trong danh sách để UI thay đổi
      setGoals(goals.map(goal => 
        goal.id === goalId ? { ...goal, status: 'completed' } : goal
      ));
    } catch (err) {
      setError('Không thể cập nhật mục tiêu.');
    }
  };

  // HÀM MỚI: Xóa mục tiêu
  const handleDeleteGoal = async (goalId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa mục tiêu này?')) {
      try {
        await apiClient.delete(`/goals/${goalId}`);
        // Lọc bỏ mục tiêu đã xóa ra khỏi danh sách
        setGoals(goals.filter(goal => goal.id !== goalId));
      } catch (err) {
        setError('Không thể xóa mục tiêu.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main>
        <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6">Mục tiêu của bạn</h2>
              
              <form onSubmit={handleAddGoal} className="mb-6 flex">
                <input
                  type="text"
                  value={newGoalContent}
                  onChange={(e) => setNewGoalContent(e.target.value)}
                  placeholder="Thêm một mục tiêu mới..."
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-4"
                />
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline whitespace-nowrap"
                >
                  Thêm mới
                </button>
              </form>

              {error && <p className="text-red-500 mb-4">{error}</p>}

              {loading ? (
                <p>Đang tải...</p>
              ) : (
                <ul className="space-y-4">
                  {goals.map((goal) => (
                    <li 
                      key={goal.id} 
                      className={`p-4 rounded-lg flex items-center justify-between transition-colors duration-300 ${
                        goal.status === 'completed' ? 'bg-green-100' : 'bg-gray-50'
                      }`}
                    >
                      <span className={`text-gray-800 ${goal.status === 'completed' ? 'line-through' : ''}`}>
                        {goal.content}
                      </span>
                      <div className="flex items-center space-x-2">
                        {goal.status !== 'completed' && (
                           <button onClick={() => handleCompleteGoal(goal.id)} className="text-green-500 hover:text-green-700">
                             <CheckCircle size={20} />
                           </button>
                        )}
                        <button onClick={() => handleDeleteGoal(goal.id)} className="text-red-500 hover:text-red-700">
                          <Trash size={20} />
                        </button>
                      </div>
                    </li>
                  ))}
                   {goals.length === 0 && !loading && <p className="text-gray-500">Bạn chưa có mục tiêu nào. Hãy thêm một mục tiêu mới!</p>}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;

