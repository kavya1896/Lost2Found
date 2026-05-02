import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const splashScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/splashImage.jpg')}
        style={{ width: 200, height: 200, borderRadius: 10 }}
      />{' '}
    </View>
  );
};

export default splashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
