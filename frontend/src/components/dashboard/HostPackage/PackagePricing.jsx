import { useState } from "react";
import api from "../../../utils/api";

export default function PackagePricing({ pkg, setPkg }) {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    price_per_person: pkg.price_per_person,
    price_per_family: pkg.price_per_family
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    api.put(`/travel-packages/${pkg.id}/`, formData)
      .then(res => {
        setPkg(res.data);
        setEditMode(false);
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="package-section">
      <h2>Pricing</h2>
      {editMode ? (
        <div>
          <input name="price_per_person" value={formData.price_per_person} onChange={handleChange} />
          <input name="price_per_family" value={formData.price_per_family} onChange={handleChange} />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditMode(false)}>Cancel</button>
        </div>
      ) : (
        <div>
          <p>Price per Person: ₹{pkg.price_per_person}</p>
          <p>Price per Family: ₹{pkg.price_per_family}</p>
          <button onClick={() => setEditMode(true)}>Edit</button>
        </div>
      )}
    </div>
  );
}
