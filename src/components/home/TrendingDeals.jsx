import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiClock } from 'react-icons/fi';
import ProductCard from './ProductCard';
import { getTrendingProducts } from '@/assets/data/products';

export default function TrendingDeals() {
  const trending = getTrendingProducts();
  const scrollRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 23, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
    }
  };

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="bg-white rounded-sm shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6 flex-wrap gap-2">
        <div className="flex items-center gap-4">
          <h2 className="section-title">
            <span className="w-1 h-6 bg-flipkart-orange rounded-full" />
            Trending Deals
          </h2>
          <div className="flex items-center gap-2 bg-flipkart-gray-900 text-white px-3 py-1 rounded-sm">
            <FiClock size={14} />
            <span className="text-sm font-mono font-bold">
              {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
            </span>
          </div>
        </div>
        <Link
          to="/products?sort=discount"
          className="flex items-center gap-1 text-sm font-semibold text-flipkart-blue hover:underline"
        >
          View All <FiChevronRight size={16} />
        </Link>
      </div>

      <div className="relative group">
        <div
          ref={scrollRef}
          className="flex gap-3 md:gap-4 overflow-x-auto hide-scrollbar pb-2"
        >
          {trending.map((product) => (
            <div key={product.id} className="min-w-[200px] md:min-w-[220px] flex-shrink-0">
              <ProductCard product={product} variant="compact" />
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full 
                     flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
        >
          <FiChevronLeft size={18} />
        </button>
        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full 
                     flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
        >
          <FiChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
