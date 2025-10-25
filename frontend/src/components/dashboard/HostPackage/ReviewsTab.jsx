
// import React, { useState, useEffect } from "react";
// import { FaUserCircle } from "react-icons/fa";
// import api from "../../../utils/api";

// // Helper to render stars
// const renderStars = (rating) => {
//   const stars = [];
//   for (let i = 0; i < 5; i++) {
//     stars.push(
//       <span key={i} style={{ color: i < rating ? "#FFD700" : "#ccc" }}>
//         ★
//       </span>
//     );
//   }
//   return stars;
// };

// export default function ReviewsTab({ travelPackageId }) {
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [deletedCount, setDeletedCount] = useState(0);

//   // Fetch reviews
//   const fetchReviews = async () => {
//     if (!travelPackageId) return;
//     setLoading(true);
//     try {
//       const res = await api.get(`/reviews/?travel_package=${travelPackageId}`);
//       const data = Array.isArray(res.data) ? res.data : res.data.results || [];
//       setReviews(data);
//     } catch (err) {
//       console.error("Failed to fetch reviews:", err);
//       setError("Failed to load reviews.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchReviews();
//   }, [travelPackageId]);

//   // Delete review
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this review?")) return;

//     try {
//       await api.delete(`/reviews/${id}/`);
//       setDeletedCount((prev) => prev + 1);
//       fetchReviews(); // refresh review list
//     } catch (err) {
//       console.error("Delete review error:", err.response || err);
//       setError("Failed to delete review.");
//     }
//   };

//   return (
//     <div className="reviews-tab-container">
//       <h3>
//         Reviews{" "}
//         {deletedCount > 0 && (
//           <span style={{ fontSize: "0.8rem", color: "gray" }}>
//             (Deleted: {deletedCount})
//           </span>
//         )}
//       </h3>
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       {loading ? (
//         <p>Loading reviews...</p>
//       ) : reviews.length === 0 ? (
//         <p>No reviews yet.</p>
//       ) : (
//         reviews.map((r) => (
//           <div
//             key={r.id}
//             style={{
//               display: "flex",
//               gap: "15px",
//               border: "1px solid #ddd",
//               borderRadius: "10px",
//               padding: "15px",
//               margin: "10px 0",
//               alignItems: "flex-start",
//               background: "#f9f9f9",
//             }}
//           >
//             {/* Reviewer avatar or fallback */}
//             {r.reviewer && r.reviewer.avatar ? (
//               <img
//                 src={r.reviewer.avatar}
//                 alt={r.reviewer.username}
//                 style={{
//                   width: 60,
//                   height: 60,
//                   borderRadius: "50%",
//                   objectFit: "cover",
//                 }}
//               />
//             ) : (
//               <FaUserCircle
//                 size={60}
//                 color="#888"
//                 style={{
//                   borderRadius: "50%",
//                   background: "#eee",
//                   padding: "5px",
//                 }}
//               />
//             )}

//             <div style={{ flex: 1 }}>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                 }}
//               >
//                 <strong>{r.reviewer ? r.reviewer.username : "Anonymous"}</strong>
//                 <span>{new Date(r.created_at).toLocaleDateString()}</span>
//               </div>

//               <div style={{ margin: "5px 0" }}>{renderStars(r.rating)}</div>

//               <p style={{ margin: "5px 0" }}>{r.comment}</p>

//               <button
//                 onClick={() => handleDelete(r.id)}
//                 style={{
//                   background: "#ff4d4f",
//                   color: "#fff",
//                   border: "none",
//                   borderRadius: "5px",
//                   padding: "5px 10px",
//                   cursor: "pointer",
//                 }}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../../utils/api";

// Helper to render stars
const renderStars = (rating) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <span key={i} style={{ color: i < rating ? "#FFD700" : "#ccc", fontSize: "1.1rem" }}>
        ★
      </span>
    );
  }
  return stars;
};

export default function ReviewsTab({ travelPackageId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletedCount, setDeletedCount] = useState(0);

  const fetchReviews = async () => {
    if (!travelPackageId) return;
    setLoading(true);
    try {
      const res = await api.get(`/reviews/?travel_package=${travelPackageId}`);
      const data = Array.isArray(res.data) ? res.data : res.data.results || [];
      setReviews(data);
    } catch (err) {
      console.error("Failed to fetch reviews:", err);
      setError("Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [travelPackageId]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      await api.delete(`/reviews/${id}/`);
      setDeletedCount((prev) => prev + 1);
      fetchReviews();
    } catch (err) {
      console.error("Delete review error:", err.response || err);
      setError("Failed to delete review.");
    }
  };

  return (
    <div className="reviews-tab-container">
      <h3>
        Reviews{" "}
        {deletedCount > 0 && (
          <span style={{ fontSize: "0.85rem", color: "#888" }}>
            (Deleted: {deletedCount})
          </span>
        )}
      </h3>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {loading ? (
        <p>Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <AnimatePresence>
          {reviews.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              layout
              style={{
                display: "flex",
                gap: "15px",
                borderRadius: "12px",
                padding: "15px",
                margin: "12px 0",
                alignItems: "flex-start",
                background: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                position: "relative",
              }}
            >
              {/* Reviewer Avatar */}
              {r.reviewer && r.reviewer.avatar ? (
                <img
                  src={r.reviewer.avatar}
                  alt={r.reviewer.username}
                  style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover" }}
                />
              ) : (
                <FaUserCircle
                  size={60}
                  color="#bbb"
                  style={{ borderRadius: "50%", background: "#eee", padding: "5px" }}
                />
              )}

              {/* Review Content */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>{r.reviewer ? r.reviewer.username : "Anonymous"}</strong>
                  <span style={{ fontSize: "0.85rem", color: "#888" }}>
                    {new Date(r.created_at).toLocaleDateString()}
                  </span>
                </div>

                <div style={{ margin: "6px 0" }}>{renderStars(r.rating)}</div>

                <p style={{ margin: "6px 0", color: "#444", lineHeight: "1.4" }}>{r.comment}</p>

                <button
                  onClick={() => handleDelete(r.id)}
                  style={{
                    background: "#ff4d4f",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "6px 12px",
                    cursor: "pointer",
                    fontWeight: "500",
                    transition: "0.2s",
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = "#e04345"}
                  onMouseOut={(e) => e.currentTarget.style.background = "#ff4d4f"}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
