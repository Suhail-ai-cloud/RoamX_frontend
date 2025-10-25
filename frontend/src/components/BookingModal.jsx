import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBed, FaUsers, FaRupeeSign } from "react-icons/fa";
import api from "../utils/api";
import "./styles/BookingModal.css";

export default function BookingModal({
  slot,
  onClose,
  onBookingSuccess,
  razorpayKey,
  advancePercentage = 20,
}) {
  const modalRef = useRef();
  const navigate = useNavigate();

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [guestsCount, setGuestsCount] = useState(1);
  const [loading, setLoading] = useState(false);

  const totalAvailable = slot.slot_rooms?.reduce(
    (sum, r) => sum + r.quantity * r.room_capacity,
    0
  );

  useEffect(() => {
    if (slot.slot_rooms?.length) {
      setSelectedRoom(slot.slot_rooms[0]);
      setGuestsCount(1);
    }
  }, [slot]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const calculateAdvance = () => {
    if (!selectedRoom) return 0;
    return (advancePercentage / 100) * selectedRoom.room_price * guestsCount;
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!selectedRoom) return;

    if (guestsCount <= 0 || guestsCount > selectedRoom.room_capacity) {
      alert(`Guests count must be 1–${selectedRoom.room_capacity}`);
      return;
    }

    setLoading(true);
    const advanceAmount = calculateAdvance();

    try {
      const options = {
        key: razorpayKey,
        amount: Math.round(advanceAmount * 100),
        currency: "INR",
        name: "Travel Booking",
        description: `${selectedRoom.room_type_name} room for ${guestsCount} guest(s)`,
        handler: async function (response) {
          try {
            await api.post("bookings/", {
              availability_slot: slot.id,
              room_type: selectedRoom.room_type_name,
              guests_count: guestsCount,
            
            });
            onBookingSuccess();
            onClose();
          } catch (err) {
            console.error(err);
            alert("Booking failed after payment.");
          }
        },
        prefill: { name: "", email: "" },
        theme: { color: "#0077cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Razorpay error:", err);
      alert("Payment initiation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSpecialRequest = () => {
    const message = `Special arrangement requested for ${guestsCount} guests. Please confirm.`;
    navigate(`/chat/${slot.id}`, { state: { autoMessage: message } });
    onClose();
  };

  return (
    <div className="bm-overlay">
      <motion.div
        className="bm-modal"
        ref={modalRef}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
      >
        <button className="bm-close-btn" onClick={onClose}>×</button>

        <div className="bm-header">
          <h2>Book Your Stay</h2>
          <p className="bm-dates">{slot.start_date} → {slot.end_date}</p>
        </div>

        <div className="bm-body">
          {/* Room Selection */}
          {slot.slot_rooms?.length > 0 && (
            <div className="bm-form-group">
              <label>Room Type</label>
              <select
                value={selectedRoom?.id || ""}
                onChange={(e) =>
                  setSelectedRoom(
                    slot.slot_rooms.find((r) => r.id === parseInt(e.target.value))
                  )
                }
              >
                {slot.slot_rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.room_type_name} — ₹{room.room_price}, Capacity: {room.room_capacity}, {room.quantity} left
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Guests Count */}
          <div className="bm-form-group">
            <label>Guests Count</label>
            <input
              type="number"
              min="1"
              max={selectedRoom?.room_capacity || 1}
              value={guestsCount}
              onChange={(e) => setGuestsCount(parseInt(e.target.value))}
            />
          </div>

          {/* Price & Info */}
          {selectedRoom && (
            <div className="bm-room-info">
              <div><FaBed /> Capacity: {selectedRoom.room_capacity}</div>
              <div><FaUsers /> Guests: {guestsCount}</div>
              <div><FaRupeeSign /> Price: ₹{selectedRoom.room_price}</div>
              <div className="bm-advance">
                Advance ({advancePercentage}%): ₹{calculateAdvance().toFixed(2)}
              </div>
            </div>
          )}

          {/* Booking or Special Request */}
          {totalAvailable === 0 || guestsCount > totalAvailable ? (
            <div className="bm-shortage">
              <p>Not enough rooms for {guestsCount} guests.</p>
              <button className="bm-special-btn" onClick={handleSpecialRequest}>
                Request Special Arrangement
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="bm-submit-btn"
              onClick={handleBooking}
              disabled={loading}
            >
              {loading ? "Processing..." : "Pay & Book"}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
