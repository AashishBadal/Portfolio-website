import React from 'react';
import { FaGraduationCap, FaLightbulb, FaRocket, FaHeart, FaCode, FaBook } from 'react-icons/fa';
import { SiReact, SiJavascript, SiTailwindcss, SiHtml5, SiCss3 } from 'react-icons/si';

const About = () => {
  const learningPath = [
    {
      icon: <SiHtml5 className="w-5 h-5" />,
      title: 'HTML5',
      description: 'Semantic markup and accessibility'
    },
    {
      icon: <SiCss3 className="w-5 h-5" />,
      title: 'CSS3',
      description: 'Modern layouts and animations'
    },
    {
      icon: <SiJavascript className="w-5 h-5" />,
      title: 'JavaScript',
      description: 'ES6+ features and DOM manipulation'
    },
    {
      icon: <SiReact className="w-5 h-5" />,
      title: 'React',
      description: 'Components, hooks, and state management'
    },
    {
      icon: <SiTailwindcss className="w-5 h-5" />,
      title: 'Tailwind CSS',
      description: 'Utility-first responsive design'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Header Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              About <span className="text-blue-600">Me</span>
            </h2>
            <div className="inline-flex items-center justify-center space-x-2 text-blue-600 mb-4">
              <FaGraduationCap className="w-6 h-6" />
              <span className="text-lg font-medium">Frontend Developer</span>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Aspiring frontend developer passionate about creating beautiful, user-friendly web experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column - Introduction & Education */}
            <div className="space-y-8">
              
              {/* Introduction Card */}
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <FaRocket className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">My Journey</h3>
                    <p className="text-sm text-gray-500">Starting my career in web development</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">
                  Hello! I'm <span className="font-semibold text-blue-600">Aashish Badal</span>, a passionate and dedicated Computer Science student with a strong focus on frontend development. My journey into web development started with building simple HTML pages and has evolved into a deep fascination with creating interactive, responsive web applications.
                </p>
                
                <p className="text-gray-600 mb-4">
                  As a beginner in this field, I bring fresh perspectives, boundless enthusiasm, and a strong desire to learn and grow. I believe in writing clean, maintainable code and creating user experiences that are both beautiful and functional.
                </p>
                
                <p className="text-gray-600">
                  I'm actively seeking internship opportunities where I can contribute my skills, learn from experienced developers, and help build amazing digital products.
                </p>
              </div>

        
            </div>

            {/* Right Column - Skills & Strengths */}
            <div className="space-y-8">
              
              {/* Current Learning Path */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-6 text-gray-800">
                  Current Learning Path
                </h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {learningPath.map((skill, index) => (
                    <div 
                      key={index}
                      className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300"
                    >
                      <div className="text-2xl mb-2 text-blue-600">
                        {skill.icon}
                      </div>
                      <h4 className="font-semibold text-gray-800 text-sm mb-1">
                        {skill.title}
                      </h4>
                      <p className="text-xs text-gray-500 text-center">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;