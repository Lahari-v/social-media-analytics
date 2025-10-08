import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import KPICard from '../components/KPICard';
import FilterBar from '../components/FilterBar';
import SentimentCard from '../components/SentimentCard';
import { kpiData, trendData, sentimentData, socialMetrics, crossPlatformData, platformTrendData } from '../data/mockData';

const DashboardPage = ({ dateRange, setDateRange, platform, setPlatform }) => (
  <div>
    <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
    
    <FilterBar
      dateRange={dateRange}
      setDateRange={setDateRange}
      platform={platform}
      setPlatform={setPlatform}
    />

    {/* Original KPI Cards */}
    {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <KPICard title="Total Engagement" {...kpiData.totalEngagement} />
      <KPICard title="Avg Sentiment" {...kpiData.avgSentiment} />
      <KPICard title="Total Posts" {...kpiData.totalPosts} />
      <KPICard title="Active Users" {...kpiData.activeUsers} />
    </div> */}

    {/* Social Metrics Overview */}
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-4">Social Metrics Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Followers" {...socialMetrics.followers} />
        <KPICard title="Total Likes" {...socialMetrics.likes} />
        <KPICard title="Total Comments" {...socialMetrics.comments} />
        <KPICard title="Total Reach" {...socialMetrics.reach} />
      </div>
    </div>

    {/* Engagement Trend */}
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-lg font-semibold mb-4">Engagement Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="engagement" stroke="#3b82f6" fill="#93c5fd" />
        </AreaChart>
      </ResponsiveContainer>
    </div>

    {/* Cross-Platform Analysis */}
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-4">Cross-Platform Analysis</h2>
      
      {/* Platform Metrics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Views & Engagement */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Views & Engagement by Platform</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={crossPlatformData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="platform" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="views" fill="#3b82f6" name="Views" />
              <Bar dataKey="likes" fill="#10b981" name="Likes" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Comments & Sentiment */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Comments & Sentiment Score</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={crossPlatformData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="platform" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="comments" fill="#f59e0b" name="Comments" />
              <Bar yAxisId="right" dataKey="sentiment" fill="#8b5cf6" name="Sentiment Score" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Platform Comparison Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Platform Performance Summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Platform</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600">Views</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600">Likes</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600">Comments</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600">Engagement Rate</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600">Sentiment</th>
              </tr>
            </thead>
            <tbody>
              {crossPlatformData.map((item, index) => {
                const engagementRate = (((item.likes + item.comments) / item.views) * 100).toFixed(2);
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm font-medium text-gray-900">{item.platform}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-sm text-gray-900">
                      {item.views.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right text-sm text-gray-900">
                      {item.likes.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right text-sm text-gray-900">
                      {item.comments.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                      {engagementRate}%
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.sentiment >= 75 ? 'bg-green-100 text-green-800' :
                        item.sentiment >= 65 ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {item.sentiment}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Platform Trend Over Time */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Platform Engagement Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={platformTrendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Twitter" stroke="#1DA1F2" strokeWidth={2} />
            <Line type="monotone" dataKey="YouTube" stroke="#4267B2" strokeWidth={2} />
            <Line type="monotone" dataKey="Instagram" stroke="#E4405F" strokeWidth={2} />
            <Line type="monotone" dataKey="LinkedIn" stroke="#0077B5" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>

    {/* Sentiment Distribution */}
    <SentimentCard data={sentimentData} />
  </div>
);

export default DashboardPage;