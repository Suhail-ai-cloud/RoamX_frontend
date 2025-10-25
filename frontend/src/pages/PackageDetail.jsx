
// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

// import api from "../utils/api";
// import ReviewCard from "../components/ReviewCard";
// import ActivityCard from "../components/ActivityCard";
// import PackageBooking from "../components/PackageBooking";
// import MerchandiseButton from "../components/MerchandiseButton";
// import HostCardPopup from "../components/HostCardPopup";

// import "./styles/PackageDetail.css";

// export default function PackageDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [pkg, setPkg] = useState(null);
//   const [host, setHost] = useState(null);
//   const [reviews, setReviews] = useState([]);
//   const [wishlist, setWishlist] = useState([]);
//   const [canReview, setCanReview] = useState(false);
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [editingReview, setEditingReview] = useState(null);
//   const [newReview, setNewReview] = useState({ rating: "", comment: "" });
//   const [currentUser, setCurrentUser] = useState(null);
//   const [showHostCard, setShowHostCard] = useState(false);

//   // -------------------------------
//   // Fetch package, reviews & user
//   // -------------------------------
//   useEffect(() => {
//     api.get(`travel-packages/${id}/`)
//       .then(res => setPkg(res.data))
//       .catch(console.error);

//     api.get(`reviews/?travel_package=${id}`)
//       .then(res => {
//         // Normalize reviews for consistent frontend display
//         const normalized = res.data.map(r => ({
//           ...r,
//           user_name: r.reviewer?.first_name ? `${r.reviewer.first_name} ${r.reviewer.last_name}` : r.reviewer?.email,
//           user_avatar: r.reviewer?.profile_image || null
//         }));
//         setReviews(normalized);
//       })
//       .catch(console.error);

//     api.get(`can-review/${id}/`)
//       .then(res => setCanReview(res.data.can_review))
//       .catch(console.error);

//     api.get("users/me/")
//       .then(res => {
//         setCurrentUser(res.data);
//         setWishlist(res.data.wishlist || []);
//       })
//       .catch(console.error);
//   }, [id]);

//   // -------------------------------
//   // Fetch host safely
//   // -------------------------------
//   const fetchHost = async (hostId) => {
//     const res = await api.get(`hosts/${hostId}/`);
//     return res.data;
//   };

//   useEffect(() => {
//     if (!pkg?.host) return;
//     if (typeof pkg.host === "number") {
//       fetchHost(pkg.host).then(setHost).catch(console.error);
//     } else {
//       setHost(pkg.host);
//     }
//   }, [pkg]);

//   const toggleWishlist = async () => {
//     if (!pkg) return;
//     try {
//       const res = await api.post(`wishlist/toggle/${pkg.id}/`);
//       setWishlist(res.data.wishlist);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to update wishlist.");
//     }
//   };

//   // -------------------------------
//   // Handle review submit
//   // -------------------------------
//   const handleSubmitReview = async (e) => {
//     e.preventDefault();

//     const ratingNum = Number(newReview.rating);

//     if (!newReview.comment.trim()) return alert("Comment cannot be empty");
//     if (!(ratingNum >= 1 && ratingNum <= 5)) return alert("Rating must be between 1 and 5");

//     try {
//       const canReviewRes = await api.get(`can-review/${id}/`);
//       if (!canReviewRes.data.can_review) {
//         return alert("You can only review this package if you have booked it and status is confirmed or completed.");
//       }

//       let res;
//       if (editingReview) {
//         // Editing existing review
//         res = await api.put(`reviews/${editingReview.id}/`, {
//           rating: ratingNum,
//           comment: newReview.comment.trim()
//         });

//         setReviews(reviews.map(r => r.id === res.data.id ? {
//           ...res.data,
//           user_name: currentUser.first_name ? `${currentUser.first_name} ${currentUser.last_name}` : currentUser.email,
//           user_avatar: currentUser.profile_image || null
//         } : r));
//       } else {
//         // Adding new review
//         res = await api.post("reviews/", {
//           travel_package: id,
//           rating: ratingNum,
//           comment: newReview.comment.trim()
//         });

//         const newReviewWithUser = {
//           ...res.data,
//           user_name: currentUser.first_name ? `${currentUser.first_name} ${currentUser.last_name}` : currentUser.email,
//           user_avatar: currentUser.profile_image || null
//         };

//         setReviews([newReviewWithUser, ...reviews]);
//       }

