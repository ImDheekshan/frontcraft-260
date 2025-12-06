import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchTestimonials = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/home-content');
    //     const data = await response.json();
    //     setTestimonials(data.testimonials);
    //   } catch (error) {
    //     console.error('Error fetching testimonials:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchTestimonials();

    // Using mock data for now
    const mockTestimonials = [
      {
        id: 1,
        name: "Sarah Johnson",
        position: "CEO, TechStart",
        company: "TechStart Inc.",
        content: "Working with this team was an absolute game-changer for our business. They delivered beyond our expectations and helped us achieve a 300% increase in user engagement.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=150&h=150&fit=crop&crop=face"
      },
      {
        id: 2,
        name: "Michael Chen",
        position: "CTO, InnovateLab",
        company: "InnovateLab",
        content: "The technical expertise and attention to detail were outstanding. Our platform now handles 10x more traffic with improved performance. Highly recommended!",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
      },
      {
        id: 3,
        name: "Emily Rodriguez",
        position: "Marketing Director, GrowthCo",
        company: "GrowthCo",
        content: "The design and user experience they created for us resulted in a 45% increase in conversions. The team truly understands modern digital strategies.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
      },
      {
        id: 4,
        name: "David Kim",
        position: "Founder, StartupXYZ",
        company: "StartupXYZ",
        content: "From concept to launch, they guided us through every step. The mobile app they built has over 50K downloads in the first month. Amazing work!",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      }
    ];
    
    setTimeout(() => {
      setTestimonials(mockTestimonials);
      setLoading(false);
    }, 1500);
  }, []);

  useEffect(() => {
    if (testimonials.length > 0) {
      const interval = setInterval(() => {
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={20}
        className={index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-gray-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/50 animate-pulse">
              <div className="h-32 bg-gray-200 rounded mb-6"></div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            </div>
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
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about working with us
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          {testimonials.length > 0 && (
            <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/50 shadow-lg">
              {/* Quote Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <Quote size={32} className="text-white" />
                </div>
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-xl md:text-2xl text-gray-700 text-center mb-8 leading-relaxed">
                "{testimonials[activeTestimonial]?.content}"
              </blockquote>

              {/* Rating */}
              <div className="flex justify-center mb-6">
                <div className="flex gap-1">
                  {renderStars(testimonials[activeTestimonial]?.rating || 5)}
                </div>
              </div>

              {/* Client Info */}
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[activeTestimonial]?.avatar}
                  alt={testimonials[activeTestimonial]?.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-center">
                  <div className="font-bold text-gray-900">
                    {testimonials[activeTestimonial]?.name}
                  </div>
                  <div className="text-gray-600">
                    {testimonials[activeTestimonial]?.position}
                  </div>
                  <div className="text-blue-600 font-medium">
                    {testimonials[activeTestimonial]?.company}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center gap-8">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setActiveTestimonial(index)}
              className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 ${
                index === activeTestimonial
                  ? 'bg-white/80 shadow-lg scale-105'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
            >
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className={`w-12 h-12 rounded-full object-cover transition-all duration-300 ${
                  index === activeTestimonial ? 'ring-2 ring-blue-600' : ''
                }`}
              />
              <div className="text-left hidden sm:block">
                <div className={`font-semibold text-sm ${
                  index === activeTestimonial ? 'text-gray-900' : 'text-gray-700'
                }`}>
                  {testimonial.name}
                </div>
                <div className="text-xs text-gray-500">
                  {testimonial.company}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;