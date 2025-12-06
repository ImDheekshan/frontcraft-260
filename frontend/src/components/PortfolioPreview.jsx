import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const PortfolioPreview = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchProjects = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/home-content');
    //     const data = await response.json();
    //     setProjects(data.portfolio);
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
        title: "E-Commerce Platform",
        description: "Modern e-commerce solution with advanced features",
        category: "Web Development",
        technologies: ["React", "Node.js", "MongoDB"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
        liveUrl: "#",
        githubUrl: "#"
      },
      {
        id: 2,
        title: "Mobile Banking App",
        description: "Secure and intuitive mobile banking application",
        category: "Mobile Development",
        technologies: ["React Native", "TypeScript", "Firebase"],
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
        liveUrl: "#",
        githubUrl: "#"
      },
      {
        id: 3,
        title: "Brand Identity Design",
        description: "Complete brand redesign for tech startup",
        category: "Design",
        technologies: ["Figma", "Illustrator", "Photoshop"],
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop",
        liveUrl: "#",
        githubUrl: "#"
      },
      {
        id: 4,
        title: "SaaS Dashboard",
        description: "Analytics dashboard for business intelligence",
        category: "Web Development",
        technologies: ["Vue.js", "D3.js", "Express"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
        liveUrl: "#",
        githubUrl: "#"
      },
      {
        id: 5,
        title: "Fitness Tracking App",
        description: "Comprehensive fitness and health tracking solution",
        category: "Mobile Development",
        technologies: ["Flutter", "Dart", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
        liveUrl: "#",
        githubUrl: "#"
      },
      {
        id: 6,
        title: "Real Estate Platform",
        description: "Property management and listing platform",
        category: "Web Development",
        technologies: ["Next.js", "Prisma", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
        liveUrl: "#",
        githubUrl: "#"
      }
    ];
    
    setTimeout(() => {
      setProjects(mockProjects);
      setLoading(false);
    }, 1200);
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-gray-200 rounded-lg mb-4 max-w-md mx-auto animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded-lg max-w-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-md rounded-2xl overflow-hidden border border-white/50 animate-pulse">
                <div className="w-full h-48 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="flex gap-2 mb-4">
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
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-purple-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take a look at some of our recent work and see how we bring ideas to life
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white/60 backdrop-blur-md rounded-2xl overflow-hidden border border-white/50 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Project Links Overlay */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200"
                    title="View Live Site"
                  >
                    <ExternalLink size={16} className="text-gray-800" />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200"
                    title="View Code"
                  >
                    <Github size={16} className="text-gray-800" />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="text-sm text-blue-600 font-medium mb-2">
                  {project.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            View All Projects
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPreview;