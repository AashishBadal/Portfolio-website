import React from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      name: 'ABSTORE - Electronics E-Commerce',
      image: 'D:/react/Portfolio-website-main/Portfolio-website-main/src/assets/abstore.svg',
      description: 'A full-featured electronics store with category filtering, real-time search, and a persistent cart system. Built with React and Tailwind CSS using a component-based architecture.',
      liveLink: 'https://react-ecommerce-psi-two.vercel.app/',
      githubLink: 'https://github.com/AashishBadal/react-ecommerce',
      tags: ['React', 'Tailwind', 'Context API']
    },
    {
      name: 'ProChef - Recipe Finder',
      image: 'D:/react/Portfolio-website-main/Portfolio-website-main/src/assets/prochef.png',
      description: 'A culinary exploration app fetching data from TheMealDB API. Features country-based filtering, ingredient search, and a responsive slider for dish browsing.',
      liveLink: 'https://recipe-finder-one-beta.vercel.app/',
      githubLink: 'https://github.com/AashishBadal/recipe-finder',
      tags: ['React', 'Fetch API', 'Tailwind']
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
          Featured Projects
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Showcasing my ability to build complex logic, integrate APIs, and create seamless user experiences.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
            >
              {/* <div className="h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div> */}

              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {project.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm flex-grow">
                  {project.description}
                </p>
                
                {/* Optional Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags?.map((tag, i) => (
                    <span key={i} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-auto">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
                    >
                      Live Demo
                      <FaExternalLinkAlt className="ml-2 text-xs" />
                    </a>
                  )}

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
