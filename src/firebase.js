// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBiyHoYLQcUSdD059DYnJfD2-Xcz4Hvgzc",
  authDomain: "tourism-9e2c2.firebaseapp.com",
  projectId: "tourism-9e2c2",
  storageBucket: "tourism-9e2c2.firebasestorage.app", // check this line
  messagingSenderId: "362541283414",
  appId: "1:362541283414:web:afc4315c966bc00571a3f7",
  measurementId: "G-X0Z01B493G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export Firebase services for use in the app
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
