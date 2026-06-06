import { Outlet, Link } from 'react-router-dom';
import Logo from '@/components/common/Logo';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-flipkart-gray-100 flex flex-col">
      <header className="bg-flipkart-blue py-3 shadow-nav">
        <div className="page-container">
          <Link to="/"><Logo /></Link>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center py-8 px-4">
        <Outlet />
      </main>
    </div>
  );
}
