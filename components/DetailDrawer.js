import { X } from 'lucide-react';

const DetailDrawer = ({ item, onClose }) => {
  if (!item) return null;
  
  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-2xl z-50 overflow-y-auto">
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Post Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-600">Date</label>
            <p className="text-gray-900">{item.date}</p>
          </div>
          
          <div>
            <label className="text-sm font-semibold text-gray-600">Platform</label>
            <p className="text-gray-900">{item.platform}</p>
          </div>
          
          <div>
            <label className="text-sm font-semibold text-gray-600">Author</label>
            <p className="text-gray-900">{item.author}</p>
          </div>
          
          <div>
            <label className="text-sm font-semibold text-gray-600">Sentiment</label>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded text-sm ${
                item.sentiment === 'Positive' ? 'bg-green-100 text-green-800' :
                item.sentiment === 'Negative' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {item.sentiment}
              </span>
              <span className="text-sm text-gray-600">Score: {item.score}</span>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-semibold text-gray-600">Full Content</label>
            <p className="text-gray-900 mt-2 leading-relaxed">{item.full}</p>
          </div>
          
          <div className="pt-4 border-t flex gap-2">
            <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Tag
            </button>
            <button className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300">
              Flag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailDrawer;