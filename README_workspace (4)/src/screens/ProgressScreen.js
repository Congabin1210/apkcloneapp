import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from 'react-native';

const ProgressScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tiến độ học tập</Text>
      </View>

      <View style={styles.progressContainer}>
        <Text style={styles.sectionTitle}>Tổng quan</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '75%' }]}></View>
        </View>
        <Text style={styles.progressText}>75% hoàn thành</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Flashcard đã học</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Bài học hoàn thành</Text>
        </View>
      </View>

      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Bài học gần đây</Text>
        <View style={styles.lessonItem}>
          <Text style={styles.lessonName}>JavaScript Basics</Text>
          <Text style={styles.lessonProgress}>Hoàn thành 100%</Text>
        </View>
        <View style={styles.lessonItem}>
          <Text style={styles.lessonName}>React Navigation</Text>
          <Text style={styles.lessonProgress}>Hoàn thành 85%</Text>
        </View>
        <View style={styles.lessonItem}>
          <Text style={styles.lessonName}>State Management</Text>
          <Text style={styles.lessonProgress}>Đang học</Text>
        </View>
      </View>

      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Thống kê hàng tuần</Text>
        <View style={styles.weeklyStats}>
          <View style={styles.weekDay}>
            <Text style={styles.dayName}>T2</Text>
            <View style={[styles.dayBar, { height: '60%' }]}></View>
          </View>
          <View style={styles.weekDay}>
            <Text style={styles.dayName}>T3</Text>
            <View style={[styles.dayBar, { height: '80%' }]}></View>
          </View>
          <View style={styles.weekDay}>
            <Text style={styles.dayName}>T4</Text>
            <View style={[styles.dayBar, { height: '40%' }]}></View>
          </View>
          <View style={styles.weekDay}>
            <Text style={styles.dayName}>T5</Text>
            <View style={[styles.dayBar, { height: '90%' }]}></View>
          </View>
          <View style={styles.weekDay}>
            <Text style={styles.dayName}>T6</Text>
            <View style={[styles.dayBar, { height: '70%' }]}></View>
          </View>
          <View style={styles.weekDay}>
            <Text style={styles.dayName}>T7</Text>
            <View style={[styles.dayBar, { height: '50%' }]}></View>
          </View>
          <View style={styles.weekDay}>
            <Text style={styles.dayName}>CN</Text>
            <View style={[styles.dayBar, { height: '30%' }]}></View>
          </View>
        </View>
      </View>
    </ScrollView>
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  progressContainer: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  progressBar: {
    height: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    marginBottom: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 10,
  },
  progressText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    margin: 20,
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '45%',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  sectionContainer: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lessonItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  lessonName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  lessonProgress: {
    fontSize: 14,
    color: '#666',
  },
  weeklyStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 150,
    marginTop: 20,
  },
  weekDay: {
    alignItems: 'center',
    width: 30,
  },
  dayName: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  dayBar: {
    width: 20,
    backgroundColor: '#4CAF50',
    borderRadius: 5,
    minWidth: 20,
  },
});

export default ProgressScreen;