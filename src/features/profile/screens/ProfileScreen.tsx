import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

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
  const rootNavigation = navigation.getParent()?.getParent<NativeStackScreenProps<RootStackParamList>['navigation']>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Account settings will appear here.</Text>
      <Pressable style={styles.primaryButton} onPress={() => rootNavigation?.replace('Auth')}>
        <Text style={styles.primaryButtonText}>Sign out</Text>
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
    fontSize: 32,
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

export default ProfileScreen;
