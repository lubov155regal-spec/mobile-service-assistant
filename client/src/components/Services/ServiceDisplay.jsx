// src/components/Services/ServiceDisplay.jsx
import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import ServiceList from './ServiceList';
import ServiceSearch from './ServiceSearch';

const ServiceDisplay = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showFilters, setShowFilters] = React.useState(false);

  return (
    <div className="flex flex-col h-full">
      <ServiceSearch 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleFilters={() => setShowFilters(!showFilters)}
      />
      <ServiceList searchQuery={searchQuery} />
    </div>
  );
};

export default ServiceDisplay;



