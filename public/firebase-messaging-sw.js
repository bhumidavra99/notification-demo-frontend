/* eslint-disable no-undef */
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js");

// firebase.initializeApp({
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_PROJECT.firebaseapp.com",
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_PROJECT.appspot.com",
//   messagingSenderId: "YOUR_SENDER_ID",
//   appId: "YOUR_APP_ID",
// });
firebase.initializeApp({
    apiKey: "AIzaSyD7_znS9y9UFxT9jHfitghFygX9XVrPv2E",
    authDomain: "notification-demo-22fc1.firebaseapp.com",
    projectId: "notification-demo-22fc1",
    storageBucket: "notification-demo-22fc1.appspot.com",
    // storageBucket: "notification-demo-22fc1.firebasestorage.app",
    messagingSenderId: "33067535166",
    appId: "1:33067535166:web:f16e942e763a1ffdad7a6f",
    measurementId: "G-T53F3QTF5P"
  })

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("📩 Background message:", payload);
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: "/logo192.png",
  });
});
