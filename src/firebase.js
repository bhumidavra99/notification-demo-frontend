import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
    apiKey: "AIzaSyD7_znS9y9UFxT9jHfitghFygX9XVrPv2E",
    authDomain: "notification-demo-22fc1.firebaseapp.com",
    projectId: "notification-demo-22fc1",
    storageBucket: "notification-demo-22fc1.firebasestorage.app",
    messagingSenderId: "33067535166",
    appId: "1:33067535166:web:f16e942e763a1ffdad7a6f",
    measurementId: "G-T53F3QTF5P"
  };
const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
export const VAPID_KEY = "BOr5rW0y28C9uWFF6dIhLXYqseoqjZVjPdTkv7QklFXvN1m0QpZAIgvDkiydN7tQkyL9cKOIO1atxE8oQPhhI7g";