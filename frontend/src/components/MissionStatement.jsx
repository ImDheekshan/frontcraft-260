import React, { useState, useEffect } from 'react';
import { Target, Eye, Heart, Globe, Users, Lightbulb } from 'lucide-react';

const MissionStatement = () => {
  const [missionData, setMissionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('mission');

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchMissionData = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/about');
    //     const data = await response.json();
    //     setMissionData(data.mission);
    //   } catch (error) {
    //     console.error('Error fetching mission data:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchMissionData();

    // Using mock data for now
    const mockMissionData = {
      mission: {
        title: "Our Mission",
        statement: "To empower businesses through innovative digital solutions that create meaningful connections between brands and their customers.",
        description: "We believe technology should serve humanity, not the other way around. Our mission is to bridge the gap between complex technical capabilities and real human needs, creating digital experiences that are both powerful and accessible.",
        goals: [
          "Deliver exceptional digital experiences that drive business growth",
          "Foster long-term partnerships built on trust and transparency",
          "Continuously innovate and stay ahead of industry trends",
          "Maintain the highest standards of quality and professionalism"
        ]
      },
      vision: {
        title: "Our Vision",
        statement: "To become the most trusted digital partner for businesses seeking to transform their online presence and achieve sustainable growth.",
        description: "We envision a future where every business, regardless of size, has access to world-class digital solutions that help them thrive in an increasingly connected world.",
        aspirations: [
          "Be recognized as industry leaders in digital innovation",
          "Expand our global reach while maintaining personal service",
          "Pioneer sustainable and ethical development practices",
          "Create a positive impact on communities through technology"
        ]
      },
      purpose: {
        title: "Our Purpose",
        statement: "We exist to turn ambitious ideas into digital realities that make a difference in people's lives and businesses.",
        description: "Every line of code we write, every design we create, and every solution we deliver is guided by our commitment to making technology more human and accessible.",
        commitments: [
          "Putting client success at the heart of everything we do",
          "Building solutions that are sustainable and scalable",
          "Fostering innovation through continuous learning",
          "Contributing to a more connected and inclusive digital world"
        ]
      }
    };
    
    setTimeout(() => {
      setMissionData(mockMissionData);
      setLoading(false);
    }, 1200);
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-orange-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-orange-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-orange-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="h-64 bg-orange-200 rounded-3xl animate-pulse"></div>
            </div>
            <div className="space-y-4">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="h-16 bg-orange-200 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const tabs = [
    { id: 'mission', label: 'Mission', icon: Target },
    { id: 'vision', label: 'Vision', icon: Eye },
    { id: 'purpose', label: 'Purpose', icon: Heart }
  ];

  const getCurrentData = () => {
    return missionData[activeTab] || {};
  };

  const getCurrentList = () => {
    const data = getCurrentData();
    return data.goals || data.aspirations || data.commitments || [];
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-orange-50/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
            What Drives Us
          </h2>
          <p className="text-xl text-orange-700 max-w-3xl mx-auto leading-relaxed">
            Our mission, vision, and purpose guide every decision we make and every solution we create
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 border border-orange-200/50 shadow-lg">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg transform scale-105'
                      : 'text-orange-700 hover:text-orange-800 hover:bg-orange-100/50'
                  }`}
                >
                  <IconComponent size={20} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Main Statement */}
          <div className="space-y-8">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 lg:p-12 border border-orange-200/50 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center">
                  {activeTab === 'mission' && <Target size={32} className="text-white" />}
                  {activeTab === 'vision' && <Eye size={32} className="text-white" />}
                  {activeTab === 'purpose' && <Heart size={32} className="text-white" />}
                </div>
                <h3 className="text-3xl font-bold text-orange-800">
                  {getCurrentData().title}
                </h3>
              </div>
              
              <blockquote className="text-2xl font-medium text-orange-700 mb-6 leading-relaxed italic">
                "{getCurrentData().statement}"
              </blockquote>
              
              <p className="text-lg text-orange-600 leading-relaxed">
                {getCurrentData().description}
              </p>
            </div>

            {/* Impact Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 text-center border border-orange-200/50">
                <Globe size={32} className="text-orange-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-orange-800 mb-1">Global</div>
                <div className="text-orange-600 text-sm">Reach & Impact</div>
              </div>
              
              <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 text-center border border-orange-200/50">
                <Users size={32} className="text-orange-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-orange-800 mb-1">People</div>
                <div className="text-orange-600 text-sm">Centered Approach</div>
              </div>
            </div>
          </div>

          {/* Goals/Aspirations/Commitments */}
          <div>
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-orange-200/50 shadow-lg">
              <h4 className="text-2xl font-bold text-orange-800 mb-6">
                {activeTab === 'mission' && 'Our Goals'}
                {activeTab === 'vision' && 'Our Aspirations'}
                {activeTab === 'purpose' && 'Our Commitments'}
              </h4>
              
              <div className="space-y-6">
                {getCurrentList().map((item, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-r from-orange-100/50 to-red-100/50 rounded-2xl">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-orange-700 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-12 text-white">
            <div className="flex justify-center mb-6">
              <Lightbulb size={48} className="text-orange-200" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Ideas?
            </h3>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Let's work together to bring your vision to life and create something extraordinary
            </p>
            <button className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-orange-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Start Your Project Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionStatement;