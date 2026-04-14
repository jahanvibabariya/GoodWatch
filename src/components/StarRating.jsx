import { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import '../css/StarRating.css';

function StarRating({ rating, onRate, readOnly = false, size = 24 }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="star-rating">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <label key={index}>
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              onClick={() => !readOnly && onRate(ratingValue)}
              style={{ display: 'none' }}
            />
            <FaStar
              className="star"
              color={ratingValue <= (hover || rating) ? '#ffc107' : '#e4e5e9'}
              size={size}
              onMouseEnter={() => !readOnly && setHover(ratingValue)}
              onMouseLeave={() => !readOnly && setHover(0)}
              style={{ cursor: readOnly ? 'default' : 'pointer' }}
            />
          </label>
        );
      })}
    </div>
  );
}

export default StarRating;
