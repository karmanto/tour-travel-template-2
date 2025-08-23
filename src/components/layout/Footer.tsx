import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_LINKS, SOCIAL_LINKS } from '@/lib/constants';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react'; // Added MapPin

const SocialIcon: React.FC<{ name: string; icon: string; href: string }> = ({ name, icon, href }) => { // 'name' added here
  const IconComponent = {
    facebook: Facebook,
    instagram: Instagram,
    twitter: Twitter,
    linkedin: Linkedin,
  }[icon];

  if (!IconComponent) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-light-cream hover:text-warm-sand transition-colors duration-300"
      aria-label={name}
    >
      <IconComponent className="h-6 w-6" />
    </a>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-deep-ocean-blue text-light-cream py-16">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="col-span-1 lg:col-span-1">
          <Link to="/" className="text-3xl font-bold text-light-cream font-display mb-4 block">
            VoyageVista
          </Link>
          <p className="text-light-cream/80 leading-relaxed mb-6">
            Your journey begins here. Discover the world with our expertly curated travel experiences.
          </p>
          <div className="flex space-x-4">
            {SOCIAL_LINKS.map((link) => (
              <SocialIcon key={link.name} {...link} />
            ))}
          </div>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-xl font-semibold text-warm-sand mb-6 font-display">Resources</h3>
          <ul className="space-y-3">
            {FOOTER_LINKS.resources.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-light-cream/80 hover:text-warm-sand transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="text-xl font-semibold text-warm-sand mb-6 font-display">Information</h3>
          <ul className="space-y-3">
            {FOOTER_LINKS.information.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-light-cream/80 hover:text-warm-sand transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-warm-sand mb-6 font-display">Contact Us</h3>
          <ul className="space-y-3 text-light-cream/80">
            <li className="flex items-center">
              <Mail className="h-5 w-5 mr-3 text-warm-sand" />
              <a href="mailto:info@voyagevista.com" className="hover:text-warm-sand transition-colors duration-300">
                info@voyagevista.com
              </a>
            </li>
            <li className="flex items-center">
              <Phone className="h-5 w-5 mr-3 text-warm-sand" />
              <a href="tel:+1234567890" className="hover:text-warm-sand transition-colors duration-300">
                +1 (234) 567-890
              </a>
            </li>
            <li className="flex items-start">
              <MapPin className="h-5 w-5 mr-3 text-warm-sand mt-1" />
              <span>123 Adventure Ave, Wanderlust City, WC 98765</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container border-t border-light-cream/20 mt-12 pt-8 text-center text-light-cream/60 text-sm">
        <p>&copy; {new Date().getFullYear()} VoyageVista. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
