import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Facebook, Instagram, Twitter, Linkedin, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FOOTER_LINKS, SOCIAL_LINKS, COLORS } from '@/lib/constants';
import FadeIn from '@/components/animations/FadeIn';

const Footer: React.FC = () => {
  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook': return <Facebook className="h-5 w-5" />;
      case 'instagram': return <Instagram className="h-5 w-5" />;
      case 'twitter': return <Twitter className="h-5 w-5" />;
      case 'linkedin': return <Linkedin className="h-5 w-5" />;
      default: return null;
    }
  };

  return (
    <footer className="bg-dark-text text-light-cream py-16 px-4 md:px-8">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        {/* About Section */}
        <FadeIn delay={0.1} className="lg:col-span-2">
          <Link to="/" className="flex items-center space-x-2 text-light-cream mb-4">
            <Plane className="h-8 w-8" />
            <span className="text-3xl font-bold font-display">TRAVESIA</span>
          </Link>
          <p className="text-warm-sand/80 text-sm mb-6 max-w-md">
            Discover the world with us. We offer curated travel experiences that create unforgettable memories.
            From serene beaches to adventurous mountains, your perfect journey awaits.
          </p>
          <div className="flex space-x-4">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="text-light-cream hover:text-warm-sand transition-colors"
              >
                {getSocialIcon(social.icon)}
              </a>
            ))}
          </div>
        </FadeIn>

        {/* Navigation Links */}
        {Object.entries(FOOTER_LINKS).map(([category, links], index) => (
          <FadeIn key={category} delay={0.2 + index * 0.1} className="flex flex-col">
            <h4 className="text-xl font-semibold mb-6 text-warm-sand font-display">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-warm-sand/80 hover:text-light-cream transition-colors text-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}

        {/* Newsletter */}
        <FadeIn delay={0.5} className="flex flex-col">
          <h4 className="text-xl font-semibold mb-6 text-warm-sand font-display">Newsletter</h4>
          <p className="text-warm-sand/80 text-sm mb-4">
            Subscribe to our newsletter for the latest updates and exclusive offers.
          </p>
          <form className="flex flex-col gap-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-warm-sand" />
              <Input
                type="email"
                placeholder="Your email"
                className="pl-10 bg-dark-text border-warm-sand/30 text-light-cream placeholder:text-warm-sand/60 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue rounded-lg"
                aria-label="Email for newsletter"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 transition-colors rounded-lg"
            >
              Subscribe
            </Button>
          </form>
        </FadeIn>
      </div>

      <div className="container border-t border-warm-sand/20 mt-16 pt-8 text-center text-warm-sand/60 text-sm">
        <p>&copy; {new Date().getFullYear()} TRAVESIA. All rights reserved.</p>
        <p className="mt-2">Powered by Bolt.new</p>
      </div>
    </footer>
  );
};

export default Footer;
