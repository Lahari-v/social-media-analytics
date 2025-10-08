import { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import FilterBar from '../components/FilterBar';
import { commentsData } from '../data/mockData';

const ContentPage = ({ dateRange, setDateRange, platform, setPlatform, setSelectedItem }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  const itemsPerPage = 10;
  const filteredComments = commentsData.filter(c => 
    c.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.preview.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const paginatedComments = filteredComments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredComments.length / itemsPerPage);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Content & Comments</h1>
      
      <FilterBar
        dateRange={dateRange}
        setDateRange={setDateRange}
        platform={platform}
        setPlatform={setPlatform}
      />

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search comments..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Platform</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Author</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Sentiment</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600">Preview</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {paginatedComments.map((comment) => (
                <tr key={comment.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{comment.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{comment.platform}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{comment.author}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      comment.sentiment === 'Positive' ? 'bg-green-100 text-green-800' :
                      comment.sentiment === 'Negative' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {comment.sentiment}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-md truncate">{comment.preview}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedItem(comment)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
            {Math.min(currentPage * itemsPerPage, filteredComments.length)} of{' '}
            {filteredComments.length} results
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded text-sm disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border rounded text-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentPage;