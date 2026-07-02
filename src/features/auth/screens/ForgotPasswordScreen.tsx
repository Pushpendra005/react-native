import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button, Field, Header, Screen, palette, shadow } from '../../../components/ui/TaskFlowUI';
import type { AuthStackParamList } from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

function ForgotPasswordScreen({ navigation }: Props) {
  return (
    <Screen contentStyle={styles.content}>
      <Header onBack={() => navigation.goBack()} />
      <View style={styles.heading}>
        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>No worries! Enter your email and we'll{'\n'}send you reset instructions.</Text>
      </View>

      <Field label="Email" placeholder="Enter your email" />
      <View style={styles.illustrationWrap}>
        <View style={styles.envelope}>
          <View style={styles.letter}>
            <View style={styles.letterLineShort} />
            <View style={styles.letterLine} />
            <View style={styles.letterLine} />
          </View>
          <Text style={styles.envelopeFront}>✉</Text>
        </View>
        <Text style={styles.paperPlane}>➤</Text>
        <View style={styles.dashOne} />
        <View style={styles.dashTwo} />
      </View>

      <Button title="Send Reset Link" style={styles.button} />
      <Button title="Back to Login" variant="ghost" style={styles.backButton} onPress={() => navigation.navigate('Login')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 28,
  },
  heading: {
    alignItems: 'center',
    marginBottom: 48,
    marginTop: 40,
  },
  title: {
    color: palette.text,
    fontSize: 24,
    fontWeight: '900',
  },
  subtitle: {
    color: '#586070',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
    textAlign: 'center',
  },
  illustrationWrap: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 210,
  },
  envelope: {
    alignItems: 'center',
    height: 110,
    justifyContent: 'flex-end',
    width: 130,
  },
  letter: {
    backgroundColor: '#ded0ff',
    borderRadius: 8,
    height: 76,
    paddingHorizontal: 18,
    paddingTop: 18,
    position: 'absolute',
    top: 0,
    width: 86,
    ...shadow,
  },
  letterLine: {
    backgroundColor: '#a98cf3',
    borderRadius: 2,
    height: 4,
    marginTop: 10,
    width: 50,
  },
  letterLineShort: {
    backgroundColor: '#a98cf3',
    borderRadius: 2,
    height: 4,
    width: 30,
  },
  envelopeFront: {
    color: '#9673ee',
    fontSize: 95,
    lineHeight: 96,
  },
  paperPlane: {
    color: '#a487f2',
    fontSize: 56,
    position: 'absolute',
    right: 22,
    top: 46,
    transform: [{ rotate: '-18deg' }],
  },
  dashOne: {
    borderColor: '#a487f2',
    borderRadius: 30,
    borderStyle: 'dashed',
    borderWidth: 1.4,
    height: 58,
    position: 'absolute',
    right: 54,
    top: 90,
    width: 34,
  },
  dashTwo: {
    backgroundColor: palette.bg,
    height: 38,
    position: 'absolute',
    right: 63,
    top: 100,
    width: 30,
  },
  button: {
    marginTop: 'auto',
  },
  backButton: {
    marginTop: 14,
  },
});

export default ForgotPasswordScreen;
