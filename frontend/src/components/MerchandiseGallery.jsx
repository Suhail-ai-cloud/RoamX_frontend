import { useState, useRef, useEffect } from "react";
import MerchandiseDetail from "./MerchandiseDetail";
import "./styles/MerchandiseGallery.css";

export default function MerchandiseGallery({ merchandise, onClose }) {
  const galleryRef = useRef();
  const [selectedMerch, setSelectedMerch] = useState(null);

  // Track loaded images
  const [loadedImages, setLoadedImages] = useState({});

  // Close gallery on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (galleryRef.current && !galleryRef.current.contains(e.target)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  // Flatten all images from all merchandise
  const allImages = merchandise.flatMap((m) =>
    m.images.map((img, idx) => ({ merch: m, image: img, key: `${m.id}-${idx}` }))
  );

  const handleImageLoad = (key) => {
    setLoadedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="merch-gallery-overlay">
      <div className="merch-gallery-container" ref={galleryRef}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="masonry-grid">
          {allImages.map(({ merch, image, key }) => (
            <div
              key={key}
              className="masonry-item"
              onClick={() => setSelectedMerch(merch)}
            >
              {/* Skeleton */}
              {!loadedImages[key] && <div className="image-skeleton"></div>}

              {/* Actual image */}
              <img
                src={image.image || "/default.jpg"}
                alt={merch.name}
                onLoad={() => handleImageLoad(key)}
                className={`gallery-img ${loadedImages[key] ? "loaded" : ""}`}
              />
            </div>
          ))}
        </div>
      </div>

      {selectedMerch && (
        <MerchandiseDetail
          merchandise={selectedMerch}
          onClose={() => setSelectedMerch(null)}
        />
      )}
    </div>
  );
}
