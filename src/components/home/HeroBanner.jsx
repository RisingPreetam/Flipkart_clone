import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { banners } from '@/assets/data/banners';

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + banners.length) % banners.length);
  const next = () => setCurrent((p) => (p + 1) % banners.length);

  return (
    <div className="relative overflow-hidden rounded-sm shadow-card group">
      <div className="relative h-[200px] sm:h-[280px] md:h-[340px] lg:h-[400px]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 bg-gradient-to-r ${banner.bgGradient} transition-all duration-700 ease-in-out
              ${index === current ? 'opacity-100 translate-x-0' : index < current ? 'opacity-0 -translate-x-full' : 'opacity-0 translate-x-full'}`}
          >
            <div className="relative h-full flex items-center page-container">
              <div className="max-w-lg z-10">
                <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold ${banner.textColor} mb-2 md:mb-3 animate-fade-in-up`}>
                  {banner.title}
                </h2>
                <p className={`text-lg sm:text-xl md:text-2xl font-semibold ${banner.textColor} opacity-90 mb-2`}>
                  {banner.subtitle}
                </p>
                <p className={`text-sm md:text-base ${banner.textColor} opacity-75 mb-4 md:mb-6 hidden sm:block`}>
                  {banner.description}
                </p>
                <Link
                  to={banner.link}
                  className="inline-block bg-white text-flipkart-gray-800 font-bold px-6 md:px-8 py-2.5 md:py-3 rounded-sm
                             hover:bg-flipkart-yellow transition-colors shadow-lg text-sm md:text-base"
                >
                  {banner.cta} →
                </Link>
              </div>
              {/* Decorative circles */}
              <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:block">
                <div className="w-64 h-64 rounded-full bg-white/10 animate-pulse-slow" />
                <div className="absolute top-8 left-8 w-48 h-48 rounded-full bg-white/5 animate-float" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full shadow-lg 
                   flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
      >
        <FiChevronLeft size={20} className="text-flipkart-gray-700" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full shadow-lg 
                   flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
      >
        <FiChevronRight size={20} className="text-flipkart-gray-700" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
