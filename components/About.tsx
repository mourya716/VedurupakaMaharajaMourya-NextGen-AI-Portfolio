import React from 'react';
import Section from './Section';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me">
      <div className="max-w-4xl mx-auto text-center font-body text-2xl text-slate-400 leading-loose space-y-6">
        <p>
          I’m Vedurupaka Maharaja Mourya, an aspiring Artificial Intelligence and Machine Learning Engineer with an unwavering vision — to design AI that thinks deeply, learns ethically, and acts purposefully.
        </p>
        <p>
          My fascination with intelligence began as curiosity but grew into a lifelong pursuit: to make AI not just powerful, but profoundly human.
        </p>
        <p>
          I specialize in AI model training, NLP, Generative AI, and intelligent automation, blending creative imagination with technical depth. Certified by IBM, Cisco, and Microsoft in Artificial Intelligence, Cloud, and Software Development, I strive to turn complex ideas into meaningful solutions.
        </p>
        <p>
          My passion for innovation was recognized when I received the Best Student AI Project Award at the AI Summit, Kakinada, for my groundbreaking work on Innovanta Solutions, an AI dashboard transforming how small businesses harness data intelligence.
        </p>
        <p>
          Every project I build is a step toward my purpose — creating AI that understands context, emotion, and ethics, not just information.
        </p>
      </div>
    </Section>
  );
};

export default About;