export default function Loader({ size = 'default', text = 'Loading...' }) {
  const sizeClasses = {
    small: 'w-6 h-6',
    default: 'w-10 h-10',
    large: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className={`${sizeClasses[size]} border-4 border-flipkart-gray-200 border-t-flipkart-blue rounded-full animate-spin`} />
      {text && <p className="text-sm text-flipkart-gray-400">{text}</p>}
    </div>
  );
}
