// src/components/Services/ServiceSearch.jsx
import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const ServiceSearch = ({ searchQuery, onSearchChange, onToggleFilters }) => (
  <div className="border-b p-4 bg-white">
    <div className="flex items-center gap-4">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Vyhľadať v paušáloch..."
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button 
        onClick={onToggleFilters}
        className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50"
      >
        <SlidersHorizontal className="w-5 h-5" />
        Filtre
      </button>
    </div>
  </div>
);

export default ServiceSearch;