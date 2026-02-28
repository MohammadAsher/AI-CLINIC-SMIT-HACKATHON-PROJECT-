// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAWe4VBIOyINc3_Ciy0swToyOVDj2EGEIE",
  authDomain: "aiclinicapp-2ef97.firebaseapp.com",
  projectId: "aiclinicapp-2ef97",
  storageBucket: "aiclinicapp-2ef97.firebasestorage.app",
  messagingSenderId: "1050878244520",
  appId: "1:1050878244520:web:878ad9a72454a8717a749d",
  measurementId: "G-P585L3GCMJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;
