import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { formatPrice, formatDiscount } from '@/utils/formatters';
import { useCart } from '@/context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 p-4 bg-white rounded-sm shadow-card animate-fade-in">
      {/* Image */}
      <Link to={`/product/${item.id}`} className="shrink-0">
        <img src={item.image} alt={item.name} className="w-20 h-20 md:w-28 md:h-28 object-contain bg-flipkart-gray-50 rounded p-1" />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/product/${item.id}`}>
          <h3 className="text-sm md:text-base font-medium text-flipkart-gray-700 text-clamp-2 hover:text-flipkart-blue transition-colors">
            {item.name}
          </h3>
        </Link>
        <p className="text-xs text-flipkart-gray-400 mt-0.5">{item.brand} | Seller: {item.seller}</p>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-2 flex-wrap">
          <span className="text-base md:text-lg font-bold text-flipkart-gray-800">{formatPrice(item.price)}</span>
          <span className="text-xs text-flipkart-gray-400 line-through">{formatPrice(item.mrp)}</span>
          <span className="text-xs font-semibold text-flipkart-green">{formatDiscount(item.discount)}</span>
        </div>

        {item.freeDelivery && (
          <p className="text-[10px] text-flipkart-green font-medium mt-1">Free Delivery</p>
        )}

        {/* Quantity & Actions */}
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center border rounded-sm">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-8 h-8 flex items-center justify-center text-flipkart-gray-500 hover:bg-flipkart-gray-50 
                         disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <FiMinus size={14} />
            </button>
            <span className="w-10 h-8 flex items-center justify-center text-sm font-semibold border-x bg-flipkart-gray-50">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-flipkart-gray-500 hover:bg-flipkart-gray-50 transition-colors"
            >
              <FiPlus size={14} />
            </button>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="text-sm font-semibold text-flipkart-gray-500 hover:text-flipkart-red transition-colors uppercase flex items-center gap-1"
          >
            <FiTrash2 size={14} /> Remove
          </button>
        </div>
      </div>
    </div>
  );
}
