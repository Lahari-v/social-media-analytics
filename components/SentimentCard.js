import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const SentimentCard = ({ data }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <h3 className="text-lg font-semibold mb-4">Sentiment Distribution</h3>
    <div className="flex items-center justify-center">
      <ResponsiveContainer width={200} height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" cx="50%" cy="50%" innerRadius={60} outerRadius={80}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="ml-6">
        {data.map((item, i) => (
          <div key={i} className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
            <span className="text-sm text-gray-700">{item.name}: {item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default SentimentCard;