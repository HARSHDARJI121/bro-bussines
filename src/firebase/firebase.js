import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDRIfoQXbOH6vxPu-qFkVBy8WGsMyyj8hY",
  authDomain: "jenicomart-75f45.firebaseapp.com",
  projectId: "jenicomart-75f45",
  storageBucket: "jenicomart-75f45.firebasestorage.app",
  messagingSenderId: "1027377499755",
  appId: "1:1027377499755:web:4e176e44367e90e9b62b2e",
  measurementId: "G-J1ZQD7MPXK"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;