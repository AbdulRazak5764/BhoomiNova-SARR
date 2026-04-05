import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [ws, setWs] = useState(null);

  useEffect(() => {
    if (user && user.id) {
       // Using ws instead of wss for local development
      const socket = new WebSocket(`ws://127.0.0.1:8000/api/ws/${user.id}`);

      socket.onopen = () => {
        console.log("[WS] Connected for real-time notifications");
      };

      // Request permission for push notifications
      if (typeof window !== 'undefined' && window.Notification && Notification.permission !== "granted") {
        Notification.requestPermission();
      }

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log("[WS] Received:", data);
          
          // Add to notification list
          setNotifications((prev) => [data, ...prev]);
          
          // Also show a browser notification if permitted
          if (typeof window !== 'undefined' && window.Notification && Notification.permission === "granted") {
            new Notification("BhoomiNova Update", { body: data.message });
          }
        } catch (err) {
          console.error("WS parse error:", err);
        }
      };

      socket.onclose = () => {
        console.log("[WS] Disconnected");
      };

      setWs(socket);

      return () => {
        socket.close();
      };
    }
  }, [user]);

  const clearNotifications = () => setNotifications([]);

  return (
    <NotificationContext.Provider value={{ notifications, clearNotifications }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
