import { FiShoppingCart, FiZap, FiTruck, FiShield, FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import Rating from '@/components/common/Rating';
import { formatPrice, formatDiscount, getDeliveryDate } from '@/utils/formatters';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function ProductInfo({ product }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  return (
    <div className="space-y-4">
      {/* Brand & Title */}
      <div>
        <p className="text-sm text-flipkart-gray-400 font-medium">{product.brand}</p>
        <h1 className="text-lg md:text-xl font-medium text-flipkart-gray-700 mt-1">{product.name}</h1>
      </div>

      {/* Rating */}
      <Rating value={product.rating} count={product.ratingCount} size="default" />

      {/* Price */}
      <div className="bg-flipkart-gray-50 rounded p-3">
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="text-2xl md:text-3xl font-bold text-flipkart-gray-800">{formatPrice(product.price)}</span>
          <span className="text-base text-flipkart-gray-400 line-through">{formatPrice(product.mrp)}</span>
          <span className="text-base font-semibold text-flipkart-green">{formatDiscount(product.discount)}</span>
        </div>
        <p className="text-xs text-flipkart-gray-400 mt-1">inclusive of all taxes</p>
      </div>

      {/* Highlights */}
      {product.highlights && (
        <div>
          <h3 className="text-sm font-semibold text-flipkart-gray-600 mb-2">Highlights</h3>
          <ul className="space-y-1.5">
            {product.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-flipkart-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-flipkart-gray-400 mt-1.5 shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Delivery & Seller */}
      <div className="space-y-2 border-t border-b py-3">
        <div className="flex items-center gap-2 text-sm">
          <FiTruck className="text-flipkart-blue shrink-0" size={16} />
          <span className="text-flipkart-gray-500">
            {product.freeDelivery ? (
              <><strong className="text-flipkart-green">Free Delivery</strong> by {getDeliveryDate(3)}</>
            ) : (
              <>Delivery by {getDeliveryDate(4)}</>
            )}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <FiShield className="text-flipkart-blue shrink-0" size={16} />
          <span className="text-flipkart-gray-500">
            Sold by <strong className="text-flipkart-gray-600">{product.seller}</strong> ({product.sellerRating}★)
          </span>
        </div>
      </div>

      {/* Description */}
      <div>
        <h3 className="text-sm font-semibold text-flipkart-gray-600 mb-2">Description</h3>
        <p className="text-sm text-flipkart-gray-500 leading-relaxed">{product.description}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2 sticky bottom-0 bg-white py-3 md:static">
        <button
          onClick={() => addToCart(product)}
          disabled={inCart}
          className={`flex-1 flex items-center justify-center gap-2 py-3 font-bold rounded-sm transition-all text-sm
            ${inCart
              ? 'bg-flipkart-gray-200 text-flipkart-gray-500 cursor-default'
              : 'bg-flipkart-orange text-white hover:bg-orange-600 active:scale-[0.98]'}`}
        >
          <FiShoppingCart size={18} />
          {inCart ? 'ADDED TO CART' : 'ADD TO CART'}
        </button>
        <button
          onClick={() => toggleWishlist(product)}
          className={`px-4 py-3 rounded-sm border-2 transition-all
            ${wishlisted
              ? 'border-flipkart-red bg-red-50 text-flipkart-red'
              : 'border-flipkart-gray-300 text-flipkart-gray-500 hover:border-flipkart-red hover:text-flipkart-red'}`}
        >
          {wishlisted ? <FaHeart size={18} /> : <FiHeart size={18} />}
        </button>
      </div>
    </div>
  );
}
