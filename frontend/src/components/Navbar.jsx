// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import api from "../utils/api";
// import "./styles/Navbar.css";

// export default function Navbar() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userEmail, setUserEmail] = useState("");
//   const [isHost, setIsHost] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [profileDropdown, setProfileDropdown] = useState(false);
//   const [notificationsDropdown, setNotificationsDropdown] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchUser = async () => {
//       const token = localStorage.getItem("access_token");
//       if (!token) return;

//       try {
//         const res = await api.get("users/me/");
//         setUserEmail(res.data.email || "");
//         setIsHost(res.data.role === "host");
//         setIsLoggedIn(true);

//         localStorage.setItem("user_email", res.data.email);
//         localStorage.setItem("is_host", res.data.role === "host");
//       } catch (err) {
//         console.error("Failed to fetch user:", err);
//         localStorage.clear();
//       }
//     };

//     fetchUser();
//   }, []);

//   const handleLogout = () => {
//     localStorage.clear();
//     setIsLoggedIn(false);
//     setIsHost(false);
//     setUserEmail("");
//     navigate("/login");
//   };

//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "Packages", path: "/packages" },
//     ...(isLoggedIn ? [{ name: "My Bookings", path: "/bookings" }] : []),
//     ...(isLoggedIn ? [{ name: "Wishlist", path: "/wishlist" }] : []),
//     ...(isLoggedIn ? [{ name: "Partner Dashboard", path: "/host-dashboard/overview" }] : []),
//   ];

//   return (
//     <header className="navbar">
//       <div className="navbar-container">
//         <Link to="/" className="navbar-logo">
//           🌿 Kerala Village
//         </Link>

//         <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
//           {navLinks.map((link) => (
//             <NavLink
//               key={link.name}
//               to={link.path}
//               className={({ isActive }) =>
//                 isActive ? "nav-item active" : "nav-item"
//               }
//               onClick={() => setMenuOpen(false)}
//             >
//               {link.name}
//             </NavLink>
//           ))}
//         </nav>

//         <div className="navbar-actions">
//           {!isLoggedIn ? (
//             <>
//               <Link to="/login" className="btn">
//                 Login
//               </Link>
//               <Link to="/register" className="btn btn-primary">
//                 Register
//               </Link>
//             </>
//           ) : (
//             <>
//               <div className="navbar-icon-group">
//                 {/* Notifications */}
//                 <div className="dropdown-wrapper">
//                   <motion.div
//                     className="icon-btn"
//                     onClick={() => setNotificationsDropdown(!notificationsDropdown)}
//                     whileHover={{ scale: 1.1 }}
//                   >
//                     🔔
//                     <span className="badge">3</span>
//                   </motion.div>
//                   <AnimatePresence>
//                     {notificationsDropdown && (
//                       <motion.div
//                         className="dropdown-menu"
//                         initial={{ opacity: 0, y: -10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -10 }}
//                       >
//                         <div className="dropdown-item">Booking confirmed!</div>
//                         <div className="dropdown-item">New message from host</div>
//                         <div className="dropdown-item">Promotion available</div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>

//                 {/* Profile */}
//                 <div className="dropdown-wrapper">
//                   <motion.div
//                     className="icon-btn avatar"
//                     onClick={() => setProfileDropdown(!profileDropdown)}
//                     whileHover={{ scale: 1.05 }}
//                   >
//                     {userEmail[0].toUpperCase()}
//                   </motion.div>
//                   <AnimatePresence>
//                     {profileDropdown && (
//                       <motion.div
//                         className="dropdown-menu"
//                         initial={{ opacity: 0, y: -10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -10 }}
//                       >
//                         <Link className="dropdown-item" to="/profile">
//                           Profile
//                         </Link>
//                         {isHost && (
//                           <Link className="dropdown-item" to="/host-dashboard/overview">
//                             Dashboard
//                           </Link>
//                         )}
//                         <div className="dropdown-item logout" onClick={handleLogout}>
//                           Logout
//                         </div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </>
//           )}

//           {/* Mobile menu toggle */}
//           <div
//             className="hamburger"
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             {menuOpen ? "✖" : "☰"}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../utils/api";
import { AiOutlineMessage } from "react-icons/ai";
import "./styles/Navbar.css";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [isHost, setIsHost] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [notificationsDropdown, setNotificationsDropdown] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const navigate = useNavigate();

useEffect(() => {
  const fetchUser = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    try {
      const res = await api.get("users/me/");
      setUserEmail(res.data.email || "");
      setIsHost(res.data.role === "host");
      setIsLoggedIn(true);

      localStorage.setItem("user_email", res.data.email);
      localStorage.setItem("is_host", res.data.role === "host");
    } catch (err) {
      console.error("Failed to fetch user:", err);
      localStorage.clear();
    }
  };

  fetchUser();
}, []);


  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setIsHost(false);
    setUserEmail("");
    navigate("/login");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Packages", path: "/packages" },
    ...(isLoggedIn ? [{ name: "My Bookings", path: "/bookings" }] : []),
    ...(isLoggedIn ? [{ name: "Wishlist", path: "/wishlist" }] : []),
    ...(isLoggedIn ? [{ name: "Partner Dashboard", path: "/host-dashboard/overview" }] : []),
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          {/* 🌿 Kerala Village */}
          HudraY
        </Link>

        <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="btn">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          ) : (
            <div className="navbar-icon-group">
              {/* Notifications */}
              <div className="dropdown-wrapper">
                <motion.div
                  className="icon-btn"
                  onClick={() => setNotificationsDropdown(!notificationsDropdown)}
                  whileHover={{ scale: 1.1 }}
                >
                  🔔
                  <span className="badge">3</span>
                </motion.div>
                <AnimatePresence>
                  {notificationsDropdown && (
                    <motion.div
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <div className="dropdown-item">Booking confirmed!</div>
                      <div className="dropdown-item">New message from host</div>
                      <div className="dropdown-item">Promotion available</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Messenger / Chat Icon */}
              <motion.div
                className="icon-btn"
                onClick={() => navigate("/chats")}
                whileHover={{ scale: 1.2 }}
              >
                <AiOutlineMessage size={22} />
                {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
              </motion.div>

              {/* Profile */}
              <div className="dropdown-wrapper">
                <motion.div
                  className="icon-btn avatar"
                  onClick={() => setProfileDropdown(!profileDropdown)}
                  whileHover={{ scale: 1.05 }}
                >
                  {userEmail[0].toUpperCase()}
                </motion.div>
                <AnimatePresence>
                  {profileDropdown && (
                    <motion.div
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <Link className="dropdown-item" to="/profile">Profile</Link>
                      {isHost && <Link className="dropdown-item" to="/host-dashboard/overview">Dashboard</Link>}
                      <div className="dropdown-item logout" onClick={handleLogout}>Logout</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Mobile menu toggle */}
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✖" : "☰"}
          </div>
        </div>
      </div>
    </header>
  );
}
