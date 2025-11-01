import React from 'react';
import Section from './Section';

const Vision: React.FC = () => {
  return (
    <Section id="vision" title="Vision">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-6 font-body text-2xl text-slate-400 leading-loose">
          <p>
            I aspire to lead the next wave of human-centric AI innovation — building systems that merge intelligence with empathy.
          </p>
          <p>
            My long-term goal is to make India a creative powerhouse in global AI, proving that ethical, artistic, and intelligent technologies can originate from purpose-driven innovation.
          </p>
           <p>
            I don’t just want to create artificial intelligence — I want to create authentic intelligence that resonates with the human spirit.
          </p>
        </div>
        <div className="border-t-2 border-cyan-500/30 pt-8 mt-8">
            <blockquote className="text-2xl md:text-3xl italic text-cyan-400 font-body font-semibold leading-relaxed">
                “Artificial Intelligence should not just think — it should understand. I’m building AI that learns, feels, and evolves — to make humanity its greatest algorithm.”
            </blockquote>
        </div>
      </div>
    </Section>
  );
};

export default Vision;