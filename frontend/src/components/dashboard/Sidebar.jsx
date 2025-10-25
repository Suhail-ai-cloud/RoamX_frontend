// // import { NavLink, useParams, useLocation } from "react-router-dom";
// // import "./styles/sidebar.css";

// // export default function Sidebar() {
// //   const { id } = useParams(); // package ID if any
// //   const location = useLocation();

// //   // Determine if we're on a package detail page
// //   const isPackagePage = location.pathname.includes("/host-dashboard/packages/") && id;

// //   // Dashboard links
// //   const dashboardLinks = [
// //     { label: "Overview", to: "/host-dashboard/overview" },
// //     { label: "My Packages", to: "/host-dashboard/packages" },
// //     { label: "Bookings", to: "/host-dashboard/bookings" },
// //     { label: "Earnings", to: "/host-dashboard/earnings" },
// //   ];

// //   // Package tabs
// //   const packageTabs = [
// //     { label: "Details", tab: "details" },
// //     { label: "Availability", tab: "availability" },
// //     { label: "Activities", tab: "activities" },
// //     { label: "Merchandise", tab: "merchandise" },
// //     { label: "Gallery", tab: "gallery" },
// //   ];

// //   return (
// //     <div className="sidebar">
// //       <h2>Host Dashboard</h2>
// //       <nav>
// //         {!isPackagePage &&
// //           dashboardLinks.map(link => (
// //             <NavLink key={link.label} to={link.to} className="nav-link">
// //               {link.label}
// //             </NavLink>
// //           ))
// //         }

// //         {isPackagePage && (
// //           <>
// //             {packageTabs.map(tab => (
// //               <NavLink
// //                 key={tab.tab}
// //                 to={`/host-dashboard/packages/${id}/${tab.tab}`}
// //                 className="nav-link"
// //               >
// //                 {tab.label}
// //               </NavLink>
// //             ))}
// //           </>
// //         )}
// //       </nav>
// //     </div>
// //   );
// // }
// import { NavLink, useParams, useLocation } from "react-router-dom";
// import "./styles/sidebar.css";

// export default function Sidebar() {
//   const { id } = useParams(); // package ID if any
//   const location = useLocation();

//   // Determine if we're on a package detail page
//   const isPackagePage = location.pathname.includes("/host-dashboard/packages/") && id;

//   // Dashboard links
//   const dashboardLinks = [
//     { label: "Overview", to: "/host-dashboard/overview" },
//     { label: "My Packages", to: "/host-dashboard/packages" },
//     { label: "Bookings", to: "/host-dashboard/bookings" },
//     { label: "Earnings", to: "/host-dashboard/earnings" },
//     { label: "Refunds", to: "/RefundPage" }, 
//     { label: "Promotions", to: "/Promotions" },// <-- Added Refunds button
//   ];

//   // Package tabs
//   const packageTabs = [
//     { label: "Details", tab: "details" },
//     { label: "Availability", tab: "availability" },
//     { label: "Activities", tab: "activities" },
//     { label: "Merchandise", tab: "merchandise" },
//     { label: "Gallery", tab: "gallery" },
//   ];

//   return (
//     <div className="sidebar">
//       <h2>Host Dashboard</h2>
//       <nav>
//         {!isPackagePage &&
//           dashboardLinks.map(link => (
//             <NavLink key={link.label} to={link.to} className="nav-link">
//               {link.label}
//             </NavLink>
//           ))
//         }

//         {isPackagePage && (
//           <>
//             {packageTabs.map(tab => (
//               <NavLink
//                 key={tab.tab}
//                 to={`/host-dashboard/packages/${id}/${tab.tab}`}
//                 className="nav-link"
//               >
//                 {tab.label}
//               </NavLink>
//             ))}
//           </>
//         )}
//       </nav>
//     </div>
//   );
// }
import { NavLink, useParams, useLocation } from "react-router-dom";
import { FaRegStar, FaBoxOpen, FaCalendarAlt, FaDollarSign, FaGift } from "react-icons/fa";
import "./styles/Sidebar.css"; // note: unique CSS file

export default function HostSidebar() {
  const { id } = useParams();
  const location = useLocation();

  const isPackagePage = location.pathname.includes("/host-dashboard/packages/") && id;

  // Dashboard links with icons
  const dashboardLinks = [
    { label: "Overview", to: "/host-dashboard/overview", icon: <FaRegStar /> },
    { label: "My Packages", to: "/host-dashboard/packages", icon: <FaBoxOpen /> },
    { label: "Bookings", to: "/host-dashboard/bookings", icon: <FaCalendarAlt /> },
    { label: "Earnings", to: "/host-dashboard/earnings", icon: <FaDollarSign /> },
    { label: "Refunds", to: "/RefundPage", icon: <FaGift /> },
    { label: "Promotions", to: "/Promotions", icon: <FaGift /> },
  ];

  // Package tabs
  const packageTabs = [
    { label: "Details", tab: "details" },
    { label: "Availability", tab: "availability" },
    { label: "Activities", tab: "activities" },
    { label: "Merchandise", tab: "merchandise" },
    { label: "Reviews", tab: "gallery" }, // user sees Reviews
  ];

  return (
    <div className="hsb-container">
      <h2 className="hsb-title">Host Dashboard</h2>
      <nav className="hsb-nav">
        {!isPackagePage &&
          dashboardLinks.map(link => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "hsb-nav-link hsb-active" : "hsb-nav-link"
              }
            >
              <span className="hsb-icon">{link.icon}</span>
              <span className="hsb-label">{link.label}</span>
            </NavLink>
          ))
        }

        {isPackagePage &&
          packageTabs.map(tab => (
            <NavLink
              key={tab.tab}
              to={`/host-dashboard/packages/${id}/${tab.tab}`}
              className={({ isActive }) =>
                isActive ? "hsb-nav-link hsb-active" : "hsb-nav-link"
              }
            >
              <span className="hsb-label">{tab.label}</span>
            </NavLink>
          ))
        }
      </nav>
    </div>
  );
}
