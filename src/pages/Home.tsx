import React from 'react';
import { Button } from '@/components/ui/button';
import SearchBar from '@/components/common/SearchBar';
import SectionHeading from '@/components/common/SectionHeading';
import TourCard from '@/components/common/TourCard';
import DestinationCarousel from '@/components/common/DestinationCarousel';
import TestimonialCard from '@/components/common/TestimonialCard';
import BlogCard from '@/components/common/BlogCard';
import FadeIn from '@/components/animations/FadeIn';
import { mockTours, mockFeaturedMosaic, mockDestinations, mockTestimonials, mockBlogPosts } from '@/data/mockData';
import { Link } from 'react-router-dom';
import { PlayCircle, MapPin } from 'lucide-react'; // Added MapPin

const Home: React.FC = () => {
  return (
    <div className="bg-light-cream text-dark-text">
      {/* Hero Section */}
      <section
        className="relative h-[900px] bg-cover bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=1920&h=900&dpr=2)`,
        }}
        aria-label="Hero section with Venice background"
      >
        <div className="absolute inset-0 bg-dark-text/40"></div> {/* Dark overlay */}
        <div className="relative z-10 text-light-cream px-4">
          <FadeIn delay={0.1}>
            <p className="text-lg md:text-xl mb-4 font-medium uppercase tracking-wider">What Next Country?</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight font-display">
              Romantic Venice Travel
            </h1>
          </FadeIn>
          <FadeIn delay={0.3} className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 px-8 py-6 text-lg rounded-lg shadow-lg transition-all duration-300">
              Book Your Travel
            </Button>
            <Button variant="outline" className="border-light-cream text-light-cream hover:bg-light-cream/20 px-8 py-6 text-lg rounded-lg shadow-lg transition-all duration-300">
              Explore Tours
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Search Bar Overlay */}
      <SearchBar className="relative z-30 -mt-20" />

      {/* Offers Section (Example from image) */}
      <section className="py-20 container">
        <SectionHeading
          title="Select Offers For Traveling"
          subtitle="Inventore veritatis et quasi architecto beatae."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {/* Placeholder for offer categories, similar to the image */}
          {['Countries', 'Bus Tours', 'Food Tours', 'Summer Rest', 'Ship Cruises', 'Mountains'].map((item, index) => (
            <FadeIn key={item} delay={0.1 + index * 0.05}>
              <div className="flex flex-col items-center p-4 bg-light-cream rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-warm-sand/20">
                {/* Replace with actual icons if needed, using placeholder for now */}
                <div className="h-12 w-12 rounded-full bg-warm-sand/20 flex items-center justify-center mb-3">
                  <PlayCircle className="h-6 w-6 text-deep-ocean-blue" />
                </div>
                <p className="text-dark-text font-medium">{item}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Weekend in Europe Section (Example from image) */}
      <section className="py-20 bg-light-cream">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn delay={0.1}>
            <div className="text-left">
              <h2 className="text-5xl font-bold text-dark-text mb-6 leading-tight font-display">
                Weekend in Europe, <br /> London
              </h2>
              <p className="flex items-center text-warm-sand/80 text-lg mb-6">
                <MapPin className="h-5 w-5 mr-2 text-warm-sand" /> Spain, Barcelona Villa de Bago
              </p>
              <p className="text-dark-text/70 text-lg mb-8 max-w-lg">
                For a long time, London was a small city. But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness.
              </p>
              <Link to="/packages/4">
                <Button className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 px-8 py-6 text-lg rounded-lg shadow-lg transition-all duration-300">
                  View Details
                </Button>
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1586996/pexels-photo-1586996.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Big Ben, London"
                className="rounded-xl shadow-2xl w-full h-auto object-cover"
                loading="lazy"
              />
              {/* Placeholder for interactive dots if needed */}
              <div className="absolute top-1/4 left-1/4 h-4 w-4 bg-light-cream rounded-full border-2 border-deep-ocean-blue animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/4 h-4 w-4 bg-light-cream rounded-full border-2 border-deep-ocean-blue animate-pulse delay-100"></div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The Best Tours Section */}
      <section className="py-20 container">
        <SectionHeading
          title="The Best Tours"
          subtitle="Hot offers for the most amazing tours around the world"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockTours.slice(0, 3).map((tour, index) => (
            <TourCard key={tour.id} tour={tour} delay={0.1 + index * 0.1} />
          ))}
        </div>
      </section>

      {/* Featured Mosaic Images */}
      <section className="py-20 bg-light-cream">
        <div className="container">
          <SectionHeading
            title="Featured Experiences"
            subtitle="Explore our hand-picked, unique travel experiences."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockFeaturedMosaic.map((item, index) => (
              <FadeIn key={item.id} delay={0.1 + index * 0.08} className={
                item.size === 'large'
                  ? 'md:col-span-2 lg:col-span-2'
                  : ''
              }>
                <div className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer h-full">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-dark-text/40 group-hover:bg-dark-text/60 transition-colors duration-300 flex items-end p-6">
                    <div className="text-light-cream">
                      <h3 className="text-3xl font-bold font-display mb-2">{item.title}</h3>
                      <p className="text-warm-sand/80 text-lg">{item.description}</p>
                    </div>
                  </div>
                  {item.isSpecial && (
                    <div className="absolute top-4 right-4 bg-warm-sand text-dark-text px-4 py-2 rounded-full text-sm font-semibold">
                      Special Offer!
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Top Travelling Destinations */}
      <section className="py-20 container">
        <SectionHeading
          title="Top Travelling Destinations"
          subtitle="Travelling across the world is now much easier and fun."
        />
        <DestinationCarousel destinations={mockDestinations} />
        <FadeIn delay={0.5} className="text-center mt-12">
          <Link to="/destinations">
            <Button className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 px-8 py-6 text-lg rounded-lg shadow-lg transition-all duration-300">
              View All Countries
            </Button>
          </Link>
        </FadeIn>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-light-cream">
        <div className="container">
          <SectionHeading
            title="What Our Clients Say"
            subtitle="Hear from our happy travelers about their amazing experiences."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockTestimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} delay={0.1 + index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest News (Blog Preview) */}
      <section className="py-20 container">
        <SectionHeading
          title="Latest News"
          subtitle="Learn about these exciting stories from expert tourists!"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockBlogPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} delay={0.1 + index * 0.1} />
          ))}
        </div>
        <FadeIn delay={0.5} className="text-center mt-12">
          <Link to="/blog">
            <Button variant="outline" className="border-deep-ocean-blue text-deep-ocean-blue hover:bg-deep-ocean-blue hover:text-light-cream px-8 py-6 text-lg rounded-lg shadow-lg transition-all duration-300">
              View All Posts
            </Button>
          </Link>
        </FadeIn>
      </section>

      {/* Call to Action Section */}
      <section
        className="relative py-24 bg-cover bg-center text-center"
        style={{
          backgroundImage: `url(https://images.pexels.com/photos/1078981/pexels-photo-1078981.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)`,
        }}
        aria-label="Call to action background image"
      >
        <div className="absolute inset-0 bg-deep-ocean-blue/80"></div>
        <div className="relative z-10 text-light-cream px-4">
          <FadeIn delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight font-display">
              Have Some Question About Tours & Travel?
            </h2>
          </FadeIn>
          <FadeIn delay={0.3}>
            <Link to="/contact">
              <Button className="bg-warm-sand text-dark-text hover:bg-warm-sand/90 px-10 py-6 text-xl rounded-lg shadow-lg transition-all duration-300">
                Let's Talk
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default Home;
