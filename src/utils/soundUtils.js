import { Audio } from 'expo-av';

let startSound = null;
let chickenSound = null; // 🐔 Sonido de gallina al terminar el Pomodoro

export const loadSounds = async () => {
  // Cada sonido carga por separado — si uno falla, el otro igual funciona
  try {
    const { sound: s1 } = await Audio.Sound.createAsync(
      require('../../assets/sounds/start.mp3')
    );
    startSound = s1;
  } catch (e) {
    console.warn('No se pudo cargar start.mp3:', e);
  }

  try {
    const { sound: s2 } = await Audio.Sound.createAsync(
      require('../../assets/sounds/chicken.mp3')
    );
    chickenSound = s2;
  } catch (e) {
    console.warn('No se pudo cargar chicken.mp3:', e);
  }
};

export const playStartSound = async () => {
  if (startSound) {
    await startSound.replayAsync();
  }
};

export const playAlarmSound = async () => {
  if (chickenSound) {
    await chickenSound.replayAsync();
  }
};

export const unloadSounds = async () => {
  if (startSound) await startSound.unloadAsync();
  if (chickenSound) await chickenSound.unloadAsync();
};