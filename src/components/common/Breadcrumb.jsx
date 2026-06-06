import { Link } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';

export default function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-1 text-sm py-3 overflow-x-auto hide-scrollbar">
      <Link to="/" className="text-flipkart-gray-400 hover:text-flipkart-blue transition-colors shrink-0">
        <FiHome size={14} />
      </Link>
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1 shrink-0">
          <FiChevronRight size={12} className="text-flipkart-gray-300" />
          {index === items.length - 1 ? (
            <span className="text-flipkart-gray-600 font-medium text-clamp-1">{item.label}</span>
          ) : (
            <Link to={item.href} className="text-flipkart-gray-400 hover:text-flipkart-blue transition-colors">
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
