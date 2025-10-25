
// import { useState, useEffect } from "react";
// import Calendar from "react-calendar";
// import { motion, AnimatePresence } from "framer-motion";
// import "react-calendar/dist/Calendar.css";
// import api from "../../../utils/api";
// import "./styles/availabilityTab.css";

// export default function AvailabilityTab({ pkg }) {
//   const [activeTab, setActiveTab] = useState("roomTypes");
//   const [roomTypes, setRoomTypes] = useState([]);
//   const [availabilitySlots, setAvailabilitySlots] = useState([]);
//   const [slotRooms, setSlotRooms] = useState({});

//   const [showAddRoomModal, setShowAddRoomModal] = useState(false);
//   const [showAddSlotModal, setShowAddSlotModal] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const [newRoomType, setNewRoomType] = useState({ room_type: "", capacity: "", price: "" });
//   const [newSlot, setNewSlot] = useState({ start_date: "", end_date: "", total_seats: "" });
//   const [selectedDates, setSelectedDates] = useState([]);
//   const [newRoom, setNewRoom] = useState({ slot: null, room_type: "", quantity: "" });

//   // Fetch data
//   useEffect(() => {
//     if (!pkg?.id) return;

//     api.get(`/room-types/?travel_package=${pkg.id}`).then(res => setRoomTypes(res.data)).catch(console.error);
//     api.get(`/availability-slots/?travel_package=${pkg.id}`).then(res => {
//       setAvailabilitySlots(res.data);
//       const roomsData = {};
//       res.data.forEach(slot => { roomsData[slot.id] = slot.slot_rooms || []; });
//       setSlotRooms(roomsData);
//     }).catch(console.error);
//   }, [pkg]);

//   const saveRoomType = async () => {
//     if (!newRoomType.room_type || !newRoomType.capacity || !newRoomType.price) return alert("Fill all fields");
//     setLoading(true);
//     try {
//       const res = await api.post("/room-types/", { ...newRoomType, travel_package: pkg.id });
//       setRoomTypes(prev => [...prev, res.data]);
//       setNewRoomType({ room_type: "", capacity: "", price: "" });
//     } catch { alert("Failed to save room type"); }
//     setLoading(false);
//   };

//   const handleCalendarChange = (range) => {
//     if (Array.isArray(range)) {
//       setSelectedDates(range);
//       setNewSlot({
//         ...newSlot,
//         start_date: range[0].toISOString().slice(0, 10),
//         end_date: range[1].toISOString().slice(0, 10)
//       });
//     }
//   };

//   const saveSlot = async () => {
//     if (!newSlot.start_date || !newSlot.end_date || !newSlot.total_seats) return alert("Fill all fields");
//     setLoading(true);
//     try {
//       const res = await api.post("/availability-slots/", { ...newSlot, travel_package: pkg.id });
//       setAvailabilitySlots(prev => [...prev, res.data]);
//       setSlotRooms(prev => ({ ...prev, [res.data.id]: [] }));
//       setShowAddSlotModal(false);
//       setNewSlot({ start_date: "", end_date: "", total_seats: "" });
//       setSelectedDates([]);
//     } catch { alert("Failed to save slot"); }
//     setLoading(false);
//   };

//   const deleteSlot = async (slotId) => {
//     if (!window.confirm("Delete this slot?")) return;
//     try {
//       await api.delete(`/availability-slots/${slotId}/`);
//       setAvailabilitySlots(prev => prev.filter(s => s.id !== slotId));
//       setSlotRooms(prev => { const copy = { ...prev }; delete copy[slotId]; return copy; });
//     } catch { alert("Failed to delete slot"); }
//   };

//   const saveRoom = async () => {
//     if (!newRoom.slot || !newRoom.room_type || !newRoom.quantity) return alert("Fill all fields");
//     setLoading(true);
//     try {
//       const slot = availabilitySlots.find(s => s.id === parseInt(newRoom.slot));
//       const roomsPayload = [...(slot.slot_rooms || []), { room_type: parseInt(newRoom.room_type), quantity: newRoom.quantity }];
//       const res = await api.patch(`/availability-slots/${newRoom.slot}/`, { rooms: roomsPayload });
//       setSlotRooms(prev => ({ ...prev, [newRoom.slot]: res.data.slot_rooms }));
//       setNewRoom({ slot: null, room_type: "", quantity: "" });
//       setShowAddRoomModal(false);
//     } catch { alert("Failed to save room"); }
//     setLoading(false);
//   };

