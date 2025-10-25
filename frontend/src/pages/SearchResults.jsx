
// import { useEffect, useState, useRef } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
// import api from "../utils/api";
// import PackageCard from "../components/PackageCard";
// import "./styles/Packages.css";

// const MAX_PROMOTIONS_DISPLAY = 4;
// const SHUFFLE_INTERVAL = 15000;

// export default function SearchResults() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const queryParams = new URLSearchParams(location.search);

//   const initialQuery = queryParams.get("q") || "";
//   const initialFilters = {
//     min_price: queryParams.get("min_price") || "",
//     max_price: queryParams.get("max_price") || "",
//     rating: queryParams.get("rating") || "",
//     free: queryParams.get("free") || "",
//     sort_by: queryParams.get("sort_by") || "price_asc",
//   };

//   const [query, setQuery] = useState(initialQuery);
//   const [filters, setFilters] = useState(initialFilters);
//   const [packages, setPackages] = useState([]);
//   const [promotions, setPromotions] = useState([]);
//   const [wishlistIds, setWishlistIds] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const promoRef = useRef(null);

//   const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

//   // Fetch results whenever query or filters change
//   useEffect(() => {
//     const timeout = setTimeout(fetchResults, 300); // debounce
//     return () => clearTimeout(timeout);
//   }, [query, filters]);

//   // Shuffle promotions periodically
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPromotions(prev => shuffleArray(prev));
//     }, SHUFFLE_INTERVAL);
//     return () => clearInterval(interval);
//   }, []);

//   const fetchResults = async () => {
//     if (!query) {
//       setPackages([]);
//       setPromotions([]);
//       return;
//     }

//     setLoading(true);
//     try {
//       // Fetch global search results
//       const res = await api.get("global-search/search/", { params: { q: query, ...filters } });
//       let searchData = res.data;

//       // Normalize response
//       if (Array.isArray(searchData)) {
//         searchData = { packages: searchData, activities: [], hosts: [] };
//       } else {
//         searchData = {
//           packages: searchData.packages || [],
//           activities: searchData.activities || [],
//           hosts: searchData.hosts || [],
//         };
//       }

//       let searchPackages = searchData.packages;

//       // Prioritize exact keyword -> synonyms -> others
//       const exactMatches = searchPackages.filter(pkg => pkg.search_keyword?.name?.toLowerCase() === query.toLowerCase());
//       const synonymMatches = searchPackages.filter(pkg =>
//         pkg.search_keyword?.synonyms?.some(s => s.synonym.toLowerCase() === query.toLowerCase())
//       );
//       const otherMatches = searchPackages.filter(pkg =>
//         !exactMatches.includes(pkg) && !synonymMatches.includes(pkg)
//       );
//       searchPackages = [...exactMatches, ...synonymMatches, ...otherMatches];

//       // Fetch active promotions
//       const promoRes = await api.get("package-promotions/");
//       const mappedPromos = (promoRes.data || [])
//         .filter(p => p.package)
//         .map(p => ({
//           ...p.package,
//           price_per_person: p.plan.price,
//           isPromotion: true,
//           promoId: p.id,
//         }));

//       // Sort search results: promoted packages first
//       const promotedIds = mappedPromos.map(p => p.id);
//       searchPackages = searchPackages.sort((a, b) => {
//         const aProm = promotedIds.includes(a.id);
//         const bProm = promotedIds.includes(b.id);
//         return aProm === bProm ? 0 : aProm ? -1 : 1;
//       });

//       setPackages(searchPackages);

//       // Shuffle and slice promotions for carousel
//       setPromotions(shuffleArray(mappedPromos).slice(0, MAX_PROMOTIONS_DISPLAY));

//       // Fetch wishlist
//       const resWishlist = await api.get("wishlist/");
//       setWishlistIds(resWishlist.data.map(item => item.travel_package.id));

//     } catch (err) {
//       console.error("Fetch failed:", err);
//       setPackages([]);
//       setPromotions([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleWishlist = async (packageId) => {
//     const isWishlisted = wishlistIds.includes(packageId);
//     setWishlistIds(prev =>
//       isWishlisted ? prev.filter(id => id !== packageId) : [...prev, packageId]
//     );
//     try {
//       await api.post(`wishlist/${packageId}/toggle/`);
//     } catch {
//       setWishlistIds(prev =>
//         isWishlisted ? [...prev, packageId] : prev.filter(id => id !== packageId)
//       );
//     }
//   };

//   const handleSearchSubmit = (e) => {
//     e.preventDefault();
//     const params = new URLSearchParams({ q: query, ...filters });
//     navigate(`/search-results?${params.toString()}`);
//     fetchResults();
//   };

