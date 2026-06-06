import { NavLink } from 'react-router-dom';
import { FiUser, FiPackage, FiMapPin, FiHeart, FiSettings, FiLogOut } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { getInitials } from '@/utils/formatters';

const menuItems = [
  { label: 'My Profile', path: '/profile', icon: FiUser },
  { label: 'My Orders', path: '/orders', icon: FiPackage },
  { label: 'Saved Addresses', path: '/addresses', icon: FiMapPin },
  { label: 'My Wishlist', path: '/wishlist', icon: FiHeart },
];

export default function DashboardSidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="bg-white rounded-sm shadow-card overflow-hidden w-full lg:w-64 shrink-0">
      {/* Profile header */}
      <div className="p-4 border-b flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-flipkart-blue flex items-center justify-center text-white font-bold text-sm">
          {getInitials(user?.name)}
        </div>
        <div>
          <p className="font-semibold text-sm text-flipkart-gray-700">{user?.name}</p>
          <p className="text-xs text-flipkart-gray-400">{user?.email}</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="py-2">
        {menuItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                isActive
                  ? 'text-flipkart-blue bg-flipkart-blue-light font-semibold border-r-3 border-flipkart-blue'
                  : 'text-flipkart-gray-600 hover:bg-flipkart-gray-50'
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 text-sm text-flipkart-red hover:bg-red-50 w-full transition-colors border-t mt-2"
        >
          <FiLogOut size={16} />
          Logout
        </button>
      </nav>
    </aside>
  );
}
