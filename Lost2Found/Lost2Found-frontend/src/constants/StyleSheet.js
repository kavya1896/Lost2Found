// src/styles/stylesheet.js

import { StyleSheet } from 'react-native';

const colors = {
  primary: '#047704',
  secondary: '#FF5722',
  background: '#FFFFFF',
  textPrimary: '#000000',
  textSecondary: '#666666',
  buttonText: '#FFFFFF',
  danger: '#FF4D4F',
  success: '#4CAF50',
  greyLight: '#E0E0E0',
};

const buttons = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondary: {
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  danger: {
    backgroundColor: colors.danger,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default {
  colors,
  buttons,
};
