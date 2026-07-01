import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type {
  AuthStackParamList,
  RootStackParamList,
} from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

function LoginScreen({ navigation }: Props) {
  const rootNavigation = navigation.getParent<NativeStackScreenProps<RootStackParamList>['navigation']>();

  return (
    <View style={styles.container}>
      {/* <Text style={styles.title}>Welcome back</Text> */}
      <Text style={styles.body}>Sign in to manage your tasks.</Text>
      <Pressable style={styles.primaryButton} onPress={() => rootNavigation?.replace('App')}>
        <Text style={styles.primaryButtonText}>Continue</Text>
      </Pressable>
      <Pressable style={styles.linkButton} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.linkText}>Create an account</Text>
      </Pressable>
      <Pressable style={styles.linkButton} onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.linkText}>Forgot password?</Text>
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
    fontSize: 32,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  body: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 24,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 14,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  linkText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default LoginScreen;
