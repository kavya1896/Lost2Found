import React, { useEffect } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import {
  requestNotificationPermission,
  storeFcmToken,
  listenToNotifications,
} from './NotificationService';

const test = () => {
  const [contact, setContact] = React.useState('');
  const [role, setRole] = React.useState('reporter'); // or 'finder'

  useEffect(() => {
    listenToNotifications(); // Always listen
  }, []);

  const handleRegister = async () => {
    const token = await requestNotificationPermission();
    await storeFcmToken(role, contact.trim(), token);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Enter Your 10-digit Contact:</Text>
      <TextInput
        placeholder="9876543210"
        keyboardType="number-pad"
        value={contact}
        onChangeText={setContact}
        style={{
          borderWidth: 1,
          padding: 8,
          marginVertical: 10,
          borderRadius: 8,
        }}
      />
      <Button title="Register for Notifications" onPress={handleRegister} />
    </View>
  );
};

export default test;
