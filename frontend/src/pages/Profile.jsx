
// export default EnhancedProfilePage;

import React, { useEffect, useState } from "react";
import { FiUser, FiPhone, FiMail, FiStar, FiMapPin, FiShield, FiAward, FiEdit, FiSave } from "react-icons/fi";
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi"
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

const EditableProfilePage = () => {
  const [user, setUser] = useState(null);
  const [guestProfile, setGuestProfile] = useState(null);
  const [hostProfile, setHostProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("users/me/");
        setUser(res.data);

        if (res.data.role === "guest") {
          const guestRes = await api.get(`guest-profiles/?user__id=${res.data.id}`);
          setGuestProfile(guestRes.data[0] || null);
        } else if (res.data.role === "host") {
          const hostRes = await api.get(`host-profiles/?user__id=${res.data.id}`);
          setHostProfile(hostRes.data[0] || null);
          setProfileImage(hostRes.data[0]?.profile_image || null);
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };
    fetchProfile();
  }, []);

const handleSave = async () => {
  try {
    // Update main user fields
    const userData = {
      phone_number: user.phone_number,
      gender: user.gender,
      emergency_contact: user.emergency_contact,
    };
    await api.patch(`users/${user.id}/`, userData);

    // Update guest or host profiles
    if (user.role === "guest" && guestProfile) {
      await api.patch(`guest-profiles/${guestProfile.id}/`, guestProfile);
    } else if (user.role === "host" && hostProfile) {
      const formData = new FormData();
      for (const key in hostProfile) {
        formData.append(key, hostProfile[key]);
      }
      if (profileImage instanceof File) formData.append("profile_image", profileImage);

      await api.patch(`host-profiles/${hostProfile.id}/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }

    alert("Profile updated!");
    setEditMode(false);
  } catch (err) {
    console.error("Failed to update profile:", err);
  }
};

  if (!user) return <p>Loading...</p>;

  const cardVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "1rem" }}>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ textAlign: "center", marginBottom: "1rem", color: "#4f46e5" }}
      >
        Profile
      </motion.h2>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        transition={{ duration: 0.5 }}
        style={{
          background: "#fff",
          borderRadius: "15px",
          padding: "1.5rem",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        {/* Avatar */}
        <div style={{ textAlign: "center", marginBottom: "1rem", position: "relative" }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "#4f46e5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "3rem",
              color: "#fff",
              margin: "auto",
              overflow: "hidden",
            }}
          >
            {profileImage ? (
              <img
                src={profileImage instanceof File ? URL.createObjectURL(profileImage) : profileImage}
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              user.email[0].toUpperCase()
            )}
          </motion.div>
          {editMode && user.role === "host" && (
            <label
              style={{
                position: "absolute",
                bottom: 0,
                right: "35%",
                background: "#fff",
                padding: "0.2rem 0.4rem",
                borderRadius: "50%",
                cursor: "pointer",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
              }}
            >
              <FiEdit color="#4f46e5" />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProfileImage(e.target.files[0])}
                style={{ display: "none" }}
              />
            </label>
          )}
        </div>

        {/* Basic Info */}
        <h3 style={{ textAlign: "center", marginBottom: "1rem" }}>Basic Info</h3>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FiMail color="#4f46e5" /> <strong>Email:</strong> {user.email}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FiUser color="#4f46e5" /> <strong>Role:</strong> {user.role}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FiPhone color="#4f46e5" /> <strong>Phone:</strong>{" "}
            {editMode ? (
              <input
                type="text"
                value={user.phone_number || ""}
                onChange={(e) => setUser({ ...user, phone_number: e.target.value })}
              />
            ) : (
              user.phone_number || "Not provided"
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FiShield color="#4f46e5" /> <strong>Gender:</strong>{" "}
            {editMode ? (
              <select
                value={user.gender || ""}
                onChange={(e) => setUser({ ...user, gender: e.target.value })}
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            ) : (
              user.gender || "Not specified"
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FiPhone color="#4f46e5" /> <strong>Emergency Contact:</strong>{" "}
            {editMode ? (
              <input
                type="text"
                value={user.emergency_contact || ""}
                onChange={(e) => setUser({ ...user, emergency_contact: e.target.value })}
              />
            ) : (
              user.emergency_contact || "N/A"
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FiAward color="#4f46e5" /> <strong>Date Joined:</strong>{" "}
            {new Date(user.date_joined).toLocaleDateString()}
          </div>
        </motion.div>

        {/* Guest Info */}
        {user.role === "guest" && guestProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ marginTop: "2rem", padding: "1rem", background: "#f3f4f6", borderRadius: "12px" }}
          >
            <h3>Guest Profile</h3>
            <p><strong>Preferences:</strong></p>
            <pre>{JSON.stringify(guestProfile.preferences, null, 2)}</pre>
            <p>Phone Verified: {guestProfile.verified_phone ? "✅" : "❌"}</p>
            <p>Email Verified: {guestProfile.verified_email ? "✅" : "❌"}</p>
          </motion.div>
        )}

        {/* Host Info */}
        {user.role === "host" && hostProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ marginTop: "2rem", padding: "1rem", background: "#f3f4f6", borderRadius: "12px" }}
          >
            <h3>Host Profile</h3>
            <p>
              <FiMapPin /> <strong>Address:</strong>{" "}
              {editMode ? (
                <input
                  type="text"
                  value={hostProfile.address || ""}
                  onChange={(e) => setHostProfile({ ...hostProfile, address: e.target.value })}
                />
              ) : (
                hostProfile.address || "Not provided"
              )}
            </p>
            <p>
              <FiUser /> <strong>Bio:</strong>{" "}
              {editMode ? (
                <textarea
                  value={hostProfile.bio || ""}
                  onChange={(e) => setHostProfile({ ...hostProfile, bio: e.target.value })}
                />
              ) : (
                hostProfile.bio || "Not provided"
              )}
            </p>
            <p><FiShield /> <strong>Verified:</strong> {hostProfile.verified ? "✅" : "❌"}</p>
            <p><FiStar /> <strong>Rating:</strong> {hostProfile.rating || 0} ({hostProfile.total_reviews || 0} reviews)</p>
            <p><FiAward /> <strong>Premium:</strong> {hostProfile.is_premium ? "Yes" : "No"}</p>
          </motion.div>
        )}

        {/* Edit/Save Button */}
        <div style={{ textAlign: "center", marginTop: "1rem" }}>
          {editMode ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              style={{
                background: "#4f46e5",
                color: "#fff",
                padding: "0.5rem 1.5rem",
                borderRadius: "25px",
                border: "none",
                cursor: "pointer",
                fontSize: "1rem",
              }}
            >
              <FiSave style={{ marginRight: "0.5rem" }} /> Save Profile
            </motion.button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setEditMode(true)}
              style={{
                background: "#4f46e5",
                color: "#fff",
                padding: "0.5rem 1.5rem",
                borderRadius: "25px",
                border: "none",
                cursor: "pointer",
                fontSize: "1rem",
              }}
            >
              <FiEdit style={{ marginRight: "0.5rem" }} /> Edit Profile
            </motion.button>
          )}
        </div>
        <div style={{ textAlign: "center", marginTop: "1rem" }}>
  <motion.button
    whileTap={{ scale: 0.95 }}
    onClick={() => navigate("/wishlist")}
    style={{
      background: "#ef4444",
      color: "#fff",
      padding: "0.5rem 1.5rem",
      borderRadius: "25px",
      border: "none",
      cursor: "pointer",
      fontSize: "1rem",
      marginTop: "0.5rem"
    }}
  >
    <FiHeart style={{ marginRight: "0.5rem" }} /> My Wishlist
  </motion.button>
</div>
      </motion.div>
    </div>
  );
};

export default EditableProfilePage;
