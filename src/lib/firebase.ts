// Import the functions you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDVFe34_wvDXIIWMBwZ6L9qiYgZEmJpJfY",
  authDomain: "forms-62747.firebaseapp.com",
  projectId: "forms-62747",
  storageBucket: "forms-62747.firebasestorage.app",
  messagingSenderId: "1084068731141",
  appId: "1:1084068731141:web:21070d95bcf6354c9c3f6c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ ADD THIS (IMPORTANT)
export const db = getFirestore(app);