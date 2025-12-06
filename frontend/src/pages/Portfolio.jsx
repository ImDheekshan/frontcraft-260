import React from 'react';
import Header from '../components/Header';
import ProjectGallery from '../components/ProjectGallery';
import ProjectDetails from '../components/ProjectDetails';
import Footer from '../components/Footer';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-gray-100">
      <Header />
      <main>
        <ProjectGallery />
        <ProjectDetails />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;