import { Link } from 'react-router-dom';

export default function EmptyState({ icon, title, description, actionLabel, actionHref, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in-up">
      {icon && <div className="text-6xl mb-4">{icon}</div>}
      <h3 className="text-xl font-semibold text-flipkart-gray-700 mb-2">{title}</h3>
      {description && <p className="text-sm text-flipkart-gray-400 mb-6 max-w-md">{description}</p>}
      {actionLabel && actionHref && (
        <Link to={actionHref} className="btn-primary">{actionLabel}</Link>
      )}
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary">{actionLabel}</button>
      )}
    </div>
  );
}
