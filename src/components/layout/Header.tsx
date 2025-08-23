import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants'; // Removed COLORS
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-deep-ocean-blue shadow-lg">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-light-cream font-display">
          VoyageVista
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <ul className="flex space-x-8">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `text-light-cream text-lg font-medium hover:text-warm-sand transition-colors duration-300 ${
                      isActive ? 'text-warm-sand border-b-2 border-warm-sand pb-1' : ''
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button asChild className="bg-warm-sand text-deep-ocean-blue hover:bg-warm-sand/90 px-6 py-3 rounded-lg shadow-md">
            <Link to="/contact">Book Now</Link>
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-light-cream hover:bg-deep-ocean-blue/80">
                <Menu className="h-7 w-7" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-deep-ocean-blue text-light-cream border-l border-warm-sand/30 w-[300px] sm:w-[400px]">
              <div className="flex justify-between items-center border-b border-warm-sand/30 pb-4 mb-8">
                <Link to="/" className="text-3xl font-bold text-light-cream font-display" onClick={() => setIsOpen(false)}>
                  VoyageVista
                </Link>
                <Button variant="ghost" size="icon" className="text-light-cream hover:bg-deep-ocean-blue/80" onClick={() => setIsOpen(false)}>
                  <X className="h-7 w-7" />
                  <span className="sr-only">Close menu</span>
                </Button>
              </div>
              <nav className="flex flex-col space-y-6">
                <ul className="flex flex-col space-y-4">
                  {NAV_LINKS.map((link) => (
                    <li key={link.name}>
                      <NavLink
                        to={link.href}
                        className={({ isActive }) =>
                          `text-light-cream text-xl font-medium hover:text-warm-sand transition-colors duration-300 block py-2 ${
                            isActive ? 'text-warm-sand border-l-4 border-warm-sand pl-4 -ml-4' : ''
                          }`
                        }
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
                <Button asChild className="bg-warm-sand text-deep-ocean-blue hover:bg-warm-sand/90 px-6 py-3 rounded-lg shadow-md text-lg">
                  <Link to="/contact" onClick={() => setIsOpen(false)}>Book Now</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
