import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CONFIG from "../utils/config";

import { FaBed, FaUsers, FaRupeeSign, FaClock } from "react-icons/fa";
import BookingModal from "./BookingModal";
import "./styles/PackageBooking.css";

export default function PackageBooking({ availabilitySlots, packageId, onBookingComplete }) {
  const [selectedSlot, setSelectedSlot] = useState(null);

  const handleSlotClick = (slot) => setSelectedSlot(slot);
  const handleCloseModal = () => setSelectedSlot(null);

  return (
    <div className="pb-container">
      <h2>Available Dates & Rooms</h2>
      <div className="pb-grid">
        {availabilitySlots.length > 0 ? availabilitySlots.map((slot) => {
          const totalAvailable = slot.slot_rooms?.reduce(
            (sum, r) => sum + r.quantity, 0
          );

          return (
            <motion.div
              key={slot.id}
              className="pb-slot-card"
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
              onClick={() => handleSlotClick(slot)}
            >
              <div className="pb-slot-header">
                <h3>{slot.start_date} → {slot.end_date}</h3>
                <p>{totalAvailable} room(s) left</p>
              </div>

              <div className="pb-slot-body">
                {slot.slot_rooms.map(r => (
                  <div key={r.id} className="pb-room-info">
                    <span><FaBed /> {r.room_type_name}</span>
                    <span><FaUsers /> {r.room_capacity}</span>
                    <span><FaRupeeSign /> {r.room_price}</span>
                    <span>Qty: {r.quantity}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        }) : (
          <p>No availability slots.</p>
        )}
      </div>

      <AnimatePresence>
        {selectedSlot && (
          <BookingModal
            slot={selectedSlot}
            onClose={handleCloseModal}
            onBookingSuccess={onBookingComplete}
            razorpayKey={CONFIG.RAZORPAY_KEY_ID}   // <--- add this
            advancePercentage={CONFIG.ADVANCE_PERCENTAGE} // optional
          />

        )}
      </AnimatePresence>
    </div>
  );
}
