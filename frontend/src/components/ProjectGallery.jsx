import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Search, Filter, Calendar, Users } from 'lucide-react';

const ProjectGallery = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchProjects = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/projects');
    //     const data = await response.json();
    //     setProjects(data.projects);
    //   } catch (error) {
    //     console.error('Error fetching projects:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchProjects();

    // Using mock data for now
    const mockProjects = [
      {
        id: 1,
        title: "E-Commerce Fashion Platform",
        description: "Modern e-commerce solution for a fashion retailer with advanced filtering and payment integration",
        category: "Web Development",
        technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop"
        ],
        client: "Fashion Forward Co.",
        year: "2024",
        duration: "8 weeks",
        teamSize: "4 people",
        liveUrl: "#",
        githubUrl: "#",
        challenge: "Creating a seamless shopping experience with complex product filtering and real-time inventory management",
        solution: "Implemented advanced filtering system, optimized product search, and integrated secure payment processing",
        results: ["300% increase in conversion rate", "50% faster page load times", "95% customer satisfaction"]
      },
      {
        id: 2,
        title: "HealthTech Mobile App",
        description: "Cross-platform mobile application for health monitoring and telemedicine consultations",
        category: "Mobile Development",
        technologies: ["React Native", "Firebase", "Node.js", "WebRTC", "TypeScript"],
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop"
        ],
        client: "MedConnect Inc.",
        year: "2024",
        duration: "12 weeks",
        teamSize: "6 people",
        liveUrl: "#",
        githubUrl: "#",
        challenge: "Building a secure, HIPAA-compliant platform for remote healthcare consultations",
        solution: "Developed end-to-end encryption, real-time video calls, and secure data storage",
        results: ["10,000+ downloads in first month", "98% uptime", "HIPAA compliance achieved"]
      },
      {
        id: 3,
        title: "SaaS Analytics Dashboard",
        description: "Comprehensive business intelligence dashboard for data visualization and reporting",
        category: "Web Development",
        technologies: ["Vue.js", "D3.js", "Express", "PostgreSQL", "Chart.js"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop"
        ],
        client: "DataViz Solutions",
        year: "2023",
        duration: "10 weeks",
        teamSize: "5 people",
        liveUrl: "#",
        githubUrl: "#",
        challenge: "Processing and visualizing large datasets with real-time updates",
        solution: "Implemented efficient data processing pipelines and interactive visualization components",
        results: ["40% faster data processing", "Real-time updates", "Improved decision making"]
      },
      {
        id: 4,
        title: "Real Estate Platform",
        description: "Property listing and management platform with advanced search and virtual tours",
        category: "Web Development",
        technologies: ["Next.js", "Prisma", "PostgreSQL", "Mapbox", "AWS S3"],
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&h=600&fit=crop"
        ],
        client: "PropertyMax LLC",
        year: "2023",
        duration: "14 weeks",
        teamSize: "7 people",
        liveUrl: "#",
        githubUrl: "#",
        challenge: "Creating an intuitive property search experience with interactive maps",
        solution: "Integrated advanced mapping features, virtual tour capabilities, and smart search algorithms",
        results: ["500+ properties listed", "80% user engagement increase", "60% faster property searches"]
      },
      {
        id: 5,
        title: "Brand Identity System",
        description: "Complete brand redesign and identity system for a tech startup",
        category: "Design",
        technologies: ["Figma", "Illustrator", "Photoshop", "After Effects", "Principle"],
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop"
        ],
        client: "InnovaTech Startup",
        year: "2023",
        duration: "6 weeks",
        teamSize: "3 people",
        liveUrl: "#",
        githubUrl: "#",
        challenge: "Creating a cohesive brand identity that reflects innovation and trustworthiness",
        solution: "Developed comprehensive brand guidelines, logo system, and visual identity",
        results: ["250% brand recognition increase", "Consistent brand application", "Award-winning design"]
      },
      {
        id: 6,
        title: "Fitness Tracking App",
        description: "Comprehensive fitness and nutrition tracking application with social features",
        category: "Mobile Development",
        technologies: ["Flutter", "Dart", "PostgreSQL", "Redis", "AWS"],
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=800&h=600&fit=crop"
        ],
        client: "FitLife Technologies",
        year: "2024",
        duration: "16 weeks",
        teamSize: "8 people",
        liveUrl: "#",
        githubUrl: "#",
        challenge: "Building a comprehensive fitness platform with real-time tracking and social features",
        solution: "Implemented wearable device integration, social networking features, and AI-powered recommendations",
        results: ["50,000+ active users", "90% user retention rate", "4.8/5 app store rating"]
      },
      {
        id: 7,
        title: "Financial Trading Platform",
        description: "Secure trading platform with real-time market data and advanced charting",
        category: "Web Development",
        technologies: ["React", "WebSocket", "Python", "Redis", "Docker"],
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop"
        ],
        client: "TradePro Financial",
        year: "2023",
        duration: "20 weeks",
        teamSize: "10 people",
        liveUrl: "#",
        githubUrl: "#",
        challenge: "Building a high-performance trading platform with sub-millisecond latency",
        solution: "Implemented real-time data streaming, advanced security measures, and optimized performance",
        results: ["<10ms latency", "99.9% uptime", "SOC 2 compliance"]
      },
      {
        id: 8,
        title: "Educational Learning Platform",
        description: "Interactive learning management system with video streaming and progress tracking",
        category: "Web Development",
        technologies: ["Next.js", "Prisma", "PostgreSQL", "AWS", "Stripe"],
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop"
        ],
        client: "EduTech Academy",
        year: "2024",
        duration: "12 weeks",
        teamSize: "6 people",
        liveUrl: "#",
        githubUrl: "#",
        challenge: "Creating an engaging learning experience with video streaming and interactive content",
        solution: "Developed adaptive learning algorithms, video streaming optimization, and progress analytics",
        results: ["85% course completion rate", "30,000+ students enrolled", "4.7/5 user rating"]
      }
    ];
    
    setTimeout(() => {
      setProjects(mockProjects);
      setFilteredProjects(mockProjects);
      setLoading(false);
    }, 1200);
  }, []);

  useEffect(() => {
    let filtered = projects;
    
    if (activeFilter !== 'All') {
      filtered = filtered.filter(project => project.category === activeFilter);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    setFilteredProjects(filtered);
  }, [projects, activeFilter, searchTerm]);

  const categories = ['All', 'Web Development', 'Mobile Development', 'Design'];

  const openProjectDetails = (project) => {
    setSelectedProject(project);
    document.getElementById('project-details').scrollIntoView({ behavior: 'smooth' });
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
              <div key={index} className="bg-white rounded-2xl overflow-hidden border border-gray-200 animate-pulse">
                <div className="w-full h-64 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="flex gap-2">
                    <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
                    <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
                  </div>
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-800 via-blue-700 to-slate-600 bg-clip-text text-transparent">
            Our Portfolio
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover our latest projects and see how we transform ideas into exceptional digital experiences. Each project represents our commitment to quality and innovation.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-slate-400" />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    activeFilter === category
                      ? 'bg-gradient-to-r from-blue-600 to-slate-700 text-white shadow-lg'
                      : 'bg-white/80 text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden border border-slate-200/50 hover:shadow-xl hover:scale-105 transition-all duration-500 cursor-pointer"
              onClick={() => openProjectDetails(project)}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Overlay Actions */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200"
                    title="View Live Site"
                  >
                    <ExternalLink size={18} className="text-slate-800" />
                  </a>
                  <a
                    href={project.githubUrl}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200"
                    title="View Code"
                  >
                    <Github size={18} className="text-slate-800" />
                  </a>
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-700 text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                {/* Project Meta */}
                <div className="flex items-center justify-between mb-4 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{project.year}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    <span>{project.teamSize}</span>
                  </div>
                </div>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              No projects found
            </h3>
            <p className="text-slate-600">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Project Stats */}
        <div className="bg-gradient-to-r from-blue-600/10 to-slate-700/10 rounded-3xl p-8 border border-blue-200/50">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">{projects.length}+</div>
              <div className="text-slate-600">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-slate-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-slate-600">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">5</div>
              <div className="text-slate-600">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;