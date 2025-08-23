import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockTours } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Users, Clock, Star, CheckCircle, XCircle, Tag } from 'lucide-react'; // Added Tag, Removed CalendarIcon
import { format } from 'date-fns';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import FadeIn from '@/components/animations/FadeIn';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const PackageDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const tour = mockTours.find((t) => t.id === id);
  const { toast } = useToast();

  const [bookingDate, setBookingDate] = useState<Date | undefined>(new Date());
  const [numTravelers, setNumTravelers] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  if (!tour) {
    return (
      <div className="container py-20 text-center text-dark-text">
        <h2 className="text-4xl font-bold font-display mb-4">Tour Not Found</h2>
        <p className="text-lg mb-8">The package you are looking for does not exist.</p>
        <Link to="/packages">
          <Button className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 px-8 py-4 rounded-lg">
            Back to Packages
          </Button>
        </Link>
      </div>
    );
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !name || !email || numTravelers < 1) {
      toast({
        title: 'Booking Failed',
        description: 'Please fill in all required booking details.',
        variant: 'destructive',
      });
      return;
    }

    console.log('Booking details:', { tourId: tour.id, bookingDate, numTravelers, name, email, message });
    toast({
      title: 'Booking Confirmed!',
      description: `Thank you, ${name}! Your booking for ${tour.title} on ${format(bookingDate, 'PPP')} for ${numTravelers} travelers has been received. A confirmation email has been sent to ${email}.`,
      duration: 8000,
    });

    // Reset form
    setBookingDate(new Date());
    setNumTravelers(1);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-light-cream py-20">
      <div className="container">
        <FadeIn delay={0.1}>
          <h1 className="text-5xl md:text-6xl font-bold text-dark-text mb-4 font-display">
            {tour.title}
          </h1>
          <p className="flex items-center text-warm-sand/80 text-xl mb-8">
            <MapPin className="h-6 w-6 mr-3 text-warm-sand" /> {tour.location}
          </p>
        </FadeIn>

        {/* Gallery */}
        <FadeIn delay={0.2} className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tour.gallery.map((img, index) => (
              <AspectRatio key={index} ratio={4 / 3} className="overflow-hidden rounded-xl shadow-lg">
                <img
                  src={img}
                  alt={`${tour.title} - Gallery Image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </AspectRatio>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <FadeIn delay={0.3}>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-warm-sand/20 rounded-lg mb-8">
                  <TabsTrigger value="overview" className="text-dark-text data-[state=active]:bg-deep-ocean-blue data-[state=active]:text-light-cream rounded-lg">Overview</TabsTrigger>
                  <TabsTrigger value="itinerary" className="text-dark-text data-[state=active]:bg-deep-ocean-blue data-[state=active]:text-light-cream rounded-lg">Itinerary</TabsTrigger>
                  <TabsTrigger value="reviews" className="text-dark-text data-[state=active]:bg-deep-ocean-blue data-[state=active]:text-light-cream rounded-lg">Reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="bg-light-cream p-6 rounded-xl shadow-md border border-warm-sand/30">
                  <h3 className="text-3xl font-bold text-dark-text mb-4 font-display">About This Tour</h3>
                  <p className="text-dark-text/80 text-lg leading-relaxed mb-6">
                    {tour.excerpt} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-dark-text/90 text-lg">
                    <p className="flex items-center"><Clock className="h-5 w-5 mr-3 text-deep-ocean-blue" /> Duration: <span className="font-semibold ml-2">{tour.duration}</span></p>
                    <p className="flex items-center"><Users className="h-5 w-5 mr-3 text-deep-ocean-blue" /> Max People: <span className="font-semibold ml-2">{tour.maxPeople}</span></p>
                    <p className="flex items-center"><Tag className="h-5 w-5 mr-3 text-deep-ocean-blue" /> Type: <span className="font-semibold ml-2">{tour.type}</span></p>
                    <p className="flex items-center"><Star className="h-5 w-5 mr-3 text-deep-ocean-blue" /> Rating: <span className="font-semibold ml-2">{tour.rating} ({tour.reviews} reviews)</span></p>
                  </div>

                  <h3 className="text-3xl font-bold text-dark-text mt-8 mb-4 font-display">What's Included</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-dark-text/80 text-lg">
                    {tour.inclusions.map((item, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="h-5 w-5 mr-3 text-deep-ocean-blue" /> {item}
                      </li>
                    ))}
                    <li className="flex items-center">
                      <XCircle className="h-5 w-5 mr-3 text-warm-sand" /> Personal Expenses
                    </li>
                    <li className="flex items-center">
                      <XCircle className="h-5 w-5 mr-3 text-warm-sand" /> International Flights
                    </li>
                  </ul>

                  <h3 className="text-3xl font-bold text-dark-text mt-8 mb-4 font-display">Location Map</h3>
                  <div className="w-full h-80 rounded-xl overflow-hidden shadow-md border border-warm-sand/30">
                    <iframe
                      src={tour.mapLink}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Tour Location Map"
                    ></iframe>
                  </div>
                </TabsContent>

                <TabsContent value="itinerary" className="bg-light-cream p-6 rounded-xl shadow-md border border-warm-sand/30">
                  <h3 className="text-3xl font-bold text-dark-text mb-6 font-display">Detailed Itinerary</h3>
                  <div className="space-y-8">
                    {tour.itinerary.map((item, index) => (
                      <div key={index} className="relative pl-8 border-l-2 border-deep-ocean-blue">
                        <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-deep-ocean-blue text-light-cream flex items-center justify-center font-bold text-sm">
                          {item.day}
                        </div>
                        <h4 className="text-2xl font-semibold text-dark-text mb-2 font-display">{item.title}</h4>
                        <p className="text-dark-text/80 text-lg leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="reviews" className="bg-light-cream p-6 rounded-xl shadow-md border border-warm-sand/30">
                  <h3 className="text-3xl font-bold text-dark-text mb-6 font-display">Customer Reviews</h3>
                  <div className="space-y-6">
                    {/* Placeholder for reviews */}
                    <div className="border-b border-warm-sand/20 pb-4">
                      <div className="flex items-center mb-2">
                        <span className="font-semibold text-dark-text mr-2">John Doe</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < 5 ? 'text-warm-sand fill-warm-sand' : 'text-warm-sand/40'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-dark-text/80 text-base">"Absolutely fantastic experience! Everything was perfectly organized."</p>
                    </div>
                    <div className="border-b border-warm-sand/20 pb-4">
                      <div className="flex items-center mb-2">
                        <span className="font-semibold text-dark-text mr-2">Jane Smith</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < 4 ? 'text-warm-sand fill-warm-sand' : 'text-warm-sand/40'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-dark-text/80 text-base">"Great tour, but the food options could be better. Still, highly recommend!"</p>
                    </div>
                    <p className="text-dark-text/70 text-center mt-8">No more reviews for now. Be the first to leave one!</p>
                  </div>
                </TabsContent>
              </Tabs>
            </FadeIn>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-1">
            <FadeIn delay={0.4}>
              <div className="sticky top-28 bg-light-cream p-8 rounded-xl shadow-lg border border-warm-sand/30">
                <h3 className="text-3xl font-bold text-dark-text mb-6 font-display">Book Your Trip</h3>
                <p className="text-4xl font-bold text-deep-ocean-blue mb-8 font-display">
                  ${tour.price.toLocaleString()} <span className="text-dark-text/70 text-lg font-sans">/ person</span>
                </p>

                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="booking-date" className="text-dark-text">Preferred Date</Label>
                    <Input
                      id="booking-date"
                      type="date"
                      value={bookingDate ? format(bookingDate, 'yyyy-MM-dd') : ''}
                      onChange={(e) => setBookingDate(new Date(e.target.value))}
                      className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                      aria-label="Preferred booking date"
                    />
                  </div>
                  <div>
                    <Label htmlFor="num-travelers" className="text-dark-text">Number of Travelers</Label>
                    <Input
                      id="num-travelers"
                      type="number"
                      min="1"
                      value={numTravelers}
                      onChange={(e) => setNumTravelers(parseInt(e.target.value))}
                      className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                      aria-label="Number of travelers"
                    />
                  </div>
                  <div>
                    <Label htmlFor="name" className="text-dark-text">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                      aria-label="Full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-dark-text">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john.doe@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                      aria-label="Email address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-dark-text">Special Requests (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Any special requests or notes..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                      aria-label="Special requests"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 px-8 py-6 text-lg rounded-lg shadow-lg transition-all duration-300"
                  >
                    Confirm Booking
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetail;