//   const deleteRoom = async (roomId, slotId) => {
//     if (!window.confirm("Delete this room?")) return;
//     try {
//       const slot = availabilitySlots.find(s => s.id === parseInt(slotId));
//       const updatedRooms = (slot.slot_rooms || []).filter(r => r.id !== roomId);
//       const res = await api.patch(`/availability-slots/${slotId}/`, { rooms: updatedRooms });
//       setSlotRooms(prev => ({ ...prev, [slotId]: res.data.slot_rooms }));
//     } catch { alert("Failed to delete room"); }
//   };

//   const tileDisabled = ({ date, view }) => {
//     if (view === "month") return availabilitySlots.some(slot => date >= new Date(slot.start_date) && date <= new Date(slot.end_date));
//     return false;
//   };

//   return (
//     <div className="avx-container">
//       {/* Tabs */}
//       <div className="avx-tabs">
//         {["roomTypes", "dates", "rooms"].map(tab => (
//           <button
//             key={tab}
//             className={activeTab === tab ? "avx-tab-active" : "avx-tab"}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tab === "roomTypes" ? "Room Types" : tab === "dates" ? "Slots" : "Slot Rooms"}
//           </button>
//         ))}
//       </div>

//       {/* Room Types */}
//       {activeTab === "roomTypes" && (
//         <motion.div className="avx-room-types" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//           <input placeholder="Type (family/couple/shared)" value={newRoomType.room_type} onChange={e => setNewRoomType(prev => ({ ...prev, room_type: e.target.value }))} />
//           <input type="number" placeholder="Capacity" value={newRoomType.capacity} onChange={e => setNewRoomType(prev => ({ ...prev, capacity: e.target.value }))} />
//           <input type="number" placeholder="Price" value={newRoomType.price} onChange={e => setNewRoomType(prev => ({ ...prev, price: e.target.value }))} />
//           <button onClick={saveRoomType}>{loading ? "Saving..." : "Save"}</button>

//           <ul>
//             {roomTypes.length ? roomTypes.map(rt => (
//               <motion.li key={rt.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{rt.room_type} — Capacity: {rt.capacity}, Price: ₹{rt.price}</motion.li>
//             )) : <div className="avx-skel-text" />}
//           </ul>
//         </motion.div>
//       )}

//       {/* Slots */}
//       {activeTab === "dates" && (
//         <motion.div className="avx-slots-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//           <button onClick={() => setShowAddSlotModal(true)}>+ Add Slot</button>
//           <div className="avx-slots-grid">
//             {availabilitySlots.length ? availabilitySlots.map(slot => (
//               <motion.div key={slot.id} className="avx-slot-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
//                 <div className="avx-slot-header">
//                   <span>{slot.start_date} → {slot.end_date}</span>
//                   <button onClick={() => deleteSlot(slot.id)}>✕</button>
//                 </div>
//                 <p>Total Seats: {slot.total_seats}</p>
//                 <div>{slotRooms[slot.id]?.map(r => <span key={r.id}>{r.room_type_name} ({r.quantity}) </span>)}</div>
//               </motion.div>
//             )) : <div className="avx-skel-text" />}
//           </div>
//         </motion.div>
//       )}

//       {/* Slot Rooms */}
//       {activeTab === "rooms" && (
//         <motion.div className="avx-rooms-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//           <button onClick={() => setShowAddRoomModal(true)}>+ Add Room to Slot</button>
//           {Object.entries(slotRooms).length ? Object.entries(slotRooms).map(([slotId, rooms]) =>
//             rooms.map(r => (
//               <motion.div key={r.id} className="avx-room-card" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
//                 <p>Slot: {availabilitySlots.find(s => s.id === parseInt(slotId))?.start_date}</p>
//                 <p>Type: {r.room_type_name}</p>
//                 <p>Quantity: {r.quantity}</p>
//                 <button onClick={() => deleteRoom(r.id, slotId)}>Delete</button>
//               </motion.div>
//             ))
//           ) : <div className="avx-skel-text" />}
//         </motion.div>
//       )}

