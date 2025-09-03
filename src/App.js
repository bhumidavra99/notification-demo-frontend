import { useEffect } from "react";
import { getToken, onMessage } from "firebase/messaging";
import { VAPID_KEY, messaging } from "./firebase";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  useEffect(() => {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        getToken(messaging, { vapidKey: VAPID_KEY })
          .then((currentToken) => {
            if (currentToken) {
              console.log("✅ FCM Token:", currentToken);
              axios.post("http://localhost:5000/save-token", { token: currentToken });
            }
          })
          .catch((err) => console.error("Token error:", err));
      }
    });

    // Foreground message listener
    onMessage(messaging, (payload) => {
      console.log("📩 Foreground:", payload);

      // 🟢 Show toast instead of alert
      toast.info(`${payload.notification.title}: ${payload.notification.body}`, {
        position: "top-right",
        autoClose: 5000, // 5 sec
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>React + Node Push Notification Demo 🚀</h1>
      <p>Allow notification to receive updates</p>

      {/* Toast container must be rendered once */}
      <ToastContainer />
    </div>
  );
}

export default App;
