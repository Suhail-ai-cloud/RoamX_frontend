// import { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import api from "../../utils/api";

// // Import your subcomponents
// import PackageBasicInfo from "./HostPackage/PackageBasicInfo";
// import PackagePricing from "./HostPackage/PackagePricing";
// import PackageActions from "./HostPackage/PackageActions";

// export default function HostPackageDetail() {
//   const { id } = useParams(); // ✅ Get the package ID from URL
//   const [pkg, setPkg] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!id) return;

//     // Fetch the real package from backend
//     api.get(`/travel-packages/${id}/`)
//       .then(res => {
//         setPkg(res.data); // Save data to state
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Error fetching package:", err);
//         setLoading(false);
//       });
//   }, [id]);

//   if (loading) return <p>Loading package...</p>;
//   if (!pkg) return <p>Package not found.</p>;

//   return (
//     <div className="host-package-detail">
//       {/* Package Basic Info */}
//       <PackageBasicInfo pkg={pkg} setPkg={setPkg} />

//       {/* Package Pricing */}
//       <PackagePricing pkg={pkg} setPkg={setPkg} />

//       {/* Package Actions */}
//       <PackageActions pkg={pkg} setPkg={setPkg} />
//     </div>
//   );
// }
