import { useEffect, useState } from "react";
import api from "../utils/api"; 
import { CheckCircle, Bell, Clock, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./styles/Notification.css";

export default function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState([]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await api.get("notifications/");
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async () => {
    try {
      await api.post("notifications/mark-read/", { ids: selected });
      setSelected([]);
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteNotification = async (id) => {
    try {
      await api.delete(`notifications/${id}/`);
      setNotifications(notifications.filter((n) => n.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="notification-container">
      <div className="header">
        <h2>
          <Bell className="icon-bell" /> Notifications
        </h2>
        {selected.length > 0 && (
          <button className="mark-read-btn" onClick={markAsRead}>
            Mark as Read
          </button>
        )}
      </div>

      {loading ? (
        <p className="loading-text">Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p className="empty-text">No notifications yet.</p>
      ) : (
        <ul className="notification-list">
          <AnimatePresence>
            {notifications.map((n) => (
              <motion.li
                key={n.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.35 }}
                className={`notification-item ${n.is_read ? "read" : "unread"}`}
              >
                <div className="left">
                  {!n.is_read && (
                    <input
                      type="checkbox"
                      checked={selected.includes(n.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelected([...selected, n.id]);
                        } else {
                          setSelected(selected.filter((id) => id !== n.id));
                        }
                      }}
                    />
                  )}
                  <div className="avatar" style={{ background: randomColor(n.id) }}>
                    {n.message[0].toUpperCase()}
                  </div>
                  <div className="text">
                    <p>{n.message}</p>
                    <span className="time">
                      <Clock className="icon-clock" />
                      {new Date(n.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="right">
                  {n.is_read && <CheckCircle className="icon-read" />}
                  <Trash2
                    className="icon-delete"
                    onClick={() => deleteNotification(n.id)}
                  />
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

// Generates a consistent color per ID
function randomColor(id) {
  const colors = ["#3b82f6", "#f97316", "#10b981", "#6366f1", "#f43f5e"];
  return colors[id % colors.length];
}
