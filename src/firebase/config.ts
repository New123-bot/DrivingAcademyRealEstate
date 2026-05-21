import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

let isFirebaseSupported = false;
let db: any = null;
let auth: any = null;
let storage: any = null;

try {
  if (firebaseConfig && firebaseConfig.apiKey) {
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
    auth = getAuth(app);
    storage = getStorage(app);
    isFirebaseSupported = true;
    console.log('Firebase successfully configured focusing on local applet credentials.');
  } else {
    console.warn('Firebase keys missing in configuration json.');
  }
} catch (error) {
  console.error('Firebase initialization error: ', error);
}

export { isFirebaseSupported, db, auth, storage };
