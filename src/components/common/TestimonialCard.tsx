import { Card } from '@/components/ui/card'; // Removed CardContent
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

interface TestimonialCardProps {
  testimonial: {
    id: string;
    name: string;
    title: string;
    quote: string;
    rating: number;
    avatar: string;
  };
  delay?: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, delay = 0 }) => {
  return (
    <FadeIn delay={delay} className="h-full">
      <Card className="bg-light-cream p-6 rounded-xl shadow-lg border border-warm-sand/30 flex flex-col h-full">
        <div className="flex items-center mb-4">
          <Avatar className="h-14 w-14 border-2 border-deep-ocean-blue">
            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
            <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="ml-4">
            <h4 className="text-lg font-semibold text-dark-text font-display">{testimonial.name}</h4>
            <p className="text-sm text-warm-sand/80">{testimonial.title}</p>
          </div>
        </div>
        <div className="flex mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${i < testimonial.rating ? 'text-warm-sand fill-warm-sand' : 'text-warm-sand/40'}`}
            />
          ))}
        </div>
        <p className="text-dark-text/80 text-base leading-relaxed flex-grow">
          "{testimonial.quote}"
        </p>
      </Card>
    </FadeIn>
  );
};

export default TestimonialCard;
