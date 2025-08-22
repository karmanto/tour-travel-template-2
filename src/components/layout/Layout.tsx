import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-light-cream text-dark-text">
      <Header />
      <main className="flex-grow pt-16"> {/* Adjust pt-16 to account for fixed header height */}
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
