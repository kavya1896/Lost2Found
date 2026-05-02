import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../constants/colors';
import Header from '../components/Header';

const todayNotifications = [
  {
    id: '1',
    title: 'Match Found',
    message:
      'Potential match identified for Sarah Johnson case. Review required.',
    time: '2 min ago',
  },
  {
    id: '2',
    title: 'Report Submitted',
    message:
      'Your missing person report has been successfully submitted and is under review.',
    time: '15 min ago',
  },
  {
    id: '3',
    title: 'New Missing Person Reported',
    message:
      'Michael Chen, 34, reported missing in downtown area. Last seen wearing blue jacket.',
    time: '1 hour ago',
  },
  {
    id: '4',
    title: 'System Update',
    message:
      'App has been updated with improved search functionality and bug fixes.',
    time: '3 hours ago',
  },
];

const yesterdayNotifications = [
  {
    id: '5',
    title: 'Urgent Alert',
    message:
      'AMBER Alert issued for Emma Rodriguez, 8 years old. Please check your area.',
    time: 'Yesterday',
  },
  {
    id: '6',
    title: 'Person Found',
    message:
      'Good news! David Thompson has been found safe and reunited with family.',
    time: 'Yesterday',
  },
];

const NotificationsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Header
        iconName="arrow-left"
        title="Notifications"
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}

        {/* Mark all as read */}
        <TouchableOpacity style={styles.markReadBtn}>
          <Text style={styles.markReadText}>Mark all as read</Text>
        </TouchableOpacity>

        {/* Today Section */}
        <Text style={styles.sectionTitle}>Today</Text>
        {todayNotifications.map(item => (
          <View style={styles.card} key={item.id}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <View style={styles.dotRow}>
                <Text style={styles.cardTime}>{item.time}</Text>
                <View style={styles.dot} />
              </View>
            </View>
            <Text style={styles.cardMessage}>{item.message}</Text>
          </View>
        ))}

        {/* Yesterday Section */}
        <Text style={styles.sectionTitle}>Yesterday</Text>
        {yesterdayNotifications.map(item => (
          <View style={styles.card} key={item.id}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardTime}>{item.time}</Text>
            </View>
            <Text style={styles.cardMessage}>{item.message}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundWhite,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  markReadBtn: {
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  markReadText: {
    fontSize: 13,
    color: '#007bff',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  cardTime: {
    fontSize: 12,
    color: '#999',
  },
  cardMessage: {
    fontSize: 13,
    color: '#444',
    marginTop: 4,
  },
  dotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    backgroundColor: '#007bff',
    borderRadius: 3,
  },
});
