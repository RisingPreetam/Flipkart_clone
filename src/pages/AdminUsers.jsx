import { users } from '@/assets/data/users';
import { formatDate } from '@/utils/formatters';

export default function AdminUsers() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-flipkart-gray-800">Users</h1>
        <p className="text-sm text-flipkart-gray-400">{users.length} registered users</p>
      </div>

      <div className="bg-white rounded-sm shadow-card p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-flipkart-gray-50">
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">User</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Phone</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Role</th>
                <th className="text-left py-3 px-4 font-semibold text-flipkart-gray-500">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b last:border-0 hover:bg-flipkart-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                      <span className="font-medium text-flipkart-gray-700">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-flipkart-gray-500">{user.email}</td>
                  <td className="py-3 px-4 text-flipkart-gray-500">{user.phone}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-flipkart-gray-500">{formatDate(user.joinDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
