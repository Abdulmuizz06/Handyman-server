import React, { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import PageHeader from '../components/PageHeader';
import FilterBar from '../components/FilterBar';
import ArtisanCard from '../components/ArtisanCard';
import { artisans } from '../data/artisans';

const Services = () => {
  const [filters, setFilters] = useState({
    service: '',
    location: '',
    rating: '',
    sortBy: '',
  });

  const handleSearch = () => {
    // TODO: connect to API
    console.log('Applying filters:', filters);
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <PageHeader
          title="Find Technicians"
          subtitle="Browse and connect with skilled professionals in your area"
        />

        <FilterBar
          filters={filters}
          onFilterChange={setFilters}
          onSearch={handleSearch}
        />

        <div className="mb-4">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{artisans.length}</span> artisans
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artisans.map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Services;
