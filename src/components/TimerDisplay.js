import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatTime } from '../utils/timerUtils';

const TimerDisplay = ({ timeLeft }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 40,
  },
  timer: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 4,
  },
});

export default TimerDisplay;