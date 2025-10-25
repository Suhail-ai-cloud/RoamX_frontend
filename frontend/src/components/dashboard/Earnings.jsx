// // src/pages/HostEarnings.jsx
// import { useEffect, useState } from "react";
// import api from "../../utils/api";
// import {
//   LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
// } from "recharts";
// import "./styles/HostEarnings.css";

// export default function HostEarnings() {
//   const [overview, setOverview] = useState(null);
//   const [earnings, setEarnings] = useState([]);
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState("yearly"); // yearly | monthly

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const [o, e, r] = await Promise.all([
//           api.get("/host-dashboard/overview/"),
//           api.get("/host-dashboard/earnings/", { params: { filter } }),
//           api.get("/host-dashboard/reviews/")
//         ]);
//         setOverview(o.data);  // <-- remove .data.data
//         setEarnings(e.data);
//         setReviews(r.data);
//       } catch (err) {
//         console.error("Failed to fetch earnings page:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [filter]);

//   if (loading || !overview) return <p className="loading">Loading...</p>;

//   return (
//     <div className="earnings-page">
//       {/* ---- Top Stats ---- */}
//       <div className="stats-grid">
//         <div className="stat-card">
//           <h3>Total Earnings</h3>
//           <p>₹{overview.total_earnings ?? 0}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Total Bookings</h3>
//           <p>{overview.total_bookings ?? 0}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Avg Rating</h3>
//           <p>{overview.average_rating ? overview.average_rating.toFixed(1) : "0.0"} ⭐</p>
//         </div>
//         <div className="stat-card">
//           <h3>Total Packages</h3>
//           <p>{overview.total_packages ?? 0}</p>
//         </div>
//       </div>

//       {/* ---- Package Earnings Table ---- */}
//       <div className="packages-table">
//         <h2>Package Stats</h2>
//         <table>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Location</th>
//               <th>Price/Person</th>
//               <th>Total Bookings</th>
//               <th>Total Earnings</th>
//               <th>Avg Rating</th>
//             </tr>
//           </thead>
//           <tbody>
//             {overview.packages.map(pkg => (
//               <tr key={pkg.id}>
//                 <td>{pkg.title}</td>
//                 <td>{pkg.location}</td>
//                 <td>₹{pkg.price_per_person}</td>
//                 <td>{pkg.total_bookings}</td>
//                 <td>₹{pkg.total_earnings}</td>
//                 <td>{pkg.average_rating.toFixed(1)} ⭐</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* ---- Filter for earnings chart ---- */}
//       <div className="earnings-chart">
//         <h2>Earnings Over Time</h2>
//         <select value={filter} onChange={(e) => setFilter(e.target.value)}>
//           <option value="yearly">Yearly</option>
//           <option value="monthly">Monthly</option>
//         </select>

//         <ResponsiveContainer width="100%" height={300}>
//           <LineChart data={earnings}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="month" />
//             <YAxis />
//             <Tooltip />
//             <Line type="monotone" dataKey="total" stroke="#8884d8" />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }
// src/pages/HostEarnings.jsx
import { useEffect, useState } from "react";
import api from "../../utils/api";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { FiDollarSign, FiBookOpen, FiStar, FiPackage, FiChevronDown } from "react-icons/fi";
import { motion } from "framer-motion";
import "./styles/HostEarnings.css";

export default function HostEarnings() {
  const [overview, setOverview] = useState(null);
  const [earnings, setEarnings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("yearly"); // yearly | monthly

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [o, e, r] = await Promise.all([
          api.get("/host-dashboard/overview/"),
          api.get("/host-dashboard/earnings/", { params: { filter } }),
          api.get("/host-dashboard/reviews/"),
        ]);
        setOverview(o.data);
        setEarnings(e.data);
        setReviews(r.data);
      } catch (err) {
        console.error("Failed to fetch earnings page:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [filter]);

  if (loading || !overview) return <p className="loading">Loading...</p>;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="earnings-page">
      {/* ---- Top Stats ---- */}
      <div className="stats-grid">
        <motion.div
          className="stat-card"
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          transition={{ delay: 0.1 }}
        >
          <FiDollarSign className="stat-icon" />
          <div>
            <h3>Total Earnings</h3>
            <p>₹{overview.total_earnings ?? 0}</p>
          </div>
        </motion.div>
        <motion.div
          className="stat-card"
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          transition={{ delay: 0.2 }}
        >
          <FiBookOpen className="stat-icon" />
          <div>
            <h3>Total Bookings</h3>
            <p>{overview.total_bookings ?? 0}</p>
          </div>
        </motion.div>
        <motion.div
          className="stat-card"
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          transition={{ delay: 0.3 }}
        >
          <FiStar className="stat-icon" />
          <div>
            <h3>Avg Rating</h3>
            <p>{overview.average_rating ? overview.average_rating.toFixed(1) : "0.0"} ⭐</p>
          </div>
        </motion.div>
        <motion.div
          className="stat-card"
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          transition={{ delay: 0.4 }}
        >
          <FiPackage className="stat-icon" />
          <div>
            <h3>Total Packages</h3>
            <p>{overview.total_packages ?? 0}</p>
          </div>
        </motion.div>
      </div>

      {/* ---- Package Earnings Table ---- */}
      <div className="packages-table card-style">
        <h2>Package Stats</h2>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Location</th>
              <th>Price/Person</th>
              <th>Total Bookings</th>
              <th>Total Earnings</th>
              <th>Avg Rating</th>
            </tr>
          </thead>
          <tbody>
            {overview.packages.map((pkg) => (
              <motion.tr key={pkg.id} whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                <td>{pkg.title}</td>
                <td>{pkg.location}</td>
                <td>₹{pkg.price_per_person}</td>
                <td>{pkg.total_bookings}</td>
                <td>₹{pkg.total_earnings}</td>
                <td>{pkg.average_rating.toFixed(1)} ⭐</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---- Filter for earnings chart ---- */}
      <div className="earnings-chart card-style">
        <h2>Earnings Over Time</h2>
        <div className="filter-select">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="yearly">Yearly</option>
            <option value="monthly">Monthly</option>
          </select>
          <FiChevronDown className="dropdown-icon" />
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={earnings}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#4f46e5" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
