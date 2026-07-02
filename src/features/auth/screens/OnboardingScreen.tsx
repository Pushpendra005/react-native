import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { LogoMark, Screen, palette } from '../../../components/ui/TaskFlowUI';
import type { AuthStackParamList } from '../../../navigation/navigationTypes';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

function OnboardingScreen({ navigation }: Props) {
  return (
    <Screen contentStyle={styles.container}>
      <Pressable style={styles.center} onPress={() => navigation.navigate('Login')}>
        <LogoMark large />
        <Text style={styles.title}>TaskFlow</Text>
        <Text style={styles.subtitle}>Organize your tasks.{'\n'}Simplify your life.</Text>
      </Pressable>
      <View style={styles.dots}>
        <View style={[styles.dot, styles.activeDot]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
  },
  title: {
    color: palette.primary,
    fontSize: 36,
    fontWeight: '900',
    marginTop: 26,
  },
  subtitle: {
    color: '#586070',
    fontSize: 17,
    lineHeight: 24,
    marginTop: 10,
    textAlign: 'center',
  },
  dots: {
    bottom: 116,
    flexDirection: 'row',
    position: 'absolute',
  },
  dot: {
    backgroundColor: '#d9d7e8',
    borderRadius: 5,
    height: 10,
    marginHorizontal: 8,
    width: 10,
  },
  activeDot: {
    backgroundColor: palette.primary,
  },
});

export default OnboardingScreen;
