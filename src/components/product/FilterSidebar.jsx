import { useState } from 'react';
import { FiX, FiFilter, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { categories } from '@/assets/data/categories';
import { brands } from '@/assets/data/products';
import { PRICE_RANGES } from '@/utils/constants';
import { StarRating } from '@/components/common/Rating';

export default function FilterSidebar({ filters, onFilterChange, onClear, isOpen, onClose }) {
  const [expandedSections, setExpandedSections] = useState({ category: true, brand: true, price: true, rating: true });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCategoryToggle = (slug) => {
    const current = filters.category || [];
    const updated = current.includes(slug) ? current.filter((c) => c !== slug) : [...current, slug];
    onFilterChange({ category: updated });
  };

  const handleBrandToggle = (brand) => {
    const current = filters.brand || [];
    const updated = current.includes(brand) ? current.filter((b) => b !== brand) : [...current, brand];
    onFilterChange({ brand: updated });
  };

  const sidebarContent = (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b">
        <h3 className="text-lg font-bold text-flipkart-gray-700 flex items-center gap-2">
          <FiFilter size={18} /> Filters
        </h3>
        <button onClick={onClear} className="text-sm text-flipkart-blue font-medium hover:underline">
          Clear All
        </button>
      </div>

      {/* Category */}
      <div>
        <button onClick={() => toggleSection('category')} className="flex items-center justify-between w-full py-2">
          <span className="text-sm font-bold text-flipkart-gray-700 uppercase">Category</span>
          {expandedSections.category ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
        </button>
        {expandedSections.category && (
          <div className="space-y-1.5 mt-1">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-2 cursor-pointer py-1 hover:bg-flipkart-gray-50 px-1 rounded">
                <input
                  type="checkbox"
                  checked={(filters.category || []).includes(cat.slug)}
                  onChange={() => handleCategoryToggle(cat.slug)}
                  className="w-4 h-4 text-flipkart-blue rounded focus:ring-flipkart-blue"
                />
                <span className="text-sm text-flipkart-gray-600">{cat.icon} {cat.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand */}
      <div className="border-t pt-3">
        <button onClick={() => toggleSection('brand')} className="flex items-center justify-between w-full py-2">
          <span className="text-sm font-bold text-flipkart-gray-700 uppercase">Brand</span>
          {expandedSections.brand ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
        </button>
        {expandedSections.brand && (
          <div className="space-y-1.5 mt-1 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer py-1 hover:bg-flipkart-gray-50 px-1 rounded">
                <input
                  type="checkbox"
                  checked={(filters.brand || []).includes(brand)}
                  onChange={() => handleBrandToggle(brand)}
                  className="w-4 h-4 text-flipkart-blue rounded focus:ring-flipkart-blue"
                />
                <span className="text-sm text-flipkart-gray-600">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="border-t pt-3">
        <button onClick={() => toggleSection('price')} className="flex items-center justify-between w-full py-2">
          <span className="text-sm font-bold text-flipkart-gray-700 uppercase">Price</span>
          {expandedSections.price ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
        </button>
        {expandedSections.price && (
          <div className="space-y-1.5 mt-1">
            {PRICE_RANGES.map((range, i) => (
              <label key={i} className="flex items-center gap-2 cursor-pointer py-1 hover:bg-flipkart-gray-50 px-1 rounded">
                <input
                  type="radio"
                  name="priceRange"
                  checked={filters.priceRange?.min === range.min && filters.priceRange?.max === range.max}
                  onChange={() => onFilterChange({ priceRange: range })}
                  className="w-4 h-4 text-flipkart-blue focus:ring-flipkart-blue"
                />
                <span className="text-sm text-flipkart-gray-600">{range.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="border-t pt-3">
        <button onClick={() => toggleSection('rating')} className="flex items-center justify-between w-full py-2">
          <span className="text-sm font-bold text-flipkart-gray-700 uppercase">Rating</span>
          {expandedSections.rating ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
        </button>
        {expandedSections.rating && (
          <div className="space-y-1.5 mt-1">
            {[4, 3, 2, 1].map((star) => (
              <label key={star} className="flex items-center gap-2 cursor-pointer py-1 hover:bg-flipkart-gray-50 px-1 rounded">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.rating === star}
                  onChange={() => onFilterChange({ rating: star })}
                  className="w-4 h-4 text-flipkart-blue focus:ring-flipkart-blue"
                />
                <StarRating value={star} size={14} />
                <span className="text-xs text-flipkart-gray-400">& up</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="bg-white rounded-sm shadow-card p-4 sticky top-20">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile */}
      {isOpen && (
        <>
          <div className="overlay lg:hidden" onClick={onClose} />
          <div className="fixed bottom-0 left-0 right-0 max-h-[80vh] bg-white rounded-t-2xl shadow-modal z-50 p-4 overflow-y-auto animate-slide-down lg:hidden">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold">Filters</h3>
              <button onClick={onClose} className="p-1"><FiX size={22} /></button>
            </div>
            {sidebarContent}
            <button onClick={onClose} className="btn-primary w-full mt-4">Apply Filters</button>
          </div>
        </>
      )}
    </>
  );
}
