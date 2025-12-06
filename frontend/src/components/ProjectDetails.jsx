import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Calendar, Users, Clock, Target, CheckCircle, ArrowLeft, ArrowRight, X } from 'lucide-react';

const ProjectDetails = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);

  useEffect(() => {
    // Listen for project selection from ProjectGallery
    const handleProjectSelection = (event) => {
      if (event.detail && event.detail.project) {
        setSelectedProject(event.detail.project);
        setActiveImageIndex(0);
      }
    };

    window.addEventListener('projectSelected', handleProjectSelection);
    return () => window.removeEventListener('projectSelected', handleProjectSelection);
  }, []);

  useEffect(() => {
    // Set default project if none selected
    if (!selectedProject) {
      const defaultProject = {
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
      };
      setSelectedProject(defaultProject);
    }
  }, [selectedProject]);

  const nextImage = () => {
    if (selectedProject?.gallery) {
      setActiveImageIndex((prev) => (prev + 1) % selectedProject.gallery.length);
    }
  };

  const prevImage = () => {
    if (selectedProject?.gallery) {
      setActiveImageIndex((prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length);
    }
  };

  const openImageModal = (index) => {
    setActiveImageIndex(index);
    setShowImageModal(true);
  };

  if (!selectedProject) {
    return (
      <section id="project-details" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Target size={32} className="text-slate-400" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">
            Select a Project
          </h3>
          <p className="text-slate-600">
            Click on any project above to view detailed information and case study
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="project-details" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          {/* Project Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              <span>{selectedProject.category}</span>
              <span>•</span>
              <span>{selectedProject.year}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
              {selectedProject.title}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {selectedProject.description}
            </p>
          </div>

          {/* Project Meta Info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 text-center">
              <Calendar size={32} className="text-blue-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-slate-800 mb-2">{selectedProject.year}</div>
              <div className="text-slate-600 text-sm">Year Completed</div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 text-center">
              <Clock size={32} className="text-blue-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-slate-800 mb-2">{selectedProject.duration}</div>
              <div className="text-slate-600 text-sm">Development Time</div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 text-center">
              <Users size={32} className="text-blue-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-slate-800 mb-2">{selectedProject.teamSize}</div>
              <div className="text-slate-600 text-sm">Team Size</div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 text-center">
              <Target size={32} className="text-blue-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-slate-800 mb-2">{selectedProject.client}</div>
              <div className="text-slate-600 text-sm">Client</div>
            </div>
          </div>

          {/* Project Gallery */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Project Gallery</h3>
            
            {/* Main Image */}
            <div className="relative mb-6">
              <img
                src={selectedProject.gallery[activeImageIndex]}
                alt={`${selectedProject.title} - Image ${activeImageIndex + 1}`}
                className="w-full h-96 md:h-[500px] object-cover rounded-3xl shadow-lg cursor-pointer"
                onClick={() => openImageModal(activeImageIndex)}
              />
              
              {/* Navigation Arrows */}
              {selectedProject.gallery.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors duration-200"
                  >
                    <ArrowLeft size={24} className="text-slate-800" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors duration-200"
                  >
                    <ArrowRight size={24} className="text-slate-800" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex justify-center gap-4 overflow-x-auto pb-4">
              {selectedProject.gallery.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all duration-200 ${
                    index === activeImageIndex
                      ? 'border-blue-500 scale-105'
                      : 'border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Challenge & Solution */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">The Challenge</h3>
                <p className="text-slate-600 leading-relaxed bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50">
                  {selectedProject.challenge}
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Solution</h3>
                <p className="text-slate-600 leading-relaxed bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            {/* Technologies & Results */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Technologies Used</h3>
                <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50">
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-xl font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Results Achieved</h3>
                <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50">
                  <ul className="space-y-3">
                    {selectedProject.results.map((result, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle size={20} className="text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-slate-600">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Project Links */}
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={selectedProject.liveUrl}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-slate-700 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <ExternalLink size={20} />
                View Live Project
              </a>
              <a
                href={selectedProject.githubUrl}
                className="inline-flex items-center gap-2 border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-2xl font-semibold hover:border-slate-400 hover:bg-slate-50 transition-all duration-300"
              >
                <Github size={20} />
                View Source Code
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl w-full">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-gray-300 transition-colors duration-200"
            >
              <X size={32} />
            </button>
            
            <img
              src={selectedProject.gallery[activeImageIndex]}
              alt={`${selectedProject.title} - Image ${activeImageIndex + 1}`}
              className="w-full h-auto max-h-[90vh] object-contain rounded-2xl"
            />
            
            {selectedProject.gallery.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors duration-200"
                >
                  <ArrowLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors duration-200"
                >
                  <ArrowRight size={24} />
                </button>
              </>
            )}
            
            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
              {activeImageIndex + 1} of {selectedProject.gallery.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectDetails;