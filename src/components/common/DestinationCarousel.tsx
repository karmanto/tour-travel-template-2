import React from 'react';
import { Link } from 'react-router-dom';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import FadeIn from '@/components/animations/FadeIn';

interface DestinationCarouselProps {
  destinations: {
    id: string;
    image: string;
    alt: string;
    name: string;
    stat: string;
  }[];
}

const DestinationCarousel: React.FC<DestinationCarouselProps> = ({ destinations }) => {
  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full max-w-6xl mx-auto"
    >
      <CarouselContent className="-ml-4">
        {destinations.map((destination, index) => (
          <CarouselItem key={destination.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
            <FadeIn delay={0.1 + index * 0.05}>
              <Link to={`/destinations/${destination.id}`} className="block group">
                <div className="flex flex-col items-center text-center p-4">
                  <Avatar className="h-32 w-32 mb-4 border-4 border-warm-sand group-hover:border-deep-ocean-blue transition-colors duration-300 shadow-md">
                    <AvatarImage src={destination.image} alt={destination.alt} className="object-cover" />
                    <AvatarFallback className="bg-deep-ocean-blue text-light-cream text-xl font-semibold">{destination.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold text-dark-text group-hover:text-deep-ocean-blue transition-colors font-display">
                    {destination.name}
                  </h3>
                  <p className="text-warm-sand/80 text-sm">{destination.stat}</p>
                </div>
              </Link>
            </FadeIn>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-[-50px] hidden md:flex bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 hover:text-light-cream border-none" />
      <CarouselNext className="right-[-50px] hidden md:flex bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 hover:text-light-cream border-none" />
    </Carousel>
  );
};

export default DestinationCarousel;
