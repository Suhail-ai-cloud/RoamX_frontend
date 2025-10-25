import { useEffect, useState } from "react";
import api from "../utils/api";
import "./styles/Insurance.css";

export default function Insurance() {
  const [claims, setClaims] = useState([]);
  const [description, setDescription] = useState("");

  useEffect(() => {
    api.get("insurance-claims/")
      .then(res => setClaims(res.data))
      .catch(err => console.error(err));
  }, []);

  const submitClaim = async () => {
    try {
      const res = await api.post("insurance-claims/", { description });
      setClaims([...claims, res.data]);
      setDescription("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="insurance-page">
      <h1>Insurance Claims</h1>
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Describe the issue..."
      />
      <button onClick={submitClaim}>Submit Claim</button>

      <div className="claim-list">
        {claims.map(c => (
          <div key={c.id} className="claim-card">
            <p>{c.description}</p>
            <p>Status: {c.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
