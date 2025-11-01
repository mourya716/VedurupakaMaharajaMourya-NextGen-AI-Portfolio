import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Vision from './components/Vision';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BootSequence from './components/BootSequence';

const App: React.FC = () => {
  const sections = ['about', 'projects', 'experience', 'education', 'achievements', 'vision', 'contact'];
  const [isBooting, setIsBooting] = useState(true);
  const [isBootComplete, setIsBootComplete] = useState(false);

  useEffect(() => {
    if (!isBooting) {
      // Allows the fade-in animation to run after the boot component is gone
      const timer = setTimeout(() => setIsBootComplete(true), 10);
      return () => clearTimeout(timer);
    }
  }, [isBooting]);

  return (
    <div className="bg-transparent min-h-screen overflow-x-hidden">
      {isBooting && <BootSequence onComplete={() => setIsBooting(false)} />}
      
      <div className={`relative z-10 transition-opacity duration-1000 ${isBootComplete ? 'opacity-100' : 'opacity-0'}`}>
        <Header sections={sections} />
        <main className="container mx-auto px-4 md:px-8 lg:px-16">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Education />
          <Achievements />
          <Vision />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;