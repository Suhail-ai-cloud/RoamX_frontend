import { useState } from "react";
import MerchandiseGallery from "./MerchandiseGallery";
import "./styles/MerchandiseButton.css";

export default function MerchandiseButton({ merchandise }) {
  const [showGallery, setShowGallery] = useState(false);

  return (
    <>
      <button 
        className="merch-btn" 
        onClick={() => setShowGallery(true)}
      >
        View Merchandise
      </button>

      {showGallery && (
        <MerchandiseGallery 
          merchandise={merchandise} 
          onClose={() => setShowGallery(false)} 
        />
      )}
    </>
  );
}
