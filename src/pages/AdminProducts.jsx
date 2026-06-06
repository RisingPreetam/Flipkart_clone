import { useState } from 'react';
import { FiEdit2, FiTrash2, FiPlus, FiSearch } from 'react-icons/fi';
import { products } from '@/assets/data/products';
import { formatPrice } from '@/utils/formatters';
import Modal from '@/components/common/Modal';

export default function AdminProducts() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-flipkart-gray-800">Products</h1>
          <p className="text-sm text-flipkart-gray-400">{products.length} total products</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <FiPlus size={16} /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-sm shadow-card p-4">
        <div className="relative mb-4 max-w-sm">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-gray-400" size={16} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..."
            className="input-field pl-10" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-flipkart-gray-50">
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Product</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Price</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Rating</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Stock</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 20).map((p) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-flipkart-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 object-contain bg-flipkart-gray-50 rounded" />
                      <div>
                        <p className="font-medium text-flipkart-gray-700 text-clamp-1">{p.name}</p>
                        <p className="text-xs text-flipkart-gray-400">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-flipkart-gray-500 capitalize">{p.category.replace('-', ' ')}</td>
                  <td className="py-3 px-4 font-semibold text-flipkart-gray-700">{formatPrice(p.price)}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${p.rating >= 4 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {p.rating}★
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`badge ${p.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {p.inStock ? 'In Stock' : 'Out'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-flipkart-gray-400 hover:text-flipkart-blue"><FiEdit2 size={14} /></button>
                      <button className="p-1.5 text-flipkart-gray-400 hover:text-flipkart-red"><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Product" size="large">
        <p className="text-sm text-flipkart-gray-400">Product form would go here. This is a frontend demo — connect to your API to make it functional.</p>
      </Modal>
    </div>
  );
}
