// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FiSearch } from "react-icons/fi";
// import { useNavigate } from "react-router-dom";
// import api from "../utils/api";
// import "./styles/GlobalSearch.css";

// export default function GlobalSearch({ initialFilters = {} }) {
//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState({ packages: [], activities: [], hosts: [] });
//   const [filters, setFilters] = useState(initialFilters);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // Fetch suggestions for dropdown
//   const fetchSuggestions = async () => {
//     if (query.length < 1) {
//       setResults({ packages: [], activities: [], hosts: [] });
//       return;
//     }

//     setLoading(true);
//     try {
//       const params = { q: query, ...filters };
//       const res = await api.get("global-search/", { params });
//       setResults(res.data || { packages: [], activities: [], hosts: [] });
//       setShowDropdown(true);
//     } catch (err) {
//       console.error("Failed to fetch suggestions:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const timeout = setTimeout(fetchSuggestions, 300); // debounce 300ms
//     return () => clearTimeout(timeout);
//   }, [query, filters]);

//   // Handle Enter key
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       navigate(`/search-results?q=${query}&${new URLSearchParams(filters).toString()}`);
//       setShowDropdown(false);
//     }
//   };

//   const handleFilterChange = (e) => {
//     setFilters({ ...filters, [e.target.name]: e.target.value });
//   };

//   const handleSelectSuggestion = (item) => {
//     const value = item.title || item.name || item.user?.username;
//     navigate(`/search-results?q=${value}&${new URLSearchParams(filters).toString()}`);
//     setShowDropdown(false);
//   };

//   return (
//     <div className="global-search">
//       {/* Search Input */}
//       <div className="search-input">
//         <FiSearch className="search-icon" />
//         <input
//           type="text"
//           placeholder="Search packages, activities, hosts..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onKeyDown={handleKeyDown}
//           onFocus={() => setShowDropdown(true)}
//           onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
//         />
//         {loading && <span className="loading-text">Loading...</span>}
//       </div>

//       {/* Filters */}
//       <div className="filters">
//         <input type="number" placeholder="Min Price" name="min_price" value={filters.min_price || ""} onChange={handleFilterChange} />
//         <input type="number" placeholder="Max Price" name="max_price" value={filters.max_price || ""} onChange={handleFilterChange} />
//         <input type="number" placeholder="Min Rating" name="rating" value={filters.rating || ""} onChange={handleFilterChange} />
//         <select name="free" value={filters.free || ""} onChange={handleFilterChange}>
//           <option value="">All</option>
//           <option value="true">Free</option>
//           <option value="false">Paid</option>
//         </select>
//         <select name="sort_by" value={filters.sort_by || ""} onChange={handleFilterChange}>
//           <option value="">Sort By</option>
//           <option value="price_asc">Price Low→High</option>
//           <option value="price_desc">Price High→Low</option>
//           <option value="rating_desc">Rating High→Low</option>
//           <option value="newest">Newest</option>
//         </select>
//       </div>

//       {/* Dropdown Suggestions */}
//       <AnimatePresence>
//         {showDropdown && Object.values(results).some(arr => arr?.length > 0) && (
//           <motion.div
//             className="suggestions-dropdown"
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -10 }}
//           >
//             {Object.entries(results).map(([section, items]) =>
//               items?.length > 0 && (
//                 <div key={section} className="suggestion-section">
//                   <h4>{section}</h4>
//                   {items.map(item => (
//                     <div
//                       key={item.id}
//                       className="suggestion-item"
//                       onMouseDown={() => handleSelectSuggestion(item)}
//                     >
//                       {item.title || item.name || item.user?.username}
//                     </div>
//                   ))}
//                 </div>
//               )
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import "./styles/GlobalSearch.css";

export default function GlobalSearch({ initialFilters = {} }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({ packages: [], activities: [], hosts: [] });
  const [filters, setFilters] = useState(initialFilters);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [noResults, setNoResults] = useState(false);

  const navigate = useNavigate();

  const fetchSuggestions = async () => {
    if (query.trim().length < 1) {
      setResults({ packages: [], activities: [], hosts: [] });
      setNoResults(false);
      return;
    }

    setLoading(true);
    try {
      const res = await api.get("global-search/search/", { params: { q: query, ...filters } });
      let data = res.data;

      // Normalize response: if API returns array, wrap it
      if (Array.isArray(data)) {
        data = { packages: data, activities: [], hosts: [] };
      } else {
        data = {
          packages: data.packages || [],
          activities: data.activities || [],
          hosts: data.hosts || [],
        };
      }

      setResults(data);

      // Check if all arrays are empty
      const isEmpty = !Object.values(data).some(arr => arr.length > 0);
      setNoResults(isEmpty);

      setShowDropdown(true);
    } catch (err) {
      console.error("Failed to fetch suggestions:", err);
      setResults({ packages: [], activities: [], hosts: [] });
      setNoResults(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(fetchSuggestions, 300); // debounce
    return () => clearTimeout(timeout);
  }, [query, filters]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      navigate(`/search-results?q=${encodeURIComponent(query)}&${new URLSearchParams(filters).toString()}`);
      setShowDropdown(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSelectSuggestion = (item) => {
    const value = item.title || item.name || item.user?.username;
    navigate(`/search-results?q=${encodeURIComponent(value)}&${new URLSearchParams(filters).toString()}`);
    setShowDropdown(false);
  };

  return (
    <div className="global-search">
      {/* Search Input */}
      <div className="search-input">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search packages, activities, hosts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
        />
        {loading && <span className="loading-text">Loading...</span>}
      </div>

      {/* Filters */}
      <div className="filters">
        <input type="number" placeholder="Min Price" name="min_price" value={filters.min_price || ""} onChange={handleFilterChange} />
        <input type="number" placeholder="Max Price" name="max_price" value={filters.max_price || ""} onChange={handleFilterChange} />
        <input type="number" placeholder="Min Rating" name="rating" value={filters.rating || ""} onChange={handleFilterChange} />
        <select name="free" value={filters.free || ""} onChange={handleFilterChange}>
          <option value="">All</option>
          <option value="true">Free</option>
          <option value="false">Paid</option>
        </select>
        <select name="sort_by" value={filters.sort_by || ""} onChange={handleFilterChange}>
          <option value="">Sort By</option>
          <option value="price_asc">Price Low→High</option>
          <option value="price_desc">Price High→Low</option>
          <option value="rating_desc">Rating High→Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      {/* Dropdown Suggestions */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            className="suggestions-dropdown"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {noResults ? (
              <div className="no-results">No results found for "{query}"</div>
            ) : (
              Object.entries(results).map(([section, items]) =>
                items?.length > 0 && (
                  <div key={section} className="suggestion-section">
                    <h4>{section}</h4>
                    {items.map(item => (
                      <div
                        key={item.id}
                        className="suggestion-item"
                        onMouseDown={() => handleSelectSuggestion(item)}
                      >
                        {item.title || item.name || item.user?.username}
                      </div>
                    ))}
                  </div>
                )
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
