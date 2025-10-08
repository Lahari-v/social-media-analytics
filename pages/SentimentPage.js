import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import FilterBar from '../components/FilterBar';
import SentimentCard from '../components/SentimentCard';
import { trendData, sentimentData } from '../data/mockData';

const SentimentPage = ({ dateRange, setDateRange, platform, setPlatform }) => (
  <div>
    <h1 className="text-2xl font-bold mb-6">Sentiment Analysis</h1>
    
    <FilterBar
      dateRange={dateRange}
      setDateRange={setDateRange}
      platform={platform}
      setPlatform={setPlatform}
    />

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <SentimentCard data={sentimentData} />
      
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Sentiment Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sentiment" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default SentimentPage;