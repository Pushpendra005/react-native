import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Button,
  Chip,
  Field,
  Header,
  Screen,
  SelectBox,
  palette,
} from '../../../components/ui/TaskFlowUI';
import type { AppStackParamList } from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AppStackParamList, 'EditTask'>;

function EditTaskScreen({ navigation }: Props) {
  return (
    <Screen scroll contentStyle={styles.content}>
      <Header title="Edit Task" onBack={() => navigation.goBack()} />
      <View style={styles.form}>
        <Field label="Title" value="Design new landing page" />
        <Field
          label="Description"
          multiline
          value="Create a modern and responsive landing page for our new product. Focus on clean UI and better user experience."
        />
        <SelectBox label="Status" value="In Progress" />
        <View style={styles.section}>
          <Text style={styles.fieldLabel}>Priority</Text>
          <View style={styles.chips}>
            <Chip label="Low" color={palette.success} />
            <Chip label="Medium" color={palette.warning} selected />
            <Chip label="High" color={palette.danger} />
          </View>
        </View>
        <SelectBox label="Due Date" value="25 May 2024, 10:00 AM" icon="calendar" />
        <SelectBox label="Category" value="Work" dot={palette.primary} />
      </View>
      <Button title="Update Task" style={styles.button} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 26,
  },
  form: {
    marginTop: 22,
  },
  section: {
    marginBottom: 18,
  },
  fieldLabel: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  chips: {
    flexDirection: 'row',
  },
  button: {
    marginTop: 10,
  },
});

export default EditTaskScreen;
