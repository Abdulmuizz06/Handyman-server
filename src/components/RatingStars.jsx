import React from 'react';

const RatingStars = ({ rating = 0, totalReviews = 0, size = 'md', showCount = true }) => {
  const sizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      <div className={`flex items-center ${sizes[size]}`}>
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="text-secondary">★</span>
        ))}
        {hasHalfStar && <span className="text-secondary">★</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="text-muted-foreground/30">★</span>
        ))}
      </div>
      {showCount && (
        <span className={`text-muted-foreground ${sizes[size]}`}>
          {rating.toFixed(1)} ({totalReviews})
        </span>
      )}
    </div>
  );
};

export default RatingStars;
