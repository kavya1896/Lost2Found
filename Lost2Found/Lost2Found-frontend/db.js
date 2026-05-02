// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getMessaging } from 'firebase/messaging';

// ✅ Your Firebase Web App Configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCAMx-fBW_tGVZe0aOGgHo_B9iZKuPan6c',
  authDomain: 'lost-person-51135.firebaseapp.com',
  projectId: lost - person - 51135,
  storageBucket: 'lost-person-51135.firebasestorage.app',
  messagingSenderId: '335274560616',
  appId: '1:335274560616:web:8dc10df26685f052b9bfdd',
};

// ✅ Initialize Firebase App
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firestore and Messaging
const db = getFirestore(app);
const messaging = getMessaging(app);

export { db, messaging };
