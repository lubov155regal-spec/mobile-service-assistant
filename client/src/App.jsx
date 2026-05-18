import React, { useState } from 'react';
import ServiceList from './components/Services/ServiceList';
import { Search, User } from 'lucide-react';
import RetractableChat from './components/Chat/RetractableChat';
import IntroHint from './components/Layout/IntroHint';

function App() {
  const [recommendedPids, setRecommendedPids] = useState([]);

  const handleRecommendation = (pids) => {
    setRecommendedPids(pids);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header - Will scroll away */}
      <div>
        {/* Navigation */}
        <nav className="bg-white shadow-sm">
          <div className="h-14 max-w-7xl mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="text-orange-500 font-bold text-2xl">orange</div>
              <div className="hidden sm:flex items-center space-x-6">
                <a href="#" className="text-orange-500 font-medium text-sm">Mobilné paušály</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Internet</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-medium text-sm">TV</a>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-1.5 text-gray-500 hover:text-gray-700">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-1.5 text-gray-500 hover:text-gray-700">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </nav>

        {/* Orange brand strip */}
        <div className="bg-orange-500 h-8">
          <div className="max-w-7xl mx-auto px-4 h-full">
            <div className="flex items-center h-full space-x-6">
              <span className="text-white text-sm font-medium">Osobné</span>
              <span className="text-orange-100 text-sm">Firemné</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-2 py-3">
        <div className="flex gap-2">
          {/* Left Column - Intro Hint */}
          <div className="w-1/3 shrink-0 rounded-xl p-10 top-20">
            <div className="sticky  rounded-xl overflow-hidden" style={{ height: 'calc(100vh - 3rem)' }}>
              <div className="bg-white rounded-xl shadow-sm  relative">
                <div className="absolute inset-0">
                  <IntroHint />
                  <RetractableChat onRecommendation={handleRecommendation} />
                </div>
              </div>
            </div>
          </div>

          {/* Center and Right Columns */}
          <div className="flex-1 min-w-0">
            <ServiceList recommendedPids={recommendedPids} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;