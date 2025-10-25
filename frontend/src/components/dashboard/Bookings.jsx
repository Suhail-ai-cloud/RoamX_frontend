
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../utils/api";
import "./styles/Bookings.css";

export default function HostBookings() {
  const [packages, setPackages] = useState([]);
  const [loadingPackages, setLoadingPackages] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [updatingBooking, setUpdatingBooking] = useState({});
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  // Fetch host packages
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoadingPackages(true);
        const res = await api.get("/travel-packages/?host=me");
        setPackages(res.data);
      } catch (err) {
        console.error("Failed to fetch packages", err);
      } finally {
        setLoadingPackages(false);
      }
    };
    fetchPackages();
  }, []);

  // Fetch bookings by package + slot
  const fetchBookings = async (packageId, slotId) => {
    try {
      setLoadingBookings(true);
      setSelectedSlotId(slotId);
      let url = `/bookings/?package_id=${packageId}`;
      if (slotId) url += `&slot_id=${slotId}`;
      const res = await api.get(url);
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoadingBookings(false);
    }
  };

  // Inline actions
  const handleAction = async (bookingId, newStatus) => {
    try {
      setUpdatingBooking((prev) => ({ ...prev, [bookingId]: true }));
      await api.patch(`/bookings/${bookingId}/`, { status: newStatus });
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      console.error("Failed to update booking status", err);
      alert("Failed to update booking.");
    } finally {
      setUpdatingBooking((prev) => ({ ...prev, [bookingId]: false }));
    }
  };

  return (
    <div className="host-bookings-container">
      <h1>Host Dashboard - Bookings</h1>

      {/* Package List */}
      {!selectedPackage && (
        <div className="package-table-container">
          {loadingPackages ? (
            <div className="skeleton-table">
              <div className="skeleton-row" />
              <div className="skeleton-row" />
              <div className="skeleton-row" />
            </div>
          ) : packages.length === 0 ? (
            <p>No packages found.</p>
          ) : (
            <table className="package-table">
              <thead>
                <tr>
                  <th>Package Title</th>
                  <th>Slots</th>
                  <th>Total Bookings</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((pkg) => (
                  <motion.tr key={pkg.id} whileHover={{ scale: 1.02 }}>
                    <td>{pkg.title}</td>
                    <td>{pkg.availability_slots.length}</td>
                    <td>
                      {pkg.availability_slots.reduce(
                        (sum, slot) => sum + (slot.booked_seats || 0),
                        0
                      )}
                    </td>
                    <td>
                      <button
                        className="view-btn"
                        onClick={() => {
                          setSelectedPackage(pkg);
                          if (pkg.availability_slots.length > 0) {
                            const firstSlot = pkg.availability_slots[0];
                            fetchBookings(pkg.id, firstSlot.id);
                          }
                        }}
                      >
                        View Bookings
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Bookings Table */}
      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            className="booking-table-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="back-btn"
              onClick={() => {
                setSelectedPackage(null);
                setBookings([]);
                setSelectedSlotId(null);
              }}
            >
              &larr; Back to Packages
            </button>

            <h2>{selectedPackage.title} - Bookings</h2>

            {/* Slot Selector */}
{/* Slot Selector */}
<div className="slot-selector">
  <label>Select Slot:</label>
  <select
    onChange={(e) =>
      fetchBookings(selectedPackage.id, e.target.value)
    }
    value={selectedSlotId || ""}
  >
    {selectedPackage.availability_slots.map((slot) => (
      <option
        key={slot.id}
        value={slot.id}
        className={
          slot.booked_seats > 0 ? "slot-with-bookings" : ""
        }
      >
        {new Date(slot.start_date).toLocaleDateString()} -{" "}
        {new Date(slot.end_date).toLocaleDateString()} (Seats:{" "}
        {slot.available_seats}){" "}
        {slot.booked_seats > 0
          ? `[${slot.booked_seats} bookings]`
          : "[0 bookings]"}
      </option>
    ))}
  </select>
</div>


            {loadingBookings ? (
              <div className="skeleton-table">
                <div className="skeleton-row" />
                <div className="skeleton-row" />
              </div>
            ) : bookings.length === 0 ? (
              <p>No bookings for this slot.</p>
            ) : (
              <table className="booking-table">
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Guests Count</th>
                    <th>Room Type</th>
                    <th>Status</th>
                    <th>Special Arrangement</th>
                    <th>Female Only</th>
                    <th>Family Only</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <motion.tr key={b.id} whileHover={{ scale: 1.01 }}>
                      <td>{b.guest.email}</td>
                      <td>{b.guests_count}</td>
                      <td>{b.room_type}</td>
                      <td>{b.status}</td>
                      <td>{b.special_arrangement ? "Yes" : "No"}</td>
                      <td>{b.female_only ? "Yes" : "No"}</td>
                      <td>{b.family_only ? "Yes" : "No"}</td>
                      <td>
                        <button
                          className="approve-btn"
                          disabled={updatingBooking[b.id]}
                          onClick={() => handleAction(b.id, "confirmed")}
                        >
                          Approve
                        </button>
                        <button
                          className="reject-btn"
                          disabled={updatingBooking[b.id]}
                          onClick={() => handleAction(b.id, "rejected")}
                        >
                          Reject
                        </button>
                        <button
                          className="cancel-btn"
                          disabled={updatingBooking[b.id]}
                          onClick={() => handleAction(b.id, "cancelled")}
                        >
                          Cancel
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
