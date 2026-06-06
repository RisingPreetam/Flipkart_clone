import { FiStar } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

export default function Rating({ value, count, size = 'small', showCount = true }) {
  const sizeClasses = { small: 'text-xs', default: 'text-sm', large: 'text-base' };
  const starSize = { small: 12, default: 14, large: 18 };

  const fullStars = Math.floor(value);
  const hasHalf = value - fullStars >= 0.3;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1.5">
      <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-sm text-white font-bold ${sizeClasses[size]}
        ${value >= 4 ? 'bg-flipkart-green' : value >= 3 ? 'bg-flipkart-orange' : 'bg-flipkart-red'}`}>
        {value}
        <FaStar size={starSize[size] - 2} />
      </span>
      {showCount && count != null && (
        <span className={`text-flipkart-gray-400 ${sizeClasses[size]}`}>
          ({count.toLocaleString('en-IN')})
        </span>
      )}
    </div>
  );
}

export function StarRating({ value, size = 14 }) {
  const fullStars = Math.floor(value);
  const hasHalf = value - fullStars >= 0.3;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: fullStars }).map((_, i) => (
        <FaStar key={`f-${i}`} size={size} className="text-flipkart-orange" />
      ))}
      {hasHalf && <FaStarHalfAlt size={size} className="text-flipkart-orange" />}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <FiStar key={`e-${i}`} size={size} className="text-flipkart-gray-300" />
      ))}
    </div>
  );
}
