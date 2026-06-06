import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import Rating from '@/components/common/Rating';
import { formatPrice, formatDiscount } from '@/utils/formatters';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function ProductCard({ product, variant = 'default' }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const wishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  return (
    <div className="card group relative overflow-hidden animate-fade-in">
      {/* Wishlist button */}
      <button
        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center
                   hover:scale-110 transition-all duration-200"
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        {wishlisted ? (
          <FaHeart size={14} className="text-flipkart-red" />
        ) : (
          <FiHeart size={14} className="text-flipkart-gray-400" />
        )}
      </button>

      {/* Discount badge */}
      {product.discount > 20 && (
        <div className="absolute top-3 left-3 z-10 badge-green text-[10px]">
          {product.discount}% OFF
        </div>
      )}

      <Link to={`/product/${product.id}`}>
        {/* Image */}
        <div className="relative overflow-hidden bg-flipkart-gray-50 p-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-40 md:h-48 object-contain mx-auto group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="p-3 md:p-4">
          {/* Brand */}
          <p className="text-[10px] font-semibold text-flipkart-gray-400 uppercase tracking-wider mb-1">
            {product.brand}
          </p>

          {/* Title */}
          <h3 className="text-sm font-medium text-flipkart-gray-700 text-clamp-2 mb-2 group-hover:text-flipkart-blue transition-colors min-h-[2.5rem]">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="mb-2">
            <Rating value={product.rating} count={product.ratingCount} size="small" />
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-base md:text-lg font-bold text-flipkart-gray-800">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-flipkart-gray-400 line-through">
              {formatPrice(product.mrp)}
            </span>
            <span className="text-xs font-semibold text-flipkart-green">
              {formatDiscount(product.discount)}
            </span>
          </div>

          {/* Free delivery */}
          {product.freeDelivery && (
            <p className="text-[10px] text-flipkart-green font-medium mt-1.5">Free delivery</p>
          )}
        </div>
      </Link>

      {/* Quick Add to Cart */}
      <div className="px-3 md:px-4 pb-3 md:pb-4">
        <button
          onClick={() => addToCart(product)}
          disabled={inCart}
          className={`w-full py-2 text-xs font-semibold rounded-sm transition-all duration-200
            ${inCart
              ? 'bg-flipkart-gray-100 text-flipkart-gray-400 cursor-default'
              : 'bg-flipkart-blue text-white hover:bg-flipkart-blue-dark active:scale-[0.98]'
            }`}
        >
          {inCart ? '✓ Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
