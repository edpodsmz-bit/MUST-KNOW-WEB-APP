import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDlPyIhDdO0UeD2nD3FOKyVd4CbwVqFW60',
  authDomain: 'edpods-mustknow.firebaseapp.com',
  projectId: 'edpods-mustknow',
  storageBucket: 'edpods-mustknow.firebasestorage.app',
  messagingSenderId: '609162601291',
  appId: '1:609162601291:web:cc11f07cfd1b5b37777ece',
  measurementId: 'G-76P0BQH6E1',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
