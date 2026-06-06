import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { products as allProducts } from '@/assets/data/products';
import { sortProducts, filterProducts } from '@/utils/helpers';

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(allProducts);
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('relevance');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    let result = filterProducts(products, filters);
    result = sortProducts(result, sortBy);
    setFilteredProducts(result);
    setLoading(false);
  }, [products, filters, sortBy]);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
    setSortBy('relevance');
  }, []);

  const getProductById = useCallback((id) => {
    return products.find((p) => p.id === Number(id));
  }, [products]);

  return (
    <ProductContext.Provider value={{ products: filteredProducts, allProducts: products, filters, sortBy, loading, setFilters: updateFilters, setSortBy, clearFilters, getProductById }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within ProductProvider');
  return context;
};

export default ProductContext;
