import { LineChart, Line, ResponsiveContainer } from 'recharts';

const KPICard = ({ title, value, change, trend }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="text-sm text-gray-600 mb-2">{title}</div>
    <div className="flex items-end justify-between">
      <div>
        <div className="text-3xl font-bold text-gray-900">{value.toLocaleString()}</div>
        <div className={`text-sm mt-1 ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
        </div>
      </div>
      <div className="w-20 h-12">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trend.map((v, i) => ({ v }))}>
            <Line type="monotone" dataKey="v" stroke={change >= 0 ? '#10b981' : '#ef4444'} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default KPICard;