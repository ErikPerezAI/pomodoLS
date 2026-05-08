import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const ControlButton = ({ isRunning, onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.label}>{isRunning ? 'PARAR' : 'INICIAR'}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    paddingHorizontal: 70,
    borderRadius: 40,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  label: {
    fontSize: 18,
    fontWeight: '800',
    color: '#333333',
    letterSpacing: 2,
  },
});

export default ControlButton;