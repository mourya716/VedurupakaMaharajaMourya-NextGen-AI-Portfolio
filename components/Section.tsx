import React from 'react';

const PixelDivider: React.FC = () => (
    <div className="flex justify-center items-center space-x-1 h-2 my-4">
        {Array.from({ length: 3 }).map((_, i) => <div key={i} className="w-8 h-2 bg-cyan-400" />)}
        <div className="w-2 h-2 bg-cyan-400" />
        {Array.from({ length: 3 }).map((_, i) => <div key={i} className="w-8 h-2 bg-cyan-400" />)}
    </div>
);

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="py-20 md:py-28">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-display bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent uppercase tracking-wider">
          {title}
        </h2>
        <PixelDivider />
      </div>
      {children}
    </section>
  );
};

export default Section;