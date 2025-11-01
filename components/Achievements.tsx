import React from 'react';
import Section from './Section';
import { achievementsData } from '../constants';
import { Achievement } from '../types';


const AchievementItem: React.FC<{ achievement: Achievement }> = ({ achievement }) => (
  <li 
    className="flex items-start space-x-4 p-4 bg-slate-900/30"
    style={{
      borderLeft: '4px dotted #0ff'
    }}
  >
    <div className="flex-shrink-0 mt-1">{achievement.icon}</div>
    <p className="font-body text-xl text-slate-300 leading-relaxed">{achievement.text}</p>
  </li>
);

const Achievements: React.FC = () => {
  return (
    <Section id="achievements" title="Achievements & Recognition">
      <div className="max-w-4xl mx-auto">
        <ul className="space-y-6">
          {achievementsData.map((achievement, index) => (
            <AchievementItem key={index} achievement={achievement} />
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Achievements;