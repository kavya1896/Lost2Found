import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import api2 from '../constants/ApiFace';

const LoadingScreen = ({ route, navigation }) => {
  const { photoUri } = route.params;

  const [status, setStatus] = useState('Starting...');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sendImageToServer = async () => {
      try {
        setStatus('Uploading image...');

        const fileName = photoUri.split('/').pop();
        const fileType = fileName.split('.').pop();

        const formData = new FormData();
        formData.append('file', {
          uri: photoUri,
          name: fileName,
          type: `image/${fileType}`,
        });

        const response = await api2.post('/search', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        console.log('API Response:', response);

        setStatus('Analyzing face...');
        await new Promise(resolve => setTimeout(resolve, 1000)); // simulate analysis delay

        const { match, closest, distance, image } = response.data;

        // Compose message
        const responseMessage = match
          ? `Match found! Closest: ${closest}, Distance: ${distance}`
          : `No match found. Closest: ${closest}, Distance: ${distance}`;

        setMessage(responseMessage);
        setStatus('Done');
        setLoading(false);

        // Wait 2 seconds showing the message before navigation
        setTimeout(() => {
          if (match) {
            navigation.replace('MatchFoundScreen', {
              message: responseMessage,
              image: photoUri,
            });
          } else {
            navigation.replace('ReportScreen', {
              message: responseMessage,
              image: photoUri,
            });
          }
        }, 2000);
      } catch (error) {
        console.error('Upload error:', error.message);
        Alert.alert('Upload Failed', 'Could not send the image to the server.');
        setLoading(false);
      }
    };

    sendImageToServer();
  }, [photoUri]);

  return (
    <View style={styles.container}>
      <Text style={styles.statusText}>{status}</Text>
      <Image source={{ uri: photoUri }} style={styles.image} />

      {loading && (
        <ActivityIndicator
          size="large"
          color="#007AFF"
          style={{ marginTop: 20 }}
        />
      )}

      {!loading && message ? (
        <Text style={styles.messageText}>{message}</Text>
      ) : null}
    </View>
  );
};

export default LoadingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  statusText: {
    fontSize: 18,
    marginBottom: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  messageText: {
    fontSize: 16,
    marginTop: 20,
    color: 'green',
    textAlign: 'center',
  },
});
