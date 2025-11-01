import React from 'react';
import { LinkedInIcon, GithubIcon } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer 
        className="py-8 mt-20"
        style={{ borderTop: '4px dotted rgba(0, 255, 255, 0.2)'}}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        <p className="font-body text-lg text-slate-400 mb-4 sm:mb-0">
          © {new Date().getFullYear()} Vedurupaka Maharaja Mourya. All Rights Reserved.
        </p>
        <div className="flex space-x-6">
          <a href="https://www.linkedin.com/in/vedurupaka-maharaja-mourya" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
            <LinkedInIcon className="w-6 h-6" />
          </a>
          <a href="https://github.com/vmmourya" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
            <GithubIcon className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;