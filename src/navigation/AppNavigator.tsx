import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import EditProfileScreen from '../features/profile/screens/EditProfileScreen';
import CreateTaskScreen from '../features/tasks/screens/CreateTaskScreen';
import EditTaskScreen from '../features/tasks/screens/EditTaskScreen';
import FilterTasksScreen from '../features/tasks/screens/FilterTasksScreen';
import TaskDetailScreen from '../features/tasks/screens/TaskDetailScreen';
import type { AppStackParamList } from './navigationTypes';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator<AppStackParamList>();

function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
      />
      <Stack.Screen
        name="CreateTask"
        component={CreateTaskScreen}
      />
      <Stack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
      />
      <Stack.Screen
        name="EditTask"
        component={EditTaskScreen}
      />
      <Stack.Screen
        name="FilterTasks"
        component={FilterTasksScreen}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
      />
    </Stack.Navigator>
  );
}

export default AppNavigator;
