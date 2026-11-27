import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBSkeyVpdgGJmJIZeWreokP5P-a-jKhHxE",
  authDomain: "my-auth-app-c1f47.firebaseapp.com",
  projectId: "my-auth-app-c1f47",
  storageBucket: "my-auth-app-c1f47.firebasestorage.app",
  messagingSenderId: "913932621227",
  appId: "1:913932621227:web:dc5beb98cbf8fbe6b72eee"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);