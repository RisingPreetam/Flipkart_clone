import { FiShoppingCart } from 'react-icons/fi';

export default function Logo({ size = 'default' }) {
  const sizeClasses = {
    small: 'text-lg',
    default: 'text-xl',
    large: 'text-2xl',
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="relative">
        <span className={`font-extrabold italic text-white ${sizeClasses[size]}`}>
          Flipkart
        </span>
        <div className="flex items-center gap-0.5 -mt-0.5">
          <span className="text-[10px] font-medium italic text-flipkart-yellow">
            Explore
          </span>
          <span className="text-[10px] italic text-flipkart-yellow font-bold">
            Plus
          </span>
          <img
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ctext y='13' font-size='14'%3E⭐%3C/text%3E%3C/svg%3E"
            alt=""
            className="w-2.5 h-2.5 -mt-0.5"
          />
        </div>
      </div>
    </div>
  );
}
