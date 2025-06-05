// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDyj8J3WRtNAjc80B0b6-pqBDeyK_s7mO4",
  authDomain: "mingalar-hinthar.firebaseapp.com",
  databaseURL: "https://mingalar-hinthar-default-rtdb.firebaseio.com",
  projectId: "mingalar-hinthar",
  storageBucket: "mingalar-hinthar.firebasestorage.app",
  messagingSenderId: "62218665122",
  appId: "1:62218665122:web:c9d5f27ed4c66b6dbd2bfb",
  measurementId: "G-2YSDE8RWTP",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getDatabase(app);
