import React, { useState } from 'react';
import './StarRating.css'; // Create a separate CSS file for the star rating component

const StarRating = ({ onRatingSubmit }) => {
  const [rating, setRating] = useState(0);

  // Handle the star click
  const handleStarClick = (rating) => {
    setRating(rating);
  };

  // Handle the submit button click
  const handleSubmit = () => {
    if (rating > 0) {
      onRatingSubmit(rating);
    }
  };

  return (
    <div className="star-rating">
      {/* Render 5 stars */}
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star ${star <= rating ? 'filled' : ''}`}
          onClick={() => handleStarClick(star)}
        >
          ★
        </span>
      ))}
      <div>
        <button onClick={handleSubmit}>Submit Feedback</button>
      </div>
    </div>
  );
};

export default StarRating;
