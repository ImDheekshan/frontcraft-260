import React from 'react';
import Header from '../components/Header';
import ContactForm from '../components/ContactForm';
import ContactDetails from '../components/ContactDetails';
import Footer from '../components/Footer';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Header />
      <main>
        <ContactForm />
        <ContactDetails />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;