//       {/* Add Slot Modal */}
//       <AnimatePresence>
//         {showAddSlotModal && (
//           <motion.div className="avx-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
//             <motion.div className="avx-modal-content" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
//               <h3>Add Slot</h3>
//               <Calendar selectRange={true} onChange={handleCalendarChange} value={selectedDates} tileDisabled={tileDisabled} />
//               <input type="number" placeholder="Total Seats" value={newSlot.total_seats} onChange={e => setNewSlot(prev => ({ ...prev, total_seats: e.target.value }))} />
//               <button onClick={saveSlot}>{loading ? "Saving..." : "Save"}</button>
//               <button onClick={() => setShowAddSlotModal(false)}>Cancel</button>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Add Room Modal */}
//       <AnimatePresence>
//         {showAddRoomModal && (
//           <motion.div className="avx-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
//             <motion.div className="avx-modal-content" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
//               <h3>Add Room to Slot</h3>
//               <select value={newRoom.slot || ""} onChange={e => setNewRoom(prev => ({ ...prev, slot: e.target.value }))}>
//                 <option value="">Select Slot</option>
//                 {availabilitySlots.map(s => <option key={s.id} value={s.id}>{s.start_date} → {s.end_date}</option>)}
//               </select>
//               <select value={newRoom.room_type} onChange={e => setNewRoom(prev => ({ ...prev, room_type: e.target.value }))}>
//                 <option value="">Select Room Type</option>
//                 {roomTypes.map(rt => <option key={rt.id} value={rt.id}>{rt.room_type}</option>)}
//               </select>
//               <input type="number" placeholder="Quantity" value={newRoom.quantity} onChange={e => setNewRoom(prev => ({ ...prev, quantity: e.target.value }))} />
//               <button onClick={saveRoom}>{loading ? "Saving..." : "Save"}</button>
//               <button onClick={() => setShowAddRoomModal(false)}>Cancel</button>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import { motion, AnimatePresence } from "framer-motion";
import "react-calendar/dist/Calendar.css";
import api from "../../../utils/api";
import "./styles/availabilityTab.css";

