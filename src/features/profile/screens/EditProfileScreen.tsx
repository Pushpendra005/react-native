import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Avatar, Field, Header, Screen, palette } from '../../../components/ui/TaskFlowUI';
import type { AppStackParamList } from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AppStackParamList, 'EditProfile'>;

function EditProfileScreen({ navigation }: Props) {
  return (
    <Screen scroll contentStyle={styles.content}>
      <Header title="Edit Profile" onBack={() => navigation.goBack()} right="Save" />
      <View style={styles.photoSection}>
        <Text style={styles.photoLabel}>Profile Picture</Text>
        <Avatar size={86} editable />
      </View>

      <Field label="Full Name" value="Alex Johnson" />
      <Field label="Email" value="alex.johnson@example.com" disabled />
      <Field
        label="Bio"
        multiline
        value="Product Designer & Developer Passionate about building great user experiences."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 28,
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: 34,
    marginTop: 20,
  },
  photoLabel: {
    alignSelf: 'flex-start',
    color: palette.text,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 18,
  },
});

export default EditProfileScreen;
