import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from './src/screens/DashboardScreen';
import StudyCardsScreen from './src/screens/StudyCardsScreen';
import NotesScreen from './src/screens/NotesScreen';
import ProgressScreen from './src/screens/ProgressScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Dashboard">
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen} 
          options={{ title: 'Bảng điều khiển' }}
        />
        <Stack.Screen 
          name="StudyCards" 
          component={StudyCardsScreen} 
          options={{ title: 'Flashcard' }}
        />
        <Stack.Screen 
          name="Notes" 
          component={NotesScreen} 
          options={{ title: 'Ghi chú' }}
        />
        <Stack.Screen 
          name="Progress" 
          component={ProgressScreen} 
          options={{ title: 'Tiến độ' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;