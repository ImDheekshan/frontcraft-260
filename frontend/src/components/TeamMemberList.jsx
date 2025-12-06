import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, Award, MapPin, Calendar } from 'lucide-react';

const TeamMemberList = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchTeamMembers = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/team');
    //     const data = await response.json();
    //     setTeamMembers(data.members);
    //   } catch (error) {
    //     console.error('Error fetching team members:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchTeamMembers();

    // Using mock data for now
    const mockTeamMembers = [
      {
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
      },
      {
        id: 2,
        name: "Michael Chen",
        position: "CTO & Co-Founder",
        department: "Leadership",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
        bio: "Michael is a technical architect and full-stack developer passionate about building scalable solutions. He leads our technical vision and ensures code quality across all projects.",
        skills: ["System Architecture", "Full-Stack Development", "Cloud Computing", "DevOps"],
        experience: "12+ years",
        location: "San Francisco, CA",
        joinedDate: "2019",
        education: "MS Computer Science from MIT",
        achievements: [
          "Architected systems handling 1M+ users",
          "Published research in AI/ML",
          "Open source contributor"
        ],
        email: "michael@company.com",
        linkedin: "#",
        github: "#",
        personalQuote: "Clean code is not written by following a set of rules. Clean code is written by practicing a discipline.",
        hobbies: ["Chess", "Machine learning projects", "Cycling"]
      },
      {
        id: 3,
        name: "Emily Rodriguez",
        position: "Head of Design",
        department: "Design",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
        bio: "Emily brings creativity and user empathy to every project. With a background in psychology and design, she creates intuitive experiences that users love.",
        skills: ["UI/UX Design", "User Research", "Design Systems", "Prototyping"],
        experience: "8+ years",
        location: "Austin, TX",
        joinedDate: "2020",
        education: "MFA in Design from RISD",
        achievements: [
          "Design Team of the Year Award",
          "Led redesign increasing conversion by 45%",
          "Mentored 20+ junior designers"
        ],
        email: "emily@company.com",
        linkedin: "#",
        github: "#",
        personalQuote: "Good design is obvious. Great design is transparent.",
        hobbies: ["Pottery", "Travel photography", "Yoga"]
      },
      {
        id: 4,
        name: "David Kim",
        position: "Senior Full-Stack Developer",
        department: "Development",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        bio: "David is a versatile developer who excels at both frontend and backend technologies. He's known for his problem-solving skills and attention to detail.",
        skills: ["React", "Node.js", "Python", "Database Design", "API Development"],
        experience: "6+ years",
        location: "Seattle, WA",
        joinedDate: "2021",
        education: "BS Computer Science from University of Washington",
        achievements: [
          "Led development of 15+ successful projects",
          "Improved app performance by 60%",
          "Tech lead for major client projects"
        ],
        email: "david@company.com",
        linkedin: "#",
        github: "#",
        personalQuote: "Code is like humor. When you have to explain it, it's bad.",
        hobbies: ["Gaming", "Cooking", "Hiking"]
      },
      {
        id: 5,
        name: "Jessica Martinez",
        position: "Product Manager",
        department: "Product",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
        bio: "Jessica bridges the gap between business requirements and technical implementation. She ensures our products deliver real value to users and stakeholders.",
        skills: ["Product Strategy", "Agile Methodology", "Data Analysis", "Stakeholder Management"],
        experience: "7+ years",
        location: "Denver, CO",
        joinedDate: "2021",
        education: "MBA from UC Berkeley",
        achievements: [
          "Launched 5 successful products",
          "Increased user engagement by 80%",
          "Certified Scrum Master"
        ],
        email: "jessica@company.com",
        linkedin: "#",
        github: "#",
        personalQuote: "Great products are built by teams that understand both the problem and the customer.",
        hobbies: ["Skiing", "Board games", "Volunteering"]
      },
      {
        id: 6,
        name: "Alex Thompson",
        position: "Frontend Developer",
        department: "Development",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
        bio: "Alex specializes in creating beautiful, responsive user interfaces. He's passionate about web accessibility and modern frontend technologies.",
        skills: ["React", "TypeScript", "CSS/SCSS", "Web Accessibility", "Performance Optimization"],
        experience: "4+ years",
        location: "Portland, OR",
        joinedDate: "2022",
        education: "BS Web Development from Oregon State",
        achievements: [
          "Built award-winning e-commerce platform",
          "Accessibility champion",
          "Mentored junior developers"
        ],
        email: "alex@company.com",
        linkedin: "#",
        github: "#",
        personalQuote: "The web should be accessible to everyone, regardless of their abilities.",
        hobbies: ["Music production", "Rock climbing", "Coffee roasting"]
      },
      {
        id: 7,
        name: "Lisa Wang",
        position: "UX Researcher",
        department: "Design",
        avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face",
        bio: "Lisa brings data-driven insights to our design process. Her research helps us understand user needs and validate design decisions.",
        skills: ["User Research", "Data Analysis", "Usability Testing", "Survey Design", "Behavioral Psychology"],
        experience: "5+ years",
        location: "New York, NY",
        joinedDate: "2022",
        education: "PhD in Cognitive Psychology from NYU",
        achievements: [
          "Led research for 20+ projects",
          "Published UX research methodology",
          "Improved user satisfaction by 50%"
        ],
        email: "lisa@company.com",
        linkedin: "#",
        github: "#",
        personalQuote: "Understanding users is the key to building products they'll love.",
        hobbies: ["Reading", "Marathon running", "Teaching"]
      },
      {
        id: 8,
        name: "James Wilson",
        position: "DevOps Engineer",
        department: "Development",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
        bio: "James ensures our applications run smoothly in production. He's an expert in cloud infrastructure and deployment automation.",
        skills: ["AWS/Azure", "Docker", "Kubernetes", "CI/CD", "Monitoring"],
        experience: "6+ years",
        location: "Chicago, IL",
        joinedDate: "2023",
        education: "BS Systems Engineering from Northwestern",
        achievements: [
          "Reduced deployment time by 90%",
          "Achieved 99.9% uptime",
          "AWS Certified Solutions Architect"
        ],
        email: "james@company.com",
        linkedin: "#",
        github: "#",
        personalQuote: "Automation is not just about efficiency, it's about reliability.",
        hobbies: ["Home automation", "Basketball", "Brewing"]
      }
    ];
    
    setTimeout(() => {
      setTeamMembers(mockTeamMembers);
      setSelectedMember(mockTeamMembers[0]);
      setLoading(false);
    }, 1200);
  }, []);

  const departments = ['All', 'Leadership', 'Development', 'Design', 'Product'];
  
  const filteredMembers = filter === 'All' 
    ? teamMembers 
    : teamMembers.filter(member => member.department === filter);

  const selectMember = (member) => {
    setSelectedMember(member);
    // Dispatch custom event to notify MemberProfile component
    window.dispatchEvent(new CustomEvent('memberSelected', { 
      detail: { member } 
    }));
    // Smooth scroll to member profile section
    document.getElementById('member-profile')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  if (loading) {
    return (
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-emerald-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-emerald-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-white rounded-3xl p-6 animate-pulse">
                <div className="w-24 h-24 bg-emerald-200 rounded-full mx-auto mb-4"></div>
                <div className="h-6 bg-emerald-200 rounded mb-2"></div>
                <div className="h-4 bg-emerald-200 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-emerald-200 rounded"></div>
                  <div className="h-3 bg-emerald-200 rounded"></div>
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
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Meet Our Team
          </h1>
          <p className="text-xl text-emerald-700 max-w-3xl mx-auto leading-relaxed">
            We're a diverse group of passionate professionals united by our love for technology and commitment to delivering exceptional results. Get to know the people behind our success.
          </p>
        </div>

        {/* Department Filter */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 border border-emerald-200/50 shadow-lg">
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setFilter(dept)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    filter === dept
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg transform scale-105'
                      : 'text-emerald-700 hover:text-emerald-800 hover:bg-emerald-100/50'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center border border-emerald-200/50">
            <div className="text-3xl font-bold text-emerald-600 mb-2">{teamMembers.length}</div>
            <div className="text-emerald-700 font-medium">Team Members</div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center border border-emerald-200/50">
            <div className="text-3xl font-bold text-emerald-600 mb-2">5</div>
            <div className="text-emerald-700 font-medium">Departments</div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center border border-emerald-200/50">
            <div className="text-3xl font-bold text-emerald-600 mb-2">50+</div>
            <div className="text-emerald-700 font-medium">Years Combined Experience</div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center border border-emerald-200/50">
            <div className="text-3xl font-bold text-emerald-600 mb-2">100%</div>
            <div className="text-emerald-700 font-medium">Passion for Excellence</div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className={`group bg-white/80 backdrop-blur-md rounded-3xl p-6 border transition-all duration-500 cursor-pointer ${
                selectedMember?.id === member.id
                  ? 'border-emerald-400 shadow-xl scale-105 bg-gradient-to-br from-emerald-50/80 to-teal-50/80'
                  : 'border-emerald-200/50 hover:border-emerald-300 hover:shadow-lg hover:scale-102'
              }`}
              onClick={() => selectMember(member)}
            >
              {/* Avatar */}
              <div className="relative mb-6">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 w-24 h-24 rounded-full mx-auto border-4 transition-all duration-300 ${
                  selectedMember?.id === member.id
                    ? 'border-emerald-400'
                    : 'border-transparent group-hover:border-emerald-300'
                }`}></div>
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-emerald-800 mb-2 group-hover:text-emerald-600 transition-colors duration-200">
                  {member.name}
                </h3>
                <p className="text-emerald-600 font-medium mb-2">
                  {member.position}
                </p>
                <div className="text-sm text-emerald-500 mb-4">
                  {member.department}
                </div>
                
                {/* Skills Preview */}
                <div className="flex flex-wrap gap-1 justify-center mb-4">
                  {member.skills.slice(0, 2).map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                  {member.skills.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{member.skills.length - 2}
                    </span>
                  )}
                </div>

                {/* Meta Info */}
                <div className="flex items-center justify-center gap-4 text-xs text-emerald-600 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin size={12} />
                    <span>{member.location.split(',')[0]}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{member.experience}</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-3">
                  <a
                    href={member.email}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors duration-200"
                  >
                    <Mail size={16} />
                  </a>
                  <a
                    href={member.linkedin}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors duration-200"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href={member.github}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors duration-200"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Culture */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-3xl p-12 border border-emerald-200/50">
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Why Our Team Excels
              </h3>
              <p className="text-xl text-emerald-700 max-w-3xl mx-auto leading-relaxed mb-8">
                Our success comes from the unique blend of skills, perspectives, and passion each team member brings. We foster a collaborative environment where everyone can grow and contribute their best work.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <Award size={48} className="text-emerald-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-emerald-800 mb-2">Continuous Learning</h4>
                  <p className="text-emerald-700 text-sm">
                    We invest in our team's growth through training, conferences, and skill development programs.
                  </p>
                </div>
                
                <div className="text-center">
                  <Award size={48} className="text-emerald-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-emerald-800 mb-2">Work-Life Balance</h4>
                  <p className="text-emerald-700 text-sm">
                    We believe great work comes from happy people. Flexible schedules and remote work options support our team.
                  </p>
                </div>
                
                <div className="text-center">
                  <Award size={48} className="text-emerald-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-emerald-800 mb-2">Innovation Culture</h4>
                  <p className="text-emerald-700 text-sm">
                    We encourage experimentation and provide time for personal projects and exploring new technologies.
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

export default TeamMemberList;