//   // Horizontal scroll helpers
//   const scrollLeft = () => promoRef.current.scrollBy({ left: -400, behavior: "smooth" });
//   const scrollRight = () => promoRef.current.scrollBy({ left: 400, behavior: "smooth" });

//   return (
//     <div className="packages-page">
//       {/* Filters */}
//       <section className="filter-section">
//         <form onSubmit={handleSearchSubmit} className="search-form">
//           <input type="text" placeholder="Search packages..." value={query} onChange={e => setQuery(e.target.value)} />
//           <input type="number" name="min_price" placeholder="Min Price" value={filters.min_price} onChange={e => setFilters({ ...filters, min_price: e.target.value })} />
//           <input type="number" name="max_price" placeholder="Max Price" value={filters.max_price} onChange={e => setFilters({ ...filters, max_price: e.target.value })} />
//           <input type="number" name="rating" placeholder="Min Rating" value={filters.rating} onChange={e => setFilters({ ...filters, rating: e.target.value })} />
//           <select name="free" value={filters.free} onChange={e => setFilters({ ...filters, free: e.target.value })}>
//             <option value="">All</option>
//             <option value="true">Free</option>
//             <option value="false">Paid</option>
//           </select>
//           <select name="sort_by" value={filters.sort_by} onChange={e => setFilters({ ...filters, sort_by: e.target.value })}>
//             <option value="price_asc">Price Low→High</option>
//             <option value="price_desc">Price High→Low</option>
//             <option value="rating_desc">Rating High→Low</option>
//             <option value="newest">Newest</option>
//           </select>
//           <button type="submit">Search</button>
//         </form>
//       </section>

//       {/* Search Results */}
//       <section className="packages-grid">
//         {loading && <p>Loading...</p>}
//         {!loading && packages.length === 0 && <p>No packages found for "{query}"</p>}
//         {!loading && packages.map(pkg => (
//           <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
//             <PackageCard pkg={pkg} wishlist={wishlistIds} toggleWishlist={toggleWishlist} />
//           </motion.div>
//         ))}
//       </section>

//       {/* Promotions Carousel */}
//       {promotions.length > 0 && (
//         <section className="promotions-carousel">
//           <h2>Top Promotions</h2>
//           <div className="carousel-wrapper">
//             <button className="carousel-arrow left" onClick={scrollLeft}><FiChevronLeft size={24} /></button>
//             <div className="carousel" ref={promoRef}>
//               {promotions.map(pkg => (
//                 <motion.div key={pkg.promoId || pkg.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
//                   <PackageCard pkg={pkg} wishlist={wishlistIds} toggleWishlist={toggleWishlist} />
//                 </motion.div>
//               ))}
//             </div>
//             <button className="carousel-arrow right" onClick={scrollRight}><FiChevronRight size={24} /></button>
//           </div>
//         </section>
//       )}
//     </div>
//   );
// }
import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import api from "../utils/api";
import PackageCard from "../components/PackageCard";
import "./styles/Packages.css";

const MAX_PROMOTIONS_DISPLAY = 4;
const SHUFFLE_INTERVAL = 15000;

