// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../utils/api";
// import PackageCard from "../components/PackageCard";
// import "./styles/Home.css";

// export default function Home() {
//   const [featuredPackages, setFeaturedPackages] = useState([]);
//   const [promotions, setPromotions] = useState([]);
//   const [wishlistIds, setWishlistIds] = useState([]);

//   // Fetch featured packages, promotions & wishlist
//   useEffect(() => {
//     // Featured Packages
//     api.get("travel-packages/?featured=true")
//       .then(res => setFeaturedPackages(res.data))
//       .catch(err => console.error("Error fetching featured packages:", err));

//     // Promotions
//     api.get("promotions/")
//       .then(res => setPromotions(res.data))
//       .catch(err => console.error("Error fetching promotions:", err));

//     // Wishlist
//     api.get("wishlist/")
//       .then(res => setWishlistIds(res.data.map(item => item.travel_package.id)))
//       .catch(err => console.error("Error fetching wishlist:", err));
//   }, []);

//   // Toggle wishlist
//   const toggleWishlist = async (packageId) => {
//     const isWishlisted = wishlistIds.includes(packageId);

//     // Optimistic UI update
//     setWishlistIds(prev =>
//       isWishlisted ? prev.filter(id => id !== packageId) : [...prev, packageId]
//     );

//     try {
//       await api.post(`wishlist/${packageId}/toggle/`);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to update wishlist.");
//       // Revert state on failure
//       setWishlistIds(prev =>
//         isWishlisted ? [...prev, packageId] : prev.filter(id => id !== packageId)
//       );
//     }
//   };

//   return (
//     <div className="home-page">
//       {/* Hero Section */}
//       <section className="hero">
//         <h1>Live the Kerala Village Experience</h1>
//         <p>Don’t just visit Kerala. Live it with immersive village stays and activities.</p>
//         <Link to="/packages" className="btn btn-primary">Explore Packages</Link>
//       </section>

//       {/* Featured Packages */}
//       <section className="featured-packages">
//         <h2>Featured Packages</h2>
//         {featuredPackages.length > 0 ? (
//           <div className="packages-grid">
//             {featuredPackages.map(pkg => (
//               <PackageCard
//                 key={pkg.id}
//                 pkg={pkg}
//                 wishlist={wishlistIds}
//                 toggleWishlist={toggleWishlist}
//               />
//             ))}
//           </div>
//         ) : <p>No featured packages available right now.</p>}
//       </section>

//       {/* Promotions */}
//       <section className="promotions">
//         <h2>Promotions & Offers</h2>
//         {promotions.length > 0 ? (
//           <div className="promo-grid">
//             {promotions.map(promo => (
//               <div key={promo.id} className="promo-card">
//                 <h3>{promo.title}</h3>
//                 <p>{promo.description}</p>
//               </div>
//             ))}
//           </div>
//         ) : <p>No active promotions at the moment.</p>}
//       </section>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AiOutlineArrowLeft, AiOutlineArrowRight, AiFillStar, AiOutlineArrowRight as SeeMoreIcon } from "react-icons/ai";
import api from "../utils/api";
import PackageCard from "../components/PackageCard";
import Hero from "../components/Hero";
import ScrollAnimationWrapper from "../components/ScrollAnimationWrapper";
import "./styles/Home.css";

const SHUFFLE_INTERVAL = 15000;

