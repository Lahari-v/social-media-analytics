import { Calendar } from 'lucide-react';

const TopBar = ({ dateRange, platform, setPlatform }) => (
  <div className="bg-white shadow-sm border-b">
    <div className="flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-4">
        <div className="text-xl font-bold text-blue-600">Analytics</div>
        <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          {dateRange}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="hidden md:block border border-gray-300 rounded px-3 py-2 text-sm"
        >
          <option>All Platforms</option>
          <option>Twitter</option>
          <option>YouTube</option>
          <option>Instagram</option>
          <option>LinkedIn</option>
        </select>
        
      </div>
    </div>
  </div>
);

export default TopBar;