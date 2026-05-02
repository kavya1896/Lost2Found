import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Image,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { colors } from '../constants/colors'; // Make sure this file exists with `primary` defined

const FindScreen = ({ navigation }) => {
  const [photoUri, setPhotoUri] = useState(null);

  const handleTakePhoto = () => {
    const options = {
      mediaType: 'photo',
      cameraType: 'back',
      saveToPhotos: true,
    };

    launchCamera(options, response => {
      if (response.didCancel) {
        console.log('User cancelled camera');
      } else if (response.errorCode) {
        Alert.alert('Camera error', response.errorMessage);
      } else {
        const image = response.assets?.[0];
        if (image?.uri) {
          setPhotoUri(image.uri);
          console.log('Captured photo:', image);
        }
      }
    });
  };

  const handleChooseFromGallery = () => {
    const options = {
      mediaType: 'photo',
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        Alert.alert('Image Picker Error', response.errorMessage);
      } else {
        const image = response.assets?.[0];
        if (image?.uri) {
          setPhotoUri(image.uri);
          console.log('Selected image:', image);
        }
      }
    });
  };

  const handleSearchMatch = () => {
    if (!photoUri) {
      Alert.alert(
        'Upload Required',
        'Please upload or capture a photo before proceeding.',
      );
    } else {
      navigation.navigate('LoadingScreen', { photoUri }); // You can pass the photoUri to the next screen
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{ paddingBottom: 50, flex: 1 }}>
        <View style={styles.content}>
          <View style={styles.avatarCircle}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.avatarImage} />
            ) : (
              <Icon name="camera-outline" size={30} color="#bbb" />
            )}
          </View>

          <Text style={styles.title}>Upload a Photo</Text>
          <Text style={styles.description}>
            Take a photo or select from gallery to search for missing persons
            using face recognition technology
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleTakePhoto}
          >
            <Icon
              name="camera"
              size={18}
              color={colors.backgroundWhite}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.primaryButtonText}>Take Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleChooseFromGallery}
          >
            <Icon
              name="image-outline"
              size={18}
              color="#333"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.secondaryButtonText}>Choose from Gallery</Text>
          </TouchableOpacity>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Icon name="shield-checkmark-outline" size={20} color="#333" />
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>Privacy Protected</Text>
                <Text style={styles.infoSubtitle}>
                  Your images are processed securely and not stored
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Icon name="time-outline" size={20} color="#333" />
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>Quick Results</Text>
                <Text style={styles.infoSubtitle}>
                  Face matching typically takes 10–30 seconds
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Icon name="server-outline" size={20} color="#333" />
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>Comprehensive Database</Text>
                <Text style={styles.infoSubtitle}>
                  Search across thousands of missing person reports
                </Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.searchButton}
          onPress={handleSearchMatch}
        >
          <Text style={styles.primaryButtonText}>Search for a Match</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FindScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundWhite,
  },
  content: {
    padding: 20,
  },
  avatarCircle: {
    width: '70%',
    height: '35%',
    borderRadius: 8,
    backgroundColor: '#eee',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  description: {
    textAlign: 'center',
    color: '#555',
    fontSize: 14,
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: colors.primary || '#3b4754',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: colors.buttonText,
    fontWeight: 'bold',
  },
  secondaryButton: {
    borderColor: '#ccc',
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
  },
  secondaryButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  infoText: {
    marginLeft: 12,
    flex: 1,
  },
  infoTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 2,
  },
  infoSubtitle: {
    fontSize: 13,
    color: '#555',
  },
  searchButton: {
    backgroundColor: colors.primary || '#3b4754',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    marginHorizontal: 20,
    marginTop: '5%',
  },
});
