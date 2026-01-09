import React from 'react';
import { FaCode, FaPalette, FaMobile, FaRocket } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaCode className="w-8 h-8" />,
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces using modern technologies like React, Vue.js, and Angular.'
    },
    {
      icon: <FaMobile className="w-8 h-8" />,
      title: 'Responsive Design',
      description: 'Ensuring websites look and function perfectly on all devices, from mobile to desktop.'
    },
    {
      icon: <FaRocket className="w-8 h-8" />,
      title: 'Performance Optimization',
      description: 'Optimizing websites for speed, efficiency, and better search engine rankings.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
          My Services
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          I provide comprehensive frontend development services to bring your digital vision to life
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100"
            >
              <div className="text-blue-600 mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;