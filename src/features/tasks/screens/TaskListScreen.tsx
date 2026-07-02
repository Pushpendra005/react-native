import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Avatar,
  BottomTabs,
  FilterButton,
  FloatingAddButton,
  Pill,
  Screen,
  SearchBar,
  TaskCard,
  palette,
} from '../../../components/ui/TaskFlowUI';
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
  const dark = useColorScheme() === 'dark';

  return (
    <Screen dark={dark} padded={false}>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View>
            <Text style={[styles.greeting, dark && styles.darkText]}>Hello, Alex 👋</Text>
            <Text style={[styles.question, dark && styles.darkText]}>What are we planning today?</Text>
          </View>
          <Avatar size={42} />
        </View>

        <View style={styles.searchRow}>
          <SearchBar dark={dark} />
          <FilterButton dark={dark} onPress={() => navigation.navigate('FilterTasks')} />
        </View>

        <View style={styles.pills}>
          <Pill label="All" active dark={dark} />
          <Pill label="To Do" dark={dark} />
          <Pill label="In Progress" dark={dark} />
          <Pill label="Completed" dark={dark} />
        </View>

        <Text style={[styles.sectionTitle, dark && styles.darkText]}>Today</Text>
        <View style={styles.listGap}>
          <TaskCard
            title="Design new landing page"
            subtitle="UI/UX design for marketing page"
            time="10:00 AM"
            starred
            dark={dark}
            onPress={() => navigation.navigate('TaskDetail', { taskId: demoTaskId })}
          />
          <TaskCard
            title="Workout"
            subtitle="Morning workout at gym"
            time="07:00 AM"
            checked
            color={palette.success}
            dark={dark}
          />
          <TaskCard
            title="Buy groceries"
            subtitle="Milk, Bread, Eggs, Fruits"
            time="06:00 PM"
            color="#d1d6e2"
            dark={dark}
          />
        </View>

        <Text style={[styles.sectionTitle, styles.tomorrow, dark && styles.darkText]}>Tomorrow</Text>
        <View style={styles.listGap}>
          <TaskCard
            title="Team meeting"
            subtitle="Project discussion with team"
            time="11:00 AM"
            dark={dark}
          />
          <TaskCard
            title="Read book"
            subtitle="Atomic Habits - Chapter 4"
            time="08:00 PM"
            color="#d1d6e2"
            dark={dark}
          />
        </View>
      </View>
      <FloatingAddButton onPress={() => navigation.navigate('CreateTask')} />
      <BottomTabs active="tasks" dark={dark} onProfile={() => navigation.navigate('Profile')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingBottom: 86,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  greeting: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '900',
  },
  question: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4,
  },
  searchRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  pills: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  sectionTitle: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 9,
  },
  tomorrow: {
    marginTop: 18,
  },
  listGap: {
    gap: 10,
  },
  darkText: {
    color: palette.darkText,
  },
});

export default TaskListScreen;
