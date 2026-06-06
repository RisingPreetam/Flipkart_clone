import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

export default function Modal({ isOpen, onClose, title, children, size = 'default' }) {
  const sizeClasses = {
    small: 'max-w-md',
    default: 'max-w-lg',
    large: 'max-w-2xl',
    full: 'max-w-4xl',
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="overlay" onClick={onClose} />
      <div className={`relative bg-white rounded-sm shadow-modal w-full ${sizeClasses[size]} max-h-[90vh] overflow-y-auto animate-scale-in z-50`}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b sticky top-0 bg-white z-10">
            <h2 className="text-lg font-semibold text-flipkart-gray-700">{title}</h2>
            <button onClick={onClose} className="p-1 text-flipkart-gray-400 hover:text-flipkart-gray-600 hover:bg-flipkart-gray-100 rounded-full transition-colors">
              <FiX size={20} />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
