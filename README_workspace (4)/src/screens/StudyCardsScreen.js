import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList
} from 'react-native';

const StudyCardsScreen = ({ navigation }) => {
  const [cards] = useState([
    { id: '1', question: 'React là gì?', answer: 'Một thư viện JavaScript để xây dựng giao diện người dùng' },
    { id: '2', question: 'JSX là gì?', answer: 'Cú pháp mở rộng của JavaScript giống HTML' },
    { id: '3', question: 'Component là gì?', answer: 'Đơn vị cơ bản trong React để xây dựng UI' },
    { id: '4', question: 'Props là gì?', answer: 'Thông số truyền vào component' },
    { id: '5', question: 'State là gì?', answer: 'Trạng thái nội bộ của component' },
  ]);

  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleNext = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowAnswer(false);
    }
  };

  const handlePrev = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setShowAnswer(false);
    }
  };

  const handleFlip = () => {
    setShowAnswer(!showAnswer);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Flashcard</Text>
        <Text style={styles.subtitle}>{currentCardIndex + 1} / {cards.length}</Text>
      </View>

      <View style={styles.cardContainer}>
        <TouchableOpacity 
          style={styles.card}
          onPress={handleFlip}
        >
          <Text style={styles.cardQuestion}>
            {showAnswer ? cards[currentCardIndex].answer : cards[currentCardIndex].question}
          </Text>
          <Text style={styles.flipHint}>
            {showAnswer ? 'Nhấn để xem câu hỏi' : 'Nhấn để xem đáp án'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity 
          style={[styles.controlButton, styles.prevButton]}
          onPress={handlePrev}
          disabled={currentCardIndex === 0}
        >
          <Text style={styles.buttonText}>Trước</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.controlButton, styles.nextButton]}
          onPress={handleNext}
          disabled={currentCardIndex === cards.length - 1}
        >
          <Text style={styles.buttonText}>Sau</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cardList}>
        <FlatList
          data={cards}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <TouchableOpacity 
              style={[
                styles.listCard,
                { backgroundColor: index === currentCardIndex ? '#4CAF50' : '#f0f0f0' }
              ]}
              onPress={() => {
                setCurrentCardIndex(index);
                setShowAnswer(false);
              }}
            >
              <Text style={styles.listCardText}>{index + 1}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 5,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    width: '90%',
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardQuestion: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '500',
    color: '#333',
  },
  flipHint: {
    fontSize: 12,
    color: '#666',
    marginTop: 15,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  controlButton: {
    padding: 15,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
  },
  prevButton: {
    backgroundColor: '#f44336',
  },
  nextButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  cardList: {
    padding: 20,
    paddingBottom: 30,
  },
  listCard: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  listCardText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default StudyCardsScreen;