import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, MapPin, Calendar, GraduationCap, Award, Quote, Heart, Star } from 'lucide-react';

const MemberProfile = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Listen for member selection from TeamMemberList
    const handleMemberSelection = (event) => {
      if (event.detail && event.detail.member) {
        setSelectedMember(event.detail.member);
        setActiveTab('overview');
      }
    };

    window.addEventListener('memberSelected', handleMemberSelection);
    return () => window.removeEventListener('memberSelected', handleMemberSelection);
  }, []);

  useEffect(() => {
    // Set default member if none selected
    if (!selectedMember) {
      const defaultMember = {
        id: 1,
        name: "Sarah Johnson",
        position: "CEO & Co-Founder",
        department: "Leadership",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=400&h=400&fit=crop&crop=face",
        bio: "Sarah is a visionary leader with over 10 years of experience in digital transformation. She founded the company with a mission to make technology more accessible and human-centered.",
        skills: ["Strategic Planning", "Business Development", "Team Leadership", "Digital Strategy"],
        experience: "10+ years",
        location: "San Francisco, CA",
        joinedDate: "2019",
        education: "MBA from Stanford University",
        achievements: [
          "Led company to 300% growth in 3 years",
          "Featured in Forbes 30 Under 30",
          "Speaker at major tech conferences"
        ],
        email: "sarah@company.com",
        linkedin: "#",
        github: "#",
        personalQuote: "Technology should serve humanity, not the other way around.",
        hobbies: ["Rock climbing", "Photography", "Mentoring startups"]
      };
      setSelectedMember(defaultMember);
    }
  }, [selectedMember]);

  if (!selectedMember) {
    return (
      <section id="member-profile" className="py-20 px-4 sm:px-6 lg:px-8 bg-emerald-50/50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-24 h-24 bg-emerald-200 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Star size={32} className="text-emerald-400" />
          </div>
          <h3 className="text-2xl font-bold text-emerald-800 mb-2">
            Select a Team Member
          </h3>
          <p className="text-emerald-600">
            Click on any team member above to view their detailed profile
          </p>
        </div>
      </section>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'experience', label: 'Experience' },
    { id: 'personal', label: 'Personal' }
  ];

  return (
    <section id="member-profile" className="py-20 px-4 sm:px-6 lg:px-8 bg-emerald-50/50">
      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 lg:p-12 border border-emerald-200/50 shadow-xl mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Avatar and Basic Info */}
            <div className="text-center lg:text-left">
              <img
                src={selectedMember.avatar}
                alt={selectedMember.name}
                className="w-32 h-32 lg:w-40 lg:h-40 rounded-full mx-auto lg:mx-0 object-cover mb-6 border-4 border-emerald-300"
              />
              <h2 className="text-3xl lg:text-4xl font-bold text-emerald-800 mb-2">
                {selectedMember.name}
              </h2>
              <p className="text-xl text-emerald-600 font-medium mb-4">
                {selectedMember.position}
              </p>
              
              {/* Social Links */}
              <div className="flex justify-center lg:justify-start gap-4">
                <a
                  href={selectedMember.email}
                  className="p-3 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors duration-200"
                >
                  <Mail size={20} />
                </a>
                <a
                  href={selectedMember.linkedin}
                  className="p-3 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors duration-200"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href={selectedMember.github}
                  className="p-3 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors duration-200"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-2">
              <p className="text-lg text-emerald-700 leading-relaxed mb-6">
                {selectedMember.bio}
              </p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 bg-emerald-100/50 rounded-xl">
                  <MapPin size={20} className="text-emerald-500" />
                  <div>
                    <div className="font-medium text-emerald-800">Location</div>
                    <div className="text-emerald-600 text-sm">{selectedMember.location}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-emerald-100/50 rounded-xl">
                  <Calendar size={20} className="text-emerald-500" />
                  <div>
                    <div className="font-medium text-emerald-800">Experience</div>
                    <div className="text-emerald-600 text-sm">{selectedMember.experience}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-emerald-100/50 rounded-xl">
                  <GraduationCap size={20} className="text-emerald-500" />
                  <div>
                    <div className="font-medium text-emerald-800">Joined</div>
                    <div className="text-emerald-600 text-sm">{selectedMember.joinedDate}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 border border-emerald-200/50">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                    : 'text-emerald-700 hover:text-emerald-800 hover:bg-emerald-100/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Skills */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-emerald-200/50">
              <h3 className="text-2xl font-bold text-emerald-800 mb-6">Core Skills</h3>
              <div className="grid grid-cols-2 gap-3">
                {selectedMember.skills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-emerald-100/50 rounded-xl">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="font-medium text-emerald-700">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Info */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-emerald-200/50">
              <h3 className="text-2xl font-bold text-emerald-800 mb-6">Department</h3>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award size={32} className="text-white" />
                </div>
                <div className="text-xl font-bold text-emerald-800 mb-2">
                  {selectedMember.department}
                </div>
                <p className="text-emerald-600">
                  Contributing to our success through {selectedMember.department.toLowerCase()} excellence
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-8">
            {/* Education */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-emerald-200/50">
              <div className="flex items-center gap-4 mb-6">
                <GraduationCap size={32} className="text-emerald-500" />
                <h3 className="text-2xl font-bold text-emerald-800">Education</h3>
              </div>
              <div className="text-lg text-emerald-700">
                {selectedMember.education}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-emerald-200/50">
              <div className="flex items-center gap-4 mb-6">
                <Award size={32} className="text-emerald-500" />
                <h3 className="text-2xl font-bold text-emerald-800">Key Achievements</h3>
              </div>
              <div className="space-y-4">
                {selectedMember.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-emerald-100/50 rounded-2xl">
                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-emerald-700 leading-relaxed">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'personal' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Personal Quote */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-emerald-200/50">
              <div className="flex items-center gap-4 mb-6">
                <Quote size={32} className="text-emerald-500" />
                <h3 className="text-2xl font-bold text-emerald-800">Personal Quote</h3>
              </div>
              <blockquote className="text-xl italic text-emerald-700 leading-relaxed">
                "{selectedMember.personalQuote}"
              </blockquote>
            </div>

            {/* Hobbies & Interests */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-emerald-200/50">
              <div className="flex items-center gap-4 mb-6">
                <Heart size={32} className="text-emerald-500" />
                <h3 className="text-2xl font-bold text-emerald-800">Hobbies & Interests</h3>
              </div>
              <div className="space-y-3">
                {selectedMember.hobbies.map((hobby, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-emerald-100/50 rounded-xl">
                    <Heart size={16} className="text-emerald-500" />
                    <span className="text-emerald-700">{hobby}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Fun Fact */}
        <div className="mt-12">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-8 text-white text-center">
            <Star size={48} className="mx-auto mb-4 text-emerald-200" />
            <h3 className="text-2xl font-bold mb-4">Team Player Spotlight</h3>
            <p className="text-lg text-emerald-100 max-w-2xl mx-auto">
              {selectedMember.name} brings {selectedMember.experience} of experience and a passion for {selectedMember.hobbies[0].toLowerCase()} to our team. 
              Their expertise in {selectedMember.skills[0]} has been instrumental in our success.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemberProfile;