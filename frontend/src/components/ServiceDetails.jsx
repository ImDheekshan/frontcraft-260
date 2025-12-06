import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, Users, Award, ArrowRight } from 'lucide-react';

const ServiceDetails = () => {
  const [serviceDetails, setServiceDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchServiceDetails = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/services');
    //     const data = await response.json();
    //     setServiceDetails(data.details);
    //   } catch (error) {
    //     console.error('Error fetching service details:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchServiceDetails();

    // Using mock data for now
    const mockServiceDetails = {
      overview: {
        title: "Why Choose Our Web Development Services?",
        description: "We combine technical expertise with creative design to deliver exceptional digital solutions that drive business growth.",
        benefits: [
          "Custom solutions tailored to your specific needs",
          "Modern, responsive designs that work on all devices",
          "SEO-optimized code for better search engine rankings",
          "Fast loading speeds and optimal performance",
          "Scalable architecture that grows with your business",
          "Ongoing support and maintenance"
        ],
        stats: [
          { number: "100+", label: "Projects Completed" },
          { number: "98%", label: "Client Satisfaction" },
          { number: "50+", label: "Happy Clients" },
          { number: "5", label: "Years Experience" }
        ]
      },
      process: {
        title: "Our Development Process",
        description: "We follow industry best practices and agile methodologies to ensure successful project delivery.",
        steps: [
          {
            phase: "Discovery & Planning",
            duration: "1-2 weeks",
            description: "Understanding requirements, research, and strategic planning",
            deliverables: ["Project roadmap", "Technical specifications", "Design wireframes", "Timeline & milestones"]
          },
          {
            phase: "Design & Prototyping",
            duration: "2-3 weeks",
            description: "Creating visual designs and interactive prototypes",
            deliverables: ["UI/UX designs", "Interactive prototypes", "Design system", "Client feedback integration"]
          },
          {
            phase: "Development",
            duration: "4-8 weeks",
            description: "Building the application with modern technologies",
            deliverables: ["Frontend development", "Backend development", "Database setup", "API integration"]
          },
          {
            phase: "Testing & Launch",
            duration: "1-2 weeks",
            description: "Quality assurance, testing, and deployment",
            deliverables: ["Quality testing", "Performance optimization", "Deployment", "Documentation"]
          }
        ]
      },
      technologies: {
        title: "Technologies We Use",
        description: "We work with cutting-edge technologies to build robust and scalable solutions.",
        categories: [
          {
            name: "Frontend",
            techs: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Material-UI"]
          },
          {
            name: "Backend",
            techs: ["Node.js", "Express.js", "Python", "Django", "PHP", "Laravel"]
          },
          {
            name: "Database",
            techs: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase", "Supabase"]
          },
          {
            name: "Cloud & DevOps",
            techs: ["AWS", "Google Cloud", "Docker", "Kubernetes", "Vercel", "Netlify"]
          }
        ]
      }
    };
    
    setTimeout(() => {
      setServiceDetails(mockServiceDetails);
      setLoading(false);
    }, 1200);
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded-lg mb-6 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-gray-200 rounded-lg mb-8 max-w-lg mx-auto"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="bg-white rounded-2xl p-6">
                  <div className="h-8 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'process', label: 'Process' },
    { id: 'technologies', label: 'Technologies' }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 border border-slate-200/50">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-slate-700 text-white shadow-lg'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && serviceDetails?.overview && (
          <div className="space-y-12">
            {/* Overview Header */}
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
                {serviceDetails.overview.title}
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                {serviceDetails.overview.description}
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Key Benefits</h3>
                <ul className="space-y-4">
                  {serviceDetails.overview.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle size={24} className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-slate-600 leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                {serviceDetails.overview.stats.map((stat, index) => (
                  <div key={index} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center border border-slate-200/50">
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-slate-700 bg-clip-text text-transparent mb-2">
                      {stat.number}
                    </div>
                    <div className="text-slate-600 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'process' && serviceDetails?.process && (
          <div className="space-y-12">
            {/* Process Header */}
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
                {serviceDetails.process.title}
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                {serviceDetails.process.description}
              </p>
            </div>

            {/* Process Steps */}
            <div className="space-y-8">
              {serviceDetails.process.steps.map((step, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-slate-200/50">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Step Number */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-slate-700 text-white rounded-full flex items-center justify-center font-bold text-xl">
                        {index + 1}
                      </div>
                    </div>

                    {/* Step Info */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold text-slate-800">
                          {step.phase}
                        </h3>
                        <div className="flex items-center gap-2 text-blue-600">
                          <Clock size={18} />
                          <span className="font-semibold">{step.duration}</span>
                        </div>
                      </div>
                      <p className="text-slate-600 mb-6 leading-relaxed">
                        {step.description}
                      </p>
                      
                      {/* Deliverables */}
                      <div>
                        <h4 className="font-semibold text-slate-700 mb-3">Deliverables:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {step.deliverables.map((deliverable, delIndex) => (
                            <div key={delIndex} className="flex items-center text-sm text-slate-600">
                              <ArrowRight size={16} className="text-blue-500 mr-2 flex-shrink-0" />
                              {deliverable}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'technologies' && serviceDetails?.technologies && (
          <div className="space-y-12">
            {/* Technologies Header */}
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
                {serviceDetails.technologies.title}
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                {serviceDetails.technologies.description}
              </p>
            </div>

            {/* Technology Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {serviceDetails.technologies.categories.map((category, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-slate-200/50">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6">
                    {category.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {category.techs.map((tech, techIndex) => (
                      <div key={techIndex} className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        <span className="font-medium text-slate-700">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Technology Benefits */}
            <div className="bg-gradient-to-r from-blue-600/10 to-slate-700/10 rounded-3xl p-8 border border-blue-200/50">
              <div className="text-center">
                <Award size={48} className="text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  Why These Technologies?
                </h3>
                <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
                  We carefully select technologies based on performance, scalability, security, and long-term maintainability. 
                  Our tech stack ensures your project is built to last and can adapt to future needs.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServiceDetails;