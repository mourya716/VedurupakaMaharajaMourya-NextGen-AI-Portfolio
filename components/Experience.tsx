import React from 'react';
import Section from './Section';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Experience">
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-900/50 p-6 pixel-corners">
          <h3 className="text-xl font-display text-cyan-400 mb-1">AI & Cloud Virtual Internship</h3>
          <p className="text-lg font-body text-slate-400 mb-4">Eduskills Foundation</p>
          <p className="font-body text-xl text-slate-400 leading-relaxed">
            Worked on guided AI and Cloud-based projects focused on real-world problem solving. This experience strengthened my technical adaptability, collaboration, and understanding of scalable architectures for intelligent systems.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Experience;