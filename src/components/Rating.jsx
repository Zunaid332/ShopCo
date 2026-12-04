import s5 from '../assets/icons/stars-5.svg';
import s45 from '../assets/icons/stars-4.5.svg';
import s4 from '../assets/icons/stars-4.svg';
import s35 from '../assets/icons/stars-3.5.svg';
import s3 from '../assets/icons/stars-3.svg';
import './Rating.css';

// Star rows exported from Figma. Width/height ratio is kept; CSS sets the height per context.
const ROWS = {
  5: { src: s5, ratio: 113.697 / 18.4899 },
  4.5: { src: s45, ratio: 104 / 18.4899 },
  4: { src: s4, ratio: 89.8955 / 18.4899 },
  3.5: { src: s35, ratio: 80.1981 / 18.4899 },
  3: { src: s3, ratio: 66.0936 / 18.4899 },
};

export function Stars({ rating, className = '' }) {
  const key = Math.max(3, Math.min(5, Math.round(rating * 2) / 2));
  const row = ROWS[key];
  return (
    <img
      className={`stars ${className}`}
      src={row.src}
      alt={`Rated ${rating} out of 5`}
      style={{ aspectRatio: row.ratio }}
    />
  );
}

export default function Rating({ rating, variant = 'card' }) {
  return (
    <div className={`rating rating--${variant}`}>
      <Stars rating={rating} />
      <p className="rating__text">
        {rating.toFixed(1)}/<span>5</span>
      </p>
    </div>
  );
}
