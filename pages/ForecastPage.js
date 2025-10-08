import { useState } from 'react';
import { AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import FilterBar from '../components/FilterBar';
import { forecastData } from '../data/mockData';

const ForecastPage = ({ dateRange, setDateRange, platform, setPlatform }) => {
  const [forecastHorizon, setForecastHorizon] = useState('30');
  
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Engagement Forecast</h1>
      
      <FilterBar
        dateRange={dateRange}
        setDateRange={setDateRange}
        platform={platform}
        setPlatform={setPlatform}
      />

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Forecast (Next {forecastHorizon} Days)</h3>
          <select
            value={forecastHorizon}
            onChange={(e) => setForecastHorizon(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm"
          >
            <option value="7">7 Days</option>
            <option value="14">14 Days</option>
            <option value="30">30 Days</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="upper" stroke="#d1d5db" fill="#f3f4f6" strokeDasharray="5 5" />
            <Area type="monotone" dataKey="lower" stroke="#d1d5db" fill="#ffffff" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="forecast" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ForecastPage;