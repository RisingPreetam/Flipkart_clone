import { useState, useEffect } from 'react';
import { FiPackage, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import EmptyState from '@/components/common/EmptyState';
import { mockOrders } from '@/assets/data/users';
import { formatPrice, formatDate } from '@/utils/formatters';
import { ORDER_STATUSES } from '@/utils/constants';

function OrderItem({ order }) {
  const [expanded, setExpanded] = useState(false);
  const status = ORDER_STATUSES[order.status] || { label: order.status, color: 'bg-gray-100 text-gray-800' };

  return (
    <div className="bg-white rounded-sm shadow-card overflow-hidden animate-fade-in">
      <button onClick={() => setExpanded(!expanded)} className="w-full p-4 text-left hover:bg-flipkart-gray-50 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-flipkart-gray-100 rounded flex items-center justify-center">
              <FiPackage size={18} className="text-flipkart-gray-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-flipkart-gray-700">Order #{order.id}</p>
              <p className="text-xs text-flipkart-gray-400">{formatDate(order.date)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`badge ${status.color}`}>{status.label}</span>
            <span className="text-sm font-bold text-flipkart-gray-700">{formatPrice(order.total)}</span>
            {expanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t animate-slide-down">
          <div className="space-y-3 pt-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-flipkart-gray-50 rounded" />
                <div className="flex-1">
                  <p className="text-sm text-flipkart-gray-700">{item.name}</p>
                  <p className="text-xs text-flipkart-gray-400">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t text-xs text-flipkart-gray-400 space-y-1">
            <p>Payment: {order.paymentMethod}</p>
            <p>Delivery: {order.address}</p>
            {order.deliveryDate && <p>Delivered: {formatDate(order.deliveryDate)}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrderHistory() {
  const orders = mockOrders.filter((o) => o.userId === 1);

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-sm shadow-card">
        <EmptyState icon="📦" title="No orders yet" description="Start shopping to see your orders here" actionLabel="Shop Now" actionHref="/products" />
      </div>
    );
  }

  return (
    <div>
      <div className="bg-white rounded-sm shadow-card p-4 mb-3">
        <h1 className="text-lg font-bold text-flipkart-gray-700">My Orders ({orders.length})</h1>
      </div>
      <div className="space-y-3">
        {orders.map((order) => <OrderItem key={order.id} order={order} />)}
      </div>
    </div>
  );
}
