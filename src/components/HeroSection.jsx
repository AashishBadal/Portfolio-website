import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800">
            Crafting Digital Experiences That{' '}
            <span className="text-blue-600">Inspire</span>
          </h1>
          
          <blockquote className="text-xl md:text-2xl italic text-gray-600 mb-8 p-8 bg-white/50 rounded-2xl shadow-sm border-l-4 border-blue-500">
            "Great web design without functionality is like a sports car with no engine."
            <footer className="mt-4 text-lg text-gray-500">— Paul Cookson</footer>
          </blockquote>

          <p className="text-lg text-gray-600 mb-8">
            I build beautiful, responsive, and user-friendly web applications that 
            not only look great but also provide exceptional user experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects').scrollIntoView({
                  behavior: 'smooth'
                });
              }}
            >
              View My Work
              <FaArrowRight className="ml-2" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-blue-600 bg-white border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact').scrollIntoView({
                  behavior: 'smooth'
                });
              }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;