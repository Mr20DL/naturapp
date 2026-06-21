import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyACY-dH5Kqf_US1HI0bWpZiSYoI3oRdrVs',
  authDomain: 'naturapp-b6b16.firebaseapp.com',
  projectId: 'naturapp-b6b16',
  storageBucket: 'naturapp-b6b16.firebasestorage.app',
  messagingSenderId: '845343418257',
  appId: '1:845343418257:web:4a2332b04ef7e44a735c30',
  measurementId: 'G-E0GXJ6LHC7',
};

const app = initializeApp(firebaseConfig);

let analytics = null;
try {
  const { getAnalytics } = require('firebase/analytics');
  analytics = getAnalytics(app);
} catch (e) {
  console.log('Analytics no disponible en este entorno:', e.message);
}

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

const db = getFirestore(app);

const storage = getStorage(app);

export { app, auth, db, storage, analytics };
export default app;
