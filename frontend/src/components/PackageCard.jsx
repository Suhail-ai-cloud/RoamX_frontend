
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { GiCrown } from "react-icons/gi"; // Crown icon for Premium
import { motion } from "framer-motion";
import "./styles/PackageCard.css";

export default function PackageCard({ pkg, wishlist, toggleWishlist }) {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false); // Track if details are ready
  const [showSkeleton, setShowSkeleton] = useState(true);

  const days =
    pkg.available_from && pkg.available_to
      ? Math.ceil((new Date(pkg.available_to) - new Date(pkg.available_from)) / (1000 * 60 * 60 * 24)) + 1
      : 0;

  const badge = pkg.isPromotion
    ? "Promo"
    : pkg.is_premium
    ? "Premium"
    : days <= 3
    ? "New"
    : pkg.bookings_count > 5
    ? "Popular"
    : "";

  const handleClick = () => navigate(`/packages/${pkg.id}`);
  const isWishlisted = wishlist?.includes(pkg.id) || false;

  // Lazy-load details after a short delay to reduce backend hits
  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowSkeleton(false);
      setLoaded(true);
    }, 200); // delay 200ms
    return () => clearTimeout(timeout);
  }, []);

  return (
    <motion.div
      className="package-card"
      onClick={handleClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="package-img-container">
        {badge && (
          <div className={`package-badge ${badge.toLowerCase()}`}>
            {badge === "Premium" ? <GiCrown size={16} style={{ marginRight: "4px" }} /> : null}
            {badge}
          </div>
        )}
        <motion.img
          src={pkg.images?.[0]?.image || "/default.jpg"}
          alt={pkg.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        />
        <motion.div
          className="wishlist-icon"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(pkg.id);
          }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          {isWishlisted ? <AiFillHeart size={24} color="#FF5A5F" /> : <AiOutlineHeart size={24} color="white" />}
        </motion.div>
      </div>

      {/* Skeleton or actual details */}
      {showSkeleton ? (
        <div className="package-content-skeleton">
          <div className="skeleton title"></div>
          <div className="skeleton desc"></div>
          <div className="skeleton duration"></div>
          <div className="skeleton price-btn"></div>
        </div>
      ) : (
        <motion.div
          className="package-content"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="package-title">{pkg.title}</h2>
          <p className="package-desc">{pkg.description?.slice(0, 60)}...</p>
          <p className="package-duration">
            {days} {days > 1 ? "days" : "day"} / {days - 1} nights
          </p>
          <div className="price-book">
            <span className="price">₹{pkg.price_per_person}</span>
            <motion.button
              className="btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
            >
              Book
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
