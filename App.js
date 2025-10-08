import { useState } from 'react';
import { Home, MessageSquare, TrendingUp, FileText } from 'lucide-react';
import TopBar from './components/TopBar';
import Sidebar from './components/SideBar';
import DetailDrawer from './components/DetailDrawer';
import DashboardPage from './pages/DashboardPage';
import SentimentPage from './pages/SentimentPage';
import ForecastPage from './pages/ForecastPage';
import ContentPage from './pages/ContentPage';

export default function App() {
  const [route, setRoute] = useState('dashboard');
  const [dateRange, setDateRange] = useState('Last 30 days');
  const [platform, setPlatform] = useState('All Platforms');
  const [selectedItem, setSelectedItem] = useState(null);

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'sentiment', icon: MessageSquare, label: 'Sentiment' },
    { id: 'forecast', icon: TrendingUp, label: 'Forecast' },
    { id: 'content', icon: FileText, label: 'Content' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar dateRange={dateRange} platform={platform} setPlatform={setPlatform} />

      <div className="flex">
        <Sidebar route={route} setRoute={setRoute} navItems={navItems} />

        <div className="flex-1 p-6 overflow-auto">
          {route === 'dashboard' && (
            <DashboardPage
              dateRange={dateRange}
              setDateRange={setDateRange}
              platform={platform}
              setPlatform={setPlatform}
            />
          )}

          {route === 'sentiment' && (
            <SentimentPage
              dateRange={dateRange}
              setDateRange={setDateRange}
              platform={platform}
              setPlatform={setPlatform}
            />
          )}

          {route === 'forecast' && (
            <ForecastPage
              dateRange={dateRange}
              setDateRange={setDateRange}
              platform={platform}
              setPlatform={setPlatform}
            />
          )}

          {route === 'content' && (
            <ContentPage
              dateRange={dateRange}
              setDateRange={setDateRange}
              platform={platform}
              setPlatform={setPlatform}
              setSelectedItem={setSelectedItem}
            />
          )}
        </div>
      </div>

      {selectedItem && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSelectedItem(null)}
          />
          <DetailDrawer item={selectedItem} onClose={() => setSelectedItem(null)} />
        </>
      )}
    </div>
  );
}