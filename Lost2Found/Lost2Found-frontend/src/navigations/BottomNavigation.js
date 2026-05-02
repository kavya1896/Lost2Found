import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Screens
import HomeScreen from '../screens/HomeScreen';
import MissingPersonsScreen from '../screens/MissingPersonsScreen';
import FoundPersonsScreen from '../screens/FoundPersonsScreen';
import ReportScreen from '../screens/ReportScreen';
import MatchFoundScreen from '../screens/MatchFoundScreen';
import FindScreen from '../screens/FindScreen';
import LoadingScreen from '../screens/LoadingScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import test from '../screens/test';
import { colors } from '../constants/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack inside Home tab
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="ReportScreen" component={ReportScreen} />
      <Stack.Screen name="FindScreen" component={FindScreen} />
      <Stack.Screen name="LoadingScreen" component={LoadingScreen} />
      <Stack.Screen
        name="NotificationsScreen"
        component={NotificationsScreen}
      />
      <Stack.Screen name="MatchFoundScreen" component={MatchFoundScreen} />
      <Stack.Screen name="test" component={test} />
    </Stack.Navigator>
  );
}

// Stack inside Missing tab
function MissingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="MissingPersonsScreen"
        component={MissingPersonsScreen}
      />
      {/* Add other screens if needed */}
    </Stack.Navigator>
  );
}

// Stack inside Found tab
function FoundStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FoundPersonsScreen" component={FoundPersonsScreen} />

      {/* Add other screens if needed */}
    </Stack.Navigator>
  );
}

export default function BottomNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Missing') iconName = 'person';
          else if (route.name === 'Found') iconName = 'people';

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2F80ED',
        tabBarInactiveTintColor: '#6E6E6E',
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 70,
          paddingBottom: 16,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 2,
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        listeners={({ navigation }) => ({
          tabPress: e => {
            e.preventDefault();
            navigation.navigate('Home', {
              screen: 'HomeScreen',
            });
          },
        })}
      />
      <Tab.Screen name="Missing" component={MissingStack} />
      <Tab.Screen name="Found" component={FoundStack} />
    </Tab.Navigator>
  );
}
