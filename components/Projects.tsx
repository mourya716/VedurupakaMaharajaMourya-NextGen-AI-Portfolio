
import React, { useState } from 'react';
import Section from './Section';
import { projectsData } from '../constants';
import { Project } from '../types';
import { TrophyIcon } from '../constants';
import ProjectModal from './ProjectModal';

const ProjectCard: React.FC<{ project: Project; onViewDemo: (project: Project) => void; }> = ({ project, onViewDemo }) => (
  <div className="bg-slate-900/50 p-6 pixel-corners transition-all duration-300 hover:bg-slate-800/70 hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] flex flex-col">
    <div className="flex-grow">
      {project.isAwardWinner && (
        <div className="flex items-center text-yellow-400 mb-3 border-b-2 border-yellow-400/50 pb-2">
          <TrophyIcon className="w-6 h-6 mr-3" />
          <span className="font-display text-sm">Award-Winning Project</span>
        </div>
      )}
      <h3 className="text-xl font-display text-cyan-400 mb-2">{project.title}</h3>
      <h4 className="text-lg font-body text-slate-400 mb-4">{project.subtitle}</h4>
      <p className="font-body text-xl text-slate-400 leading-relaxed">{project.description}</p>
    </div>
    <div className="mt-6 pt-4">
      <button onClick={() => onViewDemo(project)} className="btn-pixel w-full text-center text-base">
          View Demo
      </button>
    </div>
  </div>
);

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleViewDemo = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <Section id="projects" title="Projects & Innovations">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} project={project} onViewDemo={handleViewDemo} />
        ))}
      </div>
      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </Section>
  );
};

export default Projects;
