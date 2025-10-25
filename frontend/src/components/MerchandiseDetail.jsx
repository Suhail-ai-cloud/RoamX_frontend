import { useState } from "react";
import "./styles/MerchandiseDetail.css";

export default function MerchandiseDetail({ merchandise, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // Image navigation with fade
  const goToIndex = (idx) => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex(idx);
      setFade(true);
    }, 200);
  };

  const next = () =>
    goToIndex((currentIndex + 1) % merchandise.images.length);
  const prev = () =>
    goToIndex((currentIndex - 1 + merchandise.images.length) % merchandise.images.length);

  const currentImage = merchandise.images[currentIndex];

  return (
    <div className="activity-modal">
      <div className="modal-content">
        {/* Close button */}
        <button className="close-btn" onClick={onClose}>×</button>

        <div className="modal-body">
          {/* Left: Image + navigation */}
          <div className="modal-image">
            <img
              src={currentImage?.image || "/default.jpg"}
              alt={merchandise.name}
              className={fade ? "fade-in" : "fade-out"}
            />

            {currentImage?.caption && (
              <p className="image-caption">{currentImage.caption}</p>
            )}

            {merchandise.images.length > 1 && (
              <>
                <button className="arrow prev" onClick={prev}>‹</button>
                <button className="arrow next" onClick={next}>›</button>
              </>
            )}

            <div className="dots">
              {merchandise.images.map((_, idx) => (
                <span
                  key={idx}
                  className={idx === currentIndex ? "dot active" : "dot"}
                  onClick={() => goToIndex(idx)}
                />
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="modal-details">
            <h2>{merchandise.name}</h2>
            {merchandise.description && <p>{merchandise.description}</p>}
            <div className="modal-info-grid">
              <div><strong>Price:</strong> ₹{merchandise.price}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
