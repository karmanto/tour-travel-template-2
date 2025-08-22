import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Clock, Users } from 'lucide-react';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Skeleton } from '@/components/ui/skeleton';
import FadeIn from '@/components/animations/FadeIn';

interface TourCardProps {
  tour: {
    id: string;
    image: string;
    imageAlt: string;
    badge: string;
    title: string;
    location: string;
    excerpt: string;
    price: number;
    duration: string;
    maxPeople: number;
  };
  delay?: number;
}

const TourCard: React.FC<TourCardProps> = ({ tour, delay = 0 }) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);

  return (
    <FadeIn delay={delay} className="h-full">
      <Card className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full border-warm-sand/30 bg-light-cream">
        <CardHeader className="p-0 relative">
          <AspectRatio ratio={4 / 3}>
            {!imageLoaded && <Skeleton className="absolute inset-0 w-full h-full" />}
            <img
              src={tour.image}
              alt={tour.imageAlt}
              className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
            />
          </AspectRatio>
          <Badge className="absolute top-4 left-4 bg-deep-ocean-blue text-light-cream px-3 py-1 rounded-full text-sm font-medium">
            {tour.badge}
          </Badge>
        </CardHeader>
        <CardContent className="p-6 flex-grow">
          <CardTitle className="text-2xl font-bold text-dark-text mb-2 font-display">
            <Link to={`/packages/${tour.id}`} className="hover:text-deep-ocean-blue transition-colors">
              {tour.title}
            </Link>
          </CardTitle>
          <p className="flex items-center text-warm-sand/80 text-sm mb-3">
            <MapPin className="h-4 w-4 mr-2 text-warm-sand" /> {tour.location}
          </p>
          <p className="text-dark-text/70 text-base line-clamp-1 mb-4">
            {tour.excerpt}
          </p>
          <div className="flex items-center justify-between text-dark-text/80 text-sm">
            <span className="flex items-center">
              <Clock className="h-4 w-4 mr-1 text-warm-sand" /> {tour.duration}
            </span>
            <span className="flex items-center">
              <Users className="h-4 w-4 mr-1 text-warm-sand" /> {tour.maxPeople} People
            </span>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center p-6 border-t border-warm-sand/20 bg-light-cream/50">
          <span className="text-3xl font-bold text-deep-ocean-blue font-display">
            ${tour.price.toLocaleString()}
          </span>
          <Link to={`/packages/${tour.id}`}>
            <Button variant="ghost" className="text-deep-ocean-blue hover:bg-deep-ocean-blue/10 hover:text-deep-ocean-blue transition-colors group">
              View Details <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </FadeIn>
  );
};

export default TourCard;
