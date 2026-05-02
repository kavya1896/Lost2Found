// components/CustomButton2.js

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

const CustomButton2 = ({ name, navigation, navigateTo }) => {
  const handlePress = () => {
    if (navigation && navigateTo) {
      navigation.navigate(navigateTo);
    }
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handlePress}>
      <Text style={styles.text}>{name}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton2;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
