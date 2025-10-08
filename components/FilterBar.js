import { Calendar, Filter, Download } from 'lucide-react';

const FilterBar = ({ dateRange, setDateRange, platform, setPlatform }) => (
  <div className="bg-white rounded-lg shadow p-4 mb-6">
    <div className="flex flex-wrap gap-4 items-center">
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-500" />
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 text-sm"
        >
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>Custom range</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-gray-500" />
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 text-sm"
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

export default FilterBar;