import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ currentUser }) => {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">O</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Og LM</h1>
        </div>

        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium">Bảng điều khiển</Link>
          <Link to="/cards" className="text-gray-600 hover:text-blue-600 font-medium">Flashcard</Link>
          <Link to="/notes" className="text-gray-600 hover:text-blue-600 font-medium">Ghi chú</Link>
          <Link to="/progress" className="text-gray-600 hover:text-blue-600 font-medium">Tiến độ</Link>
        </nav>

        {currentUser && (
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 hidden md:inline">{currentUser.name}</span>
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-600 font-medium">U</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;