// import React, { useState, useRef } from "react";
// import { FaEdit, FaTrash, FaEllipsisH } from "react-icons/fa";
// import "./styles/ReviewCard.css";

// export default function ReviewCard({ review, canEdit, onEdit, onDelete }) {
//   const [showOptions, setShowOptions] = useState(false);
//   const [expanded, setExpanded] = useState(false);
//   const commentRef = useRef(null);

//   const toggleOptions = (e) => {
//     e.stopPropagation();
//     setShowOptions(!showOptions);
//   };

//   const toggleExpand = () => setExpanded(!expanded);

//   return (
//     <div className="review-card" onClick={toggleExpand}>
//       <div className="review-header">
//         <div className="review-avatar">
//           {review.user_avatar ? (
//             <img src={review.user_avatar} alt={review.user_name} />
//           ) : (
//             <div className="avatar-placeholder">{review.user_name?.[0]}</div>
//           )}
//         </div>
//         <div className="review-info">
//           <h4>{review.user_name}</h4>
//           <div className="review-rating">
//             {"⭐".repeat(review.rating)} <span>({review.rating}/5)</span>
//           </div>
//           <small>{new Date(review.created_at).toLocaleDateString()}</small>
//         </div>

//         {canEdit && (
//           <div className="review-options">
//             <FaEllipsisH
//               className="icon options-icon"
//               onClick={toggleOptions}
//               title="Options"
//             />
//             {showOptions && (
//               <div className="options-menu" onClick={(e) => e.stopPropagation()}>
//                 <div className="option" onClick={onEdit}>
//                   <FaEdit /> Edit
//                 </div>
//                 <div className="option delete" onClick={onDelete}>
//                   <FaTrash /> Delete
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       <div
//         className={`review-comment ${expanded ? "expanded" : ""}`}
//         ref={commentRef}
//         style={{ maxHeight: expanded ? commentRef.current?.scrollHeight : 80 }}
//       >
//         {review.comment}
//       </div>
//     </div>
//   );
// }
import React, { useState, useRef } from "react";
import { FaEdit, FaTrash, FaEllipsisH } from "react-icons/fa";
import "./styles/ReviewCard.css";

export default function ReviewCard({ review, canEdit, onEdit, onDelete }) {
  const [showOptions, setShowOptions] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const commentRef = useRef(null);

  const toggleOptions = (e) => {
    e.stopPropagation();
    setShowOptions(!showOptions);
  };

  const toggleExpand = () => setExpanded(!expanded);

  return (
    <div className="review-card" onClick={toggleExpand}>
      <div className="review-header">
        <div className="review-avatar">
          {review.user_avatar ? (
            <img src={review.user_avatar} alt={review.user_name} />
          ) : (
            <div className="avatar-placeholder">{review.user_name?.[0]}</div>
          )}
        </div>
        <div className="review-info">
          <h4>{review.user_name}</h4>
          <div className="review-rating">
            {"⭐".repeat(review.rating)} <span>({review.rating}/5)</span>
          </div>
          <small>{new Date(review.created_at).toLocaleDateString()}</small>
        </div>

        {canEdit && (
          <div className="review-options">
            <FaEllipsisH
              className="icon options-icon"
              onClick={toggleOptions}
              title="Options"
            />
            {showOptions && (
              <div className="options-menu" onClick={(e) => e.stopPropagation()}>
                <div className="option" onClick={onEdit}>
                  <FaEdit /> Edit
                </div>
                <div className="option delete" onClick={onDelete}>
                  <FaTrash /> Delete
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div
        className={`review-comment ${expanded ? "expanded" : ""}`}
        ref={commentRef}
        style={{ maxHeight: expanded ? commentRef.current?.scrollHeight : 80 }}
      >
        {review.comment}
      </div>
    </div>
  );
}
