import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import  HomeScreen  from './screens/HomeScreen';
import  ManageMenuScreen  from './screens/ManageMenuScreen';
import  GuestMenuScreen  from './screens/GuestMenuScreen';
import { MenuItem } from './types/MenuItem';

const Tab = createBottomTabNavigator();

const App: React.FC = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);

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