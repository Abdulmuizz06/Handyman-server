import React, { useState, useMemo } from 'react';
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
    console.log('Applying filters:', filters);
  };

  const filteredArtisans = useMemo(() => {
    return artisans
      .filter((a) => {
        if (filters.service && !a.services?.includes(filters.service)) return false;
        if (filters.location && !a.location?.toLowerCase().includes(filters.location.toLowerCase())) return false;
        if (filters.rating) {
          const minRating = Number(filters.rating) || 0;
          if ((a.rating || 0) < minRating) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (filters.sortBy === 'distance') return (a.distance || 0) - (b.distance || 0);
        return 0;
      });
  }, [filters]);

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
            Showing <span className="font-semibold text-foreground">{filteredArtisans.length}</span> artisans
          </p>
        </div>

        {filteredArtisans.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No artisans found matching your filters.</p>
            <p className="text-sm text-muted-foreground mt-2">Try clearing filters or broadening your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtisans.map((artisan) => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Services;