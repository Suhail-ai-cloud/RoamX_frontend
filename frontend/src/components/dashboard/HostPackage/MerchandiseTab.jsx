
// import React, { useState, useEffect } from "react";
// import api from "../../../utils/api";
// import { motion, AnimatePresence } from "framer-motion";
// import "./styles/MerchandiseTab.css"; // we'll define unique styles here

// export default function MerchandiseTab({ travelPackageId }) {
//   const [merchandise, setMerchandise] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editingMerch, setEditingMerch] = useState(null);
//   const [existingImages, setExistingImages] = useState([]);
//   const [error, setError] = useState("");
//   const [form, setForm] = useState({
//     id: null,
//     name: "",
//     description: "",
//     price: "",
//     images: [],
//   });

//   const fetchMerchandise = async () => {
//     if (!travelPackageId) return;
//     setLoading(true);
//     try {
//       const res = await api.get(`/merchandise/?travel_package=${travelPackageId}`);
//       const data = Array.isArray(res.data) ? res.data : res.data.results || [];
//       setMerchandise(data);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load merchandise.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (travelPackageId) fetchMerchandise();
//   }, [travelPackageId]);

//   const handleInputChange = (e) => {
//     const { name, value, type, files } = e.target;
//     if (type === "file") {
//       const selectedFiles = Array.from(files).slice(0, 5);
//       setForm((prev) => ({ ...prev, [name]: selectedFiles }));
//     } else {
//       setForm((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!travelPackageId) return alert("Package ID not found.");

//     const formData = new FormData();
//     formData.append("travel_package", travelPackageId);
//     formData.append("name", form.name || "");
//     formData.append("description", form.description || "");
//     formData.append("price", form.price || "");
//     form.images?.forEach((file) => formData.append("images", file));

//     try {
//       if (editingMerch) {
//         await api.put(`/merchandise/${editingMerch.id}/`, formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       } else {
//         await api.post("/merchandise/", formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }
//       fetchMerchandise();
//       setForm({ name: "", description: "", price: "", images: [] });
//       setExistingImages([]);
//       setEditingMerch(null);
//       setError("");
//     } catch (err) {
//       console.error(err.response?.data || err);
//       alert("Failed to save merchandise.");
//     }
//   };

//   const handleEdit = (item) => {
//     setForm({ id: item.id, name: item.name, description: item.description || "", price: item.price || "", images: [] });
//     setExistingImages(item.images || []);
//     setEditingMerch(item);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this merchandise?")) return;
//     try {
//       await api.delete(`/merchandise/${id}/`);
//       fetchMerchandise();
//     } catch (err) {
//       console.error(err);
//       setError("Failed to delete merchandise.");
//     }
//   };

//   return (
//     <div className="mtx-container">
//       {error && <p className="mtx-error">{error}</p>}

//       <motion.form
//         onSubmit={handleSubmit}
//         encType="multipart/form-data"
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.4 }}
//         className="mtx-form"
//       >
//         {existingImages.length > 0 && (
//           <div className="mtx-image-preview-grid">
//             {existingImages.map((img) => (
//               <motion.div
//                 key={img.id}
//                 className="mtx-image-preview"
//                 whileHover={{ scale: 1.05 }}
//               >
//                 <img src={img.image} alt={img.caption || form.name} />
//               </motion.div>
//             ))}
//           </div>
//         )}

//         <input type="text" name="name" placeholder="Merchandise Name" value={form.name} onChange={handleInputChange} required />
//         <textarea name="description" placeholder="Description" value={form.description} onChange={handleInputChange} />
//         <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleInputChange} required />
//         <input type="file" name="images" multiple onChange={handleInputChange} />
//         <small>Maximum 5 images</small>
//         <button type="submit" className="mtx-submit-btn">{form.id ? "Update" : "Add"} Merchandise</button>
//       </motion.form>

//       <hr className="mtx-divider" />

//       <div className="mtx-merch-list">
//         {loading ? (
//           <div className="mtx-skeleton-grid">
//             {[1, 2, 3].map((i) => (
//               <div key={i} className="mtx-skeleton-card" />
//             ))}
//           </div>
//         ) : merchandise.length === 0 ? (
//           <p className="mtx-no-data">No merchandise added yet.</p>
//         ) : (
//           <AnimatePresence>
//             {merchandise.map((m) => (
//               <motion.div
//                 key={m.id}
//                 className="mtx-merch-card"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -10 }}
//                 layout
//               >
//                 <h4>{m.name}</h4>
//                 <p>{m.description}</p>
//                 <p>Price: ${m.price}</p>
//                 {m.images?.length > 0 && (
//                   <div className="mtx-image-grid">
//                     {m.images.map((img) => (
//                       <motion.div key={img.id} className="mtx-image-card" whileHover={{ scale: 1.05 }}>
//                         <img src={img.image} alt={img.caption || m.name} />
//                         {img.caption && <small>{img.caption}</small>}
//                       </motion.div>
//                     ))}
//                   </div>
//                 )}
//                 <div className="mtx-card-actions">
//                   <button onClick={() => handleEdit(m)}>Edit</button>
//                   <button onClick={() => handleDelete(m.id)}>Delete</button>
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         )}
//       </div>
//     </div>
//   );
// }
// src/components/MerchandiseTab.jsx
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiEdit2, FiTrash2, FiDollarSign, FiImage, FiX } from "react-icons/fi";
import api from "../../../utils/api";
import "./styles/MerchandiseTab.css";

