import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { formatNumber } from '@/utils/formatters';

export default function StatsCard({ title, value, icon: Icon, trend, trendValue, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-50 text-flipkart-blue',
    green: 'bg-green-50 text-flipkart-green',
    orange: 'bg-orange-50 text-flipkart-orange',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <div className="bg-white rounded-sm shadow-card p-5 hover:shadow-card-hover transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-flipkart-gray-400 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-flipkart-gray-800 mt-2">
            {typeof value === 'number' ? formatNumber(value) : value}
          </p>
          {trend && (
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend === 'up' ? 'text-flipkart-green' : 'text-flipkart-red'}`}>
              {trend === 'up' ? <FiTrendingUp size={14} /> : <FiTrendingDown size={14} />}
              {trendValue}
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg ${colors[color]} flex items-center justify-center`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}
