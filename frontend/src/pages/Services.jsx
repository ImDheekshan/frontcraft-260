import React from 'react';
import Header from '../components/Header';
import ServiceList from '../components/ServiceList';
import ServiceDetails from '../components/ServiceDetails';
import ContactCta from '../components/ContactCta';
import Footer from '../components/Footer';

const Services = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-gray-100">
      <Header />
      <main>
        <ServiceList />
        <ServiceDetails />
        <ContactCta />
      </main>
      <Footer />
    </div>
  );
};

export default Services;