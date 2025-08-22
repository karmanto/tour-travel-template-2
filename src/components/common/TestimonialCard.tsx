import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

interface TestimonialCardProps {
  testimonial: {
    id: string;
    name: string;
    photo: string;
    rating: number;
    quote: string;
  };
  delay?: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, delay = 0 }) => {
  return (
    <FadeIn delay={delay} className="h-full">
      <Card className="bg-light-cream border-warm-sand/30 shadow-md rounded-xl p-6 flex flex-col items-center text-center h-full">
        <Avatar className="h-20 w-20 mb-4 border-4 border-deep-ocean-blue shadow-md">
          <AvatarImage src={testimonial.photo} alt={testimonial.name} className="object-cover" />
          <AvatarFallback className="bg-warm-sand text-dark-text text-xl font-semibold">{testimonial.name.substring(0, 1)}</AvatarFallback>
        </Avatar>
        <div className="flex mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${i < testimonial.rating ? 'text-warm-sand fill-warm-sand' : 'text-warm-sand/40'}`}
            />
          ))}
        </div>
        <p className="text-dark-text/80 text-lg italic mb-4 flex-grow">
          "{testimonial.quote}"
        </p>
        <h3 className="text-xl font-semibold text-deep-ocean-blue font-display">
          {testimonial.name}
        </h3>
      </Card>
    </FadeIn>
  );
};

export default TestimonialCard;
