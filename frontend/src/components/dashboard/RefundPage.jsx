import { useEffect, useState } from "react";
import api from "../../utils/api";
import { motion } from "framer-motion";
import "./styles/RefundPage.css";

export default function RefundPage() {
  const [refunds, setRefunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState({});

  // Fetch cancelled / cancellation requested bookings
  useEffect(() => {
    const fetchRefunds = async () => {
      try {
        setLoading(true);
        const res = await api.get("/refund/cancelled/");
        if (Array.isArray(res.data)) setRefunds(res.data);
        else setRefunds([]);
      } catch (err) {
        console.error("Failed to fetch refunds:", err);
        setRefunds([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRefunds();
  }, []);

  // Handle Approve Cancellation
  const handleApproveCancellation = async (bookingId) => {
    try {
      setProcessing(prev => ({ ...prev, [bookingId]: "approve" }));
      await api.post(`/refund/${bookingId}/approve_cancellation/`);
      setRefunds(prev =>
        prev.map(b => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
      );
      alert("Cancellation approved. You can now process refund.");
    } catch (err) {
      console.error("Failed to approve cancellation:", err);
      alert("Failed to approve cancellation. Check console.");
    } finally {
      setProcessing(prev => ({ ...prev, [bookingId]: null }));
    }
  };

  // Handle Process Refund
  const handleProcessRefund = async (bookingId) => {
    try {
      setProcessing(prev => ({ ...prev, [bookingId]: "refund" }));
      await api.post(`/refund/${bookingId}/process_refund/`);
      setRefunds(prev =>
        prev.map(b => (b.id === bookingId ? { ...b, refund_processed: true } : b))
      );
      alert("Refund processed successfully!");
    } catch (err) {
      console.error("Failed to process refund:", err);
      alert("Failed to process refund. Check console.");
    } finally {
      setProcessing(prev => ({ ...prev, [bookingId]: null }));
    }
  };

  return (
    <div className="refund-page">
      <h1>Refund Requests</h1>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : refunds.length === 0 ? (
        <p>No refund requests found.</p>
      ) : (
        <table className="refunds-table">
          <thead>
            <tr>
              <th>Package</th>
              <th>Guest</th>
              <th>Slot</th>
              <th>Reason</th>
              <th>Refund Account</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {refunds.map(b => (
              <motion.tr
                key={b.id}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <td>{b.availability_slot.travel_package_title}</td>
                <td>{b.guest.email}</td>
                <td>
                  {new Date(b.availability_slot.start_date).toLocaleDateString()} -{" "}
                  {new Date(b.availability_slot.end_date).toLocaleDateString()}
                </td>
                <td>{b.cancel_reason}</td>
                <td>{b.refund_account}</td>
                <td>
                  {b.status === "cancellation_requested"
                    ? "Cancellation Requested"
                    : b.refund_processed
                    ? "Refund Processed"
                    : "Cancelled"}
                </td>
                <td>
                  {b.status === "cancellation_requested" && (
                    <button
                      disabled={processing[b.id] === "approve"}
                      onClick={() => handleApproveCancellation(b.id)}
                    >
                      {processing[b.id] === "approve" ? "Approving..." : "Approve Cancellation"}
                    </button>
                  )}
                  {b.status === "cancelled" && !b.refund_processed && (
                    <button
                      disabled={processing[b.id] === "refund"}
                      onClick={() => handleProcessRefund(b.id)}
                    >
                      {processing[b.id] === "refund" ? "Processing..." : "Process Refund"}
                    </button>
                  )}
                  {b.refund_processed && <span>✅</span>}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
