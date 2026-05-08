import { Audio } from 'expo-av';

let startSound = null;
let alarmSound = null;

export const loadSounds = async () => {
  const { sound: s1 } = await Audio.Sound.createAsync(
    require('../../assets/sounds/start.mp3')
  );
  const { sound: s2 } = await Audio.Sound.createAsync(
    require('../../assets/sounds/alarm.mp3')
  );
  startSound = s1;
  alarmSound = s2;
};

export const playStartSound = async () => {
  if (startSound) {
    await startSound.replayAsync();
  }
};

export const playAlarmSound = async () => {
  if (alarmSound) {
    await alarmSound.replayAsync();
  }
};

export const unloadSounds = async () => {
  if (startSound) await startSound.unloadAsync();
  if (alarmSound) await alarmSound.unloadAsync();
};