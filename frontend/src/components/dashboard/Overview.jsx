
// import { useEffect, useState } from "react";
// import api from "../../utils/api";
// import "./styles/Overview.css";

// export default function Overview() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     console.log("Fetching host dashboard overview...");
//     api
//       .get("host-dashboard/overview/")
//       .then((res) => {
//         console.log("Overview response:", res.data);
//         setData(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching host overview:", err.response?.data || err.message);
//         setError(err.response?.data?.detail || "Failed to load overview.");
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p className="loading">Loading...</p>;
//   if (error) return <p className="error">{error}</p>;

//   const hasPackages = data.packages && data.packages.length > 0;

//   return (
//     <div className="dashboard-page">
//       <h1 className="dashboard-title">Overview</h1>

//       <div className="overview-stats">
//         <p>Total Packages: {data.total_packages}</p>
//         <p>Total Bookings: {data.total_bookings}</p>
//         <p>Total Revenue: ₹{data.total_earnings}</p>
//         <p>Average Rating: {data.average_rating.toFixed(1)}</p>
//       </div>

//       <h2 className="packages-title">Packages Stats</h2>
//       {!hasPackages ? (
//         <p className="no-packages">You haven't created any packages yet.</p>
//       ) : (
//         <ul className="packages-list">
//           {data.packages.map((pkg) => (
//             <li key={pkg.id} className="package-item">
//               <strong>{pkg.title}</strong> ({pkg.location}) | 
//               Bookings: {pkg.total_bookings} | 
//               Earnings: ₹{pkg.total_earnings} | 
//               Avg Rating: {pkg.average_rating.toFixed(1)}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { FiPackage, FiShoppingCart, FiDollarSign, FiStar } from "react-icons/fi";
import { motion } from "framer-motion";
import api from "../../utils/api";
import "./styles/Overview.css";

export default function Overview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("Fetching host dashboard overview...");
    api
      .get("host-dashboard/overview/")
      .then((res) => {
        console.log("Overview response:", res.data);
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching host overview:", err.response?.data || err.message);
        setError(err.response?.data?.detail || "Failed to load overview.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  const hasPackages = data.packages && data.packages.length > 0;

  const statCards = [
    { label: "Total Packages", value: data.total_packages, icon: <FiPackage /> },
    { label: "Total Bookings", value: data.total_bookings, icon: <FiShoppingCart /> },
    { label: "Total Revenue", value: `₹${data.total_earnings}`, icon: <FiDollarSign /> },
    { label: "Average Rating", value: data.average_rating.toFixed(1), icon: <FiStar /> },
  ];

  return (
    <div className="dashboard-page" style={{ padding: "2rem", maxWidth: "1000px", margin: "auto" }}>
      <motion.h1
        className="dashboard-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", marginBottom: "2rem", color: "#4f46e5" }}
      >
        Dashboard Overview
      </motion.h1>

      {/* Stats Cards */}
      <motion.div
        className="overview-stats"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}
      >
        {statCards.map((card, idx) => (
          <motion.div
            key={idx}
            className="stat-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "1.5rem",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.1rem",
              color: "#333",
            }}
          >
            <div style={{ fontSize: "2rem", color: "#4f46e5", marginBottom: "0.5rem" }}>{card.icon}</div>
            <strong>{card.value}</strong>
            <span style={{ color: "#666", marginTop: "0.3rem" }}>{card.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Packages Section */}
      <motion.h2
        className="packages-title"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: "1rem", color: "#4f46e5" }}
      >
        Packages Stats
      </motion.h2>

      {!hasPackages ? (
        <motion.p
          className="no-packages"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ background: "#f3f4f6", padding: "1rem", borderRadius: "12px", textAlign: "center", color: "#666" }}
        >
          You haven't created any packages yet.
        </motion.p>
      ) : (
        <motion.ul
          className="packages-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ listStyle: "none", padding: 0, display: "grid", gap: "1rem" }}
        >
          {data.packages.map((pkg, idx) => (
            <motion.li
              key={pkg.id}
              whileHover={{ scale: 1.02, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              style={{
                background: "#fff",
                padding: "1rem 1.5rem",
                borderRadius: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                cursor: "pointer",
              }}
            >
              <div>
                <strong>{pkg.title}</strong> <span style={{ color: "#666" }}>({pkg.location})</span>
              </div>
              <div style={{ display: "flex", gap: "1rem", color: "#4f46e5" }}>
                <span>📦 {pkg.total_bookings}</span>
                <span>💰 ₹{pkg.total_earnings}</span>
                <span>⭐ {pkg.average_rating.toFixed(1)}</span>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
