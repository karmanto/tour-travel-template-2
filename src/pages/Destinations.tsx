import React from 'react';
import SectionHeading from '@/components/common/SectionHeading';
import { mockDestinations } from '@/data/mockData';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { MapPin, Globe } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

const Destinations: React.FC = () => {
  return (
    <div className="bg-light-cream py-20">
      <div className="container">
        <SectionHeading
          title="Explore Our Destinations"
          subtitle="Discover breathtaking places around the globe, each offering unique experiences."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockDestinations.map((destination, index) => (
            <FadeIn key={destination.id} delay={0.1 + index * 0.05}>
              <Link to={`/destinations/${destination.id}`} className="block group h-full">
                <Card className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full border-warm-sand/30 bg-light-cream">
                  <CardHeader className="p-0 relative">
                    <AspectRatio ratio={4 / 3}>
                      <img
                        src={destination.image}
                        alt={destination.alt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </AspectRatio>
                  </CardHeader>
                  <CardContent className="p-6 flex-grow text-center">
                    <CardTitle className="text-2xl font-bold text-dark-text mb-2 font-display group-hover:text-deep-ocean-blue transition-colors">
                      {destination.name}
                    </CardTitle>
                    <p className="flex items-center justify-center text-warm-sand/80 text-sm">
                      <Globe className="h-4 w-4 mr-2 text-warm-sand" /> {destination.stat}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Destinations;
