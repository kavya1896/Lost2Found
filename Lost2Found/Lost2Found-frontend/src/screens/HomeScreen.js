// HomeScreen.js

import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import api from '../constants/Api'; // adjust path if needed

const HomeScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [totalCases, setTotalCases] = useState(0);
  const [foundCases, setFoundCases] = useState(0);
  const [successRate, setSuccessRate] = useState(0);

  const fetchStats = async () => {
    try {
      const response = await api.get('/missing/all');
      const response2 = await api.get('/match/count');
      const data = response.data || [];
      const data2 = response2.data || {};

      const total = data.length;
      const found = data2.counts?.matchedCases || 0;
      const rate = total > 0 ? Math.round((found / total) * 100) : 0;

      setTotalCases(total);
      setFoundCases(found);
      setSuccessRate(rate);
    } catch (error) {
      console.error('Error fetching stats:', error.message);
      Alert.alert('Error', 'Failed to load statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Icon name="shield-checkmark" size={24} color="#2F80ED" />
          <Text style={styles.headerTitle}>Mukhanvesha</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('NotificationsScreen')}
        >
          <Icon name="notifications-outline" size={24} color="#7D7D7D" />
        </TouchableOpacity>
      </View>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Main Text */}
        <Text style={styles.heading}>How can we help?</Text>
        <Text style={styles.subheading}>
          Connect families and communities through{'\n'}safe, reliable reporting
        </Text>

        {/* Report Button */}
        <TouchableOpacity
          style={styles.reportBox}
          onPress={() => navigation.navigate('ReportScreen')}
        >
          <Icon name="add" size={28} color="#fff" />
          <Text style={styles.reportTitle}>Report</Text>
          <Text style={styles.reportDesc}>
            Report a missing or found person
          </Text>
        </TouchableOpacity>

        {/* Find Button */}
        <TouchableOpacity
          style={styles.findBox}
          onPress={() => navigation.navigate('FindScreen')}
        >
          <Icon name="search" size={28} color="#2F80ED" />
          <Text style={styles.findTitle}>Find</Text>
          <Text style={styles.findDesc}>Search for missing persons</Text>
        </TouchableOpacity>

        {/* Statistics */}
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#2F80ED"
            style={{ marginTop: 30 }}
          />
        ) : (
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={[styles.statValue, { color: '#2F80ED' }]}>
                {totalCases}
              </Text>
              <Text style={styles.statLabel}>Active Cases</Text>
            </View>
            <Text
              style={{ height: 40, borderLeftWidth: 1, borderColor: '#777' }}
            />
            <View style={styles.statBox}>
              <Text style={[styles.statValue, { color: '#27AE60' }]}>
                {foundCases}
              </Text>
              <Text style={styles.statLabel}>Found Safe</Text>
            </View>
            <Text
              style={{ height: 40, borderLeftWidth: 1, borderColor: '#777' }}
            />
            <View style={styles.statBox}>
              <Text style={[styles.statValue, { color: '#000' }]}>
                {successRate}%
              </Text>
              <Text style={styles.statLabel}>Success Rate</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 80,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    // Shadow for Android
    elevation: 4,

    height: '8%',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 6,
    color: '#2F80ED',
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 30,
    textAlign: 'center',
    color: '#111',
  },
  subheading: {
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
    color: '#555',
  },
  reportBox: {
    backgroundColor: '#2F80ED',
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 20,
    marginTop: 20,
    elevation: 4,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginTop: 8,
  },
  reportDesc: {
    fontSize: 14,
    color: '#fff',
    marginTop: 4,
  },
  findBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 20,
    marginTop: 16,
    elevation: 3,
  },
  findTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginTop: 8,
  },
  findDesc: {
    fontSize: 14,
    color: '#333',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginTop: 30,
    elevation: 3,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
});
