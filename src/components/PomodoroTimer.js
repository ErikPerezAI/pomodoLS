import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ImageBackground } from 'react-native';
import { MODES, TIMER_DURATIONS, COLORS } from '../utils/constants';
import { loadSounds, playStartSound, playAlarmSound, unloadSounds } from '../utils/soundUtils';
import TimerDisplay from './TimerDisplay';
import TabBar from './TabBar';
import ControlButton from './ControlButton';

// 👇 Cambiá esta imagen por la que quieras
const BACKGROUND_IMAGE = require('../../assets/background.jpg');

const PomodoroTimer = () => {
  const [mode, setMode] = useState(MODES.POMODORO);
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATIONS[MODES.POMODORO]);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    loadSounds();
    return () => {
      unloadSounds();
    };
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            playAlarmSound();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handleModeChange = useCallback((newMode) => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(TIMER_DURATIONS[newMode]);
  }, []);

  const handleToggle = useCallback(async () => {
    if (!isRunning) {
      await playStartSound();
    }
    setIsRunning((prev) => !prev);
  }, [isRunning]);

  const bgColor = COLORS[mode];

  return (
    <ImageBackground
      source={BACKGROUND_IMAGE}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      {/* Overlay de color según el modo, con transparencia para que se vea la imagen */}
      <View style={[styles.overlay, { backgroundColor: bgColor }]} />

      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Pomodoro</Text>
        <View style={styles.timerWrapper}>
          <TimerDisplay timeLeft={timeLeft} />
        </View>
        <ControlButton isRunning={isRunning} onPress={handleToggle} />
        <TabBar activeMode={mode} onChangeMode={handleModeChange} />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.55, // 👈 Ajustá este valor: 0 = solo imagen, 1 = solo color
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  timerWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
});

export default PomodoroTimer;