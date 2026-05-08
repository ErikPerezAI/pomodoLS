export const MODES = {
  POMODORO: 'pomodoro',
  SHORT_BREAK: 'shortBreak',
  LONG_BREAK: 'longBreak',
};

export const TIMER_DURATIONS = {
  [MODES.POMODORO]: 25 * 60,
  [MODES.SHORT_BREAK]: 5 * 60,
  [MODES.LONG_BREAK]: 10 * 60,
};

export const COLORS = {
  [MODES.POMODORO]: '#C0392B',
  [MODES.SHORT_BREAK]: '#27AE60',
  [MODES.LONG_BREAK]: '#2980B9',
};

export const TAB_LABELS = {
  [MODES.POMODORO]: 'Pomodoro',
  [MODES.SHORT_BREAK]: 'Descanso corto',
  [MODES.LONG_BREAK]: 'Descanso largo',
};