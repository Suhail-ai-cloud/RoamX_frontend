
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import api from "../../../utils/api";
// import "./styles/PackageBasicinfo.css";

// export default function PackageDetailSection({ pkg, setPkg }) {
//   const [editMode, setEditMode] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [imageModal, setImageModal] = useState({ open: false, src: "" });

//   const [formData, setFormData] = useState({
//     title: pkg.title,
//     description: pkg.description,
//     location: pkg.location,
//     is_premium: pkg.is_premium,
//     available_from: pkg.available_from,
//     available_to: pkg.available_to,
//     images: pkg.images || [],
//     price_per_person: pkg.price_per_person || 0,
//     price_per_family: pkg.price_per_family || 0,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
//   };

//   const addImage = () => {
//     if (formData.images.length >= 5) return alert("Max 5 images allowed");
//     setFormData(prev => ({ ...prev, images: [...prev.images, { image: "", caption: "" }] }));
//   };

//   const removeImage = (index) => {
//     const newImages = formData.images.filter((_, i) => i !== index);
//     setFormData(prev => ({ ...prev, images: newImages }));
//   };

//   const handleImageChange = (e, index) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => {
//       const newImages = [...formData.images];
//       newImages[index] = { ...newImages[index], image: reader.result };
//       setFormData(prev => ({ ...prev, images: newImages }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleSave = async () => {
//     try {
//       setSaving(true);
//       const res = await api.put(`/travel-packages/${pkg.id}/`, formData);
//       setPkg(res.data);
//       setEditMode(false);
//     } catch (err) {
//       console.error(err.response || err);
//       alert("Failed to save changes.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div className="pdsx-container">
//       <motion.div
//         className="pdsx-header"
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//       >
//         <h2>Package Details</h2>
//         {!editMode && (
//           <button className="pdsx-edit-btn" onClick={() => setEditMode(true)}>
//             Edit
//           </button>
//         )}
//       </motion.div>

//       <AnimatePresence>
//         {editMode ? (
//           <motion.div
//             className="pdsx-form-container"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <label>
//               Title
//               <input name="title" value={formData.title} onChange={handleChange} />
//             </label>

//             <label>
//               Description
//               <textarea name="description" value={formData.description} onChange={handleChange} />
//             </label>

//             <label>
//               Location
//               <input name="location" value={formData.location} onChange={handleChange} />
//             </label>

//             <label>
//               Available From
//               <input type="date" name="available_from" value={formData.available_from} onChange={handleChange} />
//             </label>

//             <label>
//               Available To
//               <input type="date" name="available_to" value={formData.available_to} onChange={handleChange} />
//             </label>

//             <label>
//               Premium Package
//               <input type="checkbox" name="is_premium" checked={formData.is_premium} onChange={handleChange} />
//             </label>

//             {/* Image Section */}
//             <div className="pdsx-images-section">
//               <h4>Images (Max 5)</h4>
//               <div className="pdsx-image-preview-container">
//                 {formData.images.map((img, index) => (
//                   <motion.div
//                     key={index}
//                     className="pdsx-image-wrapper"
//                     whileHover={{ scale: 1.05 }}
//                   >
//                     {img.image ? (
//                       <img
//                         className="pdsx-image-preview"
//                         src={img.image}
//                         alt={img.caption || `Image ${index + 1}`}
//                         onClick={() => setImageModal({ open: true, src: img.image })}
//                       />
//                     ) : (
//                       <div
//                         className="pdsx-image-placeholder"
//                         onClick={() => document.getElementById(`fileInput${index}`).click()}
//                       >
//                         Click to add
//                       </div>
//                     )}
//                     <input
//                       type="file"
//                       id={`fileInput${index}`}
//                       accept="image/*"
//                       style={{ display: "none" }}
//                       onChange={(e) => handleImageChange(e, index)}
//                     />
//                     <button
//                       type="button"
//                       className="pdsx-remove-img-btn"
//                       onClick={() => removeImage(index)}
//                     >
//                       ×
//                     </button>
//                   </motion.div>
//                 ))}
//                 {formData.images.length < 5 && (
//                   <motion.button
//                     type="button"
//                     className="pdsx-add-img-btn"
//                     onClick={addImage}
//                     whileHover={{ scale: 1.05 }}
//                   >
//                     + Add Image
//                   </motion.button>
//                 )}
//               </div>
//             </div>

//             <div className="pdsx-form-actions">
//               <button className="pdsx-save-btn" onClick={handleSave} disabled={saving}>
//                 {saving ? "Saving..." : "Save"}
//               </button>
//               <button className="pdsx-cancel-btn" onClick={() => setEditMode(false)}>Cancel</button>
//             </div>
//           </motion.div>
//         ) : (
//           <motion.div
//             className="pdsx-info-container"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <h3>{pkg.title || <div className="pdsx-skeleton pdsx-skel-title" />}</h3>
//             <p>{pkg.description || <div className="pdsx-skeleton pdsx-skel-text" />}</p>
//             <p><strong>Location:</strong> {pkg.location || <span className="pdsx-skeleton pdsx-skel-text" />}</p>
//             <p><strong>Available From:</strong> {pkg.available_from || <span className="pdsx-skeleton pdsx-skel-text" />}</p>
//             <p><strong>Available To:</strong> {pkg.available_to || <span className="pdsx-skeleton pdsx-skel-text" />}</p>
//             <p><strong>Premium:</strong> {pkg.is_premium ? "Yes" : "No"}</p>

