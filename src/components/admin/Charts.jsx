import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { adminStats } from '@/assets/data/users';
import { formatPrice } from '@/utils/formatters';

export function SalesChart() {
  return (
    <div className="bg-white rounded-sm shadow-card p-5">
      <h3 className="text-sm font-bold text-flipkart-gray-700 mb-4">Monthly Sales</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={adminStats.monthlySales}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
          <Tooltip formatter={(v) => [formatPrice(v), 'Sales']} />
          <Line type="monotone" dataKey="sales" stroke="#2874F0" strokeWidth={3} dot={{ fill: '#2874F0', r: 4 }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RevenueChart() {
  return (
    <div className="bg-white rounded-sm shadow-card p-5">
      <h3 className="text-sm font-bold text-flipkart-gray-700 mb-4">Revenue by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={adminStats.revenueByCategory}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="category" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
          <Tooltip formatter={(v) => [formatPrice(v), 'Revenue']} />
          <Bar dataKey="revenue" fill="#2874F0" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function OrdersChart() {
  return (
    <div className="bg-white rounded-sm shadow-card p-5">
      <h3 className="text-sm font-bold text-flipkart-gray-700 mb-4">Monthly Orders</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={adminStats.monthlySales}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="orders" fill="#FF9F00" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
