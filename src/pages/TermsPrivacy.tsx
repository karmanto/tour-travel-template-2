import React from 'react';
import SectionHeading from '@/components/common/SectionHeading';
import FadeIn from '@/components/animations/FadeIn';

const TermsPrivacy: React.FC = () => {
  return (
    <div className="bg-light-cream py-20">
      <div className="container max-w-3xl mx-auto">
        <SectionHeading
          title="Terms & Privacy Policy"
          subtitle="Understanding your rights and our commitments."
        />

        <FadeIn delay={0.2} className="space-y-10 text-dark-text/80 text-lg leading-relaxed">
          <section>
            <h2 className="text-3xl font-bold text-dark-text mb-4 font-display">1. Terms of Service</h2>
            <p className="mb-4">
              Welcome to TRAVESIA. By accessing or using our website and services, you agree to be bound by these Terms of Service. Please read them carefully. If you do not agree with any part of these terms, you must not use our services.
            </p>
            <h3 className="text-2xl font-semibold text-dark-text mb-2 font-display">1.1. Use of Services</h3>
            <p className="mb-4">
              Our services are intended for personal, non-commercial use. You agree not to use our services for any unlawful purpose or in any way that could damage, disable, overburden, or impair our website.
            </p>
            <h3 className="text-2xl font-semibold text-dark-text mb-2 font-display">1.2. Booking and Payments</h3>
            <p className="mb-4">
              All bookings are subject to availability and confirmation. Prices are subject to change without notice. Payments must be made in full before the travel date, as specified in your booking confirmation.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-dark-text mb-4 font-display">2. Privacy Policy</h2>
            <p className="mb-4">
              Your privacy is important to us. This Privacy Policy explains how TRAVESIA collects, uses, and protects your personal information.
            </p>
            <h3 className="text-2xl font-semibold text-dark-text mb-2 font-display">2.1. Information We Collect</h3>
            <p className="mb-4">
              We collect personal information you provide directly to us, such as your name, email address, phone number, and payment details when you make a booking or contact us. We also collect non-personal information like browser type and IP address for analytical purposes.
            </p>
            <h3 className="text-2xl font-semibold text-dark-text mb-2 font-display">2.2. How We Use Your Information</h3>
            <p className="mb-4">
              We use your information to process your bookings, provide customer support, send you updates and promotional offers (with your consent), and improve our services. We do not sell or rent your personal information to third parties.
            </p>
            <h3 className="text-2xl font-semibold text-dark-text mb-2 font-display">2.3. Data Security</h3>
            <p className="mb-4">
              We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-dark-text mb-4 font-display">3. Changes to Policies</h2>
            <p className="mb-4">
              TRAVESIA reserves the right to update or modify these Terms of Service and Privacy Policy at any time without prior notice. Your continued use of our services after any such changes constitutes your acceptance of the new terms.
            </p>
          </section>
        </FadeIn>
      </div>
    </div>
  );
};

export default TermsPrivacy;
