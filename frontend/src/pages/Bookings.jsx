
import { useEffect, useState } from "react";
import api from "../utils/api";
import CONFIG from "../utils/config";

import { motion, AnimatePresence } from "framer-motion";
import "./styles/MyBookings.css";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingBooking, setUpdatingBooking] = useState({});
  const [cancelModal, setCancelModal] = useState({ open: false, booking: null });
  const [cancelReason, setCancelReason] = useState("");
  const [refundAccount, setRefundAccount] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const res = await api.get("/bookings/me/");
        setBookings(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleCancelRequest = async () => {
    if (!cancelModal.booking) return;

    try {
      setUpdatingBooking(prev => ({ ...prev, [cancelModal.booking.id]: true }));
      await api.post(`/bookings/${cancelModal.booking.id}/cancel_request/`, {
        reason: cancelReason,
        refund_account: refundAccount,
      });

      setBookings(prev =>
        prev.map(b =>
          b.id === cancelModal.booking.id
            ? { ...b, status: "cancellation_requested", cancel_reason: cancelReason, refund_account: refundAccount }
            : b
        )
      );

      setCancelModal({ open: false, booking: null });
      setCancelReason("");
      setRefundAccount("");
    } catch (err) {
      console.error("Failed to request cancellation:", err);
      alert("Failed to submit cancellation request. Check console.");
    } finally {
      setUpdatingBooking(prev => ({ ...prev, [cancelModal.booking.id]: false }));
    }
  };

  const statusColors = {
    confirmed: "#16a34a",
    pending: "#f59e0b",
    cancelled: "#ef4444",
    cancellation_requested: "#f97316",
  };

  return (
    <div className="my-bookings-page">
      <h1>My Bookings</h1>
      {loading ? (
        <p className="loading">Loading...</p>
      ) : bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="bookings-grid">
          {bookings.map(b => (
            <motion.div
              key={b.id}
              className="booking-card"
              whileHover={{ scale: 1.02, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
            >
              <div className="card-header">
<img
  src={
    b.availability_slot.travel_package_obj?.main_image
      ? `${CONFIG.API_BASE_URL.replace(/\/api\/$/, "")}${b.availability_slot.travel_package_obj.main_image}`
      : "/default.jpg"
  }
  alt={b.availability_slot.travel_package_title}
  className="booking-package-image"
/>


                <h2>{b.availability_slot.travel_package_title}</h2>
              </div>

              <div className="card-body">
                <p>
                  <strong>Dates:</strong>{" "}
                  {new Date(b.availability_slot.start_date).toLocaleDateString()} -{" "}
                  {new Date(b.availability_slot.end_date).toLocaleDateString()}
                </p>
                <p>
                  <strong>Guests:</strong> {b.guests_count}
                </p>
                <p>
                  <strong>Room Type:</strong> {b.room_type}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className="status-badge"
                    style={{ backgroundColor: statusColors[b.status] || "#6b7280" }}
                  >
                    {b.status.replace("_", " ").toUpperCase()}
                  </span>
                </p>
              </div>

              <div className="card-actions">
                {["confirmed", "pending"].includes(b.status) ? (
                  <button
                    className="cancel-btn"
                    disabled={updatingBooking[b.id]}
                    onClick={() => setCancelModal({ open: true, booking: b })}
                  >
                    Cancel Booking
                  </button>
                ) : (
                  <span>-</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Cancel Modal */}
      <AnimatePresence>
        {cancelModal.open && (
          <motion.div
            className="cancel-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="cancel-modal"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h2>Cancel Booking</h2>
              <p>
                <strong>Package:</strong> {cancelModal.booking.availability_slot.travel_package_title}
              </p>
              <p>
                <strong>Slot:</strong>{" "}
                {new Date(cancelModal.booking.availability_slot.start_date).toLocaleDateString()} -{" "}
                {new Date(cancelModal.booking.availability_slot.end_date).toLocaleDateString()}
              </p>

              <textarea
                placeholder="Reason for cancellation"
                value={cancelReason}
                onChange={e => setCancelReason(e.target.value)}
              />

              <input
                type="text"
                placeholder="Refund account details (optional)"
                value={refundAccount}
                onChange={e => setRefundAccount(e.target.value)}
              />

              <div className="modal-actions">
                <button onClick={handleCancelRequest} disabled={updatingBooking[cancelModal.booking.id]}>
                  Submit Request
                </button>
                <button onClick={() => setCancelModal({ open: false, booking: null })}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
