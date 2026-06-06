import { FiEdit2, FiTrash2, FiCheck } from 'react-icons/fi';

export default function AddressCard({ address, selected, onSelect, onEdit, onDelete, selectable = false }) {
  return (
    <div
      onClick={selectable ? () => onSelect?.(address) : undefined}
      className={`border-2 rounded-sm p-4 transition-all cursor-pointer
        ${selected ? 'border-flipkart-blue bg-flipkart-blue-light' : 'border-flipkart-gray-200 hover:border-flipkart-blue/50'}
        ${selectable ? 'cursor-pointer' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          {selectable && (
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0
              ${selected ? 'border-flipkart-blue bg-flipkart-blue' : 'border-flipkart-gray-300'}`}>
              {selected && <FiCheck size={12} className="text-white" />}
            </div>
          )}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm text-flipkart-gray-700">{address.name}</span>
              <span className="badge bg-flipkart-gray-100 text-flipkart-gray-500 text-[10px]">{address.type}</span>
              {address.isDefault && <span className="badge-blue text-[10px]">Default</span>}
            </div>
            <p className="text-sm text-flipkart-gray-500 leading-relaxed">
              {address.address}, {address.landmark && `${address.landmark}, `}
              {address.city}, {address.state} - {address.pincode}
            </p>
            <p className="text-sm text-flipkart-gray-500 mt-1">Phone: {address.phone}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {onEdit && (
            <button onClick={(e) => { e.stopPropagation(); onEdit(address); }} className="p-1.5 text-flipkart-gray-400 hover:text-flipkart-blue transition-colors">
              <FiEdit2 size={14} />
            </button>
          )}
          {onDelete && (
            <button onClick={(e) => { e.stopPropagation(); onDelete(address.id); }} className="p-1.5 text-flipkart-gray-400 hover:text-flipkart-red transition-colors">
              <FiTrash2 size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
