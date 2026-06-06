import { useState } from 'react';
import { validateName, validatePhone, validatePincode, validateAddress, validateRequired } from '@/utils/validators';

export default function AddressForm({ onSubmit, initialData, onCancel }) {
  const [form, setForm] = useState(initialData || {
    name: '', phone: '', pincode: '', address: '', city: '', state: '', landmark: '', type: 'Home',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    errs.name = validateName(form.name);
    errs.phone = validatePhone(form.phone);
    errs.pincode = validatePincode(form.pincode);
    errs.address = validateAddress(form.address);
    errs.city = validateRequired(form.city, 'City');
    errs.state = validateRequired(form.state, 'State');
    const filtered = Object.fromEntries(Object.entries(errs).filter(([_, v]) => v));
    setErrors(filtered);
    return Object.keys(filtered).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-flipkart-gray-500 mb-1">Full Name *</label>
          <input name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Enter full name" />
          {errors.name && <p className="text-xs text-flipkart-red mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-flipkart-gray-500 mb-1">Phone *</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="10-digit number" />
          {errors.phone && <p className="text-xs text-flipkart-red mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-flipkart-gray-500 mb-1">Pincode *</label>
          <input name="pincode" value={form.pincode} onChange={handleChange} className="input-field" placeholder="6-digit pincode" />
          {errors.pincode && <p className="text-xs text-flipkart-red mt-1">{errors.pincode}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-flipkart-gray-500 mb-1">Landmark</label>
          <input name="landmark" value={form.landmark} onChange={handleChange} className="input-field" placeholder="Near..." />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-flipkart-gray-500 mb-1">Address *</label>
        <textarea name="address" value={form.address} onChange={handleChange} rows="3" className="input-field resize-none" placeholder="House No., Building, Street, Area" />
        {errors.address && <p className="text-xs text-flipkart-red mt-1">{errors.address}</p>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-flipkart-gray-500 mb-1">City *</label>
          <input name="city" value={form.city} onChange={handleChange} className="input-field" placeholder="City" />
          {errors.city && <p className="text-xs text-flipkart-red mt-1">{errors.city}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-flipkart-gray-500 mb-1">State *</label>
          <input name="state" value={form.state} onChange={handleChange} className="input-field" placeholder="State" />
          {errors.state && <p className="text-xs text-flipkart-red mt-1">{errors.state}</p>}
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-flipkart-gray-500 mb-2">Address Type</label>
        <div className="flex gap-4">
          {['Home', 'Work'].map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="type" value={type} checked={form.type === type} onChange={handleChange}
                className="w-4 h-4 text-flipkart-blue focus:ring-flipkart-blue" />
              <span className="text-sm text-flipkart-gray-600">{type}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary">Save Address</button>
        {onCancel && <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>}
      </div>
    </form>
  );
}
