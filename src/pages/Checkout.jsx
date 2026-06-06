import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import AddressCard from '@/components/checkout/AddressCard';
import AddressForm from '@/components/checkout/AddressForm';
import PaymentOptions from '@/components/checkout/PaymentOptions';
import PriceBreakdown from '@/components/cart/PriceBreakdown';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { formatPrice } from '@/utils/formatters';
import { calculateFinalTotal } from '@/utils/helpers';
import { generateOrderId, getDeliveryDate } from '@/utils/formatters';

export default function Checkout() {
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addresses, setAddresses] = useState([
    { id: 1, name: 'Preet Kumar', phone: '9876543210', pincode: '110001', address: '42, MG Road, Connaught Place', city: 'New Delhi', state: 'Delhi', landmark: 'Near Central Park', type: 'Home', isDefault: true },
  ]);
  const [paymentMethod, setPaymentMethod] = useState('');
  const { cartItems, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleAddAddress = (address) => {
    const newAddr = { ...address, id: Date.now() };
    setAddresses((prev) => [...prev, newAddr]);
    setShowAddressForm(false);
    setSelectedAddress(newAddr);
    showToast('Address added successfully!', 'success');
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) { showToast('Please select a delivery address', 'error'); return; }
    if (!paymentMethod) { showToast('Please select a payment method', 'error'); return; }

    const orderId = generateOrderId();
    clearCart();
    navigate('/order-success', { state: { orderId, deliveryDate: getDeliveryDate(4), total: calculateFinalTotal(cartItems) } });
  };

  const steps = [
    { num: 1, label: 'Delivery Address' },
    { num: 2, label: 'Order Summary' },
    { num: 3, label: 'Payment' },
  ];

  return (
    <div className="page-container py-4">
      {/* Steps */}
      <div className="bg-white rounded-sm shadow-card p-4 mb-4">
        <div className="flex items-center justify-center gap-2 md:gap-8">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center gap-2">
              <button
                onClick={() => s.num < step && setStep(s.num)}
                className={`flex items-center gap-2 text-sm font-medium transition-colors
                  ${step === s.num ? 'text-flipkart-blue' : step > s.num ? 'text-flipkart-green' : 'text-flipkart-gray-400'}`}
              >
                <span className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold
                  ${step === s.num ? 'bg-flipkart-blue text-white' : step > s.num ? 'bg-flipkart-green text-white' : 'bg-flipkart-gray-200'}`}>
                  {step > s.num ? '✓' : s.num}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < steps.length - 1 && <div className={`w-8 md:w-16 h-0.5 ${step > s.num ? 'bg-flipkart-green' : 'bg-flipkart-gray-200'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          {/* Step 1: Address */}
          {step === 1 && (
            <div className="bg-white rounded-sm shadow-card p-4 md:p-6 space-y-4">
              <h2 className="text-lg font-bold text-flipkart-gray-700">Select Delivery Address</h2>
              <div className="space-y-3">
                {addresses.map((addr) => (
                  <AddressCard key={addr.id} address={addr} selected={selectedAddress?.id === addr.id}
                    onSelect={setSelectedAddress} selectable />
                ))}
              </div>
              {showAddressForm ? (
                <AddressForm onSubmit={handleAddAddress} onCancel={() => setShowAddressForm(false)} />
              ) : (
                <button onClick={() => setShowAddressForm(true)} className="flex items-center gap-2 text-sm font-semibold text-flipkart-blue hover:underline">
                  <FiPlus size={16} /> Add New Address
                </button>
              )}
              <button onClick={() => { if (selectedAddress) setStep(2); else showToast('Please select an address', 'error'); }}
                className="btn-orange w-full md:w-auto mt-4">CONTINUE</button>
            </div>
          )}

          {/* Step 2: Order Summary */}
          {step === 2 && (
            <div className="bg-white rounded-sm shadow-card p-4 md:p-6 space-y-4">
              <h2 className="text-lg font-bold text-flipkart-gray-700">Order Summary</h2>
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 py-2 border-b last:border-0">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-contain bg-flipkart-gray-50 rounded" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-flipkart-gray-700 text-clamp-1">{item.name}</p>
                      <p className="text-xs text-flipkart-gray-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold text-flipkart-gray-700">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="bg-flipkart-gray-50 p-3 rounded">
                <p className="text-sm text-flipkart-gray-500">Delivering to: <strong>{selectedAddress?.name}</strong></p>
                <p className="text-xs text-flipkart-gray-400">{selectedAddress?.address}, {selectedAddress?.city} - {selectedAddress?.pincode}</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
                <button onClick={() => setStep(3)} className="btn-orange">CONTINUE</button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="bg-white rounded-sm shadow-card p-4 md:p-6 space-y-6">
              <h2 className="text-lg font-bold text-flipkart-gray-700">Payment Options</h2>
              <PaymentOptions selected={paymentMethod} onSelect={setPaymentMethod} />
              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(2)} className="btn-secondary">Back</button>
                <button onClick={handlePlaceOrder} className="btn-orange flex-1">
                  PAY {formatPrice(calculateFinalTotal(cartItems))}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:w-96">
          <PriceBreakdown showCheckout={false} />
        </div>
      </div>
    </div>
  );
}
