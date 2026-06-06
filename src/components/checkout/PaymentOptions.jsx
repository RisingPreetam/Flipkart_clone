import { PAYMENT_METHODS } from '@/utils/constants';
import { FiCheck } from 'react-icons/fi';

export default function PaymentOptions({ selected, onSelect }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-flipkart-gray-400 uppercase">Payment Method</h3>
      {PAYMENT_METHODS.map((method) => (
        <button
          key={method.id}
          onClick={() => onSelect(method.id)}
          className={`w-full flex items-center gap-4 p-4 border-2 rounded-sm transition-all text-left
            ${selected === method.id ? 'border-flipkart-blue bg-flipkart-blue-light' : 'border-flipkart-gray-200 hover:border-flipkart-blue/50'}`}
        >
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0
            ${selected === method.id ? 'border-flipkart-blue bg-flipkart-blue' : 'border-flipkart-gray-300'}`}>
            {selected === method.id && <FiCheck size={12} className="text-white" />}
          </div>
          <span className="text-2xl">{method.icon}</span>
          <div>
            <p className="text-sm font-semibold text-flipkart-gray-700">{method.label}</p>
            <p className="text-xs text-flipkart-gray-400">{method.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