//       setShowReviewModal(false);
//       setEditingReview(null);
//       setNewReview({ rating: "", comment: "" });

//       const eligibilityRes = await api.get(`can-review/${id}/`);
//       setCanReview(eligibilityRes.data.can_review);

//     } catch (err) {
//       console.error("Review submission error:", err.response?.data || err);
//       const message = err.response?.data?.detail || "Failed to submit review";
//       alert(message);
//     }
//   };

//   const handleDeleteReview = async (reviewId) => {
//     if (!window.confirm("Are you sure you want to delete this review?")) return;
//     try {
//       await api.delete(`reviews/${reviewId}/`);
//       setReviews(reviews.filter(r => r.id !== reviewId));

//       const eligibilityRes = await api.get(`can-review/${id}/`);
//       setCanReview(eligibilityRes.data.can_review);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete review.");
//     }
//   };

//   if (!pkg) return <p>Loading package...</p>;

//   const isWishlisted = wishlist.includes(pkg.id);

//   const hostProps = host
//     ? {
//         id: host.id,
//         name: host?.user ? (host.user.first_name ? `${host.user.first_name} ${host.user.last_name}` : host.user.email) : "Host",
//         avatar: host?.profile_image || "/default-avatar.png",
//         bio: host?.bio || "",
//         rating: host?.rating || 0,
//         total_reviews: host?.total_reviews || 0,
//         verified: host?.verified || false,
//         is_premium: host?.is_premium || false,
//       }
//     : null;

//   const handleChatHost = () => {
//     if (!host) return;
//     navigate(`/chat/${host.id}`);
//     setShowHostCard(false);
//   };

//   return (
//     <div className="package-detail-page">
//       {/* Header */}
//       <div className="package-header">
//         <h1>{pkg.title}</h1>
//         <button className="wishlist-btn" onClick={toggleWishlist}>
//           {isWishlisted ? <AiFillHeart color="red" size={28} /> : <AiOutlineHeart size={28} />}
//         </button>
//       </div>

//       {/* Image Gallery */}
//       <section className="image-gallery">
//         {pkg.images.length ? pkg.images.map(img => (
//           <motion.img
//             key={img.id}
//             src={img.image}
//             alt={img.caption || pkg.title}
//             className="package-img"
//             whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
//           />
//         )) : <img src="/default.jpg" alt="default" className="package-img" />}
//       </section>

//       {/* Package Info */}
//       <section className="package-info">
//         <h2>{pkg.title}</h2>
//         <p>{pkg.description}</p>
//         <div>
//           <strong>Location:</strong> {pkg.location} | <strong>Price per person:</strong> ₹{pkg.price_per_person}
//         </div>
//       </section>

//       {/* Activities */}
//       <section>
//         <h2>Activities</h2>
//         {pkg.activities.length ? <div className="activities-grid">
//           {pkg.activities.map(a => <ActivityCard key={a.id} activity={a} />)}
//         </div> : <p>No activities listed</p>}
//       </section>

//       {/* Merchandise */}
//       <section>
//         <h2>Merchandise / Add-ons</h2>
//         {pkg.merchandise.length ? <MerchandiseButton merchandise={pkg.merchandise} /> : <p>No add-ons</p>}
//       </section>

//       {/* Booking */}
//       <PackageBooking availabilitySlots={pkg.availability_slots} packageId={pkg.id} onBookingComplete={() => console.log("Booking done!")} />

//       {/* Reviews */}
//       <section>
//         <h2>Reviews</h2>
//         {canReview && !editingReview && (
//           <button className="add-review-btn" onClick={() => setShowReviewModal(true)}>Add Review</button>
//         )}
//         {reviews.length ? reviews.map(r => (
//           <ReviewCard
//             key={r.id}
//             review={r}
//             canEdit={currentUser?.email === r.reviewer?.email}
//             onEdit={() => {
//               setEditingReview(r);
//               setNewReview({ rating: r.rating, comment: r.comment });
//               setShowReviewModal(true);
//             }}
//             onDelete={() => handleDeleteReview(r.id)}
//           />
//         )) : <p>No reviews yet</p>}
//       </section>

