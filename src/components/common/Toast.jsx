import { FiCheck, FiX, FiInfo, FiAlertTriangle } from 'react-icons/fi';
import { useToast } from '@/context/ToastContext';

const icons = {
  success: <FiCheck size={18} />,
  error: <FiX size={18} />,
  info: <FiInfo size={18} />,
  warning: <FiAlertTriangle size={18} />,
};

const styles = {
  success: 'bg-flipkart-green text-white',
  error: 'bg-flipkart-red text-white',
  info: 'bg-flipkart-blue text-white',
  warning: 'bg-flipkart-orange text-white',
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${styles[toast.type]} flex items-center gap-3 px-4 py-3 rounded-sm shadow-modal animate-slide-in-right`}
        >
          {icons[toast.type]}
          <span className="text-sm font-medium flex-1">{toast.message}</span>
          <button onClick={() => dismissToast(toast.id)} className="hover:opacity-70 transition-opacity">
            <FiX size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
