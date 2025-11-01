import React from 'react';
import Section from './Section';

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education">
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-900/50 p-6 pixel-corners text-center">
          <h3 className="text-xl font-display text-cyan-400 mb-1">B.Tech – Artificial Intelligence & Data Science</h3>
          <p className="text-lg font-body text-slate-400 mb-4">KIET Engineering College, Korangi (Affiliated with JNTUK University)</p>
          <p className="font-body text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
            My academic journey has been a launchpad for creative experimentation — turning theoretical knowledge into applied intelligence and purposeful technology.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Education;