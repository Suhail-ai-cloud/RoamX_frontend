
// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import api from "../../../utils/api";
// import "./styles/ActivitiesTab.css";

// export default function ActivitiesTab({ travelPackageId }) {
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [form, setForm] = useState({
//     id: null,
//     name: "",
//     description: "",
//     duration: "",
//     difficulty: "",
//     highlights: "",
//     min_participants: 1,
//     max_participants: 20,
//     additional_cost: 0,
//     schedule_time: "",
//     group_required: false,
//     image: null,
//   });

//   // Fetch activities
//   const fetchActivities = async () => {
//     if (!travelPackageId) return;

//     setLoading(true);
//     try {
//       const res = await api.get(`/activities/?travel_package=${travelPackageId}`);
//       const data = Array.isArray(res.data) ? res.data : res.data.results || [];
//       setActivities(data);
//     } catch (err) {
//       console.error("Failed to fetch activities:", err);
//       setError("Failed to load activities.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (travelPackageId) fetchActivities();
//   }, [travelPackageId]);

//   // Form input
//   const handleInputChange = (e) => {
//     const { name, value, type, checked, files } = e.target;
//     setForm(prev => ({
//       ...prev,
//       [name]: type === "file" ? files[0] : type === "checkbox" ? checked : value
//     }));
//   };

//   // Submit activity
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!travelPackageId) return alert("Package not selected.");
//     if (!form.name) return alert("Activity name is required.");

//     const formData = new FormData();
//     Object.keys(form).forEach(key => {
//       if (form[key] !== null && form[key] !== undefined) formData.append(key, form[key]);
//     });
//     formData.append("travel_package", travelPackageId);

//     try {
//       if (form.id) {
//         await api.patch(`/activities/${form.id}/`, formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       } else {
//         await api.post("/activities/", formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }
//       setForm({
//         id: null, name: "", description: "", duration: "", difficulty: "", highlights: "",
//         min_participants: 1, max_participants: 20, additional_cost: 0, schedule_time: "",
//         group_required: false, image: null,
//       });
//       fetchActivities();
//       setError("");
//     } catch (err) {
//       console.error("Submit activity error:", err.response || err);
//       setError(err.response?.data?.error || "Failed to save activity.");
//     }
//   };

//   // Edit
//   const handleEdit = (activity) => {
//     setForm({
//       id: activity.id,
//       name: activity.name,
//       description: activity.description || "",
//       duration: activity.duration || "",
//       difficulty: activity.difficulty || "",
//       highlights: activity.highlights || "",
//       min_participants: activity.min_participants,
//       max_participants: activity.max_participants,
//       additional_cost: activity.additional_cost,
//       schedule_time: activity.schedule_time || "",
//       group_required: activity.group_required,
//       image: null,
//     });
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // Delete
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this activity?")) return;
//     try {
//       await api.delete(`/activities/${id}/`);
//       fetchActivities();
//     } catch (err) {
//       console.error("Delete activity error:", err.response || err);
//       setError("Failed to delete activity.");
//     }
//   };

//   return (
//     <div className="atx-container">
//       {error && <p className="atx-error">{error}</p>}

//       <form className="atx-form" onSubmit={handleSubmit} encType="multipart/form-data">
//         <input type="text" name="name" placeholder="Activity Name" value={form.name} onChange={handleInputChange} required />
//         <textarea name="description" placeholder="Description" value={form.description} onChange={handleInputChange} />
//         <input type="text" name="duration" placeholder="Duration" value={form.duration} onChange={handleInputChange} />
//         <select name="difficulty" value={form.difficulty} onChange={handleInputChange}>
//           <option value="">Select Difficulty</option>
//           <option value="easy">Easy</option>
//           <option value="moderate">Moderate</option>
//           <option value="hard">Hard</option>
//         </select>
//         <input type="text" name="highlights" placeholder="Highlights" value={form.highlights} onChange={handleInputChange} />
//         <input type="number" name="min_participants" placeholder="Min Participants" value={form.min_participants} onChange={handleInputChange} min={1} />
//         <input type="number" name="max_participants" placeholder="Max Participants" value={form.max_participants} onChange={handleInputChange} min={1} />
//         <input type="number" name="additional_cost" placeholder="Additional Cost" value={form.additional_cost} onChange={handleInputChange} min={0} step="0.01" />
//         <input type="time" name="schedule_time" value={form.schedule_time} onChange={handleInputChange} />
//         <input type="file" name="image" onChange={handleInputChange} />
//         <label>
//           <input type="checkbox" name="group_required" checked={form.group_required} onChange={handleInputChange} /> Group Required
//         </label>
//         <button type="submit" className="atx-submit">{form.id ? "Update Activity" : "Add Activity"}</button>
//       </form>

//       <hr />

//       <div className="atx-list">
//         <AnimatePresence>
//           {loading ? (
//             Array.from({ length: 3 }).map((_, i) => (
//               <motion.div key={i} className="atx-skeleton" initial={{ opacity: 0.3 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
//             ))
//           ) : activities.length === 0 ? (
//             <p className="atx-empty">No activities added yet.</p>
//           ) : (
//             activities.map(a => (
//               <motion.div
//                 key={a.id}
//                 className="atx-card"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: 10 }}
//               >
//                 <h4>{a.name}</h4>
//                 {a.image && <img src={a.image} alt={a.name} className="atx-img" />}
//                 <p>{a.description}</p>
//                 <p>Duration: {a.duration || "N/A"} | Difficulty: {a.difficulty || "N/A"} | Highlights: {a.highlights || "N/A"}</p>
//                 <p>Participants: {a.min_participants}-{a.max_participants} | Cost: ${a.additional_cost}</p>
//                 <p>Schedule: {a.schedule_time || "Not set"} | Group Required: {a.group_required ? "Yes" : "No"}</p>
//                 <div className="atx-actions">
//                   <button onClick={() => handleEdit(a)}>Edit</button>
//                   <button onClick={() => handleDelete(a.id)}>Delete</button>
//                 </div>
//               </motion.div>
//             ))
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// src/components/ActivitiesTab.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiEdit2, FiTrash2, FiClock, FiStar, FiUsers, FiDollarSign, FiImage } from "react-icons/fi";
import api from "../../../utils/api";
import "./styles/ActivitiesTab.css";

export default function ActivitiesTab({ travelPackageId }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    id: null, name: "", description: "", duration: "", difficulty: "",
    highlights: "", min_participants: 1, max_participants: 20, additional_cost: 0,
    schedule_time: "", group_required: false, image: null,
  });

  const fetchActivities = async () => {
    if (!travelPackageId) return;
    setLoading(true);
    try {
      const res = await api.get(`/activities/?travel_package=${travelPackageId}`);
      const data = Array.isArray(res.data) ? res.data : res.data.results || [];
      setActivities(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load activities.");
    } finally { setLoading(false); }
  };

  useEffect(() => { if (travelPackageId) fetchActivities(); }, [travelPackageId]);

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setForm(prev => ({ ...prev, [name]: type === "file" ? files[0] : type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name) return alert("Activity name is required.");
    const formData = new FormData();
    Object.keys(form).forEach(key => { if (form[key] !== null && form[key] !== undefined) formData.append(key, form[key]); });
    formData.append("travel_package", travelPackageId);

    try {
      if (form.id) {
        await api.patch(`/activities/${form.id}/`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      } else {
        await api.post("/activities/", formData, { headers: { "Content-Type": "multipart/form-data" } });
      }
      setForm({ id: null, name: "", description: "", duration: "", difficulty: "", highlights: "", min_participants: 1, max_participants: 20, additional_cost: 0, schedule_time: "", group_required: false, image: null });
      fetchActivities();
      setError("");
    } catch (err) {
      console.error(err.response || err);
      setError(err.response?.data?.error || "Failed to save activity.");
    }
  };

  const handleEdit = (activity) => {
    setForm({ ...activity, image: null });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this activity?")) return;
    try { await api.delete(`/activities/${id}/`); fetchActivities(); } 
    catch (err) { console.error(err); setError("Failed to delete activity."); }
  };

  return (
    <div className="atx-container">
      {error && <p className="atx-error">{error}</p>}

      {/* ----- Form ----- */}
      <motion.form className="atx-form" onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="atx-form-row">
          <input type="text" name="name" value={form.name} onChange={handleInputChange} required />
          <label>Activity Name</label>
        </div>

        <div className="atx-form-row">
          <textarea name="description" value={form.description} onChange={handleInputChange} />
          <label>Description</label>
        </div>

        <div className="atx-form-row-group">
          <div className="atx-form-row">
            <input type="text" name="duration" value={form.duration} onChange={handleInputChange} />
            <label><FiClock /> Duration</label>
          </div>
          <div className="atx-form-row">
            <select name="difficulty" value={form.difficulty} onChange={handleInputChange}>
              <option value="">Select Difficulty</option>
              <option value="easy">Easy</option>
              <option value="moderate">Moderate</option>
              <option value="hard">Hard</option>
            </select>
            <label><FiStar /> Difficulty</label>
          </div>
        </div>

        <div className="atx-form-row">
          <input type="text" name="highlights" value={form.highlights} onChange={handleInputChange} />
          <label>Highlights</label>
        </div>

        <div className="atx-form-row-group">
          <div className="atx-form-row">
            <input type="number" name="min_participants" value={form.min_participants} onChange={handleInputChange} min={1} />
            <label><FiUsers /> Min Participants</label>
          </div>
          <div className="atx-form-row">
            <input type="number" name="max_participants" value={form.max_participants} onChange={handleInputChange} min={1} />
            <label><FiUsers /> Max Participants</label>
          </div>
          <div className="atx-form-row">
            <input type="number" name="additional_cost" value={form.additional_cost} onChange={handleInputChange} min={0} step="0.01" />
            <label><FiDollarSign /> Additional Cost</label>
          </div>
        </div>

        <div className="atx-form-row">
          <input type="time" name="schedule_time" value={form.schedule_time} onChange={handleInputChange} />
          <label>Schedule Time</label>
        </div>

        <div className="atx-form-row">
          <input type="file" name="image" onChange={handleInputChange} />
          <label><FiImage /> Activity Image</label>
        </div>

        <div className="atx-form-row checkbox-row">
          <input type="checkbox" name="group_required" checked={form.group_required} onChange={handleInputChange} />
          <span>Group Required</span>
        </div>

        <button type="submit" className="atx-submit">{form.id ? "Update Activity" : "Add Activity"}</button>
      </motion.form>

      <hr />

      {/* ----- Activities List ----- */}
      <div className="atx-list">
        <AnimatePresence>
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <motion.div key={i} className="atx-skeleton" initial={{ opacity: 0.3 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            ))
          ) : activities.length === 0 ? (
            <p className="atx-empty">No activities added yet.</p>
          ) : (
            activities.map(a => (
              <motion.div
                key={a.id}
                className="atx-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                {a.image && <img src={a.image} alt={a.name} className="atx-img" />}
                <h4>{a.name}</h4>
                <p>{a.description}</p>
                <p><FiClock /> Duration: {a.duration || "N/A"} | <FiStar /> Difficulty: {a.difficulty || "N/A"}</p>
                <p><FiUsers /> Participants: {a.min_participants}-{a.max_participants} | <FiDollarSign /> Cost: ${a.additional_cost}</p>
                <p>Schedule: {a.schedule_time || "Not set"} | Group Required: {a.group_required ? "Yes" : "No"}</p>
                <div className="atx-actions">
                  <button onClick={() => handleEdit(a)}><FiEdit2 /> Edit</button>
                  <button onClick={() => handleDelete(a.id)}><FiTrash2 /> Delete</button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
