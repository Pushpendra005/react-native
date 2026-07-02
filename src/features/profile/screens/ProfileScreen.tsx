import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Avatar,
  BottomTabs,
  Screen,
  SettingRow,
  palette,
} from '../../../components/ui/TaskFlowUI';
import type {
  AppStackParamList,
  AppTabParamList,
  RootStackParamList,
} from '../../../navigation/navigationTypes';

type Props = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, 'Profile'>,
  CompositeScreenProps<
    NativeStackScreenProps<AppStackParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

function ProfileScreen({ navigation }: Props) {
  const rootNavigation =
    navigation.getParent()?.getParent<NativeStackScreenProps<RootStackParamList>['navigation']>();

  return (
    <Screen padded={false}>
      <View style={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <View style={styles.identity}>
          <Avatar size={86} editable />
          <Text style={styles.name}>Alex Johnson</Text>
          <Text style={styles.email}>alex.johnson@example.com</Text>
        </View>

        <View style={styles.settings}>
          <SettingRow icon="user" title="Edit Profile" onPress={() => navigation.navigate('EditProfile')} />
          <SettingRow icon="lock" title="Change Password" />
          <SettingRow icon="moon" title="Theme" value="Light" />
          <SettingRow icon="info" title="About Us" />
          <SettingRow icon="help-circle" title="Help & Support" />
          <SettingRow icon="log-out" title="Logout" danger onPress={() => rootNavigation?.replace('Auth')} />
        </View>
      </View>
      <BottomTabs active="profile" onTasks={() => navigation.navigate('Tasks')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingBottom: 86,
    paddingHorizontal: 22,
    paddingTop: 26,
  },
  title: {
    color: palette.text,
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
  },
  identity: {
    alignItems: 'center',
    marginTop: 28,
  },
  name: {
    color: palette.text,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 14,
  },
  email: {
    color: '#8d94a6',
    fontSize: 12,
    marginTop: 7,
  },
  settings: {
    marginTop: 34,
  },
});

export default ProfileScreen;
