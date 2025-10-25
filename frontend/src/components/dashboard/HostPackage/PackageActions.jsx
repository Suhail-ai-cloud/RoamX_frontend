import { useNavigate } from "react-router-dom";
import api from "../../../utils/api";

export default function PackageActions({ pkg }) {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this package?")) {
      api.delete(`/travel-packages/${pkg.id}/`)
        .then(() => navigate("/host-dashboard/packages"))
        .catch(err => console.error(err));
    }
  };

  return (
    <div className="package-section">
      <button onClick={handleDelete} style={{ color: "red" }}>Delete Package</button>
    </div>
  );
}
