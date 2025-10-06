import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screens/HomeScreen';
import ManageMenuScreen from './screens/ManageMenuScreen';
import GuestMenuScreen from './screens/GuestMenuScreen';
import { MenuItem } from './types/MenuItem';
const Tab = createBottomTabNavigator();

const App = () => {
  const [menu, setMenu] = useState<MenuItem[]>([
    {
      id: '1',
      name: 'Bruschetta',
      description: 'Toasted bread with fresh tomatoes and basil',
      course: 'Starters',
      price: 12.50,
    },
    {
      id: '2',
      name: 'Grilled Salmon',
      description: 'Fresh salmon with lemon herb sauce',
      course: 'Mains',
      price: 25.00,
    },
    {
       id: '3',
      name: 'Chocolate Mousse',
      description: 'Rich chocolate dessert with cream',
      course: 'Desserts',
      price: 8.00,
    },
  ]);

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home">
          {() => <HomeScreen menu={menu} setMenu={setMenu} />}
        </Tab.Screen>
        <Tab.Screen name="Manage Menu" component={ManageMenuScreen} />
        <Tab.Screen name="Guest Menu" component={GuestMenuScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App; 
