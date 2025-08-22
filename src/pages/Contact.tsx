import React, { useState } from 'react';
import SectionHeading from '@/components/common/SectionHeading';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import FadeIn from '@/components/animations/FadeIn';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) {
      toast({
        title: 'Message Failed',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    console.log('Contact form submitted:', { name, email, subject, message });
    toast({
      title: 'Message Sent!',
      description: 'Thank you for contacting us. We will get back to you shortly.',
      duration: 5000,
    });

    // Reset form
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="bg-light-cream py-20">
      <div className="container">
        <SectionHeading
          title="Get in Touch"
          subtitle="We'd love to hear from you! Reach out to us for any inquiries or support."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <FadeIn delay={0.1} className="lg:col-span-1">
            <div className="bg-light-cream p-8 rounded-xl shadow-lg border border-warm-sand/30 h-full">
              <h3 className="text-3xl font-bold text-dark-text mb-6 font-display">Contact Info</h3>
              <div className="space-y-6 text-dark-text/80 text-lg">
                <div className="flex items-center">
                  <Phone className="h-6 w-6 mr-4 text-deep-ocean-blue" />
                  <div>
                    <p className="font-semibold">Phone Number</p>
                    <a href="tel:+18001234567" className="hover:text-deep-ocean-blue transition-colors">+1 800 123 45 67</a>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-6 w-6 mr-4 text-deep-ocean-blue" />
                  <div>
                    <p className="font-semibold">Email Address</p>
                    <a href="mailto:info@travesia.com" className="hover:text-deep-ocean-blue transition-colors">info@travesia.com</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 mr-4 text-deep-ocean-blue mt-1" />
                  <div>
                    <p className="font-semibold">Our Location</p>
                    <p>123 Travel Lane, Wanderlust City, Global 12345</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.3} className="lg:col-span-2">
            <div className="bg-light-cream p-8 rounded-xl shadow-lg border border-warm-sand/30">
              <h3 className="text-3xl font-bold text-dark-text mb-6 font-display">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-dark-text">Your Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                    aria-label="Your name"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-dark-text">Your Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john.doe@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                    aria-label="Your email"
                  />
                </div>
                <div>
                  <Label htmlFor="subject" className="text-dark-text">Subject</Label>
                  <Input
                    id="subject"
                    type="text"
                    placeholder="Inquiry about a tour"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                    aria-label="Subject of your message"
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-dark-text">Your Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="mt-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
                    aria-label="Your message"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 px-8 py-4 text-lg rounded-lg shadow-lg transition-all duration-300"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
};

export default Contact;
