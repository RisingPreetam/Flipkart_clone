import { Link } from 'react-router-dom';
import { categories } from '@/assets/data/categories';

export default function CategoryBar() {
  return (
    <div className="bg-white shadow-card rounded-sm">
      <div className="flex items-center justify-between overflow-x-auto hide-scrollbar py-3 px-2">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${cat.slug}`}
            className="flex flex-col items-center gap-1.5 px-4 md:px-6 py-2 min-w-[80px] group"
          >
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-flipkart-gray-50 flex items-center justify-center
                            text-2xl md:text-3xl group-hover:bg-flipkart-blue-light group-hover:scale-110 
                            transition-all duration-300 shadow-sm">
              {cat.icon}
            </div>
            <span className="text-xs md:text-sm font-semibold text-flipkart-gray-600 group-hover:text-flipkart-blue 
                             transition-colors whitespace-nowrap">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
