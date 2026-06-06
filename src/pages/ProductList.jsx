import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiGrid, FiList } from 'react-icons/fi';
import ProductCard from '@/components/home/ProductCard';
import FilterSidebar from '@/components/product/FilterSidebar';
import { SkeletonProductCard } from '@/components/common/Skeleton';
import EmptyState from '@/components/common/EmptyState';
import Breadcrumb from '@/components/common/Breadcrumb';
import { products as allProducts, searchProducts } from '@/assets/data/products';
import { sortProducts, filterProducts } from '@/utils/helpers';
import { SORT_OPTIONS } from '@/utils/constants';

export default function ProductList() {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('relevance');
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  const searchQuery = searchParams.get('search') || '';
  const categoryParam = searchParams.get('category') || '';

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      let result = allProducts;

      if (searchQuery) {
        result = searchProducts(searchQuery);
      }

      const activeFilters = { ...filters };
      if (categoryParam && (!activeFilters.category || activeFilters.category.length === 0)) {
        activeFilters.category = [categoryParam];
      }

      result = filterProducts(result, activeFilters);
      result = sortProducts(result, sortBy);
      setFilteredProducts(result);
      setLoading(false);
    }, 300);
  }, [searchQuery, categoryParam, filters, sortBy]);

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({});
    setSortBy('relevance');
  };

  const breadcrumbItems = [
    { label: 'Products', href: '/products' },
    ...(searchQuery ? [{ label: `Search: "${searchQuery}"` }] : []),
    ...(categoryParam ? [{ label: categoryParam.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) }] : []),
  ];

  return (
    <div className="page-container py-3">
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex gap-4">
        <FilterSidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          onClear={clearFilters}
          isOpen={filterOpen}
          onClose={() => setFilterOpen(false)}
        />

        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="bg-white rounded-sm shadow-card px-4 py-3 mb-3 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setFilterOpen(true)}
                className="lg:hidden flex items-center gap-1.5 text-sm font-medium text-flipkart-gray-600 hover:text-flipkart-blue"
              >
                <FiFilter size={16} /> Filters
              </button>
              <p className="text-sm text-flipkart-gray-500">
                Showing <strong className="text-flipkart-gray-700">{filteredProducts.length}</strong> products
              </p>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border rounded-sm px-3 py-1.5 focus:outline-none focus:border-flipkart-blue"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonProductCard key={i} />)}
            </div>
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No products found"
              description="Try adjusting your filters or search query"
              actionLabel="Clear Filters"
              onAction={clearFilters}
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