export default function MerchandiseTab({ travelPackageId }) {
  const [merchandise, setMerchandise] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingMerch, setEditingMerch] = useState(null);
  const [existingImages, setExistingImages] = useState([]);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({ id: null, name: "", description: "", price: "", images: [] });

  const fetchMerchandise = async () => {
    if (!travelPackageId) return;
    setLoading(true);
    try {
      const res = await api.get(`/merchandise/?travel_package=${travelPackageId}`);
      const data = Array.isArray(res.data) ? res.data : res.data.results || [];
      setMerchandise(data);
    } catch (err) { console.error(err); setError("Failed to load merchandise."); }
    finally { setLoading(false); }
  };

  useEffect(() => { if (travelPackageId) fetchMerchandise(); }, [travelPackageId]);

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm(prev => ({ ...prev, [name]: Array.from(files).slice(0, 5) }));
    } else { setForm(prev => ({ ...prev, [name]: value })); }
  };

  const handleRemoveImage = (index) => {
    setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!travelPackageId) return alert("Package ID not found.");

    const formData = new FormData();
    formData.append("travel_package", travelPackageId);
    formData.append("name", form.name || "");
    formData.append("description", form.description || "");
    formData.append("price", form.price || "");
    form.images?.forEach(file => formData.append("images", file));

    try {
      if (editingMerch) {
        await api.put(`/merchandise/${editingMerch.id}/`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      } else {
        await api.post("/merchandise/", formData, { headers: { "Content-Type": "multipart/form-data" } });
      }
      fetchMerchandise();
      setForm({ id: null, name: "", description: "", price: "", images: [] });
      setExistingImages([]);
      setEditingMerch(null);
      setShowForm(false);
      setError("");
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Failed to save merchandise.");
    }
  };

  const handleEdit = (item) => {
    setForm({ id: item.id, name: item.name, description: item.description || "", price: item.price || "", images: [] });
    setExistingImages(item.images || []);
    setEditingMerch(item);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this merchandise?")) return;
    try { await api.delete(`/merchandise/${id}/`); fetchMerchandise(); } 
    catch (err) { console.error(err); setError("Failed to delete merchandise."); }
  };

  return (
    <div className="mtx-container">
      {error && <p className="mtx-error">{error}</p>}

      {/* Add Merchandise Button */}
      <button className="mtx-add-btn" onClick={() => setShowForm(true)}>+ Add Merchandise</button>

      {/* Modal Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div 
            className="mtx-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.form
              onSubmit={handleSubmit}
              encType="multipart/form-data"
              className="mtx-form-modal"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button type="button" className="mtx-modal-close" onClick={() => setShowForm(false)}>
                <FiX />
              </button>

              {existingImages.length > 0 && (
                <div className="mtx-image-preview-grid">
                  {existingImages.map((img, i) => (
                    <motion.div key={i} className="mtx-image-preview" whileHover={{ scale: 1.05 }}>
                      <img src={img.image} alt={img.caption || form.name} />
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="mtx-form-row">
                <input type="text" name="name" value={form.name} onChange={handleInputChange} required />
                <label>Merchandise Name</label>
              </div>
              <div className="mtx-form-row">
                <textarea name="description" value={form.description} onChange={handleInputChange} />
                <label>Description</label>
              </div>
              <div className="mtx-form-row">
                <input type="number" name="price" value={form.price} onChange={handleInputChange} required />
                <label><FiDollarSign /> Price</label>
              </div>

              {/* Custom file input */}
              <div className="mtx-form-row">
                <div className="mtx-custom-upload" onClick={() => fileInputRef.current.click()}>
                  <FiImage /> Choose Images
                </div>
                <input type="file" ref={fileInputRef} name="images" multiple onChange={handleInputChange} style={{ display: "none" }} />
              </div>

              {/* Preview Selected Images */}
              {form.images.length > 0 && (
                <div className="mtx-image-preview-grid">
                  {form.images.map((img, i) => (
                    <motion.div key={i} className="mtx-image-preview" whileHover={{ scale: 1.05 }}>
                      <img src={URL.createObjectURL(img)} alt="preview" />
                      <button type="button" className="mtx-remove-img" onClick={() => handleRemoveImage(i)}>×</button>
                    </motion.div>
                  ))}
                </div>
              )}

              <button type="submit" className="mtx-submit-btn">{editingMerch ? "Update" : "Add"} Merchandise</button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Merchandise List */}
      <div className="mtx-merch-list">
        {loading ? (
          <div className="mtx-skeleton-grid">{[1,2,3].map(i => <div key={i} className="mtx-skeleton-card" />)}</div>
        ) : merchandise.length === 0 ? (
          <p className="mtx-no-data">No merchandise added yet.</p>
        ) : (
          <AnimatePresence>
            {merchandise.map(m => (
              <motion.div
                key={m.id}
                className="mtx-merch-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                layout
              >
                <h4>{m.name}</h4>
                <p>{m.description}</p>
                <p><FiDollarSign /> ${m.price}</p>
                {m.images?.length > 0 && (
                  <div className="mtx-image-grid">
                    {m.images.map((img, i) => (
                      <motion.div key={i} className="mtx-image-card" whileHover={{ scale: 1.05 }}>
                        <img src={img.image} alt={img.caption || m.name} />
                        {img.caption && <small>{img.caption}</small>}
                      </motion.div>
                    ))}
                  </div>
                )}
                <div className="mtx-card-actions">
                  <button onClick={() => handleEdit(m)}><FiEdit2 /> Edit</button>
                  <button onClick={() => handleDelete(m.id)}><FiTrash2 /> Delete</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
