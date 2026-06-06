import { mockOrders } from '@/assets/data/users';
import { formatPrice, formatDate } from '@/utils/formatters';
import { ORDER_STATUSES } from '@/utils/constants';

export default function AdminOrders() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-flipkart-gray-800">Orders</h1>
        <p className="text-sm text-flipkart-gray-400">{mockOrders.length} total orders</p>
      </div>

      <div className="bg-white rounded-sm shadow-card p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-flipkart-gray-50">
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Order ID</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Items</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Total</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Payment</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((order) => {
                const status = ORDER_STATUSES[order.status] || { label: order.status, color: 'bg-gray-100 text-gray-800' };
                return (
                  <tr key={order.id} className="border-b last:border-0 hover:bg-flipkart-gray-50">
                    <td className="py-3 px-4 font-medium text-flipkart-gray-700">{order.id}</td>
                    <td className="py-3 px-4 text-flipkart-gray-500">{order.items.length} item(s)</td>
                    <td className="py-3 px-4 text-flipkart-gray-500">{formatDate(order.date)}</td>
                    <td className="py-3 px-4 font-semibold text-flipkart-gray-700">{formatPrice(order.total)}</td>
                    <td className="py-3 px-4 text-flipkart-gray-500">{order.paymentMethod}</td>
                    <td className="py-3 px-4">
                      <select defaultValue={order.status} className="text-xs border rounded px-2 py-1 focus:outline-none focus:border-flipkart-blue">
                        {Object.entries(ORDER_STATUSES).map(([key, val]) => (
                          <option key={key} value={key}>{val.label}</option>
                        ))}
                      </select>
                    </td>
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
