import { useState } from "react";
import "./styles/ActivityCard.css";

export default function ActivityCard({ activity }) {
  const [open, setOpen] = useState(false);

  const imageUrl = activity.image || "/default-activity.jpg";

  const handleClose = (e) => {
    if (e.target.classList.contains("activity-modal")) {
      setOpen(false);
    }
  };

  return (
    <>
      <div className="activity-card" onClick={() => setOpen(true)}>
        <img
          src={imageUrl}
          alt={activity.name}
          className="activity-img"
          onError={(e) => (e.currentTarget.src = "/default-activity.jpg")}
        />
        <div className="activity-info">
          <h3>{activity.name}</h3>
          {activity.highlights && <p className="highlight">✨ {activity.highlights}</p>}
        </div>
      </div>

      {open && (
        <div className="activity-modal" onClick={handleClose}>
          <div className="modal-content">
            <button className="close-btn" onClick={() => setOpen(false)}>✖</button>
            
            <div className="modal-body">
              <div className="modal-image">
                <img
                  src={imageUrl}
                  alt={activity.name}
                  onError={(e) => (e.currentTarget.src = "/default-activity.jpg")}
                />
              </div>

              <div className="modal-details">
                <h2>{activity.name}</h2>
                {activity.highlights && <p className="highlight">✨ {activity.highlights}</p>}
                <p>{activity.description}</p>

                <div className="modal-info-grid">
                  <div><strong>Duration:</strong> {activity.duration || "N/A"}</div>
                  <div><strong>Difficulty:</strong> {activity.difficulty || "N/A"}</div>
                  <div><strong>Min participants:</strong> {activity.min_participants}</div>
                  <div><strong>Max participants:</strong> {activity.max_participants}</div>
                  <div><strong>Cost:</strong> ₹{activity.additional_cost}</div>
                  {activity.schedule_time && <div><strong>Time:</strong> {activity.schedule_time}</div>}
                  {activity.group_required && <div>👥 Group required</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
