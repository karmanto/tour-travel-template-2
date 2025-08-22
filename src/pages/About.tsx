import React from 'react';
import SectionHeading from '@/components/common/SectionHeading';
import { Plane, Users, Award, Heart } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const About: React.FC = () => {
  return (
    <div className="bg-light-cream py-20">
      <div className="container">
        <SectionHeading
          title="About TRAVESIA"
          subtitle="Your trusted partner in creating unforgettable travel experiences."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <FadeIn delay={0.1}>
            <img
              src="https://images.pexels.com/photos/1078981/pexels-photo-1078981.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="About Us"
              className="rounded-xl shadow-lg w-full h-auto object-cover"
              loading="lazy"
            />
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="space-y-6 text-dark-text/80 text-lg">
              <p>
                At TRAVESIA, we believe that travel is more than just visiting new places; it's about experiencing new cultures, creating lasting memories, and discovering yourself along the way. Founded in 2025, our mission is to provide exceptional travel services that cater to every adventurer's dream.
              </p>
              <p>
                We specialize in crafting personalized itineraries, from romantic getaways to thrilling expeditions. Our team of experienced travel experts is dedicated to ensuring every detail of your journey is seamless, safe, and truly unforgettable.
              </p>
              <p>
                Join us and let TRAVESIA guide you to the world's most beautiful and exciting destinations. Your adventure starts here!
              </p>
              <Link to="/contact">
                <Button className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 px-8 py-4 rounded-lg mt-4">
                  Contact Our Team
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>

        <SectionHeading
          title="Why Choose Us?"
          subtitle="Experience the difference with our commitment to excellence."
          className="mt-20"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <FadeIn delay={0.1}>
            <div className="bg-light-cream p-8 rounded-xl shadow-md border border-warm-sand/30 h-full flex flex-col items-center justify-center">
              <Plane className="h-16 w-16 text-deep-ocean-blue mb-4" />
              <h3 className="text-2xl font-bold text-dark-text mb-3 font-display">Diverse Destinations</h3>
              <p className="text-dark-text/70 text-base">
                Explore a vast array of destinations, from bustling cities to serene natural wonders.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="bg-light-cream p-8 rounded-xl shadow-md border border-warm-sand/30 h-full flex flex-col items-center justify-center">
              <Users className="h-16 w-16 text-deep-ocean-blue mb-4" />
              <h3 className="text-2xl font-bold text-dark-text mb-3 font-display">Expert Guides</h3>
              <p className="text-dark-text/70 text-base">
                Travel with confidence alongside our knowledgeable and passionate local guides.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="bg-light-cream p-8 rounded-xl shadow-md border border-warm-sand/30 h-full flex flex-col items-center justify-center">
              <Award className="h-16 w-16 text-deep-ocean-blue mb-4" />
              <h3 className="text-2xl font-bold text-dark-text mb-3 font-display">Unmatched Quality</h3>
              <p className="text-dark-text/70 text-base">
                We handpick every aspect of your trip to ensure the highest standards of quality and comfort.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="bg-light-cream p-8 rounded-xl shadow-md border border-warm-sand/30 h-full flex flex-col items-center justify-center">
              <Heart className="h-16 w-16 text-deep-ocean-blue mb-4" />
              <h3 className="text-2xl font-bold text-dark-text mb-3 font-display">Customer Satisfaction</h3>
              <p className="text-dark-text/70 text-base">
                Your happiness is our priority. We go the extra mile to make your travel dreams a reality.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
};

export default About;
