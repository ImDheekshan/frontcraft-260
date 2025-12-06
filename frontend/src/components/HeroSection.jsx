import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users } from 'lucide-react';

const HeroSection = () => {
  const [heroData, setHeroData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchHeroData = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/home-content');
    //     const data = await response.json();
    //     setHeroData(data.hero);
    //   } catch (error) {
    //     console.error('Error fetching hero data:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchHeroData();

    // Using mock data for now
    const mockHeroData = {
      title: "Crafting Digital Experiences That Matter",
      subtitle: "We transform ideas into stunning digital solutions that drive results and captivate audiences.",
      stats: {
        projects: "100+",
        clients: "50+",
        rating: "4.9"
      }
    };
    
    setTimeout(() => {
      setHeroData(mockHeroData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded-lg mb-6 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-gray-200 rounded-lg mb-8 max-w-lg mx-auto"></div>
            <div className="h-12 bg-gray-200 rounded-lg max-w-xs mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
            {heroData?.title}
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            {heroData?.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/portfolio"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Our Work
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition-all duration-300"
            >
              Start a Project
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/50">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {heroData?.stats?.projects}
              </div>
              <div className="text-gray-600 font-medium">Projects Completed</div>
            </div>
            
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/50">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center justify-center gap-1">
                <Users size={32} />
                {heroData?.stats?.clients}
              </div>
              <div className="text-gray-600 font-medium">Happy Clients</div>
            </div>
            
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/50">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center justify-center gap-1">
                <Star size={32} className="text-yellow-500" fill="currentColor" />
                {heroData?.stats?.rating}
              </div>
              <div className="text-gray-600 font-medium">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;