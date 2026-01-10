import React from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
  {
    name: 'Swasthya Sewa - Doctor Appointment System',
    image: 'D:/react/portfolio/src/assets/daps.png',
    description: 'A full-stack doctor appointment booking system built with MERN stack during a hackathon. Features include role based user authentication, appointment scheduling, doctor profiles',
    liveLink: 'https://swasthya-sewa-demo.netlify.app',
    githubLink: 'https://github.com/AashishBadal/Doctor_Appointment_System'
  },
  {
    name: 'Quick AI - AI SaaS Platform',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'A full-stack AI SaaS platform offering 6 AI tools: article generation, blog title generation, resume review, image generation, background removal, and object removal. Built with modern AI integrations.',
    liveLink: 'https://quickai-demo.netlify.app',
    githubLink: 'https://github.com/AashishBadal/QuickAi'
  },
  {
    name: 'Resume Builder Pro',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    description: 'A modern resume builder application built with React.js and Tailwind CSS. Features  real-time preview, and PDF export functionality.',
    liveLink: 'https://resume-builder-demo.netlify.app',
    githubLink: 'https://github.com/AashishBadal/ResumeBuilder'
  },
];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
          Featured Projects
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects that showcase my skills and expertise
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* <div className="h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div> */}
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {project.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                
                <div className="flex justify-between items-center">
                  {/* <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Live Demo
                    <FaExternalLinkAlt className="ml-2" />
                  </a> */}
                  
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors duration-300"
                  >
                    <FaGithub className="mr-2" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;