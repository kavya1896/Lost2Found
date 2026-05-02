import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import Header from '../components/Header';
import PhotoUploader from '../components/PhotoUploader';
import { colors } from '../constants/colors';
import CustomButton2 from '../components/CustomButton2';
import api from '../constants/Api';
import api2 from '../constants/ApiFace';

const ReportScreen = ({ navigation }) => {
  const [personName, setPersonName] = useState('');
  const [location, setLocation] = useState('');
  const [info, setInfo] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [reporterContact, setReporterContact] = useState('');
  const [photo, setPhoto] = useState(null);

  const handlePhotoSelected = file => {
    setPhoto(file);
  };

  const handleSubmit = async () => {
    if (
      !photo ||
      !personName.trim() ||
      !location.trim() ||
      !reporterName.trim() ||
      !reporterContact.trim()
    ) {
      Alert.alert(
        'Missing Fields',
        'Please fill out all required fields and upload a photo.',
      );
      return;
    }

    const formData = new FormData();

    formData.append('name', personName);
    formData.append('lastSeenLocation', location);
    formData.append('info_about_person', info);
    formData.append(
      'reportedBy',
      JSON.stringify({
        name: reporterName,
        contact: reporterContact,
      }),
    );

    formData.append('image', {
      uri: photo.uri,
      type: photo.type || 'image/jpeg',
      name: photo.fileName || 'photo.jpg',
    });

    const formData2 = new FormData();

    formData2.append('name', personName);
    formData2.append('phone', reporterContact);

    formData2.append('file', {
      uri: photo.uri,
      type: photo.type || 'image/jpeg',
      name: photo.fileName || 'photo.jpg',
    });

    try {
      const response = await api.post('/missing/report', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 201) {
        Alert.alert('Success', 'Missing person report submitted successfully!');
        navigation.navigate('Missing');
      } else {
        Alert.alert('Error', 'Unexpected server response.');
      }
    } catch (error) {
      console.error('Submission Error:', error.response?.data || error.message);
      Alert.alert('Error', 'Failed to submit report. Please try again.');
    }

    try {
      const response2 = await api2.post('/register', formData2, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response2.status === 201) {
        Alert.alert('Success', 'Missing person report submitted successfully!');
        navigation.navigate('Missing');
      } else {
        Alert.alert('Error', 'Unexpected server response.');
      }
    } catch (error) {
      console.error('Submission Error:', error.response?.data || error.message);
      Alert.alert('Error', 'Failed to submit report. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Header
        iconName="arrow-left"
        title="Report Missing Person"
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView style={{ padding: 16 }}>
        <PhotoUploader
          label="Person's Photo"
          onPhotoSelected={handlePhotoSelected}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Person Information</Text>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Person Name <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter full name"
              value={personName}
              onChangeText={setPersonName}
              placeholderTextColor={colors.placeholderText}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Last Seen Location <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter location details"
              value={location}
              onChangeText={setLocation}
              placeholderTextColor={colors.placeholderText}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Info about the Person</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Physical description, clothing, distinguishing features, etc."
              value={info}
              onChangeText={setInfo}
              placeholderTextColor={colors.placeholderText}
              multiline
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reporter Information</Text>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Reporter Name <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Your full name"
              value={reporterName}
              onChangeText={setReporterName}
              placeholderTextColor={colors.placeholderText}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              Reporter Contact <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Phone number (10 digits)"
              value={reporterContact}
              onChangeText={setReporterContact}
              keyboardType="numeric"
              maxLength={10}
              placeholderTextColor={colors.placeholderText}
            />
          </View>
        </View>

        <CustomButton2
          name="Submit Report"
          navigation={{ navigate: handleSubmit }}
          navigateTo="Custom"
        />

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            By submitting this report, you confirm that the information provided
            is accurate to the best of your knowledge.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default ReportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGrey,
  },
  section: {
    backgroundColor: colors.backgroundWhite,
    padding: 20,
    borderRadius: 12,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 6,
    fontSize: 16,
  },
  required: {
    color: 'red',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    backgroundColor: colors.buttonText,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  disclaimer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
  },
  disclaimerText: {
    textAlign: 'center',
    width: '80%',
  },
});
