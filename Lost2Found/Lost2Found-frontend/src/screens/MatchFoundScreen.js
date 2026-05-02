import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary } from 'react-native-image-picker';
import mime from 'mime';
import Header from '../components/Header';
import { colors } from '../constants/colors';
import api from '../constants/Api';
import ConfettiCannon from 'react-native-confetti-cannon';

const MatchFoundScreen = ({ navigation, route }) => {
  const [finderName, setFinderName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [initialImageUri, setInitialImageUri] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const { match, closest, distance, image } = route.params || {};

  useEffect(() => {
    setShowConfetti(true);

    if (image) {
      setInitialImageUri(image);
    }

    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleImagePick = () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 800,
      maxHeight: 800,
      quality: 0.8,
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error:', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        setSelectedImage(response.assets[0]);
      }
    });
  };

  const handleSubmit = async () => {
    if (
      !finderName.trim() ||
      !phone.trim() ||
      !location.trim() ||
      (!selectedImage && !initialImageUri)
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill all fields and upload an image.',
      );
      return;
    }

    const formData = new FormData();

    const imageToSend = selectedImage
      ? {
          uri: selectedImage.uri,
          type: mime.getType(selectedImage.uri),
          name: selectedImage.fileName || 'photo.jpg',
        }
      : {
          uri: initialImageUri,
          type: mime.getType(initialImageUri),
          name: 'photo.jpg',
        };

    formData.append('file', imageToSend);
    formData.append('name', finderName);
    formData.append('contact', phone);
    formData.append('foundLocation', location);

    try {
      const response = await api.post('/found/report', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log('Success:', response.data);
      Alert.alert('Success', 'Match details submitted successfully!');
      navigation.goBack();
    } catch (error) {
      console.error('Upload failed:', error.response?.data || error.message);
      Alert.alert(
        'Error',
        'Unexpected server error occurred. Please try again.',
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {showConfetti && (
        <ConfettiCannon
          count={100}
          origin={{ x: -10, y: 0 }}
          fadeOut={true}
          explosionSpeed={300}
          fallSpeed={3000}
        />
      )}

      <Header
        iconName="arrow-left"
        title="Match Found"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.matchStatus}>
          <View style={styles.matchIconCircle}>
            <Icon name="checkmark-done-outline" size={28} color="#4CAF50" />
          </View>
          <Text style={styles.matchTitle}>Match Found!</Text>
          <Text style={styles.matchDescription}>
            We found a potential match for this person. Please review the
            details below.
          </Text>
        </View>

        <View style={styles.uploadedCard}>
          <Text style={styles.sectionTitle}>
            Uploaded Image <Text style={{ color: 'red' }}>*</Text>
          </Text>
          <TouchableOpacity
            style={styles.imagePlaceholder}
            onPress={handleImagePick}
          >
            {selectedImage ? (
              <Image
                source={{ uri: selectedImage.uri }}
                style={styles.uploadedImage}
                resizeMode="cover"
              />
            ) : initialImageUri ? (
              <Image
                source={{ uri: initialImageUri }}
                style={styles.uploadedImage}
                resizeMode="cover"
              />
            ) : (
              <Text style={styles.imageText}>Tap to upload photo</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Finder Details</Text>

          <Text style={styles.label}>
            Finder Name <Text style={{ color: 'red' }}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Enter finder's full name"
            value={finderName}
            onChangeText={setFinderName}
            placeholderTextColor={colors.placeholderText}
          />

          <Text style={styles.label}>
            Phone Number <Text style={{ color: 'red' }}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            placeholderTextColor={colors.placeholderText}
          />

          <Text style={styles.label}>
            Location <Text style={{ color: 'red' }}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Enter location"
            value={location}
            onChangeText={setLocation}
            placeholderTextColor={colors.placeholderText}
          />
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Match Details</Text>
        </TouchableOpacity>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Icon name="information-circle-outline" size={20} color="#333" />
            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>What happens next?</Text>
              <Text style={styles.infoSubtitle}>
                After submitting, the matched person will be moved to the Found
                screen and contact details will be exchanged with the original
                reporter.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MatchFoundScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  scrollContent: {
    padding: 20,
  },
  matchStatus: {
    alignItems: 'center',
    marginBottom: 20,
  },
  matchIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  matchTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  matchDescription: {
    textAlign: 'center',
    color: '#555',
    fontSize: 14,
    paddingHorizontal: 20,
  },
  uploadedCard: {
    backgroundColor: colors.backgroundWhite,
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
    elevation: 1,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 10,
  },
  imagePlaceholder: {
    backgroundColor: '#ccc',
    borderRadius: 8,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  imageText: {
    color: colors.buttonText,
    fontWeight: '800',
  },
  formCard: {
    backgroundColor: colors.backgroundWhite,
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
    elevation: 1,
  },
  label: {
    marginTop: 10,
    marginBottom: 4,
    fontWeight: '600',
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    fontSize: 14,
  },
  submitButton: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  submitButtonText: {
    color: colors.buttonText,
    fontWeight: 'bold',
    fontSize: 15,
  },
  infoCard: {
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    padding: 16,
    marginBottom: 40,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoText: {
    marginLeft: 10,
    flex: 1,
  },
  infoTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 13,
    color: '#555',
  },
});
