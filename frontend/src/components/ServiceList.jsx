import React, { useState, useEffect } from 'react';
import { Code, Palette, Smartphone, Globe, Search, Shield, Database, Zap, CheckCircle } from 'lucide-react';

const ServiceList = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(0);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchServices = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/services');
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
        price: "From $2,999",
        duration: "4-8 weeks",
        features: [
          "Responsive Design",
          "React & Next.js",
          "Node.js Backend",
          "Database Integration",
          "API Development",
          "Performance Optimization"
        ],
        technologies: ["React", "Next.js", "Node.js", "MongoDB", "PostgreSQL"]
      },
      {
        id: 2,
        title: "UI/UX Design",
        description: "Beautiful, user-centered designs that enhance user experience",
        icon: "Palette",
        price: "From $1,499",
        duration: "2-4 weeks",
        features: [
          "User Research",
          "Wireframing",
          "Prototyping",
          "Visual Design",
          "User Testing",
          "Design Systems"
        ],
        technologies: ["Figma", "Adobe XD", "Sketch", "Principle", "InVision"]
      },
      {
        id: 3,
        title: "Mobile Development",
        description: "Native and cross-platform mobile applications for iOS and Android",
        icon: "Smartphone",
        price: "From $4,999",
        duration: "6-12 weeks",
        features: [
          "Native iOS/Android",
          "Cross-platform Solutions",
          "App Store Optimization",
          "Push Notifications",
          "Offline Functionality",
          "Analytics Integration"
        ],
        technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Expo"]
      },
      {
        id: 4,
        title: "E-Commerce Solutions",
        description: "Complete online stores with payment processing and inventory management",
        icon: "Globe",
        price: "From $3,499",
        duration: "6-10 weeks",
        features: [
          "Custom Shopping Cart",
          "Payment Gateway Integration",
          "Inventory Management",
          "Order Management",
          "Customer Portal",
          "Analytics Dashboard"
        ],
        technologies: ["Shopify", "WooCommerce", "Stripe", "PayPal", "Magento"]
      },
      {
        id: 5,
        title: "SEO Optimization",
        description: "Comprehensive SEO strategies to improve your search engine rankings",
        icon: "Search",
        price: "From $899/month",
        duration: "Ongoing",
        features: [
          "Technical SEO Audit",
          "Keyword Research",
          "Content Optimization",
          "Link Building",
          "Local SEO",
          "Performance Monitoring"
        ],
        technologies: ["Google Analytics", "Search Console", "SEMrush", "Ahrefs", "Moz"]
      },
      {
        id: 6,
        title: "Security & Maintenance",
        description: "Website security, monitoring, and ongoing maintenance services",
        icon: "Shield",
        price: "From $299/month",
        duration: "Ongoing",
        features: [
          "Security Monitoring",
          "Regular Backups",
          "Software Updates",
          "Performance Optimization",
          "Bug Fixes",
          "24/7 Support"
        ],
        technologies: ["SSL Certificates", "Cloudflare", "AWS", "Docker", "Monitoring Tools"]
      }
    ];
    
    setTimeout(() => {
      setServices(mockServices);
      setLoading(false);
    }, 1000);
  }, []);

  const getIcon = (iconName) => {
    const iconMap = {
      Code: Code,
      Palette: Palette,
      Smartphone: Smartphone,
      Globe: Globe,
      Search: Search,
      Shield: Shield,
      Database: Database,
      Zap: Zap
    };
    const IconComponent = iconMap[iconName] || Code;
    return <IconComponent size={32} />;
  };

  if (loading) {
    return (
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-gray-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-slate-200/50 animate-pulse">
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
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-800 via-blue-700 to-slate-600 bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We offer comprehensive web development services to help your business thrive in the digital landscape. From custom websites to mobile applications, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group relative bg-white/70 backdrop-blur-md rounded-3xl p-8 border transition-all duration-500 cursor-pointer ${
                selectedService === index
                  ? 'border-blue-500/50 shadow-xl scale-105 bg-blue-50/80'
                  : 'border-slate-200/50 hover:border-blue-300/50 hover:shadow-lg hover:scale-102'
              }`}
              onClick={() => setSelectedService(index)}
            >
              {/* Service Icon */}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${
                selectedService === index
                  ? 'bg-gradient-to-r from-blue-600 to-slate-700 text-white'
                  : 'bg-gradient-to-r from-slate-600 to-blue-600 text-white group-hover:scale-110'
              }`}>
                {getIcon(service.icon)}
              </div>

              {/* Service Info */}
              <h3 className="text-2xl font-bold text-slate-800 mb-3">
                {service.title}
              </h3>
              
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Pricing & Duration */}
              <div className="flex justify-between items-center mb-6">
                <div className="text-lg font-bold text-blue-700">
                  {service.price}
                </div>
                <div className="text-sm text-slate-500">
                  {service.duration}
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-700 mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {service.features.slice(0, 4).map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-slate-600">
                      <CheckCircle size={16} className="text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {service.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {service.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">
                      +{service.technologies.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Selection Indicator */}
              {selectedService === index && (
                <div className="absolute top-4 right-4">
                  <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Service Process Overview */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
              Our Process
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We follow a proven methodology to ensure your project is delivered on time and exceeds expectations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'We understand your needs and goals' },
              { step: '02', title: 'Planning', description: 'Strategic planning and architecture design' },
              { step: '03', title: 'Development', description: 'Agile development with regular updates' },
              { step: '04', title: 'Launch', description: 'Testing, deployment, and ongoing support' }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-slate-700 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">
                  {process.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceList;