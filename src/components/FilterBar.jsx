import React from 'react';
import Select from './Select';
import Input from './Input';
import Button from './Button';

const FilterBar = ({ filters, onFilterChange, onSearch }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-md mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Select
          placeholder="Service Type"
          value={filters.service}
          onChange={(e) => onFilterChange({ ...filters, service: e.target.value })}
          options={['All', 'Plumber', 'Electrician', 'Carpenter', 'Painter', 'AC Technician', 'Mechanic']}
        />
        
        <Input
          placeholder="Location"
          value={filters.location}
          onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
        />
        
        <Select
          placeholder="Minimum Rating"
          value={filters.rating}
          onChange={(e) => onFilterChange({ ...filters, rating: e.target.value })}
          options={['All', '4+ Stars', '4.5+ Stars']}
        />
        
        <Select
          placeholder="Sort By"
          value={filters.sortBy}
          onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value })}
          options={['Relevance', 'Rating (High to Low)', 'Price (Low to High)', 'Distance']}
        />
      </div>
      
      <div className="mt-4 flex justify-end">
        <Button onClick={onSearch} variant="primary">
          Apply Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterBar;
