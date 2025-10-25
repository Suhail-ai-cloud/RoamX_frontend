import React, { useState, useEffect } from "react";
import api from "../../../utils/api";

export default function PackageImagesTab({ travelPackageId }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newImages, setNewImages] = useState([]); // images to upload

  // Fetch existing package images
  const fetchImages = async () => {
    if (!travelPackageId) return;
    setLoading(true);
    try {
      const res = await api.get(`/package-images/?travel_package=${travelPackageId}`);
      const data = Array.isArray(res.data) ? res.data : res.data.results || [];
      setImages(data);
    } catch (err) {
      console.error("Failed to fetch package images:", err);
      setError("Failed to load package images.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, [travelPackageId]);

  // Handle new image selection
  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files.length > 5) {
      alert("You can upload a maximum of 5 images at a time.");
      return;
    }
    setNewImages(files);
  };

  // Upload new images
  const handleUpload = async () => {
    if (!travelPackageId || newImages.length === 0) return;

    const formData = new FormData();
    formData.append("travel_package", travelPackageId);

    Array.from(newImages).forEach((file) => {
      formData.append("images", file);
    });

    try {
      const res = await api.post(`/package-images/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("✅ Images uploaded:", res.data);
      setNewImages([]);
      fetchImages();
    } catch (err) {
      console.error("Failed to upload images:", err.response || err);
      alert("Failed to upload images.");
    }
  };

  // Delete an image
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;

    try {
      await api.delete(`/package-images/${id}/`);
      fetchImages();
    } catch (err) {
      console.error("Failed to delete image:", err.response || err);
      alert("Failed to delete image.");
    }
  };

  return (
    <div className="package-images-tab">
      <h3>Manage Package Images</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Upload section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
        />
        <button
          onClick={handleUpload}
          disabled={newImages.length === 0}
          style={{ marginLeft: "10px" }}
        >
          Upload
        </button>
      </div>

      {/* Existing images */}
      {loading ? (
        <p>Loading images...</p>
      ) : images.length === 0 ? (
        <p>No images uploaded yet.</p>
      ) : (
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          {images.map((img) => (
            <div key={img.id} style={{ position: "relative" }}>
              <img
                src={img.image}
                alt={img.caption || "Package Image"}
                width={150}
                height={100}
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
              <button
                onClick={() => handleDelete(img.id)}
                style={{
                  position: "absolute",
                  top: 5,
                  right: 5,
                  background: "#ff4d4f",
                  color: "#fff",
                  border: "none",
                  borderRadius: "50%",
                  width: 24,
                  height: 24,
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
