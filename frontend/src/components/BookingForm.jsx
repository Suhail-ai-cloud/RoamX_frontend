import React, { useState, useEffect, useRef } from "react";
import "./styles/BookingModal.css";
import api from "../utils/api";

export default function BookingModal({ slot, onClose, packageId, onBookingSuccess }) {
  const modalRef = useRef();
  const [roomType, setRoomType] = useState("family");
  const [guestsCount, setGuestsCount] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("bookings/", {
        availability_slot: slot.id,
        room_type: roomType,
        guests_count: guestsCount,
      });
      setLoading(false);
      onBookingSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Booking failed. Check availability.");
    }
  };

  return (
    <div className="booking-modal-overlay">
      <div className="booking-modal" ref={modalRef}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="modal-header">
          <h2>Book Your Stay</h2>
          <p>{slot.start_date} → {slot.end_date}</p>
        </div>
        <div className="modal-body">
          <div className="availability-info">
            <span>Available: <strong>{slot.available_seats}</strong></span>
            <span>Booked: <strong>{slot.booked_seats}</strong></span>
          </div>
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-group">
              <label>Room Type</label>
              <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
                <option value="family">Family</option>
                <option value="couple">Couple</option>
                <option value="shared">Shared</option>
              </select>
            </div>
            <div className="form-group">
              <label>Guests Count</label>
              <input 
                type="number" 
                min="1" 
                max={slot.available_seats} 
                value={guestsCount} 
                onChange={(e) => setGuestsCount(e.target.value)} 
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
