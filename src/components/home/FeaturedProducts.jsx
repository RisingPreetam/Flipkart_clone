import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import ProductCard from './ProductCard';
import { getFeaturedProducts } from '@/assets/data/products';

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="bg-white rounded-sm shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h2 className="section-title">
          <span className="w-1 h-6 bg-flipkart-blue rounded-full" />
          Featured Products
        </h2>
        <Link
          to="/products"
          className="flex items-center gap-1 text-sm font-semibold text-flipkart-blue hover:underline"
        >
          View All <FiChevronRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
        {featured.slice(0, 6).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
