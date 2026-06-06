import { Outlet } from 'react-router-dom';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-flipkart-gray-100">
      <Navbar />
      <main className="flex-1 page-container py-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <DashboardSidebar />
          <div className="flex-1 min-w-0">
            <Outlet />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