//             <div className="pdsx-images-preview">
//               <h4>Images:</h4>
//               {pkg.images.length > 0 ? (
//                 pkg.images.map((img, i) => (
//                   <motion.img
//                     key={i}
//                     src={img.image}
//                     alt={img.caption || `Image ${i + 1}`}
//                     whileHover={{ scale: 1.05 }}
//                     onClick={() => setImageModal({ open: true, src: img.image })}
//                   />
//                 ))
//               ) : (
//                 <div className="pdsx-skeleton pdsx-skel-img" />
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Image Modal */}
//       <AnimatePresence>
//         {imageModal.open && (
//           <motion.div
//             className="pdsx-modal-backdrop"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setImageModal({ open: false, src: "" })}
//           >
//             <motion.img
//               className="pdsx-modal-img"
//               src={imageModal.src}
//               initial={{ scale: 0.8 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.8 }}
//             />
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../../utils/api";
import "./styles/PackageBasicinfo.css";

export default function PackageDetailSection({ pkg, setPkg }) {
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [imageModal, setImageModal] = useState({ open: false, src: "" });

  const [formData, setFormData] = useState({
    title: pkg.title,
    description: pkg.description,
    location: pkg.location,
    is_premium: pkg.is_premium,
    available_from: pkg.available_from,
    available_to: pkg.available_to,
    price_per_person: pkg.price_per_person || 0,
    price_per_family: pkg.price_per_family || 0,
  });

  // -----------------------
  // IMAGE UPLOAD & DELETE
  // -----------------------
  const uploadImage = async (file) => {
    try {
      const fd = new FormData();
      fd.append("image", file);
      fd.append("caption", "");
      fd.append("travel_package", pkg.id);

      const res = await api.post("/package-images/", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setPkg((prev) => ({ ...prev, images: [...prev.images, res.data] }));
    } catch (err) {
      console.error("Image upload failed:", err);
      alert("Failed to upload image");
    }
  };

  const deleteImage = async (imageId) => {
    try {
      await api.delete(`/package-images/${imageId}/`);
      setPkg((prev) => ({
        ...prev,
        images: prev.images.filter((img) => img.id !== imageId),
      }));
    } catch (err) {
      console.error("Image delete failed:", err);
      alert("Failed to delete image");
    }
  };

  // -----------------------
  // BASIC FIELD HANDLING
  // -----------------------
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await api.put(`/travel-packages/${pkg.id}/`, formData);
      setPkg(res.data);
      setEditMode(false);
    } catch (err) {
      console.error(err.response || err);
      alert("Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pdsx-container">
      <motion.div
        className="pdsx-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2>Package Details</h2>
        {!editMode && (
          <button className="pdsx-edit-btn" onClick={() => setEditMode(true)}>
            Edit
          </button>
        )}
      </motion.div>

      <AnimatePresence>
        {editMode ? (
          <motion.div
            className="pdsx-form-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <label>
              Title
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
              />
            </label>

            <label>
              Description
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </label>

            <label>
              Location
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </label>

            <label>
              Available From
              <input
                type="date"
                name="available_from"
                value={formData.available_from}
                onChange={handleChange}
              />
            </label>

            <label>
              Available To
              <input
                type="date"
                name="available_to"
                value={formData.available_to}
                onChange={handleChange}
              />
            </label>

            <label>
              Premium Package
              <input
                type="checkbox"
                name="is_premium"
                checked={formData.is_premium}
                onChange={handleChange}
              />
            </label>

            {/* Image Section */}
            <div className="pdsx-images-section">
              <h4>Images (Max 5)</h4>
              <div className="pdsx-image-preview-container">
                {pkg.images.map((img) => (
                  <motion.div
                    key={img.id}
                    className="pdsx-image-wrapper"
                    whileHover={{ scale: 1.05 }}
                  >
                    <img
                      className="pdsx-image-preview"
                      src={img.image}
                      alt={img.caption || `Image ${img.id}`}
                      onClick={() =>
                        setImageModal({ open: true, src: img.image })
                      }
                    />
                    <button
                      type="button"
                      className="pdsx-remove-img-btn"
                      onClick={() => deleteImage(img.id)}
                    >
                      ×
                    </button>
                  </motion.div>
                ))}

                {pkg.images.length < 5 && (
                  <motion.label
                    htmlFor="newImageInput"
                    className="pdsx-add-img-btn"
                    whileHover={{ scale: 1.05 }}
                  >
                    + Add Image
                  </motion.label>
                )}
                <input
                  type="file"
                  id="newImageInput"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    if (e.target.files[0]) {
                      uploadImage(e.target.files[0]);
                      e.target.value = ""; // reset input
                    }
                  }}
                />
              </div>
            </div>

            <div className="pdsx-form-actions">
              <button
                className="pdsx-save-btn"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                className="pdsx-cancel-btn"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="pdsx-info-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h3>{pkg.title}</h3>
            <p>{pkg.description}</p>
            <p>
              <strong>Location:</strong> {pkg.location}
            </p>
            <p>
              <strong>Available From:</strong> {pkg.available_from}
            </p>
            <p>
              <strong>Available To:</strong> {pkg.available_to}
            </p>
            <p>
              <strong>Premium:</strong> {pkg.is_premium ? "Yes" : "No"}
            </p>

            <div className="pdsx-images-preview">
              <h4>Images:</h4>
              {pkg.images.length > 0 ? (
                pkg.images.map((img) => (
                  <motion.img
                    key={img.id}
                    src={img.image}
                    alt={img.caption || `Image ${img.id}`}
                    whileHover={{ scale: 1.05 }}
                    onClick={() =>
                      setImageModal({ open: true, src: img.image })
                    }
                  />
                ))
              ) : (
                <div className="pdsx-skeleton pdsx-skel-img" />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Modal */}
      <AnimatePresence>
        {imageModal.open && (
          <motion.div
            className="pdsx-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setImageModal({ open: false, src: "" })}
          >
            <motion.img
              className="pdsx-modal-img"
              src={imageModal.src}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

