import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyDIFlo-OkH4kGTIN0rxh0KOkFshF1efDM8',
  authDomain: 'nonye-art.firebaseapp.com',
  projectId: 'nonye-art',
  storageBucket: 'nonye-art.firebasestorage.app',
  messagingSenderId: '520688424067',
  appId: '1:520688424067:web:9624d825938bcc487537b6',
  measurementId: 'G-6YQVYX67C7',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);