export default function Home() {
  const [globalPackages, setGlobalPackages] = useState([]);
  const [places, setPlaces] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch packages, promotions & wishlist
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const pkgRes = await api.get("travel-packages/");
        const packages = pkgRes.data || [];

        const promoRes = await api.get("package-promotions/");
        const promotions = promoRes.data || [];
        const promoIds = promotions.map(p => p.package);
        packages.forEach(p => (p.isPromoted = promoIds.includes(p.id)));

        // Global Packages
        const shuffledGlobal = [...packages].sort(() => Math.random() - 0.5).slice(0, 12);
        setGlobalPackages(shuffledGlobal);

        // Group by location
        const locationMap = {};
        packages.forEach(pkg => {
          if (!locationMap[pkg.location]) locationMap[pkg.location] = [];
          locationMap[pkg.location].push(pkg);
        });

        const topPlaces = Object.entries(locationMap)
          .sort((a, b) => b[1].length - a[1].length)
          .slice(0, 4)
          .map(([location, pkgs], idx) => {
            const promoted = pkgs.filter(p => p.isPromoted);
            const normal = pkgs.filter(p => !p.isPromoted);
            const merged = [...promoted.sort(() => Math.random() - 0.5), ...normal];
            return { id: idx, name: location, packages: merged };
          });

        setPlaces(topPlaces);

        const wishRes = await api.get("wishlist/");
        setWishlistIds(wishRes.data.map(item => item.travel_package.id));
      } catch (err) {
        console.error("Error fetching home page data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Shuffle promoted packages periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaces(prev =>
        prev.map(place => {
          const promoted = place.packages.filter(p => p.isPromoted);
          const normal = place.packages.filter(p => !p.isPromoted);
          return { ...place, packages: [...promoted.sort(() => Math.random() - 0.5), ...normal] };
        })
      );
    }, SHUFFLE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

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
  const getFriendlyTitle = (name) => {
  const templates = [
    `Stay in ${name}`,
    `Top Experiences in ${name}`,
    `Discover ${name}`,
    `Explore ${name}`,
    `Things to Do in ${name}`,
  ];
  return templates[Math.floor(Math.random() * templates.length)];
};

  const goToSearch = (query = "") => navigate(`/search-results?q=${encodeURIComponent(query)}`);

  return (
    <div className="home-page">
      {/* Hero Section */}
{/* Hero Section */}
<Hero />


      {/* Global Packages */}
      <section className="global-packages">
        <h2>Discover Amazing Packages</h2>
        {loading ? (
          <div className="packages-grid">
            {[...Array(12)].map((_, idx) => (
              <div key={idx} className="package-card skeleton-card" />
            ))}
          </div>
        ) : (
          <div className="packages-grid">
            {globalPackages.map((pkg, idx) => (
              <ScrollAnimationWrapper key={pkg.id} delay={idx * 0.05}>
                <PackageCard pkg={pkg} wishlist={wishlistIds} toggleWishlist={toggleWishlist} />
              </ScrollAnimationWrapper>
            ))}
          </div>
        )}
        <div className="see-all-wrapper">
          <button className="btn btn-secondary" onClick={() => navigate("/packages")}>
            See All Packages <SeeMoreIcon size={18} style={{ marginLeft: "6px" }} />
          </button>
        </div>
      </section>

      {/* Top Places */}
      {places.map(place => (
  <section key={place.id} className="place-section">
    <div className="place-header">
      <h2>{getFriendlyTitle(place.name)}</h2>
      <button
        className="btn btn-secondary"
        onClick={() => goToSearch(place.name)}
      >
        See More <SeeMoreIcon size={16} style={{ marginLeft: "4px" }} />
      </button>
    </div>

    <div className="carousel-wrapper">
      <button
        className="carousel-arrow left"
        onClick={() =>
          document
            .getElementById(`carousel-${place.id}`)
            .scrollBy({ left: -300, behavior: 'smooth' })
        }
      >
        <AiOutlineArrowLeft size={20} />
      </button>

      <div className="carousel" id={`carousel-${place.id}`}>
        {place.packages.map((pkg, idx) => (
          <ScrollAnimationWrapper key={pkg.id} delay={idx * 0.05}>
            <PackageCard
              pkg={pkg}
              wishlist={wishlistIds}
              toggleWishlist={toggleWishlist}
            />
          </ScrollAnimationWrapper>
        ))}
      </div>

      <button
        className="carousel-arrow right"
        onClick={() =>
          document
            .getElementById(`carousel-${place.id}`)
            .scrollBy({ left: 300, behavior: 'smooth' })
        }
      >
        <AiOutlineArrowRight size={20} />
      </button>
    </div>
  </section>
))}
    </div>
  );
}
