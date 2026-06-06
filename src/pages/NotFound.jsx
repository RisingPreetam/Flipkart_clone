import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in-up">
      <p className="text-8xl mb-4">🔍</p>
      <h1 className="text-4xl font-bold text-flipkart-gray-800 mb-2">404</h1>
      <p className="text-lg text-flipkart-gray-500 mb-6">Page not found. The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary">Go to Homepage</Link>
    </div>
  );
}
