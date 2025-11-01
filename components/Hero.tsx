import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center">
      <div className="max-w-4xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display leading-relaxed tracking-wider mb-4 animate-text bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent flex flex-wrap justify-center items-baseline gap-x-4 md:gap-x-6">
          <span>VEDURUPAKA</span>
          <span>MAHARAJA</span>
          <span>MOURYA</span>
        </h1>
        <p className="text-2xl md:text-3xl font-body text-slate-300 mb-12 tracking-wider">
          AI/ML Engineer | Innovator | Pioneering Human-Centric AI
        </p>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn-pixel"
        >
          Let's Connect
        </button>
      </div>
    </section>
  );
};

export default Hero;