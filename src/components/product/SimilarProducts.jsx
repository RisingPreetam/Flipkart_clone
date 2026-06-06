import { useState, useEffect } from 'react';
import ProductCard from '@/components/home/ProductCard';
import { productService } from '@/services/productService';

export default function SimilarProducts({ productId }) {
  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    productService.getSimilar(productId, 6).then(setSimilar).catch(() => {});
  }, [productId]);

  if (similar.length === 0) return null;

  return (
    <div className="bg-white rounded-sm shadow-card p-4 md:p-6">
      <h2 className="section-title mb-4">
        <span className="w-1 h-6 bg-flipkart-blue rounded-full" />
        Similar Products
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
        {similar.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
