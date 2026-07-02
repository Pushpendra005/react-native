import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from 'react-native-vector-icons/Feather';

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
import type { AuthStackParamList } from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

function RegisterScreen({ navigation }: Props) {
  return (
    <Screen scroll contentStyle={styles.content}>
      <Header onBack={() => navigation.goBack()} />
      <View style={styles.heading}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Create Account</Text>
          <Feather name="zap" size={22} color={palette.primary} style={styles.titleIcon} />
        </View>
        <Text style={styles.subtitle}>Sign up to get started</Text>
      </View>

      <Field label="Full Name" placeholder="Enter your name" />
      <Field label="Email" placeholder="Enter your email" />
      <Field label="Password" placeholder="Enter your password" right="eye" />
      <Button title="Sign Up" style={styles.button} />
      <DividerText label="or continue with" />
      <GoogleButton />
      <AuthFooter
        text="Already have an account?"
        action="Login"
        onPress={() => navigation.navigate('Login')}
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
    marginBottom: 30,
    marginTop: 28,
  },
  title: {
    color: palette.text,
    fontSize: 24,
    fontWeight: '900',
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  titleIcon: {
    marginLeft: 8,
  },
  subtitle: {
    color: '#586070',
    fontSize: 13,
    marginTop: 12,
  },
  button: {
    marginTop: 8,
  },
});

export default RegisterScreen;