export default function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const initialQuery = queryParams.get("q") || "";
  const initialFilters = {
    min_price: queryParams.get("min_price") || "",
    max_price: queryParams.get("max_price") || "",
    rating: queryParams.get("rating") || "",
    free: queryParams.get("free") || "",
    sort_by: queryParams.get("sort_by") || "price_asc",
  };

  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState(initialFilters);
  const [packages, setPackages] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const promoRef = useRef(null);

  const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

  // Fetch results whenever query or filters change
  useEffect(() => {
    const timeout = setTimeout(fetchResults, 300); // debounce
    return () => clearTimeout(timeout);
  }, [query, filters]);

  // Shuffle promotions periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setPromotions(prev => shuffleArray(prev));
    }, SHUFFLE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const fetchResults = async () => {
    if (!query) {
      setPackages([]);
      setPromotions([]);
      return;
    }

    setLoading(true);
    try {
      // Fetch global search results
      const res = await api.get("global-search/search/", { params: { q: query, ...filters } });
      let searchData = res.data;

      // Normalize response
      if (Array.isArray(searchData)) {
        searchData = { packages: searchData, activities: [], hosts: [] };
      } else {
        searchData = {
          packages: searchData.packages || [],
          activities: searchData.activities || [],
          hosts: searchData.hosts || [],
        };
      }

      let searchPackages = searchData.packages;

      // Prepend backend URL to package images
      searchPackages = searchPackages.map(pkg => ({
        ...pkg,
        images: pkg.images?.map(img => ({
          ...img,
          image: img.image.startsWith("http") ? img.image : `http://localhost:8000${img.image}`
        })) || []
      }));

      // Prioritize exact keyword -> synonyms -> others
      const exactMatches = searchPackages.filter(pkg => pkg.search_keyword?.name?.toLowerCase() === query.toLowerCase());
      const synonymMatches = searchPackages.filter(pkg =>
        pkg.search_keyword?.synonyms?.some(s => s.synonym.toLowerCase() === query.toLowerCase())
      );
      const otherMatches = searchPackages.filter(pkg =>
        !exactMatches.includes(pkg) && !synonymMatches.includes(pkg)
      );
      searchPackages = [...exactMatches, ...synonymMatches, ...otherMatches];

      // Fetch active promotions
      const promoRes = await api.get("package-promotions/");
      const mappedPromos = (promoRes.data || [])
        .filter(p => p.package)
        .map(p => ({
          ...p.package,
          price_per_person: p.plan.price,
          isPromotion: true,
          promoId: p.id,
        }));

      // Sort search results: promoted packages first
      const promotedIds = mappedPromos.map(p => p.id);
      searchPackages = searchPackages.sort((a, b) => {
        const aProm = promotedIds.includes(a.id);
        const bProm = promotedIds.includes(b.id);
        return aProm === bProm ? 0 : aProm ? -1 : 1;
      });

      setPackages(searchPackages);

      // Shuffle and slice promotions for carousel
      setPromotions(shuffleArray(mappedPromos).slice(0, MAX_PROMOTIONS_DISPLAY));

      // Fetch wishlist
      const resWishlist = await api.get("wishlist/");
      setWishlistIds(resWishlist.data.map(item => item.travel_package.id));

    } catch (err) {
      console.error("Fetch failed:", err);
      setPackages([]);
      setPromotions([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = async (packageId) => {
    const isWishlisted = wishlistIds.includes(packageId);
    setWishlistIds(prev =>
      isWishlisted ? prev.filter(id => id !== packageId) : [...prev, packageId]
    );
    try {
      await api.post(`wishlist/${packageId}/toggle/`);
    } catch {
      setWishlistIds(prev =>
        isWishlisted ? [...prev, packageId] : prev.filter(id => id !== packageId)
      );
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ q: query, ...filters });
    navigate(`/search-results?${params.toString()}`);
    fetchResults();
  };

  // Horizontal scroll helpers
  const scrollLeft = () => promoRef.current.scrollBy({ left: -400, behavior: "smooth" });
  const scrollRight = () => promoRef.current.scrollBy({ left: 400, behavior: "smooth" });

  return (
    <div className="packages-page">
      {/* Filters */}
      <section className="filter-section">
        <form onSubmit={handleSearchSubmit} className="search-form">
          <input type="text" placeholder="Search packages..." value={query} onChange={e => setQuery(e.target.value)} />
          <input type="number" name="min_price" placeholder="Min Price" value={filters.min_price} onChange={e => setFilters({ ...filters, min_price: e.target.value })} />
          <input type="number" name="max_price" placeholder="Max Price" value={filters.max_price} onChange={e => setFilters({ ...filters, max_price: e.target.value })} />
          <input type="number" name="rating" placeholder="Min Rating" value={filters.rating} onChange={e => setFilters({ ...filters, rating: e.target.value })} />
          <select name="free" value={filters.free} onChange={e => setFilters({ ...filters, free: e.target.value })}>
            <option value="">All</option>
            <option value="true">Free</option>
            <option value="false">Paid</option>
          </select>
          <select name="sort_by" value={filters.sort_by} onChange={e => setFilters({ ...filters, sort_by: e.target.value })}>
            <option value="price_asc">Price Low→High</option>
            <option value="price_desc">Price High→Low</option>
            <option value="rating_desc">Rating High→Low</option>
            <option value="newest">Newest</option>
          </select>
          <button type="submit">Search</button>
        </form>
      </section>

      {/* Search Results */}
      <section className="packages-grid">
        {loading && <p>Loading...</p>}
        {!loading && packages.length === 0 && <p>No packages found for "{query}"</p>}
        {!loading && packages.map(pkg => (
          <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <PackageCard pkg={pkg} wishlist={wishlistIds} toggleWishlist={toggleWishlist} />
          </motion.div>
        ))}
      </section>

      {/* Promotions Carousel */}
      {promotions.length > 0 && (
        <section className="promotions-carousel">
          <h2>Top Promotions</h2>
          <div className="carousel-wrapper">
            <button className="carousel-arrow left" onClick={scrollLeft}><FiChevronLeft size={24} /></button>
            <div className="carousel" ref={promoRef}>
              {promotions.map(pkg => (
                <motion.div key={pkg.promoId || pkg.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <PackageCard pkg={pkg} wishlist={wishlistIds} toggleWishlist={toggleWishlist} />
                </motion.div>
              ))}
            </div>
            <button className="carousel-arrow right" onClick={scrollRight}><FiChevronRight size={24} /></button>
          </div>
        </section>
      )}
    </div>
  );
}
