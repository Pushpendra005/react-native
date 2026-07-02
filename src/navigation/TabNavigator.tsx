import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ProfileScreen from '../features/profile/screens/ProfileScreen';
import TaskListScreen from '../features/tasks/screens/TaskListScreen';
import type { AppTabParamList } from './navigationTypes';

const Tab = createBottomTabNavigator<AppTabParamList>();

function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Tasks"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: { display: 'none' },
      }}>
      <Tab.Screen
        name="Tasks"
        component={TaskListScreen}
        options={{ title: 'Tasks' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

export default TabNavigator;
