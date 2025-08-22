import React from 'react';
import FadeIn from '@/components/animations/FadeIn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  className,
  titleClassName,
  subtitleClassName,
}) => {
  return (
    <div className={`text-center mb-12 ${className}`}>
      <FadeIn delay={0.1}>
        <span className="inline-block h-1 w-12 bg-warm-sand mb-4 rounded-full"></span>
        <h2 className={`text-4xl md:text-5xl font-bold text-dark-text mb-4 font-display ${titleClassName}`}>
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.2}>
          <p className={`text-lg text-dark-text/70 max-w-2xl mx-auto ${subtitleClassName}`}>
            {subtitle}
          </p>
        </FadeIn>
      )}
    </div>
  );
};

export default SectionHeading;