export default function AvailabilityTab({ pkg }) {
  const [activeTab, setActiveTab] = useState("roomTypes");
  const [roomTypes, setRoomTypes] = useState([]);
  const [availabilitySlots, setAvailabilitySlots] = useState([]);
  const [slotRooms, setSlotRooms] = useState({});

  const [showAddRoomModal, setShowAddRoomModal] = useState(false);
  const [showAddSlotModal, setShowAddSlotModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const [newRoomType, setNewRoomType] = useState({ room_type: "", capacity: "", price: "" });
  const [newSlot, setNewSlot] = useState({ start_date: "", end_date: "", total_seats: "" });
  const [selectedDates, setSelectedDates] = useState([]);
  const [newRoom, setNewRoom] = useState({ slot: null, room_type: "", quantity: "" });

  // Fetch Room Types & Slots
  useEffect(() => {
    if (!pkg?.id) return;

    setLoading(true);
    const fetchData = async () => {
      try {
        const roomRes = await api.get(`/room-types/?travel_package=${pkg.id}`);
        setRoomTypes(roomRes.data);

        const slotRes = await api.get(`/availability-slots/?travel_package=${pkg.id}`);
        setAvailabilitySlots(slotRes.data);

        const roomsData = {};
        slotRes.data.forEach(slot => { roomsData[slot.id] = slot.slot_rooms || []; });
        setSlotRooms(roomsData);
      } catch (err) {
        console.error("Failed to fetch data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [pkg]);

  // -------------------------
  // Room Types Logic
  // -------------------------
  const saveRoomType = async () => {
    if (!newRoomType.room_type || !newRoomType.capacity || !newRoomType.price) return alert("Fill all fields");
    setLoading(true);
    try {
      const res = await api.post("/room-types/", { ...newRoomType, travel_package: pkg.id });
      setRoomTypes(prev => [...prev, res.data]);
      setNewRoomType({ room_type: "", capacity: "", price: "" });
    } catch (err) { 
      console.error(err);
      alert("Failed to save room type"); 
    }
    setLoading(false);
  };

  // -------------------------
  // Slot Logic
  // -------------------------
  const saveSlot = async () => {
    if (!newSlot.start_date || !newSlot.end_date || !newSlot.total_seats) return alert("Fill all fields");
    setLoading(true);
    try {
      const res = await api.post("/availability-slots/", { ...newSlot, travel_package: pkg.id });
      setAvailabilitySlots(prev => [...prev, res.data]);
      setSlotRooms(prev => ({ ...prev, [res.data.id]: [] }));
      setShowAddSlotModal(false);
      setNewSlot({ start_date: "", end_date: "", total_seats: "" });
      setSelectedDates([]);
    } catch (err) {
      console.error(err);
      alert("Failed to save slot");
    }
    setLoading(false);
  };

  const deleteSlot = async (slotId) => {
    if (!window.confirm("Delete this slot?")) return;
    try {
      await api.delete(`/availability-slots/${slotId}/`);
      setAvailabilitySlots(prev => prev.filter(s => s.id !== slotId));
      setSlotRooms(prev => { const copy = { ...prev }; delete copy[slotId]; return copy; });
    } catch (err) {
      console.error(err);
      alert("Failed to delete slot");
    }
  };

  // -------------------------
  // Slot Rooms Logic
  // -------------------------
  const saveRoom = async () => {
    if (!newRoom.slot || !newRoom.room_type || !newRoom.quantity) return alert("Fill all fields");
    setLoading(true);
    try {
      const slot = availabilitySlots.find(s => s.id === parseInt(newRoom.slot));
      const roomsPayload = [...(slot.slot_rooms || []), { room_type: parseInt(newRoom.room_type), quantity: newRoom.quantity }];
      const res = await api.patch(`/availability-slots/${newRoom.slot}/`, { rooms: roomsPayload });
      setSlotRooms(prev => ({ ...prev, [newRoom.slot]: res.data.slot_rooms }));
      setNewRoom({ slot: null, room_type: "", quantity: "" });
      setShowAddRoomModal(false);
    } catch (err) {
      console.error(err);
      alert("Failed to save room");
    }
    setLoading(false);
  };

  const deleteRoom = async (roomId, slotId) => {
    if (!window.confirm("Delete this room?")) return;
    try {
      const slot = availabilitySlots.find(s => s.id === parseInt(slotId));
      const updatedRooms = (slot.slot_rooms || []).filter(r => r.id !== roomId);
      const res = await api.patch(`/availability-slots/${slotId}/`, { rooms: updatedRooms });
      setSlotRooms(prev => ({ ...prev, [slotId]: res.data.slot_rooms }));
    } catch (err) {
      console.error(err);
      alert("Failed to delete room");
    }
  };

const tileDisabled = ({ date, view }) => {
  if (view === "month") {
    const d = date.toISOString().split("T")[0]; // YYYY-MM-DD
    return availabilitySlots.some(slot => {
      // Only block the exact booked range
      return d >= slot.start_date && d <= slot.end_date;
    });
  }
  return false;
};
const formatDate = (date) => {
  const d = new Date(date);
  return d.getFullYear() + "-" + 
         String(d.getMonth() + 1).padStart(2, "0") + "-" + 
         String(d.getDate()).padStart(2, "0");
};

const handleCalendarChange = (range) => {
  if (Array.isArray(range)) {
    const [start, end] = range[0] <= range[1] ? range : [range[1], range[0]];
    setSelectedDates([start, end]);
    setNewSlot(prev => ({
      ...prev,
      start_date: formatDate(start),
      end_date: formatDate(end)
    }));
  }
};

  // -------------------------
  // UI
  // -------------------------
  return (
    <div className="avx-container">
      {/* Tabs */}
      <div className="avx-tabs">
        {["roomTypes", "dates", "rooms"].map(tab => (
          <button
            key={tab}
            className={activeTab === tab ? "avx-tab-active" : "avx-tab"}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "roomTypes" ? "Step 1: Room Types" : tab === "dates" ? "Step 2: Slots" : "Step 3: Slot Rooms"}
          </button>
        ))}
      </div>

      {/* Room Types */}
      {activeTab === "roomTypes" && (
        <motion.div className="avx-room-types" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3>Create Room Types</h3>
          <div className="avx-form-row">
            <input placeholder="Type (family/couple/shared)" value={newRoomType.room_type} onChange={e => setNewRoomType(prev => ({ ...prev, room_type: e.target.value }))} />
            <input type="number" placeholder="Capacity" value={newRoomType.capacity} onChange={e => setNewRoomType(prev => ({ ...prev, capacity: e.target.value }))} />
            <input type="number" placeholder="Price" value={newRoomType.price} onChange={e => setNewRoomType(prev => ({ ...prev, price: e.target.value }))} />
            <button onClick={saveRoomType} disabled={loading}>{loading ? "Saving..." : "Save"}</button>
          </div>
          <ul className="avx-list">
            {roomTypes.length ? roomTypes.map(rt => (
              <motion.li key={rt.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {rt.room_type} — Capacity: {rt.capacity}, Price: ₹{rt.price}
              </motion.li>
            )) : <p>No room types yet. Start by adding one!</p>}
          </ul>
        </motion.div>
      )}

      {/* Slots */}
      {activeTab === "dates" && (
        <motion.div className="avx-slots-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3>Manage Availability Slots</h3>
          <button className="avx-add-btn" onClick={() => setShowAddSlotModal(true)}>+ Add Slot</button>
          <div className="avx-slots-grid">
            {availabilitySlots.length ? availabilitySlots.map(slot => (
              <motion.div key={slot.id} className="avx-slot-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="avx-slot-header">
                  <span>{slot.start_date} → {slot.end_date}</span>
                  <button className="avx-delete-btn" onClick={() => deleteSlot(slot.id)}>✕</button>
                </div>
                <p>Total Seats: {slot.total_seats}</p>
                <div className="avx-slot-rooms">
                  {slotRooms[slot.id]?.map(r => <span key={r.id}>{r.room_type_name} ({r.quantity}) </span>)}
                </div>
              </motion.div>
            )) : <p>No slots yet. Add one to get started.</p>}
          </div>
        </motion.div>
      )}

      {/* Slot Rooms */}
      {activeTab === "rooms" && (
        <motion.div className="avx-rooms-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3>Assign Rooms to Slots</h3>
          <button className="avx-add-btn" onClick={() => setShowAddRoomModal(true)}>+ Add Room to Slot</button>
          {Object.entries(slotRooms).length ? Object.entries(slotRooms).map(([slotId, rooms]) =>
            rooms.map(r => (
              <motion.div key={r.id} className="avx-room-card" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                <p>Slot: {availabilitySlots.find(s => s.id === parseInt(slotId))?.start_date}</p>
                <p>Type: {r.room_type_name}</p>
                <p>Quantity: {r.quantity}</p>
                <button className="avx-delete-btn" onClick={() => deleteRoom(r.id, slotId)}>Delete</button>
              </motion.div>
            ))
          ) : <p>No rooms assigned yet.</p>}
        </motion.div>
      )}

      {/* Add Slot Modal */}
      <AnimatePresence>
        {showAddSlotModal && (
          <motion.div className="avx-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="avx-modal-content" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
              <h3>Add Slot</h3>
              <Calendar selectRange={true} onChange={handleCalendarChange} value={selectedDates} tileDisabled={tileDisabled} />
              <input type="number" placeholder="Total Seats" value={newSlot.total_seats} onChange={e => setNewSlot(prev => ({ ...prev, total_seats: e.target.value }))} />
              <div className="avx-modal-actions">
                <button onClick={saveSlot} disabled={loading}>{loading ? "Saving..." : "Save"}</button>
                <button onClick={() => setShowAddSlotModal(false)}>Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Room Modal */}
      <AnimatePresence>
        {showAddRoomModal && (
          <motion.div className="avx-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="avx-modal-content" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
              <h3>Add Room to Slot</h3>
              <select value={newRoom.slot || ""} onChange={e => setNewRoom(prev => ({ ...prev, slot: e.target.value }))}>
                <option value="">Select Slot</option>
                {availabilitySlots.map(s => <option key={s.id} value={s.id}>{s.start_date} → {s.end_date}</option>)}
              </select>
              <select value={newRoom.room_type} onChange={e => setNewRoom(prev => ({ ...prev, room_type: e.target.value }))}>
                <option value="">Select Room Type</option>
                {roomTypes.map(rt => <option key={rt.id} value={rt.id}>{rt.room_type}</option>)}
              </select>
              <input type="number" placeholder="Quantity" value={newRoom.quantity} onChange={e => setNewRoom(prev => ({ ...prev, quantity: e.target.value }))} />
              <div className="avx-modal-actions">
                <button onClick={saveRoom} disabled={loading}>{loading ? "Saving..." : "Save"}</button>
                <button onClick={() => setShowAddRoomModal(false)}>Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
