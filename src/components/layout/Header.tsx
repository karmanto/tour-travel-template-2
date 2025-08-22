import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plane, Menu, Phone, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { NAV_LINKS, COLORS } from '@/lib/constants';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { cn } from '@/lib/utils';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollDirection = useScrollDirection();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerClasses = cn(
    'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
    isScrolled
      ? 'bg-deep-ocean-blue/90 shadow-lg backdrop-blur-sm py-3'
      : 'bg-transparent py-5',
    scrollDirection === 'down' && isScrolled ? '-translate-y-full' : 'translate-y-0'
  );

  return (
    <header className={headerClasses}>
      <div className="container flex items-center justify-between h-16 px-4 md:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 text-light-cream hover:text-warm-sand transition-colors">
          <Plane className="h-8 w-8" />
          <span className="text-2xl font-bold font-display">TRAVESIA</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <ul className="flex space-x-6 lg:space-x-8">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-light-cream text-lg font-medium hover:text-warm-sand transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-warm-sand scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Icons & Mobile Menu Trigger */}
        <div className="flex items-center space-x-4">
          <a href="tel:+18001234567" className="hidden lg:flex items-center text-light-cream hover:text-warm-sand transition-colors text-lg font-medium">
            <Phone className="h-5 w-5 mr-2" /> +1 800 123 45 67
          </a>
          <Button variant="ghost" size="icon" className="text-light-cream hover:bg-warm-sand/20 hover:text-warm-sand">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-light-cream hover:bg-warm-sand/20 hover:text-warm-sand">
            <User className="h-5 w-5" />
          </Button>

          {/* Mobile Hamburger Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-light-cream hover:bg-warm-sand/20 hover:text-warm-sand">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-light-cream text-dark-text w-[250px] sm:w-[300px] p-6">
              <div className="flex flex-col items-start space-y-6 pt-8">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-dark-text text-xl font-semibold hover:text-deep-ocean-blue transition-colors w-full py-2"
                  >
                    {link.name}
                  </Link>
                ))}
                <a href="tel:+18001234567" className="flex items-center text-dark-text hover:text-deep-ocean-blue transition-colors text-lg font-medium mt-4">
                  <Phone className="h-5 w-5 mr-2" /> +1 800 123 45 67
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
