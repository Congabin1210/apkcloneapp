import React, { useState } from 'react';

const StudyCards = () => {
  const [cards] = useState([
    {
      id: 1,
      question: 'React là gì?',
      answer: 'React là một thư viện JavaScript dùng để xây dựng giao diện người dùng',
      category: 'JavaScript',
      difficulty: 'Trung bình',
      lastStudied: '2023-05-15'
    },
    {
      id: 2,
      question: 'Hàm useState trong React dùng để làm gì?',
      answer: 'Dùng để quản lý trạng thái trong các component functional',
      category: 'React',
      difficulty: 'Dễ',
      lastStudied: '2023-05-14'
    },
    {
      id: 3,
      question: 'CSS Flexbox là gì?',
      answer: 'Là một cơ chế định dạng linh hoạt giúp căn chỉnh và phân bố không gian cho các phần tử',
      category: 'CSS',
      difficulty: 'Trung bình',
      lastStudied: '2023-05-13'
    },
    {
      id: 4,
      question: 'API là gì?',
      answer: 'Application Programming Interface - giao diện lập trình ứng dụng',
      category: 'Khác',
      difficulty: 'Dễ',
      lastStudied: '2023-05-12'
    }
  ]);

  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const currentCard = cards[currentCardIndex];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Flashcard Học tập</h1>
        <p className="text-gray-600">Hệ thống ôn tập thông minh giúp bạn ghi nhớ kiến thức hiệu quả</p>
      </div>

      {/* Card Counter */}
      <div className="mb-6 text-center">
        <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
          {currentCardIndex + 1} / {cards.length}
        </span>
      </div>

      {/* Study Card */}
      <div className="max-w-2xl mx-auto mb-8">
        <div 
          className={`relative h-64 cursor-pointer perspective-1000 ${isFlipped ? 'rotate-y-180' : ''}`}
          onClick={handleFlip}
        >
          <div className={`absolute inset-0 w-full h-full backface-hidden transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            {/* Front of card */}
            <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col justify-center items-center text-center">
              <span className="inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-medium mb-4">
                {currentCard.category}
              </span>
              <h2 className="text-xl font-bold text-gray-800 mb-4">{currentCard.question}</h2>
              <p className="text-gray-500 text-sm">Nhấn để xem đáp án</p>
            </div>
          </div>
          
          <div className={`absolute inset-0 w-full h-full backface-hidden transition-transform duration-700 transform-style-3d rotate-y-180`}>
            {/* Back of card */}
            <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col justify-center items-center text-center">
              <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium mb-4">
                {currentCard.difficulty}
              </span>
              <p className="text-xl font-semibold text-gray-800 mb-4">{currentCard.answer}</p>
              <p className="text-gray-500 text-sm">Nhấn để quay lại câu hỏi</p>
            </div>
          </div>
        </div>
      </div>

      {/* Card Controls */}
      <div className="flex justify-center space-x-4 mb-8">
        <button 
          onClick={handlePrev}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200"
        >
          Trước
        </button>
        <button 
          onClick={handleNext}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          Sau
        </button>
      </div>

      {/* Card List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Danh sách flashcard</h2>
        <div className="space-y-3">
          {cards.map((card, index) => (
            <div 
              key={card.id} 
              className={`p-4 rounded-lg border cursor-pointer transition-colors duration-200 ${
                index === currentCardIndex 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
              onClick={() => {
                setCurrentCardIndex(index);
                setIsFlipped(false);
              }}
            >
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-gray-800">{card.question}</h3>
                <span className="text-xs text-gray-500">{card.lastStudied}</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="inline-block bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                  {card.category}
                </span>
                <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                  card.difficulty === 'Dễ' ? 'bg-green-100 text-green-800' :
                  card.difficulty === 'Trung bình' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {card.difficulty}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudyCards;