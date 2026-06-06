import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ImageGallery from '@/components/product/ImageGallery';
import ProductInfo from '@/components/product/ProductInfo';
import ProductSpecs from '@/components/product/ProductSpecs';
import ReviewSection from '@/components/product/ReviewSection';
import SimilarProducts from '@/components/product/SimilarProducts';
import Breadcrumb from '@/components/common/Breadcrumb';
import { SkeletonProductDetail } from '@/components/common/Skeleton';
import { getProductById } from '@/assets/data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    setTimeout(() => {
      setProduct(getProductById(id));
      setLoading(false);
    }, 300);
  }, [id]);

  if (loading) {
    return (
      <div className="page-container py-4">
        <SkeletonProductDetail />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page-container py-16 text-center">
        <p className="text-6xl mb-4">🔍</p>
        <h2 className="text-xl font-bold text-flipkart-gray-700">Product Not Found</h2>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: 'Products', href: '/products' },
    { label: product.category.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()), href: `/products?category=${product.category}` },
    { label: product.name },
  ];

  return (
    <div className="page-container py-3 space-y-4">
      <Breadcrumb items={breadcrumbItems} />

      {/* Main product section */}
      <div className="bg-white rounded-sm shadow-card p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <ImageGallery images={product.images} name={product.name} />
          <ProductInfo product={product} />
        </div>
      </div>

      <ProductSpecs specs={product.specs} />
      <ReviewSection reviews={product.reviews} rating={product.rating} ratingCount={product.ratingCount} />
      <SimilarProducts productId={product.id} />
    </div>
  );
}
