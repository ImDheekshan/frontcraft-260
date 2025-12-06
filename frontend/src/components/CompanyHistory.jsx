import React, { useState, useEffect } from 'react';
import { Calendar, Users, Trophy, Lightbulb } from 'lucide-react';

const CompanyHistory = () => {
  const [historyData, setHistoryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeYear, setActiveYear] = useState(0);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchHistoryData = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/about');
    //     const data = await response.json();
    //     setHistoryData(data.history);
    //   } catch (error) {
    //     console.error('Error fetching history data:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchHistoryData();

    // Using mock data for now
    const mockHistoryData = {
      overview: {
        title: "Our Journey",
        subtitle: "From humble beginnings to industry leaders",
        description: "What started as a passion project between college friends has grown into a trusted digital partner for businesses worldwide. Our story is one of innovation, perseverance, and an unwavering commitment to excellence."
      },
      milestones: [
        {
          year: "2019",
          title: "The Beginning",
          description: "Founded by three passionate developers in a small garage, with a vision to create meaningful digital experiences.",
          achievement: "First client project completed",
          image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop"
        },
        {
          year: "2020",
          title: "Growing Strong",
          description: "Expanded our team to 8 members and established our first office. Focused on building long-term client relationships.",
          achievement: "10+ projects delivered successfully",
          image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop"
        },
        {
          year: "2021",
          title: "Innovation Focus",
          description: "Invested heavily in R&D and emerging technologies. Launched our first SaaS product that gained industry recognition.",
          achievement: "Won 'Best Startup Innovation' award",
          image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=300&fit=crop"
        },
        {
          year: "2022",
          title: "Market Expansion",
          description: "Expanded internationally and formed strategic partnerships. Our team grew to 25 talented professionals.",
          achievement: "Served 50+ clients across 3 countries",
          image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop"
        },
        {
          year: "2023",
          title: "Industry Recognition",
          description: "Achieved industry certifications and established ourselves as thought leaders in digital transformation.",
          achievement: "Featured in top tech publications",
          image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop"
        },
        {
          year: "2024",
          title: "Future Ready",
          description: "Today, we continue to push boundaries with AI integration and sustainable development practices.",
          achievement: "100+ successful projects delivered",
          image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop"
        }
      ],
      stats: [
        { number: "100+", label: "Projects Completed", icon: "Trophy" },
        { number: "50+", label: "Happy Clients", icon: "Users" },
        { number: "5", label: "Years of Excellence", icon: "Calendar" },
        { number: "25+", label: "Team Members", icon: "Lightbulb" }
      ]
    };
    
    setTimeout(() => {
      setHistoryData(mockHistoryData);
      setLoading(false);
    }, 1000);
  }, []);

  const getIcon = (iconName) => {
    const iconMap = {
      Trophy: Trophy,
      Users: Users,
      Calendar: Calendar,
      Lightbulb: Lightbulb
    };
    const IconComponent = iconMap[iconName] || Calendar;
    return <IconComponent size={32} />;
  };

  if (loading) {
    return (
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-orange-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-orange-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="h-64 bg-orange-200 rounded-3xl animate-pulse"></div>
            </div>
            <div className="space-y-4">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="h-16 bg-orange-200 rounded-2xl animate-pulse"></div>
              ))}
            </div>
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-red-500 to-amber-600 bg-clip-text text-transparent">
            {historyData?.overview?.title}
          </h1>
          <p className="text-2xl text-orange-800 font-medium mb-4">
            {historyData?.overview?.subtitle}
          </p>
          <p className="text-xl text-orange-700 max-w-4xl mx-auto leading-relaxed">
            {historyData?.overview?.description}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {historyData?.stats?.map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-orange-200/50 text-center hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                {getIcon(stat.icon)}
              </div>
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-orange-700 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Timeline Image & Description */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden border border-orange-200/50 shadow-lg">
              <div className="relative">
                <img
                  src={historyData?.milestones?.[activeYear]?.image}
                  alt={historyData?.milestones?.[activeYear]?.title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-4xl font-bold mb-2">
                    {historyData?.milestones?.[activeYear]?.year}
                  </div>
                  <div className="text-xl font-semibold">
                    {historyData?.milestones?.[activeYear]?.title}
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <p className="text-lg text-orange-700 leading-relaxed mb-6">
                  {historyData?.milestones?.[activeYear]?.description}
                </p>
                
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl">
                  <Trophy size={24} className="text-orange-600 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-orange-800">Key Achievement</div>
                    <div className="text-orange-700">
                      {historyData?.milestones?.[activeYear]?.achievement}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Navigation */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-orange-800 mb-6">Our Milestones</h3>
            {historyData?.milestones?.map((milestone, index) => (
              <button
                key={index}
                onClick={() => setActiveYear(index)}
                className={`w-full text-left p-6 rounded-2xl transition-all duration-300 border-2 ${
                  activeYear === index
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white border-orange-500 shadow-lg transform scale-105'
                    : 'bg-white/60 border-orange-200 hover:border-orange-300 hover:bg-white/80 text-orange-800'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    activeYear === index
                      ? 'bg-white/20 text-white'
                      : 'bg-orange-100 text-orange-600'
                  }`}>
                    {milestone.year.slice(-2)}
                  </div>
                  <div>
                    <div className="text-lg font-bold mb-1">
                      {milestone.title}
                    </div>
                    <div className={`text-sm ${
                      activeYear === index ? 'text-orange-100' : 'text-orange-600'
                    }`}>
                      {milestone.year}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Company Culture */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-3xl p-12 border border-orange-200/50">
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                Our Culture
              </h3>
              <p className="text-xl text-orange-700 max-w-3xl mx-auto leading-relaxed mb-8">
                We believe that great work comes from great people. Our culture is built on collaboration, 
                innovation, and a shared passion for creating exceptional digital experiences.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users size={32} className="text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-orange-800 mb-2">Collaboration</h4>
                  <p className="text-orange-700 text-sm">
                    We work together as one team, sharing knowledge and supporting each other's growth.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Lightbulb size={32} className="text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-orange-800 mb-2">Innovation</h4>
                  <p className="text-orange-700 text-sm">
                    We embrace new technologies and creative solutions to solve complex challenges.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy size={32} className="text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-orange-800 mb-2">Excellence</h4>
                  <p className="text-orange-700 text-sm">
                    We strive for perfection in every project, exceeding expectations at every turn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyHistory;