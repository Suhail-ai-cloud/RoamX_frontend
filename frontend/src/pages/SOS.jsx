import { useState } from "react";
import api from "../utils/api";
import "./styles/SOS.css";

export default function SOS() {
  const [status, setStatus] = useState(null);

  const handleSOS = async () => {
    try {
      const res = await api.post("sos-alerts/", { latitude: 0, longitude: 0 });
      setStatus(res.data.status);
      alert("SOS sent!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="sos-page">
      <h1>SOS Alert</h1>
      <button onClick={handleSOS} className="btn-sos">Send SOS</button>
      {status && <p>Status: {status}</p>}
    </div>
  );
}
