import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiFillStar, AiOutlineCheckCircle, AiOutlineClose } from "react-icons/ai";
import "./styles/HostCardPopup.css";

export default function HostCardPopup({ hostId, onClose, fetchHost }) {
  const [host, setHost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hostId) return;
    setLoading(true);
    fetchHost(hostId)
      .then((data) => {
        setHost(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [hostId, fetchHost]);

  return (
    <AnimatePresence>
      {hostId && (
        <motion.div
          className="host-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="host-card"
            initial={{ y: -50, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -50, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={onClose}>
              <AiOutlineClose size={20} />
            </button>

            {loading ? (
              <div className="host-skeleton">
                <div className="avatar-skeleton"></div>
                <div className="text-skeleton short"></div>
                <div className="text-skeleton long"></div>
                <div className="button-skeleton"></div>
              </div>
            ) : host ? (
              <>
                <div className="host-info">
                  <img
                    className="host-avatar"
                    src={host.profile_image || "/default-avatar.png"}
                    alt={host.user.email}
                  />
                  <div>
                    <h3>
                      {host.user.first_name || host.user.email}{" "}
                      {host.verified && <AiOutlineCheckCircle className="verified-badge" />}
                    </h3>
                    {host.is_premium && <span className="premium-badge">Premium Host</span>}
                  </div>
                </div>

                <p className="host-bio">{host.bio || "This host hasn't added a bio yet."}</p>

                <div className="host-rating">
                  <AiFillStar color="gold" /> {host.rating || 0} ⭐ ({host.total_reviews || 0} reviews)
                </div>

               <button
  className="connect-host-btn"
  onClick={() => {
    if (bookingId) navigate(`/chat/${bookingId}`);
    else navigate("/chats");
  }}
>
  Connect / Chat
</button>

              </>
            ) : (
              <p>Failed to load host info</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
