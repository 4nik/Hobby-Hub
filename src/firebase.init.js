// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDwGJaj1vZkdH6nCvfYBZBlxUEc2x15PuE",
  authDomain: "hobby-hub-99bb6.firebaseapp.com",
  projectId: "hobby-hub-99bb6",
  storageBucket: "hobby-hub-99bb6.firebasestorage.app",
  messagingSenderId: "163470623887",
  appId: "1:163470623887:web:0deb829733e655af2e5cfa",
  measurementId: "G-HSXEHVY9W5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
