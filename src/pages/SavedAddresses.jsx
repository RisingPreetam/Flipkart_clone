import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import AddressCard from '@/components/checkout/AddressCard';
import AddressForm from '@/components/checkout/AddressForm';
import EmptyState from '@/components/common/EmptyState';
import { useToast } from '@/context/ToastContext';

export default function SavedAddresses() {
  const [addresses, setAddresses] = useState([
    { id: 1, name: 'Preet Kumar', phone: '9876543210', pincode: '110001', address: '42, MG Road, Connaught Place', city: 'New Delhi', state: 'Delhi', landmark: 'Near Central Park', type: 'Home', isDefault: true },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const { showToast } = useToast();

  const handleAdd = (address) => {
    setAddresses((prev) => [...prev, { ...address, id: Date.now() }]);
    setShowForm(false);
    showToast('Address added!', 'success');
  };

  const handleDelete = (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('Address deleted', 'info');
  };

  return (
    <div>
      <div className="bg-white rounded-sm shadow-card p-4 mb-3 flex items-center justify-between">
        <h1 className="text-lg font-bold text-flipkart-gray-700">Saved Addresses ({addresses.length})</h1>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-1.5 text-sm font-semibold text-flipkart-blue hover:underline">
          <FiPlus size={16} /> Add New
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-sm shadow-card p-4 md:p-6 mb-3">
          <h3 className="font-semibold text-flipkart-gray-700 mb-3">Add New Address</h3>
          <AddressForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
        </div>
      )}

      {addresses.length === 0 && !showForm ? (
        <div className="bg-white rounded-sm shadow-card">
          <EmptyState icon="📍" title="No saved addresses" description="Add an address for faster checkout" actionLabel="Add Address" onAction={() => setShowForm(true)} />
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr) => (
            <AddressCard key={addr.id} address={addr} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
