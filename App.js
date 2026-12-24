
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#080D18" />
      <Text style={styles.logo}>JAKA</Text>
      <Text style={styles.subtitle}>
        ANDROID TERMINAL
      </Text>

      <View style={styles.terminal}>
        <Text style={styles.green}>
          Welcome to JAKA
        </Text>
        <Text style={styles.white}>
          System initialized...
        </Text>
        <Text style={styles.blue}>
          Version 1.0.0
        </Text>
        <Text style={styles.green}>
          root@jaka:~$ _
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080D18',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  logo: {
    color: '#00A8FF',
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: 5
  },
  subtitle: {
    color: '#FFFFFF',
    marginBottom: 35,
    letterSpacing: 3
  },
  terminal: {
    backgroundColor: '#111D30',
    width: '100%',
    padding: 20,
    borderRadius: 12,
    gap: 15
  },
  green: {
    color: '#00FF99',
    fontSize: 16
  },
  white: {
    color: '#FFFFFF',
    fontSize: 14
  },
  blue: {
    color: '#00A8FF',
    fontSize: 14
  }
});
