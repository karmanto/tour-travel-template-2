import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FadeIn from '@/components/animations/FadeIn';

const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] bg-light-cream text-dark-text py-20">
      <FadeIn delay={0.1}>
        <h1 className="text-9xl font-bold text-deep-ocean-blue font-display mb-4">404</h1>
      </FadeIn>
      <FadeIn delay={0.3}>
        <h2 className="text-4xl md:text-5xl font-bold text-dark-text mb-6 text-center font-display">Page Not Found</h2>
      </FadeIn>
      <FadeIn delay={0.5}>
        <p className="text-lg text-dark-text/70 mb-8 text-center max-w-md">
          Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
      </FadeIn>
      <FadeIn delay={0.7}>
        <Link to="/">
          <Button className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 px-8 py-4 text-lg rounded-lg shadow-lg transition-all duration-300">
            Go to Homepage
          </Button>
        </Link>
      </FadeIn>
    </div>
  );
};

export default NotFound;
