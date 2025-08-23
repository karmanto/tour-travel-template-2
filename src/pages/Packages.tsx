import React, { useState } from 'react';
// import { Link } from 'react-router-dom'; // Removed unused Link import
import SectionHeading from '@/components/common/SectionHeading';
import TourCard from '@/components/common/TourCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'; // Removed unused PaginationEllipsis
import { mockTours } from '@/data/mockData';
import FadeIn from '@/components/animations/FadeIn';
import { Search, MapPin, DollarSign, Clock, Tag } from 'lucide-react';

const ITEMS_PER_PAGE = 6;

const Packages: React.FC = () => {
  const [filters, setFilters] = useState({
    keyword: '',
    destination: 'all',
    priceRange: [0, 5000],
    duration: 'any',
    travelType: 'any',
    tags: [], // Not implemented fully in UI for brevity, but can be added
  });
  const [currentPage, setCurrentPage] = useState(1);

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to first page on filter change
  };

  const filteredTours = mockTours.filter((tour) => {
    const matchesKeyword = tour.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
                           tour.location.toLowerCase().includes(filters.keyword.toLowerCase());
    const matchesDestination = filters.destination === 'all' || tour.location.toLowerCase().includes(filters.destination.toLowerCase());
    const matchesPrice = tour.price >= filters.priceRange[0] && tour.price <= filters.priceRange[1];
    const matchesDuration = filters.duration === 'any' || tour.duration.includes(filters.duration);
    const matchesTravelType = filters.travelType === 'any' || tour.type.toLowerCase() === filters.travelType.toLowerCase();

    return matchesKeyword && matchesDestination && matchesPrice && matchesDuration && matchesTravelType;
  });

  const totalPages = Math.ceil(filteredTours.length / ITEMS_PER_PAGE);
  const paginatedTours = filteredTours.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const uniqueDestinations = [...new Set(mockTours.map(tour => tour.location))];
  const uniqueDurations = [...new Set(mockTours.map(tour => tour.duration))];

  return (
    <div className="bg-light-cream py-20">
      <div className="container">
        <SectionHeading
          title="Our Travel Packages"
          subtitle="Explore a wide range of curated tours and find your next adventure."
        />

        {/* Filters Section */}
        <FadeIn delay={0.2} className="bg-light-cream p-8 rounded-xl shadow-lg mb-12 border border-warm-sand/30">
          <h3 className="text-2xl font-bold text-dark-text mb-6 font-display">Filter Tours</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Keyword Search */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="keyword" className="text-dark-text font-medium">Keyword</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-warm-sand" />
                <Input
                  id="keyword"
                  placeholder="Search by title or location"
                  className="pl-10 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                  value={filters.keyword}
                  onChange={(e) => handleFilterChange('keyword', e.target.value)}
                  aria-label="Search keyword"
                />
              </div>
            </div>

            {/* Destination Select */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="destination" className="text-dark-text font-medium">Destination</label>
              <Select value={filters.destination} onValueChange={(value) => handleFilterChange('destination', value)}>
                <SelectTrigger id="destination" className="rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue">
                  <MapPin className="mr-2 h-4 w-4 text-warm-sand" />
                  <SelectValue placeholder="All Destinations" />
                </SelectTrigger>
                <SelectContent className="bg-light-cream border-warm-sand rounded-lg">
                  <SelectItem value="all">All Destinations</SelectItem>
                  {uniqueDestinations.map(dest => (
                    <SelectItem key={dest} value={dest.toLowerCase()}>{dest}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Range Slider */}
            <div className="flex flex-col space-y-2 lg:col-span-1">
              <label htmlFor="price-range" className="text-dark-text font-medium">Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}</label>
              <div className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-warm-sand" />
                <Slider
                  id="price-range"
                  min={0}
                  max={5000}
                  step={100}
                  value={filters.priceRange}
                  onValueChange={(value) => handleFilterChange('priceRange', value)}
                  className="w-full [&>span:first-child]:h-2 [&>span:first-child]:bg-warm-sand/30 [&>span:first-child>span]:bg-deep-ocean-blue [&>span:last-child]:h-5 [&>span:last-child]:w-5 [&>span:last-child]:border-deep-ocean-blue [&>span:last-child]:bg-light-cream"
                  aria-label="Price range slider"
                />
              </div>
            </div>

            {/* Duration Select */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="duration" className="text-dark-text font-medium">Duration</label>
              <Select value={filters.duration} onValueChange={(value) => handleFilterChange('duration', value)}>
                <SelectTrigger id="duration" className="rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue">
                  <Clock className="mr-2 h-4 w-4 text-warm-sand" />
                  <SelectValue placeholder="Any Duration" />
                </SelectTrigger>
                <SelectContent className="bg-light-cream border-warm-sand rounded-lg">
                  <SelectItem value="any">Any Duration</SelectItem>
                  {uniqueDurations.map(dur => (
                    <SelectItem key={dur} value={dur}>{dur}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Travel Type Select */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="travel-type" className="text-dark-text font-medium">Travel Type</label>
              <Select value={filters.travelType} onValueChange={(value) => handleFilterChange('travelType', value)}>
                <SelectTrigger id="travel-type" className="rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue">
                  <Tag className="mr-2 h-4 w-4 text-warm-sand" />
                  <SelectValue placeholder="Any Type" />
                </SelectTrigger>
                <SelectContent className="bg-light-cream border-warm-sand rounded-lg">
                  <SelectItem value="any">Any Type</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                  <SelectItem value="group">Group</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Reset Filters Button */}
            <div className="flex items-end">
              <Button
                variant="outline"
                className="w-full border-deep-ocean-blue text-deep-ocean-blue hover:bg-deep-ocean-blue hover:text-light-cream rounded-lg"
                onClick={() => setFilters({ keyword: '', destination: 'all', priceRange: [0, 5000], duration: 'any', travelType: 'any', tags: [] })}
              >
                Reset Filters
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Tour List */}
        {paginatedTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedTours.map((tour, index) => (
              <TourCard key={tour.id} tour={tour} delay={0.1 + index * 0.05} />
            ))}
          </div>
        ) : (
          <FadeIn delay={0.3} className="text-center text-dark-text/70 text-xl py-16">
            No tours found matching your criteria.
          </FadeIn>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <FadeIn delay={0.5} className="mt-16">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 hover:text-light-cream disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </PaginationItem>
                {[...Array(totalPages)].map((_, i) => (
                  <PaginationItem key={i}>
                    <PaginationLink
                      onClick={() => setCurrentPage(i + 1)}
                      isActive={currentPage === i + 1}
                      className={currentPage === i + 1 ? 'bg-warm-sand text-dark-text hover:bg-warm-sand/80' : 'text-deep-ocean-blue hover:bg-warm-sand/20'}
                    >
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 hover:text-light-cream disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </FadeIn>
        )}
      </div>
    </div>
  );
};

export default Packages;
