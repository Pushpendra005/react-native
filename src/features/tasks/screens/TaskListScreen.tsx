import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type {
  AppStackParamList,
  AppTabParamList,
} from '../../../navigation/navigationTypes';

type Props = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, 'Tasks'>,
  NativeStackScreenProps<AppStackParamList>
>;

const demoTaskId = 'task-1';

function TaskListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Tasks</Text>
          <Text style={styles.body}>Your task list will appear here.</Text>
        </View>
        <Pressable style={styles.addButton} onPress={() => navigation.navigate('CreateTask')}>
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>
      <Pressable
        style={styles.taskCard}
        onPress={() => navigation.navigate('TaskDetail', { taskId: demoTaskId })}>
        <Text style={styles.taskTitle}>Sample task</Text>
        <Text style={styles.taskMeta}>Tap to view details</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0f172a',
  },
  body: {
    fontSize: 16,
    color: '#475569',
    marginTop: 4,
  },
  addButton: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  taskCard: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    padding: 18,
  },
  taskTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  taskMeta: {
    color: '#64748b',
    fontSize: 14,
  },
});

export default TaskListScreen;
