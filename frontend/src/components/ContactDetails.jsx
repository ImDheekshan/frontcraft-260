import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Globe, Users, Award, CheckCircle, ArrowRight, Star } from 'lucide-react';

const ContactDetails = () => {
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeOffice, setActiveOffice] = useState(0);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchContactDetails = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/contact');
    //     const data = await response.json();
    //     setContactInfo(data.details);
    //   } catch (error) {
    //     console.error('Error fetching contact details:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchContactDetails();

    // Using mock data for now
    const mockContactInfo = {
      offices: [
        {
          id: 1,
          name: "San Francisco HQ",
          address: "123 Tech Street, San Francisco, CA 94105",
          phone: "+1 (555) 123-4567",
          email: "sf@portfolio.com",
          timezone: "PST (UTC-8)",
          mapImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
          description: "Our main headquarters in the heart of Silicon Valley",
          teamSize: 15,
          established: "2019"
        },
        {
          id: 2,
          name: "New York Office",
          address: "456 Business Ave, New York, NY 10001",
          phone: "+1 (555) 987-6543",
          email: "ny@portfolio.com",
          timezone: "EST (UTC-5)",
          mapImage: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop",
          description: "East coast operations and client services",
          teamSize: 8,
          established: "2022"
        },
        {
          id: 3,
          name: "Austin Studio",
          address: "789 Creative Blvd, Austin, TX 78701",
          phone: "+1 (555) 456-7890",
          email: "austin@portfolio.com",
          timezone: "CST (UTC-6)",
          mapImage: "https://images.unsplash.com/photo-1531218150217-54595bc2b934?w=600&h=400&fit=crop",
          description: "Design and creative development hub",
          teamSize: 6,
          established: "2023"
        }
      ],
      businessHours: {
        weekdays: "9:00 AM - 6:00 PM",
        saturday: "10:00 AM - 4:00 PM",
        sunday: "Closed"
      },
      supportOptions: [
        {
          type: "Emergency Support",
          availability: "24/7",
          description: "Critical issues and urgent requests",
          contact: "emergency@portfolio.com"
        },
        {
          type: "General Inquiries",
          availability: "Business Hours",
          description: "Questions about services and projects",
          contact: "hello@portfolio.com"
        },
        {
          type: "Sales & Partnerships",
          availability: "Business Hours",
          description: "New projects and collaboration opportunities",
          contact: "sales@portfolio.com"
        }
      ],
      stats: [
        { number: "3", label: "Global Offices" },
        { number: "25+", label: "Team Members" },
        { number: "50+", label: "Countries Served" },
        { number: "24/7", label: "Support Available" }
      ],
      certifications: [
        "ISO 27001 Certified",
        "GDPR Compliant",
        "SOC 2 Type II",
        "AWS Partner"
      ]
    };
    
    setTimeout(() => {
      setContactInfo(mockContactInfo);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-indigo-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-indigo-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-indigo-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="h-64 bg-indigo-200 rounded-3xl animate-pulse"></div>
            </div>
            <div className="space-y-4">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="h-32 bg-indigo-200 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-indigo-50/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Our Locations
          </h2>
          <p className="text-xl text-indigo-700 max-w-3xl mx-auto leading-relaxed">
            We have offices across multiple time zones to better serve our global clientele. Find the location nearest to you or reach out to any of our offices.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {contactInfo?.stats?.map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center border border-indigo-200/50">
              <div className="text-3xl font-bold text-indigo-600 mb-2">{stat.number}</div>
              <div className="text-indigo-700 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Office Locations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Office Details */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden border border-indigo-200/50 shadow-lg">
              {/* Office Image */}
              <div className="relative h-80">
                <img
                  src={contactInfo?.offices?.[activeOffice]?.mapImage}
                  alt={contactInfo?.offices?.[activeOffice]?.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">
                    {contactInfo?.offices?.[activeOffice]?.name}
                  </h3>
                  <p className="text-indigo-100">
                    {contactInfo?.offices?.[activeOffice]?.description}
                  </p>
                </div>
              </div>
              
              {/* Office Info */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin size={20} className="text-indigo-500 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-indigo-800">Address</div>
                        <div className="text-indigo-600">
                          {contactInfo?.offices?.[activeOffice]?.address}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Clock size={20} className="text-indigo-500 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-indigo-800">Timezone</div>
                        <div className="text-indigo-600">
                          {contactInfo?.offices?.[activeOffice]?.timezone}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Users size={20} className="text-indigo-500 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-indigo-800">Team Size</div>
                        <div className="text-indigo-600">
                          {contactInfo?.offices?.[activeOffice]?.teamSize} professionals
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Award size={20} className="text-indigo-500 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-indigo-800">Established</div>
                        <div className="text-indigo-600">
                          {contactInfo?.offices?.[activeOffice]?.established}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${contactInfo?.offices?.[activeOffice]?.phone}`}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-100 text-indigo-700 rounded-xl font-medium hover:bg-indigo-200 transition-colors duration-200"
                  >
                    Call {contactInfo?.offices?.[activeOffice]?.phone}
                  </a>
                  <a
                    href={`mailto:${contactInfo?.offices?.[activeOffice]?.email}`}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors duration-200"
                  >
                    Email {contactInfo?.offices?.[activeOffice]?.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Office Selector */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-indigo-800 mb-6">Choose an Office</h3>
            {contactInfo?.offices?.map((office, index) => (
              <button
                key={office.id}
                onClick={() => setActiveOffice(index)}
                className={`w-full text-left p-6 rounded-2xl transition-all duration-300 border-2 ${
                  activeOffice === index
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-indigo-500 shadow-lg transform scale-105'
                    : 'bg-white/60 border-indigo-200 hover:border-indigo-300 hover:bg-white/80 text-indigo-800'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-bold">{office.name}</h4>
                  <ArrowRight size={20} className={activeOffice === index ? 'text-white' : 'text-indigo-400'} />
                </div>
                <p className={`text-sm ${activeOffice === index ? 'text-indigo-100' : 'text-indigo-600'}`}>
                  {office.address.split(',')[1]}
                </p>
                <div className={`text-xs mt-2 ${activeOffice === index ? 'text-indigo-200' : 'text-indigo-500'}`}>
                  {office.teamSize} team members • Est. {office.established}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Support Options */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-3xl font-bold text-indigo-800 mb-8">Support Options</h3>
            <div className="space-y-6">
              {contactInfo?.supportOptions?.map((option, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-indigo-200/50">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-bold text-indigo-800">{option.type}</h4>
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm rounded-full font-medium">
                      {option.availability}
                    </span>
                  </div>
                  <p className="text-indigo-600 mb-3">{option.description}</p>
                  <a
                    href={`mailto:${option.contact}`}
                    className="text-indigo-500 font-medium hover:text-indigo-600 transition-colors duration-200"
                  >
                    {option.contact}
                  </a>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-3xl font-bold text-indigo-800 mb-8">Business Hours</h3>
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-indigo-200/50 mb-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-indigo-700 font-medium">Monday - Friday</span>
                  <span className="text-indigo-600">{contactInfo?.businessHours?.weekdays}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-indigo-700 font-medium">Saturday</span>
                  <span className="text-indigo-600">{contactInfo?.businessHours?.saturday}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-indigo-700 font-medium">Sunday</span>
                  <span className="text-indigo-600">{contactInfo?.businessHours?.sunday}</span>
                </div>
              </div>
            </div>
            
            {/* Certifications */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-indigo-200/50">
              <h4 className="text-lg font-bold text-indigo-800 mb-4">Certifications & Compliance</h4>
              <div className="grid grid-cols-2 gap-3">
                {contactInfo?.certifications?.map((cert, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                    <span className="text-indigo-600">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-12 text-white">
            <Star size={48} className="mx-auto mb-6 text-indigo-200" />
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              We're here to help bring your ideas to life. Reach out to us through any of our channels and let's create something amazing together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-50 transform hover:scale-105 transition-all duration-300">
                Schedule a Consultation
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all duration-300">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactDetails;