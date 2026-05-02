// NotificationService.js
import messaging from '../../db';
import firestore from '@react-native-firebase/firestore';
import { Alert } from 'react-native';
import { getToken, onMessage } from 'firebase/messaging';

// 1. Ask permission and get token
export const requestNotificationPermission = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    const token = await messaging().getToken();
    console.log('🔐 FCM Token:', token);
    return token;
  } else {
    console.warn('🚫 Notification permission denied');
    return null;
  }
};

// 2. Save FCM token to Firestore under user's contact
export const storeFcmToken = async (role, contact, token) => {
  if (!token || !contact) return;
  const collection =
    role === 'finder' ? 'userTokens_finders' : 'userTokens_reporters';
  await firestore().collection(collection).doc(contact).set({ token });
  console.log(`✅ FCM token saved for ${role}: ${contact}`);
};

// 3. Listen for incoming push notifications
export const listenToNotifications = () => {
  messaging().onMessage(async remoteMessage => {
    const { title, body } = remoteMessage.notification;
    const matchData = remoteMessage.data;

    Alert.alert(title, body);

    console.log('📥 Match Details in Notification:', matchData);
    // You can store matchData in local state / show UI if needed
  });
};
