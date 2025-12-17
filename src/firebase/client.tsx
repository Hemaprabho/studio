'use client';

import {createContext, useContext, useEffect, useState} from 'react';
import {initializeApp, type FirebaseApp} from 'firebase/app';
import {getAuth, type Auth} from 'firebase/auth';
import {getFirestore, type Firestore} from 'firebase/firestore';

const FirebaseContext = createContext<{
  app: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
}>({
  app: null,
  auth: null,
  firestore: null,
});

export function useFirebase() {
  return useContext(FirebaseContext);
}

export function useFirebaseAuth() {
  const {auth} = useFirebase();
  return auth;
}

export function useFirestore() {
  const {firestore} = useFirebase();
  return firestore;
}

export default function FirebaseProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [app, setApp] = useState<FirebaseApp | null>(null);
  const [auth, setAuth] = useState<Auth | null>(null);
  const [firestore, setFirestore] = useState<Firestore | null>(null);

  useEffect(() => {
    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };
    
    if (firebaseConfig.apiKey && !app) {
      const newApp = initializeApp(firebaseConfig);
      setApp(newApp);
      setAuth(getAuth(newApp));
      setFirestore(getFirestore(newApp));
    }
  }, [app]);

  return (
    <FirebaseContext.Provider value={{app, auth, firestore}}>
      {children}
    </FirebaseContext.Provider>
  );
}