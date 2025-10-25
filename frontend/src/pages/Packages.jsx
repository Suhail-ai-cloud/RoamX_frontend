
// import { useEffect, useState } from "react";
// import api from "../utils/api";
// import PackageCard from "../components/PackageCard";
// import GlobalSearch from "./GlobalSearch"; // import the search component
// import "./styles/Packages.css";

// export default function Packages() {
//   const [packages, setPackages] = useState([]);
//   const [filters, setFilters] = useState({ minPrice: 0, maxPrice: 10000 });
//   const [sort, setSort] = useState("price");

//   // Fetch packages normally (with filters & sorting)
//   const fetchPackages = async (searchQuery = "") => {
//     try {
//       let query = `travel-packages/?ordering=${sort}`;
//       if (searchQuery) query += `&search=${searchQuery}`;
//       if (filters.minPrice) query += `&min_price=${filters.minPrice}`;
//       if (filters.maxPrice) query += `&max_price=${filters.maxPrice}`;
//       const res = await api.get(query);
//       setPackages(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchPackages();
//   }, [filters, sort]);

//   const handleFilterChange = e => {
//     setFilters({ ...filters, [e.target.name]: e.target.value });
//   };

//   // Callback when user selects a suggestion from GlobalSearch
//   const handleSearchSelect = (item, type) => {
//     if (type === "packages") {
//       setPackages([item]); // show only selected package
//     } else if (type === "activities") {
//       // If you want, filter packages containing this activity
//       fetchPackages(item.name);
//     } else if (type === "hosts") {
//       // If you want, filter packages by this host
//       fetchPackages(item.user?.email);
//     }
//   };

//   return (
//     <div className="packages-page">
//       {/* Integrated Global Search */}
//       <GlobalSearch onSelect={handleSearchSelect} />

  

//       {/* Packages Grid */}
//       <section className="packages-grid">
//         {packages.map(pkg => (
//           <PackageCard key={pkg.id} pkg={pkg} />
//         ))}
//         {packages.length === 0 && <p>No packages found</p>}
//       </section>
//     </div>
//   );
// }
import { useEffect, useState, useRef } from "react";
import api from "../utils/api";
import PackageCard from "../components/PackageCard";
import GlobalSearch from "./GlobalSearch";
import { motion, AnimatePresence } from "framer-motion";
import "./styles/Packages.css";

const SHUFFLE_INTERVAL = 15000; // shuffle promoted packages periodically
const SKELETON_COUNT = 8; // number of skeleton cards while loading

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ minPrice: 0, maxPrice: 10000 });
  const [sort, setSort] = useState("price");

  const packagesRef = useRef([]);

  // Shuffle promotions periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setPackages(prev => shufflePromotions(prev));
    }, SHUFFLE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  // Fetch packages and promotions
  const fetchPackages = async (searchQuery = "") => {
    setLoading(true);
    try {
      let query = `travel-packages/?ordering=${sort}`;
      if (searchQuery) query += `&search=${searchQuery}`;
      if (filters.minPrice) query += `&min_price=${filters.minPrice}`;
      if (filters.maxPrice) query += `&max_price=${filters.maxPrice}`;

      const res = await api.get(query);
      const fetchedPackages = res.data;

      // Fetch active promotions
      const promoRes = await api.get("package-promotions/");
      const mappedPromos = (promoRes.data || [])
        .filter(p => p.package)
        .map(p => ({
          ...p.package,
          price_per_person: p.plan.price,
          isPromotion: true,
          id: `promo-${p.id}`,
        }));

      // Insert promotions inline and shuffle their positions
      const finalPackages = insertPromotionsInline(fetchedPackages, mappedPromos);
      setPackages(finalPackages);
      setPromotions(mappedPromos);
      packagesRef.current = finalPackages; // for lazy loading
    } catch (err) {
      console.error("Fetch packages failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, [filters, sort]);

  const handleFilterChange = e => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearchSelect = (item, type) => {
    if (type === "packages") setPackages([item]);
    else fetchPackages(item.name);
  };

  // Helper to shuffle array
  const shuffleArray = arr => [...arr].sort(() => Math.random() - 0.5);

  // Shuffle promotions in the packages list
  const shufflePromotions = (allPackages) => {
    const normal = allPackages.filter(p => !p.isPromotion);
    const promo = allPackages.filter(p => p.isPromotion);
    const shuffled = shuffleArray(promo);
    const merged = [];
    let promoIndex = 0;
    for (let i = 0; i < normal.length; i++) {
      if (promoIndex < shuffled.length && i % 3 === 0) {
        merged.push(shuffled[promoIndex++]);
      }
      merged.push(normal[i]);
    }
    while (promoIndex < shuffled.length) merged.push(shuffled[promoIndex++]);
    return merged;
  };

  // Insert promotions inline into the packages list
  const insertPromotionsInline = (normalPackages, promoPackages) => {
    const merged = [];
    let promoIndex = 0;
    for (let i = 0; i < normalPackages.length; i++) {
      if (promoIndex < promoPackages.length && i % 3 === 0) {
        merged.push(promoPackages[promoIndex++]);
      }
      merged.push(normalPackages[i]);
    }
    while (promoIndex < promoPackages.length) merged.push(promoPackages[promoIndex++]);
    return merged;
  };

  return (
    <div className="packages-page">
      {/* Global Search */}
      <GlobalSearch onSelect={handleSearchSelect} />

      {/* Filters */}
      <section className="filter-section">
        <input
          type="number"
          name="minPrice"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={handleFilterChange}
        />
        <input
          type="number"
          name="maxPrice"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={handleFilterChange}
        />
        <select name="sort" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="price">Price</option>
          <option value="rating">Rating</option>
          <option value="newest">Newest</option>
        </select>
      </section>

      {/* Packages Grid */}
      <section className="packages-grid">
        <AnimatePresence>
          {loading
            ? Array.from({ length: SKELETON_COUNT }).map((_, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="package-card skeleton">
                    <div className="package-img-container skeleton-img" />
                    <div className="package-content">
                      <div className="skeleton-line title" />
                      <div className="skeleton-line desc" />
                      <div className="skeleton-line price" />
                    </div>
                  </div>
                </motion.div>
              ))
            : packages.map(pkg => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <PackageCard pkg={pkg} />
                </motion.div>
              ))}
          {!loading && packages.length === 0 && <p>No packages found</p>}
        </AnimatePresence>
      </section>
    </div>
  );
}
