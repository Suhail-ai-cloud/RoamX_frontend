import { useEffect, useState } from "react";
import api from "../utils/api";
import "./styles/Payments.css";

export default function Payments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    api.get("payments/")
      .then(res => setPayments(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="payments-page">
      <h1>Payments</h1>
      {payments.length === 0 ? <p>No payments yet.</p> : (
        <div className="payment-list">
          {payments.map(p => (
            <div key={p.id} className="payment-card">
              <p>Booking: {p.booking}</p>
              <p>Amount: ₹{p.amount}</p>
              <p>Status: {p.status}</p>
              <p>Date: {new Date(p.date).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