//       {/* Review Modal */}
//       {showReviewModal && (
//         <div className="review-modal-backdrop" onClick={() => { setShowReviewModal(false); setEditingReview(null); }}>
//           <div className="review-modal" onClick={e => e.stopPropagation()}>
//             <h3>{editingReview ? "Edit Your Review" : "Add Your Review"}</h3>
//             <form onSubmit={handleSubmitReview}>
//               <label>Rating (1-5)</label>
//               <input type="number" min="1" max="5" value={newReview.rating} onChange={e => setNewReview({ ...newReview, rating: e.target.value })} />
//               <label>Comment</label>
//               <textarea value={newReview.comment} onChange={e => setNewReview({ ...newReview, comment: e.target.value })} />
//               <button type="submit">{editingReview ? "Save Changes" : "Submit"}</button>
//             </form>
//             <button onClick={() => { setShowReviewModal(false); setEditingReview(null); }}>Close</button>
//           </div>
//         </div>
//       )}

//       {/* Meet Host */}
//       <section className="host-section">
//         <button className="meet-host-btn" onClick={() => setShowHostCard(true)}>Meet Your Host</button>
//         {showHostCard && hostProps && (
//           <HostCardPopup hostId={hostProps.id} fetchHost={fetchHost} onClose={() => setShowHostCard(false)}>
//             <button className="connect-host-btn" onClick={handleChatHost}>Chat to Host</button>
//           </HostCardPopup>
//         )}
//       </section>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

import api from "../utils/api";
import ReviewCard from "../components/ReviewCard";
import ActivityCard from "../components/ActivityCard";
import PackageBooking from "../components/PackageBooking";
import MerchandiseButton from "../components/MerchandiseButton";
import HostCardPopup from "../components/HostCardPopup";

import "./styles/PackageDetail.css";

