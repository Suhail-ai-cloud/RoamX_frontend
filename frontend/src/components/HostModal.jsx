import { useNavigate } from "react-router-dom";
import { AiOutlineClose, AiOutlineUser, AiOutlineMail, AiOutlinePhone } from "react-icons/ai";
import "./styles/HostModal.css"; // <-- scoped CSS

export default function HostModal({ host, onClose }) {
  const navigate = useNavigate();

  if (!host) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <AiOutlineClose size={24} />
        </button>

        <div className="modal-body">
          <img
            src={host.profile_image || "/default-avatar.png"}
            alt={host.user?.email || "Host"}
            className="host-image"
          />
          <h2>{host.user?.email}</h2>
          <p className="host-bio">{host.bio}</p>

          <div className="host-details">
            <p><AiOutlineUser /> Address: {host.address}</p>
            <p><AiOutlineMail /> Email: {host.user?.email}</p>
            {host.phone && <p><AiOutlinePhone /> Phone: {host.phone}</p>}
            <p>Rating: {host.rating} ({host.total_reviews} reviews)</p>
            {host.verified && <p>✅ Verified Host</p>}
            {host.is_premium && <p>🌟 Premium Host</p>}
          </div>

          <button className="chat-button" onClick={() => navigate(`/chat/${host.id}`)}>
            Chat with Host
          </button>
        </div>
      </div>
    </div>
  );
}
