// import { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../utils/api";
// import { AuthContext } from "../../context/AuthContext"; // your auth context
// import "./styles/HostPackages.css";

// export default function HostPackages() {
//   const [packages, setPackages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const { user } = useContext(AuthContext); // get logged-in user

//   useEffect(() => {
//     if (!user) return; // wait until user is loaded

//     api.get("/travel-packages/")
//       .then(res => {
//         // Filter only packages that belong to the logged-in host
//         const hostPackages = res.data.filter(pkg => pkg.host?.user?.id === user.id);
//         setPackages(hostPackages);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, [user]);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div className="dashboard-page">
//       <h1>My Packages</h1>
//       <div className="packages-grid">
//         {packages.length ? (
//           packages.map(pkg => (
//             <div key={pkg.id} className="package-card">
//               <div className="package-image">
//                 <img
//                   src={pkg.images.length ? pkg.images[0].image : "/default_package.jpg"}
//                   alt={pkg.title}
//                 />
//               </div>
//               <div className="package-info">
//                 <h3>{pkg.title}</h3>
//                 <p className="location">{pkg.location}</p>
//                 <p className="description">
//                   {pkg.description.length > 80 ? pkg.description.slice(0, 80) + "..." : pkg.description}
//                 </p>
//                 <p className="price">₹{pkg.price_per_person} / person</p>
//                <button onClick={() => navigate(`${pkg.id}`)}>View Details</button>

//               </div>
//             </div>
//           ))
//         ) : (
//           <p>You have not uploaded any packages yet.</p>
//         )}
//       </div>
//     </div>
//   );
// }
// import { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../utils/api";
// import { AuthContext } from "../../context/AuthContext";
// import "./styles/HostPackages.css";
// import { FaPlusCircle } from "react-icons/fa";

// export default function HostPackages() {
//   const [packages, setPackages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [creating, setCreating] = useState(false);
//   const navigate = useNavigate();
//   const { user } = useContext(AuthContext);

//   // ✅ Fetch packages once user is available
//   useEffect(() => {
//     if (!user) {
//       console.warn("⚠️ User not loaded yet — waiting for AuthContext...");
//       return;
//     }
//     console.log("✅ User loaded:", user.email);
//     fetchPackages();
//   }, [user]);

//   // 🔍 Fetch host packages
//   const fetchPackages = async () => {
//     console.log("📡 Fetching packages for host...");
//     setLoading(true);
//     try {
//       const res = await api.get("/travel-packages/");
//       console.log("✅ API response:", res.data);
//       const hostPackages = res.data.filter(
//         (pkg) => pkg.host?.user?.id === user.id
//       );
//       console.log("🎯 Filtered host packages:", hostPackages);
//       setPackages(hostPackages);
//     } catch (err) {
//       console.error("❌ Failed to fetch packages:", err.response || err);
//       alert("Error fetching your packages. Check console for details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔧 Create new package (with debugging)
//   const handleCreatePackage = async () => {
//     console.log("🆕 Creating new package...");
//     setCreating(true);

//     try {
//       if (!user || user.role !== "host") {
//         console.warn("⚠️ Only hosts can create packages. Current user:", user);
//         alert("Only hosts can create travel packages.");
//         return;
//       }

//       const today = new Date().toISOString().split("T")[0];

//       const defaultPackage = {
//         title: "New Package",
//         description: "Add your description here",
//         location: "Not set",
//         price_per_person: "0.00",
//         price_per_family: "0.00",
//         family_rooms: 0,
//         couple_rooms: 0,
//         shared_beds: 0,
//         is_premium: false,
//         available_from: today,
//         available_to: today,
//       };

//       console.log("📤 Sending package data:", defaultPackage);

//       const res = await api.post("/travel-packages/", defaultPackage);
//       console.log("✅ Package created successfully:", res.data);

//       const newPackageId = res.data.id;
//       console.log("➡️ Redirecting to:", `/host-dashboard/packages/${newPackageId}/details`);
//       navigate(`/host-dashboard/packages/${newPackageId}/details`);

//     } catch (err) {
//       console.error("❌ Failed to create package:", err.response || err);
//       const message =
//         err.response?.data?.detail ||
//         JSON.stringify(err.response?.data) ||
//         "Unknown error occurred while creating package.";
//       alert("Package creation failed: " + message);
//     } finally {
//       setCreating(false);
//     }
//   };

//   if (loading) return <p>Loading your packages...</p>;

//   return (
//     <div className="dashboard-page">
//       <div className="host-packages-header">
//         <h1>My Packages</h1>

//         <button
//           className="create-package-btn"
//           onClick={handleCreatePackage}
//           disabled={creating}
//         >
//           <FaPlusCircle style={{ marginRight: "5px" }} />
//           {creating ? "Creating..." : "Create New Package"}
//         </button>
//       </div>