export default function PackageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pkg, setPkg] = useState(null);
  const [host, setHost] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [canReview, setCanReview] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [newReview, setNewReview] = useState({ rating: "", comment: "" });
  const [currentUser, setCurrentUser] = useState(null);
  const [showHostCard, setShowHostCard] = useState(false);

  // -------------------------------
  // Fetch package, reviews & user in stages
  // -------------------------------
  useEffect(() => {
    // Stage 1: Package info
    api.get(`travel-packages/${id}/`)
      .then(res => setPkg(res.data))
      .catch(console.error);

    // Stage 2: Reviews
    api.get(`reviews/?travel_package=${id}`)
      .then(res => {
        const normalized = res.data.map(r => ({
          ...r,
          user_name: r.reviewer?.first_name ? `${r.reviewer.first_name} ${r.reviewer.last_name}` : r.reviewer?.email,
          user_avatar: r.reviewer?.profile_image || null
        }));
        setReviews(normalized);
      })
      .catch(console.error);

    // Stage 3: Check review eligibility
    api.get(`can-review/${id}/`)
      .then(res => setCanReview(res.data.can_review))
      .catch(console.error);

    // Stage 4: Current user info
    api.get("users/me/")
      .then(res => {
        setCurrentUser(res.data);
        setWishlist(res.data.wishlist || []);
      })
      .catch(console.error);
  }, [id]);

  // -------------------------------
  // Fetch host
  // -------------------------------
  const fetchHost = async (hostId) => {
    const res = await api.get(`hosts/${hostId}/`);
    return res.data;
  };

  useEffect(() => {
    if (!pkg?.host) return;
    if (typeof pkg.host === "number") {
      fetchHost(pkg.host).then(setHost).catch(console.error);
    } else {
      setHost(pkg.host);
    }
  }, [pkg]);

  const toggleWishlist = async () => {
    if (!pkg) return;
    try {
      const res = await api.post(`wishlist/toggle/${pkg.id}/`);
      setWishlist(res.data.wishlist);
    } catch (err) {
      console.error(err);
      alert("Failed to update wishlist.");
    }
  };

  const handleChatHost = () => {
    if (!host) return;
    navigate(`/chat/${host.id}`);
    setShowHostCard(false);
  };

  const hostProps = host
    ? {
        id: host.id,
        name: host?.user ? (host.user.first_name ? `${host.user.first_name} ${host.user.last_name}` : host.user.email) : "Host",
        avatar: host?.profile_image || "/default-avatar.png",
        bio: host?.bio || "",
        rating: host?.rating || 0,
        total_reviews: host?.total_reviews || 0,
        verified: host?.verified || false,
        is_premium: host?.is_premium || false,
      }
    : null;

  const isWishlisted = wishlist.includes(pkg?.id);

  return (
    <div className="package-detail-page">
      {/* ---------------- Header ---------------- */}
      <section className="package-header">
        {pkg ? (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="header-content"
          >
            <h1>{pkg.title}</h1>
            <button className="wishlist-btn" onClick={toggleWishlist}>
              {isWishlisted ? <AiFillHeart color="red" size={28} /> : <AiOutlineHeart size={28} />}
            </button>
          </motion.div>
        ) : (
          <div className="skeleton skeleton-header"></div>
        )}
      </section>

      {/* ---------------- Image Gallery ---------------- */}
      <section className="image-gallery">
        {pkg ? pkg.images.map(img => (
          <motion.img
            key={img.id}
            src={img.image}
            alt={img.caption || pkg.title}
            className="package-img"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        )) : Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton skeleton-img"></div>
        ))}
      </section>

      {/* ---------------- Package Info ---------------- */}
      <section className="package-info">
        {pkg ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2>{pkg.title}</h2>
            <p>{pkg.description}</p>
            <div>
              <strong>Location:</strong> {pkg.location} | <strong>Price per person:</strong> ₹{pkg.price_per_person}
            </div>
          </motion.div>
        ) : (
          <div className="skeleton skeleton-text"></div>
        )}
      </section>

      {/* ---------------- Activities ---------------- */}
      <section className="activities-section">
        <h2>Activities</h2>
        {pkg ? (
          <motion.div className="activities-grid" layout>
            {pkg.activities.map(a => <ActivityCard key={a.id} activity={a} />)}
          </motion.div>
        ) : (
          <div className="skeleton skeleton-activities"></div>
        )}
      </section>

      {/* ---------------- Merchandise ---------------- */}
      <section>
        <h2>Merchandise / Add-ons</h2>
        {pkg ? (
          pkg.merchandise.length ? <MerchandiseButton merchandise={pkg.merchandise} /> : <p>No add-ons</p>
        ) : (
          <div className="skeleton skeleton-merch"></div>
        )}
      </section>

      {/* ---------------- Booking ---------------- */}
      {pkg ? (
        <PackageBooking availabilitySlots={pkg.availability_slots} packageId={pkg.id} onBookingComplete={() => console.log("Booking done!")} />
      ) : (
        <div className="skeleton skeleton-booking"></div>
      )}

      {/* ---------------- Reviews ---------------- */}
      <section>
        <h2>Reviews</h2>
        {pkg ? (
          <>
            {canReview && !editingReview && (
              <button className="add-review-btn" onClick={() => setShowReviewModal(true)}>Add Review</button>
            )}
            {reviews.length ? reviews.map(r => (
              <ReviewCard
                key={r.id}
                review={r}
                canEdit={currentUser?.email === r.reviewer?.email}
                onEdit={() => {
                  setEditingReview(r);
                  setNewReview({ rating: r.rating, comment: r.comment });
                  setShowReviewModal(true);
                }}
                onDelete={() => handleDeleteReview(r.id)}
              />
            )) : <p>No reviews yet</p>}
          </>
        ) : (
          <div className="skeleton skeleton-reviews"></div>
        )}
      </section>

      {/* ---------------- Review Modal ---------------- */}
      <AnimatePresence>
        {showReviewModal && (
          <motion.div className="review-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setShowReviewModal(false); setEditingReview(null); }}>
            <motion.div className="review-modal" onClick={e => e.stopPropagation()} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}>
              <h3>{editingReview ? "Edit Your Review" : "Add Your Review"}</h3>
              <form onSubmit={handleSubmitReview}>
                <label>Rating (1-5)</label>
                <input type="number" min="1" max="5" value={newReview.rating} onChange={e => setNewReview({ ...newReview, rating: e.target.value })} />
                <label>Comment</label>
                <textarea value={newReview.comment} onChange={e => setNewReview({ ...newReview, comment: e.target.value })} />
                <button type="submit">{editingReview ? "Save Changes" : "Submit"}</button>
              </form>
              <button onClick={() => { setShowReviewModal(false); setEditingReview(null); }}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- Meet Host ---------------- */}
      <section className="host-section">
        <button className="meet-host-btn" onClick={() => setShowHostCard(true)}>Meet Your Host</button>
        {showHostCard && hostProps && (
          <HostCardPopup hostId={hostProps.id} fetchHost={fetchHost} onClose={() => setShowHostCard(false)}>
            <button className="connect-host-btn" onClick={handleChatHost}>Chat to Host</button>
          </HostCardPopup>
        )}
      </section>
    </div>
  );
}
