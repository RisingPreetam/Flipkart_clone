export default function Button({ children, variant = 'primary', size = 'default', className = '', disabled = false, loading = false, ...props }) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    orange: 'btn-orange',
    ghost: 'text-flipkart-gray-600 hover:bg-flipkart-gray-100 px-4 py-2 rounded-sm transition-colors',
    danger: 'bg-flipkart-red text-white font-semibold px-6 py-2.5 rounded-sm hover:bg-red-600 transition-all',
  };

  const sizes = {
    small: 'text-xs px-3 py-1.5',
    default: '',
    large: 'text-base px-8 py-3',
  };

  return (
    <button
      className={`${variants[variant]} ${sizes[size]} ${className} inline-flex items-center justify-center gap-2 
                  ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}
