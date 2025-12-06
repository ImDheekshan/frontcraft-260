import React, { useState, useEffect } from 'react';
import { Shield, Heart, Users, Lightbulb, Star, CheckCircle, Award, Zap } from 'lucide-react';

const ValuesSection = () => {
  const [valuesData, setValuesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hoveredValue, setHoveredValue] = useState(null);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchValuesData = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/about');
    //     const data = await response.json();
    //     setValuesData(data.values);
    //   } catch (error) {
    //     console.error('Error fetching values data:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchValuesData();

    // Using mock data for now
    const mockValuesData = {
      intro: {
        title: "Our Core Values",
        subtitle: "The principles that guide everything we do",
        description: "These values aren't just words on a wall – they're the foundation of our culture and the driving force behind every project we undertake."
      },
      values: [
        {
          id: 1,
          title: "Integrity",
          description: "We believe in transparency, honesty, and doing the right thing, even when no one is watching.",
          icon: "Shield",
          color: "from-blue-500 to-blue-600",
          details: [
            "Transparent communication with clients and team members",
            "Honest feedback and realistic project timelines",
            "Ethical business practices and fair pricing",
            "Taking responsibility for our mistakes and learning from them"
          ]
        },
        {
          id: 2,
          title: "Excellence",
          description: "We pursue perfection in every detail, delivering solutions that exceed expectations.",
          icon: "Star",
          color: "from-purple-500 to-purple-600",
          details: [
            "Rigorous quality assurance and testing processes",
            "Continuous improvement and skill development",
            "Attention to detail in design and functionality",
            "Going above and beyond client expectations"
          ]
        },
        {
          id: 3,
          title: "Innovation",
          description: "We embrace new technologies and creative solutions to solve complex challenges.",
          icon: "Lightbulb",
          color: "from-yellow-500 to-orange-500",
          details: [
            "Staying current with emerging technologies and trends",
            "Creative problem-solving and out-of-the-box thinking",
            "Experimenting with new tools and methodologies",
            "Encouraging innovation at all levels of our organization"
          ]
        },
        {
          id: 4,
          title: "Collaboration",
          description: "We work as one team, fostering open communication and shared success.",
          icon: "Users",
          color: "from-green-500 to-green-600",
          details: [
            "Open and inclusive team environment",
            "Knowledge sharing and mentorship programs",
            "Cross-functional collaboration on projects",
            "Building strong partnerships with clients"
          ]
        },
        {
          id: 5,
          title: "Passion",
          description: "We love what we do and bring enthusiasm and energy to every project.",
          icon: "Heart",
          color: "from-red-500 to-pink-500",
          details: [
            "Genuine enthusiasm for technology and design",
            "Commitment to personal and professional growth",
            "Celebrating successes and learning from challenges",
            "Inspiring others through our dedication and energy"
          ]
        },
        {
          id: 6,
          title: "Impact",
          description: "We strive to make a positive difference in our clients' businesses and communities.",
          icon: "Zap",
          color: "from-indigo-500 to-indigo-600",
          details: [
            "Focusing on solutions that drive real business value",
            "Contributing to sustainable and responsible development",
            "Supporting local communities and charitable causes",
            "Measuring success by the positive impact we create"
          ]
        }
      ],
      culture: {
        title: "How We Live Our Values",
        practices: [
          {
            title: "Daily Standups",
            description: "Regular team meetings to ensure transparency and collaboration",
            icon: "Users"
          },
          {
            title: "Code Reviews",
            description: "Peer review process to maintain quality and share knowledge",
            icon: "CheckCircle"
          },
          {
            title: "Innovation Time",
            description: "Dedicated time for exploring new technologies and creative solutions",
            icon: "Lightbulb"
          },
          {
            title: "Community Involvement",
            description: "Active participation in local tech community and charitable initiatives",
            icon: "Award"
          }
        ]
      }
    };
    
    setTimeout(() => {
      setValuesData(mockValuesData);
      setLoading(false);
    }, 1500);
  }, []);

  const getIcon = (iconName) => {
    const iconMap = {
      Shield: Shield,
      Heart: Heart,
      Users: Users,
      Lightbulb: Lightbulb,
      Star: Star,
      CheckCircle: CheckCircle,
      Award: Award,
      Zap: Zap
    };
    const IconComponent = iconMap[iconName] || Shield;
    return <IconComponent size={32} />;
  };

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-orange-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-orange-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 animate-pulse">
                <div className="w-16 h-16 bg-orange-200 rounded-2xl mb-6"></div>
                <div className="h-6 bg-orange-200 rounded mb-4"></div>
                <div className="h-20 bg-orange-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
            {valuesData?.intro?.title}
          </h2>
          <p className="text-2xl text-orange-800 font-medium mb-4">
            {valuesData?.intro?.subtitle}
          </p>
          <p className="text-xl text-orange-700 max-w-3xl mx-auto leading-relaxed">
            {valuesData?.intro?.description}
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {valuesData?.values?.map((value) => (
            <div
              key={value.id}
              className="group bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-orange-200/50 hover:shadow-xl transition-all duration-500 cursor-pointer"
              onMouseEnter={() => setHoveredValue(value.id)}
              onMouseLeave={() => setHoveredValue(null)}
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {getIcon(value.icon)}
              </div>

              {/* Title and Description */}
              <h3 className="text-2xl font-bold text-orange-800 mb-4 group-hover:text-orange-600 transition-colors duration-200">
                {value.title}
              </h3>
              <p className="text-orange-700 mb-6 leading-relaxed">
                {value.description}
              </p>

              {/* Details (shown on hover) */}
              <div className={`space-y-3 transition-all duration-300 ${hoveredValue === value.id ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0 overflow-hidden'}`}>
                <h4 className="font-semibold text-orange-800 mb-3">In Practice:</h4>
                {value.details.map((detail, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-orange-600 text-sm leading-relaxed">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Culture Section */}
        <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-3xl p-12 border border-orange-200/50">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
              {valuesData?.culture?.title}
            </h3>
            <p className="text-lg text-orange-700 max-w-2xl mx-auto">
              Our values come to life through our daily practices and team culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valuesData?.culture?.practices?.map((practice, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-md rounded-2xl p-6 text-center border border-orange-200/50">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {getIcon(practice.icon)}
                </div>
                <h4 className="text-lg font-bold text-orange-800 mb-3">
                  {practice.title}
                </h4>
                <p className="text-orange-700 text-sm leading-relaxed">
                  {practice.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Commitment */}
        <div className="mt-20 text-center">
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-12 border border-orange-200/50 shadow-lg">
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={40} className="text-white" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
              Our Commitment to You
            </h3>
            <p className="text-xl text-orange-700 max-w-3xl mx-auto leading-relaxed mb-8">
              These values guide every interaction, every decision, and every line of code we write. 
              When you work with us, you're partnering with a team that genuinely cares about your success 
              and is committed to delivering exceptional results.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">100%</div>
                <div className="text-orange-700 font-medium">Commitment to Quality</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                <div className="text-orange-700 font-medium">Dedicated Support</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">∞</div>
                <div className="text-orange-700 font-medium">Passion for Innovation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;