import ProductCard from '@/components/home/ProductCard';
import EmptyState from '@/components/common/EmptyState';
import { useWishlist } from '@/context/WishlistContext';

export default function Wishlist() {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="bg-white rounded-sm shadow-card">
        <EmptyState
          icon="💝"
          title="Your wishlist is empty"
          description="Save items you like to your wishlist and revisit them anytime"
          actionLabel="Explore Products"
          actionHref="/products"
        />
      </div>
    );
  }

  return (
    <div>
      <div className="bg-white rounded-sm shadow-card p-4 mb-3">
        <h1 className="text-lg font-bold text-flipkart-gray-700">My Wishlist ({wishlistItems.length})</h1>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
        {wishlistItems.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
