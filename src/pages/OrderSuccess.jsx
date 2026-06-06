import { Link, useLocation } from 'react-router-dom';
import { FiCheck, FiPackage, FiHome } from 'react-icons/fi';
import { formatPrice } from '@/utils/formatters';

export default function OrderSuccess() {
  const location = useLocation();
  const { orderId, deliveryDate, total } = location.state || {};

  return (
    <div className="page-container py-8">
      <div className="max-w-lg mx-auto bg-white rounded-sm shadow-card p-8 text-center animate-fade-in-up">
        {/* Success animation */}
        <div className="w-20 h-20 bg-flipkart-green rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-in">
          <FiCheck size={40} className="text-white" />
        </div>

        <h1 className="text-2xl font-bold text-flipkart-gray-800 mb-2">Order Placed Successfully!</h1>
        <p className="text-flipkart-gray-500 mb-6">Thank you for shopping with us</p>

        <div className="bg-flipkart-gray-50 rounded p-4 space-y-2 mb-6 text-left">
          {orderId && (
            <div className="flex justify-between text-sm">
              <span className="text-flipkart-gray-500">Order ID</span>
              <span className="font-semibold text-flipkart-gray-700">{orderId}</span>
            </div>
          )}
          {total && (
            <div className="flex justify-between text-sm">
              <span className="text-flipkart-gray-500">Amount Paid</span>
              <span className="font-semibold text-flipkart-gray-700">{formatPrice(total)}</span>
            </div>
          )}
          {deliveryDate && (
            <div className="flex justify-between text-sm">
              <span className="text-flipkart-gray-500">Estimated Delivery</span>
              <span className="font-semibold text-flipkart-green">{deliveryDate}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/orders" className="btn-primary flex items-center justify-center gap-2">
            <FiPackage size={16} /> View Orders
          </Link>
          <Link to="/" className="btn-secondary flex items-center justify-center gap-2">
            <FiHome size={16} /> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
