import { initializeApp, getApps, FirebaseOptions } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

const options: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTHENTICATION_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_IDENTIFIER,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_IDENTIFIER,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_IDENTIFIER,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_IDENTIFIER,
};

export const initializeFirebase = () => {
  if (!getApps().length) {
    const app = initializeApp(options);
    console.log('🚀 Initialized Firebase');
    if (typeof window !== 'undefined') {
      getAnalytics(app);
      console.log('📊 Initialized Firebase Analytics');
    }
    return app;
  }
  return getApps()[0];
};
