import React from 'react';
import { Link } from 'react-router-dom';
import FadeIn from '@/components/animations/FadeIn';

interface Destination {
  id: string;
  image: string;
  alt: string;
  name: string;
  stat: string;
}

interface DestinationCardProps {
  destination: Destination;
  delay?: number;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination, delay = 0 }) => {
  return (
    <FadeIn delay={delay}>
      <Link
        to={`/destinations/${destination.id}`}
        className="block group relative overflow-hidden rounded-xl shadow-lg
                   hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 ease-in-out"
      >
        <div className="relative w-full h-64 overflow-hidden">
          <img
            src={destination.image}
            alt={destination.alt}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean-blue/70 via-transparent to-transparent"></div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-light-cream">
          <h3 className="text-2xl font-bold font-display mb-2 group-hover:text-warm-sand transition-colors duration-300">
            {destination.name}
          </h3>
          <p className="text-light-cream/90 text-lg font-medium">
            {destination.stat}
          </p>
        </div>
        <div className="absolute top-4 right-4 bg-warm-sand text-deep-ocean-blue px-3 py-1 rounded-full text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Explore
        </div>
      </Link>
    </FadeIn>
  );
};

export default DestinationCard;
