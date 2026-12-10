import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats] = useState({
    totalCards: 124,
    masteredCards: 89,
    learningCards: 35,
    totalNotes: 23,
    streak: 7
  });

  const features = [
    {
      title: 'Flashcard Học tập',
      description: 'Tạo và học flashcard với hệ thống ôn tập thông minh',
      icon: '📚',
      link: '/cards'
    },
    {
      title: 'Ghi chú',
      description: 'Quản lý và tổ chức các ghi chú học tập của bạn',
      icon: '📝',
      link: '/notes'
    },
    {
      title: 'Theo dõi tiến độ',
      description: 'Kiểm tra và cải thiện quá trình học tập của bạn',
      icon: '📊',
      link: '/progress'
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Chào mừng bạn trở lại!</h1>
        <p className="text-gray-600">Hãy tiếp tục học tập và phát triển kỹ năng của bạn</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <span className="text-2xl">📚</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Tổng flashcard</p>
              <p className="text-2xl font-bold">{stats.totalCards}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg mr-4">
              <span className="text-2xl">✅</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Đã nắm vững</p>
              <p className="text-2xl font-bold">{stats.masteredCards}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg mr-4">
              <span className="text-2xl">🔄</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Đang học</p>
              <p className="text-2xl font-bold">{stats.learningCards}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg mr-4">
              <span className="text-2xl">🔥</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Chuỗi học tập</p>
              <p className="text-2xl font-bold">{stats.streak} ngày</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Tính năng chính</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Link 
              key={index} 
              to={feature.link}
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow duration-200"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <span className="text-blue-600 font-medium hover:underline">Khám phá ngay</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Hoạt động gần đây</h2>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-gray-50 rounded">
            <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
            <p className="text-gray-700">Hoàn thành 10 flashcard mới</p>
            <span className="ml-auto text-sm text-gray-500">2 giờ trước</span>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded">
            <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
            <p className="text-gray-700">Tạo 3 ghi chú mới</p>
            <span className="ml-auto text-sm text-gray-500">1 ngày trước</span>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded">
            <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
            <p className="text-gray-700">Bắt đầu chuỗi học tập 7 ngày</p>
            <span className="ml-auto text-sm text-gray-500">3 ngày trước</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;