import CartItem from '@/components/cart/CartItem';
import PriceBreakdown from '@/components/cart/PriceBreakdown';
import EmptyState from '@/components/common/EmptyState';
import { useCart } from '@/context/CartContext';

export default function Cart() {
  const { cartItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="page-container py-4">
        <div className="bg-white rounded-sm shadow-card">
          <EmptyState
            icon="🛒"
            title="Your cart is empty"
            description="Looks like you haven't added anything to your cart yet"
            actionLabel="Shop Now"
            actionHref="/products"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="page-container py-4">
      <h1 className="text-lg font-bold text-flipkart-gray-700 mb-3">
        My Cart ({cartItems.length})
      </h1>
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 space-y-3">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div className="lg:w-96">
          <PriceBreakdown />
        </div>
      </div>
    </div>
  );
}
