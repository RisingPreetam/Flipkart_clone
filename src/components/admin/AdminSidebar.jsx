import { NavLink, useNavigate } from 'react-router-dom';
import { FiGrid, FiBox, FiPackage, FiUsers, FiBarChart2, FiLogOut, FiArrowLeft } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';

const menuItems = [
  { label: 'Dashboard', path: '/admin', icon: FiGrid, end: true },
  { label: 'Products', path: '/admin/products', icon: FiBox },
  { label: 'Orders', path: '/admin/orders', icon: FiPackage },
  { label: 'Users', path: '/admin/users', icon: FiUsers },
];

export default function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="bg-flipkart-gray-900 text-white w-64 min-h-screen shrink-0 hidden lg:block">
      <div className="p-5 border-b border-flipkart-gray-700">
        <h2 className="text-lg font-bold">Admin Panel</h2>
        <p className="text-xs text-flipkart-gray-400 mt-0.5">Flipkart Management</p>
      </div>

      <nav className="py-4">
        {menuItems.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-3 text-sm transition-colors ${
                isActive
                  ? 'bg-flipkart-blue text-white font-semibold'
                  : 'text-flipkart-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-0 left-0 w-64 p-4 border-t border-flipkart-gray-700 space-y-2">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-sm text-flipkart-gray-400 hover:text-white w-full py-2 transition-colors">
          <FiArrowLeft size={16} /> Back to Store
        </button>
        <button onClick={logout} className="flex items-center gap-2 text-sm text-flipkart-red hover:text-red-400 w-full py-2 transition-colors">
          <FiLogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
}
