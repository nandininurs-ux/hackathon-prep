import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAJAAPd5ZRygHZmgHues0gvdsnzAK8m7J8",
  authDomain: "my-first-app-7aa73.firebaseapp.com",
  projectId: "my-first-app-7aa73",
  storageBucket: "my-first-app-7aa73.firebasestorage.app",
  messagingSenderId: "604969048008",
  appId: "1:604969048008:web:654e6195312471849652fd"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);