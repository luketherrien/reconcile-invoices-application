'use client';

import { useEffect } from 'react';
import { initializeFirebase } from '@/firebase.config';

export function FirebaseProvider() {
  useEffect(() => {
    initializeFirebase();
  }, []);
  return null;
}
