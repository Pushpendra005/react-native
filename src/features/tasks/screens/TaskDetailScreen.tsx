import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { AppStackParamList } from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskDetail'>;

function TaskDetailScreen({ navigation, route }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task details</Text>
      <Text style={styles.body}>Viewing {route.params.taskId}</Text>
      <Pressable
        style={styles.primaryButton}
        onPress={() => navigation.navigate('EditTask', { taskId: route.params.taskId })}>
        <Text style={styles.primaryButtonText}>Edit task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  title: {
    color: '#0f172a',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 8,
  },
  body: {
    color: '#475569',
    fontSize: 16,
    marginBottom: 24,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 14,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default TaskDetailScreen;
