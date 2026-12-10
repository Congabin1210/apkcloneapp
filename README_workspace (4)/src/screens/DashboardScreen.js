import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image
} from 'react-native';

const DashboardScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Og LM</Text>
        <Text style={styles.subtitle}>Hệ thống học tập thông minh</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Flashcard</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Bài học</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>85%</Text>
          <Text style={styles.statLabel}>Hoàn thành</Text>
        </View>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('StudyCards')}
        >
          <Image 
            source={{ uri: 'https://img.icons8.com/ios-filled/50/000000/book.png' }} 
            style={styles.menuIcon}
          />
          <Text style={styles.menuText}>Flashcard</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('Notes')}
        >
          <Image 
            source={{ uri: 'https://img.icons8.com/ios-filled/50/000000/notes.png' }} 
            style={styles.menuIcon}
          />
          <Text style={styles.menuText}>Ghi chú</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('Progress')}
        >
          <Image 
            source={{ uri: 'https://img.icons8.com/ios-filled/50/000000/chart.png' }} 
            style={styles.menuIcon}
          />
          <Text style={styles.menuText}>Tiến độ</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.recentContainer}>
        <Text style={styles.sectionTitle}>Bài học gần đây</Text>
        <View style={styles.recentItem}>
          <Text style={styles.recentTitle}>JavaScript Basics</Text>
          <Text style={styles.recentDate}>Hôm qua</Text>
        </View>
        <View style={styles.recentItem}>
          <Text style={styles.recentTitle}>React Navigation</Text>
          <Text style={styles.recentDate}>2 ngày trước</Text>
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
    paddingBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 5,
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
    width: '30%',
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
  },
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    margin: 20,
    marginBottom: 30,
  },
  menuItem: {
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '30%',
  },
  menuIcon: {
    width: 40,
    height: 40,
    marginBottom: 10,
  },
  menuText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  recentContainer: {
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
  recentItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  recentDate: {
    fontSize: 12,
    color: '#666',
  },
});

export default DashboardScreen;