import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  Image,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../constants/colors';
import Header from '../components/Header';
import api from '../constants/Api';

const FoundPersonsScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [foundPersons, setFoundPersons] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFoundPersons = async () => {
    try {
      const response = await api.get('/match/all');
      const data = response.data || [];
      setFoundPersons(data);
      setFilteredData(data);
    } catch (error) {
      console.error('Fetch error:', error.response?.data || error.message);
      Alert.alert('Error', 'Failed to fetch found persons.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoundPersons();
  }, []);

  const handleSearch = text => {
    setSearchQuery(text);
    const filtered = foundPersons.filter(person =>
      person.foundBy?.name?.toLowerCase().includes(text.toLowerCase()),
    );
    setFilteredData(filtered);
  };

  const renderPersonCard = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.foundImageUrl || item.images?.[0] }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.personName}>
        {item.foundBy?.name || 'Unknown Finder'}
      </Text>
      <Text style={styles.foundDateLabel}>Found at:</Text>
      <Text style={styles.foundDate}>{item.foundLocation || 'Unknown'}</Text>
      <Text style={styles.foundDateLabel}>Date:</Text>
      <Text style={styles.foundDate}>
        {new Date(item.createdAt).toLocaleDateString()}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header
        iconName="arrow-left"
        title="Found Persons"
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.searchContainer}>
        <Icon
          name="search-outline"
          size={18}
          color="#888"
          style={{ marginRight: 6 }}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by reporter name..."
          value={searchQuery}
          onChangeText={handleSearch}
          placeholderTextColor={colors.placeholderText}
        />
      </View>

      <Text style={styles.countText}>{filteredData.length} persons found</Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#000"
          style={{ marginTop: 50 }}
        />
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={item => item.id}
          renderItem={renderPersonCard}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No matches found.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default FoundPersonsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundWhite,
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  countText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 16,
    marginBottom: 10,
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fafafa',
    flex: 0.48,
    marginBottom: 12,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 1,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#ccc',
  },
  personName: {
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 2,
  },
  foundDateLabel: {
    fontSize: 12,
    color: '#888',
  },
  foundDate: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontSize: 16,
  },
});
