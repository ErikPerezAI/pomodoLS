import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MODES, TAB_LABELS } from '../utils/constants';

const TabBar = ({ activeMode, onChangeMode }) => {
  return (
    <View style={styles.container}>
      {Object.values(MODES).map((mode) => (
        <TouchableOpacity
          key={mode}
          style={[styles.tab, activeMode === mode && styles.activeTab]}
          onPress={() => onChangeMode(mode)}
        >
          <Text style={[styles.label, activeMode === mode && styles.activeLabel]}>
            {TAB_LABELS[mode]}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  activeTab: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderColor: '#FFFFFF',
  },
  label: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '500',
  },
  activeLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

export default TabBar;