import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CreateTaskScreen from '../features/tasks/screens/CreateTaskScreen';
import EditTaskScreen from '../features/tasks/screens/EditTaskScreen';
import TaskDetailScreen from '../features/tasks/screens/TaskDetailScreen';
import type { AppStackParamList } from './navigationTypes';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator<AppStackParamList>();

function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CreateTask"
        component={CreateTaskScreen}
        options={{ title: 'New task' }}
      />
      <Stack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
        options={{ title: 'Task details' }}
      />
      <Stack.Screen
        name="EditTask"
        component={EditTaskScreen}
        options={{ title: 'Edit task' }}
      />
    </Stack.Navigator>
  );
}

export default AppNavigator;
