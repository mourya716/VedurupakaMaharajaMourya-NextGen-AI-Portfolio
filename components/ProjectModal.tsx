
import React, { useEffect } from 'react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
    >
      <div 
        className="bg-slate-950 pixel-corners p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-3 right-4 text-slate-400 hover:text-cyan-400 text-5xl font-light transition-colors z-10 leading-none"
          aria-label="Close project demo"
        >
          &times;
        </button>

        <h2 id="project-title" className="text-2xl md:text-3xl font-display text-cyan-400 mb-2 pr-12">{project.title}</h2>
        <h3 className="text-lg md:text-xl font-body text-slate-400 mb-6">{project.subtitle}</h3>

        <div className="mb-6 border-2 border-cyan-500/30">
            <img src={project.demo.image} alt={`${project.title} demo`} className="w-full h-auto object-cover"/>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 font-body text-xl">
            <div className="md:col-span-2 space-y-6">
                <div>
                    <h4 className="font-display text-lg text-cyan-400 mb-3 uppercase tracking-wider">Details</h4>
                    <p className="text-slate-400 leading-relaxed text-lg">{project.demo.details}</p>
                </div>
                 <div>
                    <h4 className="font-display text-lg text-cyan-400 mb-3 uppercase tracking-wider">Key Features</h4>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 text-lg">
                        {project.demo.features.map((feature, i) => <li key={i}>{feature}</li>)}
                    </ul>
                </div>
            </div>
            <div className="md:border-l-2 md:border-cyan-400/20 md:pl-8">
                <h4 className="font-display text-lg text-cyan-400 mb-3 uppercase tracking-wider">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                    {project.demo.techStack.map((tech, i) => (
                        <span key={i} className="bg-slate-800 text-cyan-300 text-sm font-semibold px-3 py-1 border border-slate-700 rounded">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>

      </div>
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        
        @keyframes scale-up { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-scale-up { animation: scale-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default ProjectModal;
