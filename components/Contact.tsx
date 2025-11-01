import React from 'react';
import Section from './Section';
import { PhoneIcon, EmailIcon, LinkedInIcon, GithubIcon } from '../constants';

const Contact: React.FC = () => {
  const contactItems = [
    { icon: <PhoneIcon className="w-8 h-8"/>, text: '+91 79972 63626', href: 'tel:+917997263626' },
    { icon: <EmailIcon className="w-8 h-8"/>, text: 'mourya.maha433@gmail.com', href: 'mailto:mourya.maha433@gmail.com' },
    { icon: <LinkedInIcon className="w-8 h-8"/>, text: 'LinkedIn', href: 'https://www.linkedin.com/in/vedurupaka-maharaja-mourya' },
    { icon: <GithubIcon className="w-8 h-8"/>, text: 'GitHub', href: 'https://github.com/vmmourya' },
  ];

  return (
    <Section id="contact" title="Let's Connect">
      <div className="max-w-4xl mx-auto text-center">
        <p className="font-body text-2xl text-slate-400 mb-12 leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of an innovative team.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {contactItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center p-6 bg-slate-900/50 pixel-corners transition-all duration-300 hover:bg-slate-800/70 hover:shadow-[0_0_20px_rgba(0,255,255,0.5)]"
            >
              <div className="text-cyan-400 transition-colors duration-300 group-hover:text-cyan-300 mb-3">
                {item.icon}
              </div>
              <span className="font-body text-xl text-slate-300 transition-colors duration-300 group-hover:text-white">
                {item.text}
              </span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Contact;