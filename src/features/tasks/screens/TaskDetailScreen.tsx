import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';

import {
  Button,
  Header,
  InfoRow,
  Screen,
  palette,
} from '../../../components/ui/TaskFlowUI';
import type { AppStackParamList } from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskDetail'>;

function TaskDetailScreen({ navigation, route }: Props) {
  return (
    <Screen contentStyle={styles.content}>
      <Header title="Task Details" onBack={() => navigation.goBack()} rightIcon="more-vertical" />
      <View style={styles.hero}>
        <View style={styles.documentBubble}>
          <Feather name="file-text" size={34} color={palette.primary} />
        </View>
        <Text style={styles.title}>Design new landing page</Text>
        <Text style={styles.subtitle}>UI/UX design for marketing page</Text>
        <View style={styles.statusPill}>
          <Text style={styles.statusText}>In Progress</Text>
        </View>
      </View>

      <View style={styles.details}>
        <InfoRow icon="calendar" label="Due Date" value="25 May 2024, 10:00 AM" />
        <InfoRow icon="flag" label="Priority" value="High" accent={palette.danger} />
        <InfoRow icon="tag" label="Category" value="Work" accent={palette.primary} />
        <InfoRow icon="clock" label="Created At" value="22 May 2024, 09:30 AM" />
      </View>

      <View style={styles.description}>
        <Text style={styles.descriptionTitle}>Description</Text>
        <Text style={styles.descriptionText}>
          Create a modern and responsive landing page for our new product. Focus on clean UI and better user
          experience.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button
          title="Edit Task"
          variant="outline"
          style={styles.footerButton}
          onPress={() => navigation.navigate('EditTask', { taskId: route.params.taskId })}
        />
        <Button title="Mark as Completed" style={styles.footerButton} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 22,
  },
  hero: {
    alignItems: 'center',
    marginTop: 22,
  },
  documentBubble: {
    alignItems: 'center',
    backgroundColor: '#eee7ff',
    borderRadius: 44,
    height: 88,
    justifyContent: 'center',
    width: 88,
  },
  title: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 24,
    textAlign: 'center',
  },
  subtitle: {
    color: palette.text,
    fontSize: 14,
    marginTop: 10,
    textAlign: 'center',
  },
  statusPill: {
    backgroundColor: '#dceeff',
    borderRadius: 8,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  statusText: {
    color: '#1265d8',
    fontSize: 13,
    fontWeight: '800',
  },
  details: {
    borderBottomColor: '#edf0f7',
    borderBottomWidth: 1,
    borderTopColor: '#edf0f7',
    borderTopWidth: 1,
    marginTop: 30,
    paddingBottom: 2,
    paddingTop: 20,
  },
  description: {
    marginTop: 18,
  },
  descriptionTitle: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 10,
  },
  descriptionText: {
    color: palette.text,
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 'auto',
  },
  footerButton: {
    flex: 1,
  },
});

export default TaskDetailScreen;
