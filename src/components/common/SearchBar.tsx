import React, { useState } from 'react';
import { CalendarIcon, Users, MapPin, Tag, Search } from 'lucide-react'; // Added Search icon
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface SearchBarProps {
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ className }) => {
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [passengers, setPassengers] = useState('1');
  const [travelType, setTravelType] = useState('any');
  const { toast } = useToast();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would navigate to a search results page
    // or trigger a server-side search.
    console.log({ destination, date, passengers, travelType });
    toast({
      title: 'Search Initiated!',
      description: `Searching for tours to ${destination || 'anywhere'} on ${date ? format(date, 'PPP') : 'any date'} for ${passengers} passengers.`,
      duration: 3000,
    });
  };

  return (
    <form
      onSubmit={handleSearch}
      className={cn(
        'relative z-20 bg-light-cream p-6 md:p-8 rounded-xl shadow-xl max-w-5xl mx-auto -mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end',
        className
      )}
    >
      <div className="flex flex-col space-y-2 lg:col-span-1">
        <label htmlFor="destination" className="text-dark-text font-medium">Destination</label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-warm-sand" />
          <Input
            id="destination"
            placeholder="Where to?"
            className="pl-10 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            aria-label="Destination"
          />
        </div>
      </div>

      <div className="flex flex-col space-y-2 lg:col-span-1">
        <label htmlFor="dates" className="text-dark-text font-medium">Dates</label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-full justify-start text-left font-normal rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue',
                !date && 'text-muted-foreground'
              )}
              aria-label="Select date"
            >
              <CalendarIcon className="mr-2 h-4 w-4 text-warm-sand" />
              {date ? format(date, 'PPP') : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-light-cream border-warm-sand rounded-lg">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col space-y-2 lg:col-span-1">
        <label htmlFor="passengers" className="text-dark-text font-medium">Passengers</label>
        <div className="relative">
          <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-warm-sand" />
          <Input
            id="passengers"
            type="number"
            min="1"
            placeholder="1"
            className="pl-10 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            aria-label="Number of passengers"
          />
        </div>
      </div>

      <div className="flex flex-col space-y-2 lg:col-span-1">
        <label htmlFor="travel-type" className="text-dark-text font-medium">Type</label>
        <Select value={travelType} onValueChange={setTravelType}>
          <SelectTrigger id="travel-type" className="rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue">
            <Tag className="mr-2 h-4 w-4 text-warm-sand" />
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent className="bg-light-cream border-warm-sand rounded-lg">
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="private">Private</SelectItem>
            <SelectItem value="group">Group</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        type="submit"
        className="w-full lg:col-span-1 bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 transition-colors rounded-lg h-10"
        aria-label="Search for tours"
      >
        <Search className="mr-2 h-5 w-5" /> Search
      </Button>
    </form>
  );
};

export default SearchBar;
