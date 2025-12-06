import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ServicesOverview from '../components/ServicesOverview';
import PortfolioPreview from '../components/PortfolioPreview';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      <main>
        <HeroSection />
        <ServicesOverview />
        <PortfolioPreview />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Home;