
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../utils/api";
import PackageCard from "../components/PackageCard";
import "./styles/Wishlist.css";

export default function Wishlist() {
  const [wishlistPackages, setWishlistPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [sortBy, setSortBy] = useState("newest");

  // Fetch wishlist packages
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await api.get("wishlist/");
        const items = res.data;

        setWishlistIds(items.map(item => item.travel_package.id));
        setWishlistPackages(items.map(item => item.travel_package));
      } catch (err) {
        console.error(err);
        alert("Failed to fetch wishlist.");
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  // Toggle wishlist
  const toggleWishlist = async (packageId) => {
    const isWishlisted = wishlistIds.includes(packageId);

    // Optimistic UI
    setWishlistIds(prev =>
      isWishlisted ? prev.filter(id => id !== packageId) : [...prev, packageId]
    );

    try {
      await api.post(`wishlist/${packageId}/toggle/`);
    } catch (err) {
      console.error(err);
      alert("Failed to update wishlist.");
      // Revert on failure
      setWishlistIds(prev =>
        isWishlisted ? [...prev, packageId] : prev.filter(id => id !== packageId)
      );
    }
  };

  // Sorting
  const sortedPackages = [...wishlistPackages].sort((a, b) => {
    if (sortBy === "price") return a.price_per_person - b.price_per_person;
    if (sortBy === "popularity") return (b.bookings_count || 0) - (a.bookings_count || 0);
    return new Date(b.available_from) - new Date(a.available_from); // newest
  });

  if (loading)
    return (
      <div className="wishlist-loading">
        <p>Loading your wishlist...</p>
      </div>
    );

  if (wishlistPackages.length === 0)
    return (
      <div className="empty-wishlist">
        <motion.img
          src="/assets/empty-wishlist.png"
          alt="Empty Wishlist"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Your wishlist is empty 😔
        </motion.p>
        <motion.a
          href="/packages"
          className="btn btn-primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Explore Packages
        </motion.a>
      </div>
    );

  return (
    <div className="wishlist-page">
      <motion.h1
        className="wishlist-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        My Wishlist ({wishlistPackages.length})
      </motion.h1>

      {/* Sorting */}
      <div className="wishlist-sort">
        <label>Sort by:</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price">Price</option>
          <option value="popularity">Popularity</option>
        </select>
      </div>

      <motion.div
        className="wishlist-grid"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
      >
        {sortedPackages.map(pkg => (
          <motion.div
            key={pkg.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <PackageCard
              pkg={pkg}
              wishlist={wishlistIds}
              toggleWishlist={toggleWishlist}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
