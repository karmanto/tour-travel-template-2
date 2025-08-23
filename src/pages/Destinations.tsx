import React from 'react';
import SectionHeading from '@/components/common/SectionHeading';
import DestinationCard from '@/components/common/DestinationCard';
import { mockDestinations } from '@/data/mockData';
import FadeIn from '@/components/animations/FadeIn';
import { Globe } from 'lucide-react'; // Removed unused MapPin

const Destinations: React.FC = () => {
  return (
    <div className="bg-light-cream py-20">
      <div className="container">
        <SectionHeading
          title="Explore Our Top Destinations"
          subtitle="Discover breathtaking places and plan your next unforgettable journey with VoyageVista."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockDestinations.map((destination, index) => (
            <DestinationCard key={destination.id} destination={destination} delay={0.1 + index * 0.05} />
          ))}
        </div>

        <FadeIn delay={0.5} className="text-center mt-16">
          <p className="text-dark-text/70 text-xl mb-6">
            Can't find your dream destination? We offer custom tour planning!
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg shadow-lg
                       bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 transition-all duration-300"
          >
            <Globe className="h-6 w-6 mr-3" />
            Plan a Custom Trip
          </a>
        </FadeIn>
      </div>
    </div>
  );
};

export default Destinations;
