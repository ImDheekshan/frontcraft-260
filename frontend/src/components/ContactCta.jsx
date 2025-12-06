import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Calendar, Phone, Mail, CheckCircle } from 'lucide-react';

const ContactCta = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const services = [
    'Web Development',
    'UI/UX Design',
    'Mobile Development',
    'E-Commerce Solutions',
    'SEO Optimization',
    'Security & Maintenance'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // TODO: Connect to the backend API when ready
    // try {
    //   const response = await fetch('http://localhost:8000/api/contact', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(formData)
    //   });
    //   if (response.ok) {
    //     setIsSubmitted(true);
    //     setFormData({ name: '', email: '', service: '', message: '' });
    //   }
    // } catch (error) {
    //   console.error('Error submitting form:', error);
    // } finally {
    //   setIsLoading(false);
    // }

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
      setFormData({ name: '', email: '', service: '', message: '' });
    }, 2000);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 via-slate-700 to-blue-800 rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Side - CTA Content */}
            <div className="p-8 md:p-12 lg:p-16 text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                Let's discuss your ideas and create something amazing together. Get a free consultation and project quote.
              </p>

              {/* Benefits */}
              <ul className="space-y-4 mb-8">
                {[
                  'Free project consultation',
                  'Custom solution design',
                  'Transparent pricing',
                  'Expert team support'
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle size={20} className="text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-blue-100">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Contact Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center p-4 bg-white/10 backdrop-blur-md rounded-xl">
                  <Phone size={24} className="text-blue-300 mr-3" />
                  <div>
                    <div className="font-semibold">Call Us</div>
                    <div className="text-blue-200 text-sm">+1 (555) 123-4567</div>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-white/10 backdrop-blur-md rounded-xl">
                  <Mail size={24} className="text-blue-300 mr-3" />
                  <div>
                    <div className="font-semibold">Email Us</div>
                    <div className="text-blue-200 text-sm">hello@portfolio.com</div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors duration-200"
                >
                  <Calendar size={20} className="mr-2" />
                  Schedule a Call
                </Link>
                
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-white/30 text-white rounded-xl font-semibold hover:border-white hover:bg-white/10 transition-all duration-200"
                >
                  <MessageCircle size={20} className="mr-2" />
                  View Our Work
                </Link>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="p-8 md:p-12 lg:p-16 bg-white/95 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                Get Your Free Quote
              </h3>
              
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-slate-800 mb-2">
                    Thank You!
                  </h4>
                  <p className="text-slate-600">
                    We've received your message and will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Tell us about your project requirements..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-slate-700 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">
            Have Questions? We're Here to Help
          </h3>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Our team of experts is ready to discuss your project and provide personalized recommendations
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle size={32} className="text-blue-600" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Free Consultation</h4>
              <p className="text-slate-600 text-sm">Get expert advice on your project requirements</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-blue-600" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Custom Solutions</h4>
              <p className="text-slate-600 text-sm">Tailored development to meet your specific needs</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight size={32} className="text-blue-600" />
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">Quick Turnaround</h4>
              <p className="text-slate-600 text-sm">Fast response times and efficient project delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCta;