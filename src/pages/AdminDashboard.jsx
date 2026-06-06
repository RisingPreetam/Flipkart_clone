import { FiDollarSign, FiShoppingBag, FiBox, FiUsers } from 'react-icons/fi';
import StatsCard from '@/components/admin/StatsCard';
import { SalesChart, RevenueChart, OrdersChart } from '@/components/admin/Charts';
import { adminStats } from '@/assets/data/users';
import { formatPrice, formatDate } from '@/utils/formatters';
import { ORDER_STATUSES } from '@/utils/constants';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-flipkart-gray-800">Dashboard</h1>
        <p className="text-sm text-flipkart-gray-400 mt-1">Overview of your store performance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Revenue" value={`₹${(adminStats.totalRevenue / 100000).toFixed(1)}L`} icon={FiDollarSign} color="green" trend="up" trendValue="+12.5% from last month" />
        <StatsCard title="Total Orders" value={adminStats.totalOrders} icon={FiShoppingBag} color="blue" trend="up" trendValue="+8.2% from last month" />
        <StatsCard title="Total Products" value={adminStats.totalProducts} icon={FiBox} color="orange" />
        <StatsCard title="Total Users" value={adminStats.totalUsers} icon={FiUsers} color="purple" trend="up" trendValue="+15.3% from last month" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SalesChart />
        <RevenueChart />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-sm shadow-card p-5">
        <h3 className="text-sm font-bold text-flipkart-gray-700 mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-flipkart-gray-400 font-semibold">Order ID</th>
                <th className="text-left py-3 px-4 text-flipkart-gray-400 font-semibold">Customer</th>
                <th className="text-left py-3 px-4 text-flipkart-gray-400 font-semibold">Date</th>
                <th className="text-left py-3 px-4 text-flipkart-gray-400 font-semibold">Total</th>
                <th className="text-left py-3 px-4 text-flipkart-gray-400 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {adminStats.recentOrders.map((order) => {
                const status = ORDER_STATUSES[order.status] || { label: order.status, color: 'bg-gray-100 text-gray-800' };
                return (
                  <tr key={order.id} className="border-b last:border-0 hover:bg-flipkart-gray-50">
                    <td className="py-3 px-4 font-medium text-flipkart-gray-700">{order.id}</td>
                    <td className="py-3 px-4 text-flipkart-gray-600">{order.customer}</td>
                    <td className="py-3 px-4 text-flipkart-gray-500">{formatDate(order.date)}</td>
                    <td className="py-3 px-4 font-semibold text-flipkart-gray-700">{formatPrice(order.total)}</td>
                    <td className="py-3 px-4"><span className={`badge ${status.color}`}>{status.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
