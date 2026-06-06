import { useNavigate } from 'react-router-dom';
import { formatPrice } from '@/utils/formatters';
import { calculateCartTotal, calculateCartMRP, calculateDiscount, calculateDeliveryCharge, calculateFinalTotal } from '@/utils/helpers';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { FiShield } from 'react-icons/fi';

export default function PriceBreakdown({ showCheckout = true }) {
  const { cartItems, cartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const mrp = calculateCartMRP(cartItems);
  const total = calculateCartTotal(cartItems);
  const discount = calculateDiscount(cartItems);
  const delivery = calculateDeliveryCharge(cartItems);
  const finalTotal = calculateFinalTotal(cartItems);

  return (
    <div className="bg-white rounded-sm shadow-card p-4 md:p-6 sticky top-20">
      <h3 className="text-sm font-bold text-flipkart-gray-400 uppercase pb-3 border-b mb-3">Price Details</h3>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-flipkart-gray-600">Price ({cartCount} item{cartCount > 1 ? 's' : ''})</span>
          <span className="text-flipkart-gray-700">{formatPrice(mrp)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-flipkart-gray-600">Discount</span>
          <span className="text-flipkart-green font-medium">− {formatPrice(discount)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-flipkart-gray-600">Delivery Charges</span>
          <span className={delivery === 0 ? 'text-flipkart-green font-medium' : 'text-flipkart-gray-700'}>
            {delivery === 0 ? 'FREE' : formatPrice(delivery)}
          </span>
        </div>

        <div className="flex justify-between text-base font-bold pt-3 border-t border-dashed">
          <span className="text-flipkart-gray-700">Total Amount</span>
          <span className="text-flipkart-gray-800">{formatPrice(finalTotal)}</span>
        </div>

        {discount > 0 && (
          <p className="text-sm text-flipkart-green font-semibold bg-green-50 p-2 rounded text-center">
            You will save {formatPrice(discount)} on this order
          </p>
        )}
      </div>

      {showCheckout && (
        <button
          onClick={() => navigate(isAuthenticated ? '/checkout' : '/login')}
          className="btn-orange w-full mt-4 text-base"
        >
          {isAuthenticated ? 'PLACE ORDER' : 'LOGIN TO CONTINUE'}
        </button>
      )}

      <div className="flex items-center gap-2 mt-3 text-xs text-flipkart-gray-400 justify-center">
        <FiShield size={14} className="text-flipkart-gray-300" />
        Safe and Secure Payments. Easy returns.
      </div>
    </div>
  );
}
