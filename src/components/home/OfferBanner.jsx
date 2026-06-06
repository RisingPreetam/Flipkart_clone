import { Link } from 'react-router-dom';

export default function OfferBanner() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Link
        to="/products?category=mobiles"
        className="relative overflow-hidden rounded-sm bg-gradient-to-r from-indigo-600 to-purple-600 
                   p-6 md:p-8 group hover:shadow-lg transition-shadow"
      >
        <div className="relative z-10">
          <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">Limited Time</p>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Smartphone Sale</h3>
          <p className="text-sm text-white/80 mb-3">Up to 40% off on top mobile brands</p>
          <span className="inline-block bg-white text-indigo-600 font-bold px-4 py-1.5 rounded-sm text-sm 
                          group-hover:bg-flipkart-yellow group-hover:text-flipkart-gray-800 transition-colors">
            Shop Now →
          </span>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl md:text-8xl opacity-20">📱</div>
      </Link>

      <Link
        to="/products?category=fashion"
        className="relative overflow-hidden rounded-sm bg-gradient-to-r from-pink-500 to-rose-500 
                   p-6 md:p-8 group hover:shadow-lg transition-shadow"
      >
        <div className="relative z-10">
          <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">New Arrivals</p>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Fashion Bonanza</h3>
          <p className="text-sm text-white/80 mb-3">Trendy styles at unbeatable prices</p>
          <span className="inline-block bg-white text-pink-600 font-bold px-4 py-1.5 rounded-sm text-sm 
                          group-hover:bg-flipkart-yellow group-hover:text-flipkart-gray-800 transition-colors">
            Explore →
          </span>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl md:text-8xl opacity-20">👗</div>
      </Link>
    </div>
  );
}
