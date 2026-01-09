import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import About from './components/About';

function App() {
  return (
    <div className="bg-gray-50 text-gray-800">
      <Navbar />
      <HeroSection />
      <About />
      <Services />
      <Projects />
      <Skills />
      <Footer />
    </div>
  );
}

export default App;