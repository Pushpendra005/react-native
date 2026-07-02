import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  AuthFooter,
  Button,
  DividerText,
  Field,
  GoogleButton,
  Header,
  Screen,
  palette,
} from '../../../components/ui/TaskFlowUI';
import type {
  AuthStackParamList,
  RootStackParamList,
} from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

function LoginScreen({ navigation }: Props) {
  const rootNavigation =
    navigation.getParent<NativeStackScreenProps<RootStackParamList>['navigation']>();

  return (
    <Screen scroll contentStyle={styles.content}>
      <Header onBack={() => navigation.goBack()} />
      <View style={styles.heading}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Login to continue to TaskFlow</Text>
      </View>

      <Field label="Email" placeholder="Enter your email" />
      <Field label="Password" placeholder="Enter your password" right="eye" />
      <Pressable style={styles.forgot} onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </Pressable>

      <Button title="Login" style={styles.loginButton} onPress={() => rootNavigation?.replace('App')} />
      <DividerText label="or continue with" />
      <GoogleButton />
      <AuthFooter
        text="Don't have an account?"
        action="Sign up"
        onPress={() => navigation.navigate('Register')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 32,
  },
  heading: {
    alignItems: 'center',
    marginBottom: 38,
    marginTop: 28,
  },
  title: {
    color: palette.text,
    fontSize: 25,
    fontWeight: '900',
  },
  subtitle: {
    color: '#586070',
    fontSize: 13,
    marginTop: 12,
  },
  forgot: {
    alignItems: 'flex-end',
    marginBottom: 28,
    marginTop: -6,
  },
  forgotText: {
    color: palette.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  loginButton: {
    marginTop: 2,
  },
});

export default LoginScreen;
