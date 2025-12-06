import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Code, Palette, Smartphone, Globe, ArrowRight } from 'lucide-react';

const ServicesOverview = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchServices = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/home-content');
    //     const data = await response.json();
    //     setServices(data.services);
    //   } catch (error) {
    //     console.error('Error fetching services:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchServices();

    // Using mock data for now
    const mockServices = [
      {
        id: 1,
        title: "Web Development",
        description: "Custom websites and web applications built with modern technologies",
        icon: "Code",
        features: ["React & Next.js", "Node.js Backend", "Database Design"]
      },
      {
        id: 2,
        title: "UI/UX Design",
        description: "Beautiful, user-centered designs that enhance user experience",
        icon: "Palette",
        features: ["Wireframing", "Prototyping", "User Testing"]
      },
      {
        id: 3,
        title: "Mobile Apps",
        description: "Native and cross-platform mobile applications for iOS and Android",
        icon: "Smartphone",
        features: ["React Native", "Native iOS/Android", "App Store Optimization"]
      },
      {
        id: 4,
        title: "Digital Strategy",
        description: "Comprehensive digital strategies to grow your online presence",
        icon: "Globe",
        features: ["SEO Optimization", "Analytics Setup", "Growth Planning"]
      }
    ];
    
    setTimeout(() => {
      setServices(mockServices);
      setLoading(false);
    }, 800);
  }, []);

  const getIcon = (iconName) => {
    const iconMap = {
      Code: Code,
      Palette: Palette,
      Smartphone: Smartphone,
      Globe: Globe
    };
    const IconComponent = iconMap[iconName] || Code;
    return <IconComponent size={32} />;
  };

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-gray-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-white/50 animate-pulse">
                <div className="w-16 h-16 bg-gray-200 rounded-2xl mb-6"></div>
                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-6"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive digital solutions to help your business thrive in the modern world
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-white/50 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                {getIcon(service.icon)}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li key={index} className="text-sm text-gray-500 flex items-center">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            View All Services
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;