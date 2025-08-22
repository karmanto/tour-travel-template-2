import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Skeleton } from '@/components/ui/skeleton';
import { CalendarDays, MessageCircle } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

interface BlogCardProps {
  post: {
    id: string;
    image: string;
    alt: string;
    category: string;
    title: string;
    date: string;
    excerpt: string;
    comments: number;
  };
  delay?: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, delay = 0 }) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);

  return (
    <FadeIn delay={delay} className="h-full">
      <Card className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex flex-col h-full border-warm-sand/30 bg-light-cream">
        <CardHeader className="p-0 relative">
          <AspectRatio ratio={16 / 9}>
            {!imageLoaded && <Skeleton className="absolute inset-0 w-full h-full" />}
            <img
              src={post.image}
              alt={post.alt}
              className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
            />
          </AspectRatio>
          <span className="absolute bottom-4 left-4 bg-deep-ocean-blue text-light-cream px-3 py-1 rounded-full text-xs font-medium uppercase">
            {post.category}
          </span>
        </CardHeader>
        <CardContent className="p-6 flex-grow flex flex-col">
          <CardTitle className="text-xl font-bold text-dark-text mb-3 font-display">
            <Link to={`/blog/${post.id}`} className="hover:text-deep-ocean-blue transition-colors line-clamp-2">
              {post.title}
            </Link>
          </CardTitle>
          <p className="text-dark-text/70 text-base line-clamp-3 mb-4 flex-grow">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between text-warm-sand/80 text-sm mt-auto">
            <span className="flex items-center">
              <CalendarDays className="h-4 w-4 mr-1" /> {post.date}
            </span>
            <span className="flex items-center">
              <MessageCircle className="h-4 w-4 mr-1" /> {post.comments} Comments
            </span>
          </div>
        </CardContent>
      </Card>
    </FadeIn>
  );
};

export default BlogCard;
