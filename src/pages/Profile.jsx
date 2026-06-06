import { useState } from 'react';
import { FiEdit2, FiSave, FiX } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { getInitials } from '@/utils/formatters';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });

  const handleSave = async () => {
    await updateProfile(form);
    setEditing(false);
  };

  return (
    <div className="bg-white rounded-sm shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-bold text-flipkart-gray-700">Personal Information</h1>
        <button onClick={() => setEditing(!editing)} className="flex items-center gap-1.5 text-sm font-medium text-flipkart-blue hover:underline">
          {editing ? <><FiX size={14} /> Cancel</> : <><FiEdit2 size={14} /> Edit</>}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-24 h-24 rounded-full bg-flipkart-blue flex items-center justify-center text-white text-2xl font-bold shrink-0">
          {getInitials(user?.name)}
        </div>

        <div className="flex-1 space-y-4 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-flipkart-gray-400 mb-1">Full Name</label>
              {editing ? (
                <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="input-field" />
              ) : (
                <p className="text-sm font-medium text-flipkart-gray-700 py-2">{user?.name}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-flipkart-gray-400 mb-1">Email</label>
              {editing ? (
                <input value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="input-field" />
              ) : (
                <p className="text-sm font-medium text-flipkart-gray-700 py-2">{user?.email}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-flipkart-gray-400 mb-1">Phone</label>
              {editing ? (
                <input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className="input-field" />
              ) : (
                <p className="text-sm font-medium text-flipkart-gray-700 py-2">{user?.phone || 'Not set'}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-flipkart-gray-400 mb-1">Member Since</label>
              <p className="text-sm font-medium text-flipkart-gray-700 py-2">{user?.joinDate || 'N/A'}</p>
            </div>
          </div>

          {editing && (
            <button onClick={handleSave} className="btn-primary flex items-center gap-2">
              <FiSave size={16} /> Save Changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
