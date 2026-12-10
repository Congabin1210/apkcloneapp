import React from 'react';

const Progress = () => {
  const progressData = [
    { subject: 'JavaScript', completed: 85, total: 100 },
    { subject: 'React', completed: 70, total: 100 },
    { subject: 'CSS', completed: 95, total: 100 },
    { subject: 'HTML', completed: 100, total: 100 },
    { subject: 'Node.js', completed: 60, total: 100 }
  ];

  const stats = {
    totalCards: 124,
    masteredCards: 89,
    learningCards: 35,
    streak: 7
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Theo dõi tiến độ</h1>
        <p className="text-gray-600">Kiểm tra và cải thiện quá trình học tập của bạn</p>
      </div>

      {/* Overall Stats */}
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

      {/* Subject Progress */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Tiến độ theo môn học</h2>
        <div className="space-y-6">
          {progressData.map((subject, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-800">{subject.subject}</span>
                <span className="text-gray-600">{subject.completed}/{subject.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-blue-600 h-4 rounded-full transition-all duration-500 ease-in-out"
                  style={{ width: `${(subject.completed / subject.total) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Hoạt động tuần này</h2>
        <div className="grid grid-cols-7 gap-2">
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day, index) => (
            <div key={index} className="text-center">
              <p className="text-sm text-gray-600 mb-2">{day}</p>
              <div 
                className={`h-16 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                  index % 3 === 0 ? 'bg-blue-500' : 
                  index % 3 === 1 ? 'bg-blue-400' : 
                  'bg-blue-300'
                }`}
              >
                <span className="text-white font-bold">{index % 3 + 1}h</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Progress;