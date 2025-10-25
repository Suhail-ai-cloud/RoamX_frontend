import { NavLink } from "react-router-dom";
import "./styles/HostSidebar.css";

export default function HostSidebar() {
  return (
    <aside className="host-sidebar">
      <div className="host-sidebar-logo">
        🌿 Host Dashboard
      </div>

      <nav className="host-sidebar-nav">
        <NavLink to="/host/dashboard" className="sidebar-link">Dashboard Home</NavLink>

        <div className="sidebar-section">
          <span className="section-title">Packages</span>
          <NavLink to="/host/packages" className="sidebar-sublink">View All</NavLink>
          <NavLink to="/host/packages/add" className="sidebar-sublink">Add New</NavLink>
        </div>

        <div className="sidebar-section">
          <span className="section-title">Bookings</span>
          <NavLink to="/host/bookings" className="sidebar-sublink">All Bookings</NavLink>
          <NavLink to="/host/bookings/requests" className="sidebar-sublink">Special Requests</NavLink>
        </div>

        <div className="sidebar-section">
          <span className="section-title">Activities</span>
          <NavLink to="/host/activities" className="sidebar-sublink">Manage Activities</NavLink>
        </div>

        <div className="sidebar-section">
          <span className="section-title">Add-ons</span>
          <NavLink to="/host/merchandise" className="sidebar-sublink">Manage Add-ons</NavLink>
        </div>

        <NavLink to="/host/reviews" className="sidebar-link">Reviews</NavLink>
        <NavLink to="/host/profile" className="sidebar-link">Profile / Settings</NavLink>
      </nav>
    </aside>
  );
}
