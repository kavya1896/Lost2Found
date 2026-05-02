import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { colors } from '../constants/colors';
import Header from '../components/Header';
import api from '../constants/Api'; // <-- Your axios instance

const { width, height } = Dimensions.get('window');

const MissingPersonsList = () => {
  const [missingPersons, setMissingPersons] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMissingPersons = async () => {
    try {
      const response = await api.get('/missing/all');
      setMissingPersons(response.data || []);
    } catch (error) {
      console.error(
        'Error fetching data:',
        error.response?.data || error.message,
      );
      Alert.alert('Error', 'Could not fetch missing persons.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMissingPersons();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.avatar}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>Last seen: {item.lastSeenLocation}</Text>
        <Text style={styles.date}>
          Reported on: {new Date(item.createdAt).toLocaleDateString()}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Header title="Missing Persons List" />
      <View style={styles.container}>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#000"
            style={{ marginTop: 50 }}
          />
        ) : (
          <FlatList
            data={missingPersons}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingVertical: width * 0.04 }}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No reports found.</Text>
            }
          />
        )}
      </View>
    </View>
  );
};

export default MissingPersonsList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: width * 0.04,
    backgroundColor: colors.backgroundGrey,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundWhite,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  avatar: {
    width: width * 0.2,
    height: width * 0.2,
    borderRadius: 8,
    backgroundColor: '#ccc',
    marginRight: 16,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: '#777',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontSize: 16,
  },
});
