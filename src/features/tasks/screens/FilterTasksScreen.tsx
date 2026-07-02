import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';

import { Button, Screen, palette } from '../../../components/ui/TaskFlowUI';
import type { AppStackParamList } from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AppStackParamList, 'FilterTasks'>;

const statusOptions = ['All', 'To Do', 'In Progress', 'Completed'];
const priorityOptions = ['All', 'Low', 'Medium', 'High'];

function OptionRow({ label, active }: { label: string; active?: boolean }) {
  return (
    <View style={styles.optionRow}>
      <Text style={styles.optionText}>{label}</Text>
      <View style={[styles.radio, active && styles.radioActive]}>
        {active ? <Feather name="check" size={14} color="#ffffff" /> : null}
      </View>
    </View>
  );
}

function FilterTasksScreen({ navigation }: Props) {
  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Filter Tasks</Text>
        <Pressable>
          <Text style={styles.reset}>Reset</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Status</Text>
      <View style={styles.group}>
        {statusOptions.map((option, index) => (
          <OptionRow key={option} label={option} active={index === 0} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Priority</Text>
      <View style={styles.group}>
        {priorityOptions.map((option, index) => (
          <OptionRow key={option} label={option} active={index === 0} />
        ))}
      </View>

      <Button title="Apply Filters" style={styles.button} onPress={() => navigation.goBack()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 24,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 34,
    marginTop: 14,
  },
  title: {
    color: palette.text,
    fontSize: 22,
    fontWeight: '900',
  },
  reset: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  sectionTitle: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 10,
  },
  group: {
    backgroundColor: '#ffffff',
    borderColor: '#e6e8f0',
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 26,
    overflow: 'hidden',
  },
  optionRow: {
    alignItems: 'center',
    borderBottomColor: '#edf0f7',
    borderBottomWidth: 1,
    flexDirection: 'row',
    height: 48,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  optionText: {
    color: palette.text,
    fontSize: 13,
  },
  radio: {
    alignItems: 'center',
    borderColor: '#dfe3ee',
    borderRadius: 13,
    borderWidth: 1,
    height: 26,
    justifyContent: 'center',
    width: 26,
  },
  radioActive: {
    backgroundColor: palette.primary,
    borderColor: palette.primary,
  },
  button: {
    marginTop: 'auto',
  },
});

export default FilterTasksScreen;
