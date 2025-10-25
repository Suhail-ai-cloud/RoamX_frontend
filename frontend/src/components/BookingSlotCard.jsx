import React from "react";
import { FaBed, FaUserFriends } from "react-icons/fa";
import "./styles/BookingSlotCard.css";

export default function BookingSlotCard({ slot, onSelect }) {
  const totalAvailable = slot.slot_rooms?.reduce(
    (sum, r) => sum + (r.quantity * (r.room_type?.capacity || r.room_capacity || 1)),
    0
  );

  const getColor = () => {
    if (totalAvailable === 0) return "#ff4d4f"; // red
    if (totalAvailable <= 3) return "#ffa500"; // orange
    return "#28a745"; // green
  };

  return (
    <div
      className="slot-card"
      style={{ borderColor: getColor() }}
      onClick={() => onSelect(slot)}
    >
      <p className="slot-dates">{slot.start_date} → {slot.end_date}</p>
      <p className="slot-rooms">
        <FaBed /> Available Rooms: {totalAvailable}
      </p>
      <div className="slot-room-types">
        {slot.slot_rooms?.map((room) => (
<p key={room.id}>
  {room.room_type?.room_type || room.room_type_name || "Room"} — 
  ₹{room.room_type?.price ?? room.price_per_person ?? room.price_per_family ?? "-"}, 
  Capacity: {room.room_type?.capacity ?? room.room_capacity ?? "-"}, 
  {room.quantity} left
</p>

        ))}
      </div>
    </div>
  );
}
