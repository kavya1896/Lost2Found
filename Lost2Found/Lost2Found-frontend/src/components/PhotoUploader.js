// components/PhotoUploader.js

import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as ImagePicker from 'react-native-image-picker';
import { colors } from '../constants/colors';

const PhotoUploader = ({ label, onPhotoSelected }) => {
  const [image, setImage] = React.useState(null);

  const pickImage = () => {
    ImagePicker.launchImageLibrary({ mediaType: 'photo' }, response => {
      if (response.assets && response.assets.length > 0) {
        const selected = response.assets[0];
        setImage(selected);
        onPhotoSelected(selected);
      }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image.uri }} style={styles.image} />
        ) : (
          <>
            <Icon name="camera" size={30} color={colors.primary} />
            <Text style={styles.uploadText}>Upload Photo</Text>
            <Text style={styles.subText}>Tap to add person's image</Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default PhotoUploader;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },
  uploadBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    height: 250,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'dashed',
  },
  uploadText: {
    fontWeight: '600',
    fontSize: 16,
    color: colors.primary,
    marginTop: 8,
  },
  subText: {
    fontSize: 12,
    color: '#777',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
});