//       <div className="packages-grid">
//         {packages.length ? (
//           packages.map((pkg) => (
//             <div key={pkg.id} className="package-card">
//               <div className="package-image">
//                 <img
//                   src={
//                     pkg.images?.length
//                       ? pkg.images[0].image
//                       : "/default_package.jpg"
//                   }
//                   alt={pkg.title}
//                 />
//               </div>
//               <div className="package-info">
//                 <h3>{pkg.title}</h3>
//                 <p className="location">{pkg.location}</p>
//                 <p className="description">
//                   {pkg.description.length > 80
//                     ? pkg.description.slice(0, 80) + "..."
//                     : pkg.description}
//                 </p>
//                 <p className="price">₹{pkg.price_per_person} / person</p>
//                 <button onClick={() => navigate(`${pkg.id}`)}>
//                   View Details
//                 </button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p>You have not uploaded any packages yet.</p>
//         )}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import { AuthContext } from "../../context/AuthContext";
import "./styles/HostPackages.css";
import { FaPlusCircle, FaTrash } from "react-icons/fa";

export default function HostPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deleteMode, setDeleteMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  // ✅ Load packages
  useEffect(() => {
    if (!user) return;
    fetchPackages();
  }, [user]);

  const fetchPackages = async () => {
    console.log("📡 Fetching host packages...");
    setLoading(true);
    try {
      const res = await api.get("/travel-packages/");
      const hostPackages = res.data.filter(pkg => pkg.host?.user?.id === user.id);
      setPackages(hostPackages);
      console.log("✅ Packages loaded:", hostPackages);
    } catch (err) {
      console.error("❌ Error loading packages:", err.response || err);
      alert("Error loading packages. See console for details.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Create package
  const handleCreatePackage = async () => {
    console.log("🆕 Creating package...");
    setCreating(true);
    try {
      const today = new Date().toISOString().split("T")[0];
      const newPkg = {
        title: "New Package",
        description: "Add your description here",
        location: "Not set",
        price_per_person: "0.00",
        price_per_family: "0.00",
        family_rooms: 0,
        couple_rooms: 0,
        shared_beds: 0,
        is_premium: false,
        available_from: today,
        available_to: today,
      };
      const res = await api.post("/travel-packages/", newPkg);
      console.log("✅ Created:", res.data);
      navigate(`/host-dashboard/packages/${res.data.id}/details`);
    } catch (err) {
      console.error("❌ Failed to create package:", err.response || err);
      alert("Failed to create package. Check console for details.");
    } finally {
      setCreating(false);
    }
  };

  // ✅ Handle select for delete
  const toggleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // ✅ Delete selected packages
  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert("No packages selected for deletion.");
      return;
    }

    if (!window.confirm(`Delete ${selectedIds.length} selected package(s)?`)) {
      return;
    }

    console.log("🗑 Deleting packages:", selectedIds);
    setDeleting(true);
    try {
      for (const id of selectedIds) {
        await api.delete(`/travel-packages/${id}/`);
        console.log(`✅ Deleted package ID: ${id}`);
      }
      alert("Selected packages deleted successfully.");
      fetchPackages();
      setSelectedIds([]);
      setDeleteMode(false);
    } catch (err) {
      console.error("❌ Failed deleting:", err.response || err);
      alert("Failed to delete one or more packages. Check console.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <p>Loading your packages...</p>;

  return (
    <div className="dashboard-page">
      <div className="host-packages-header">
        <h1>My Packages</h1>

        <div className="header-actions">
          <button
            className="create-package-btn"
            onClick={handleCreatePackage}
            disabled={creating}
          >
            <FaPlusCircle style={{ marginRight: "5px" }} />
            {creating ? "Creating..." : "Create New Package"}
          </button>

          <button
            className="delete-toggle-btn"
            onClick={() => setDeleteMode(!deleteMode)}
            disabled={deleting}
          >
            <FaTrash style={{ marginRight: "5px" }} />
            {deleteMode ? "Cancel Delete" : "Delete Packages"}
          </button>

          {deleteMode && (
            <button
              className="confirm-delete-btn"
              onClick={handleDeleteSelected}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : `Delete Selected (${selectedIds.length})`}
            </button>
          )}
        </div>
      </div>

      <div className="packages-grid">
        {packages.length ? (
          packages.map(pkg => (
            <div key={pkg.id} className={`package-card ${deleteMode ? "delete-mode" : ""}`}>
              {deleteMode && (
                <input
                  type="checkbox"
                  className="delete-checkbox"
                  checked={selectedIds.includes(pkg.id)}
                  onChange={() => toggleSelect(pkg.id)}
                />
              )}
              <div className="package-image">
                <img
                  src={pkg.images?.length ? pkg.images[0].image : "/default_package.jpg"}
                  alt={pkg.title}
                />
              </div>
              <div className="package-info">
                <h3>{pkg.title}</h3>
                <p className="location">{pkg.location}</p>
                <p className="description">
                  {pkg.description.length > 80
                    ? pkg.description.slice(0, 80) + "..."
                    : pkg.description}
                </p>
                <p className="price">₹{pkg.price_per_person} / person</p>

                {!deleteMode && (
                  <button onClick={() => navigate(`${pkg.id}`)}>View Details</button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>You have not uploaded any packages yet.</p>
        )}
      </div>
    </div>
  );
}
