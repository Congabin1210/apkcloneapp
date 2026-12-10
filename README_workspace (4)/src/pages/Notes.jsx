import React, { useState } from 'react';

const Notes = () => {
  const [notes] = useState([
    {
      id: 1,
      title: 'React Hooks',
      content: 'Hooks là một tính năng mới trong React giúp bạn sử dụng state và các tính năng khác của React mà không cần viết class.',
      category: 'React',
      createdAt: '2023-05-15',
      updatedAt: '2023-05-15'
    },
    {
      id: 2,
      title: 'CSS Flexbox',
      content: 'Flexbox là một cơ chế định dạng linh hoạt giúp căn chỉnh và phân bố không gian cho các phần tử trong một container.',
      category: 'CSS',
      createdAt: '2023-05-14',
      updatedAt: '2023-05-14'
    },
    {
      id: 3,
      title: 'JavaScript ES6',
      content: 'ES6 (ECMAScript 6) là phiên bản mới của JavaScript với nhiều tính năng mới như let/const, arrow functions, destructuring...',
      category: 'JavaScript',
      createdAt: '2023-05-13',
      updatedAt: '2023-05-13'
    }
  ]);

  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    category: 'Khác'
  });

  const categories = ['JavaScript', 'React', 'CSS', 'Khác'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewNote(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic để thêm note mới sẽ được thêm ở đây
    console.log('New note:', newNote);
    setNewNote({
      title: '',
      content: '',
      category: 'Khác'
    });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Ghi chú học tập</h1>
        <p className="text-gray-600">Quản lý và tổ chức các ghi chú học tập của bạn</p>
      </div>

      {/* Add Note Form */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Tạo ghi chú mới</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="title">
              Tiêu đề
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={newNote.title}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nhập tiêu đề ghi chú..."
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="content">
              Nội dung
            </label>
            <textarea
              id="content"
              name="content"
              value={newNote.content}
              onChange={handleInputChange}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nhập nội dung ghi chú..."
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="category">
              Danh mục
            </label>
            <select
              id="category"
              name="category"
              value={newNote.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Thêm ghi chú
          </button>
        </form>
      </div>

      {/* Notes List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Danh sách ghi chú</h2>
        {notes.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Chưa có ghi chú nào. Hãy tạo một ghi chú mới!
          </div>
        ) : (
          <div className="space-y-4">
            {notes.map(note => (
              <div key={note.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{note.title}</h3>
                  <span className="inline-block bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                    {note.category}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{note.content}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>Tạo lúc: {note.createdAt}</span>
                  <span>Cập nhật: {note.updatedAt}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;