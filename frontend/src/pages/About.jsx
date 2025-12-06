import React from 'react';
import Header from '../components/Header';
import CompanyHistory from '../components/CompanyHistory';
import MissionStatement from '../components/MissionStatement';
import ValuesSection from '../components/ValuesSection';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <Header />
      <main>
        <CompanyHistory />
        <MissionStatement />
        <ValuesSection />
      </main>
      <Footer />
    </div>
  );
};

export default About;