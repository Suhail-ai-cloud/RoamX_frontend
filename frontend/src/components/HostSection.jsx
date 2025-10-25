import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineUser, AiOutlineMessage } from "react-icons/ai";
import "./styles/HostSection.css";

export default function HostSection({ host }) {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleChat = () => {
    navigate(`/chat/${host.id}`);
  };

  return (
    <div className="host-section">
      <button className="host-button" onClick={() => setShowModal(true)}>
        <AiOutlineUser size={20} /> Meet Your Host
      </button>

      {showModal && (
        <div className="host-modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="host-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            <img src={host.avatar || "/default-avatar.png"} alt={host.name} />
            <h2>{host.name}</h2>
            <p>{host.bio}</p>
            <p>Rating: {host.rating} ⭐ ({host.total_reviews || 0} reviews)</p>
            {host.verified && <p>✅ Verified Host</p>}
            {host.is_premium && <p>🌟 Premium Host</p>}
            <button className="chat-btn" onClick={handleChat}>
              <AiOutlineMessage size={18} /> Chat to Host
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
