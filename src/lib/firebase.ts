import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBRErrC7dbhRW3jfNYjs2EKz3Rx4kSqIo4",
  authDomain: "pincloud-3403c.firebaseapp.com",
  projectId: "pincloud-3403c",
  storageBucket: "pincloud-3403c.firebasestorage.app",
  messagingSenderId: "803491067918",
  appId: "1:803491067918:web:9635bddafa42d161d3e45f",
  measurementId: "G-L4KT1257XZ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, analytics, db };
