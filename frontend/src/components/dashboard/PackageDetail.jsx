
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../../utils/api";

// Subcomponents
import PackageDetailSection from "./HostPackage/PackageBasicInfo";
import Availability from "./HostPackage/AvailabilityTab";
import Activities from "./HostPackage/ActivitiesTab";
import Merchandise from "./HostPackage/MerchandiseTab";
import ReviewsTab from "./HostPackage/ReviewsTab";

export default function HostPackageDetail() {
  const { id, tab } = useParams();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    api.get(`/travel-packages/${id}/`)
      .then(res => {
        setPkg(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching package:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading package...</p>;
  if (!pkg) return <p>Package not found.</p>;

  const renderTab = () => {
    switch (tab) {
      case "availability":
        return <Availability pkg={pkg} setPkg={setPkg} />;
      case "activities":
        return <Activities travelPackageId={pkg.id} />; // ✅ Pass the package ID
      case "merchandise":
        return <Merchandise travelPackageId={pkg.id} />;

      case "gallery":
       return <ReviewsTab travelPackageId={pkg.id} />;
      case "details":
      default:
        return <PackageDetailSection pkg={pkg} setPkg={setPkg} />;
    }
  };

  return (
    <div className="host-package-detail">
      {renderTab()}
    </div>
  );
}
