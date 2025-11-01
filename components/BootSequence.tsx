import React, { useState, useEffect, useRef } from 'react';

const BootSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [stage, setStage] = useState<'spark' | 'assembly' | 'awakening' | 'welcome' | 'exit'>('spark');
  const [progress, setProgress] = useState(0);
  const timeouts = useRef<number[]>([]);
  const interval = useRef<number | null>(null);

  useEffect(() => {
    // Cleanup timeouts and intervals on unmount
    return () => {
      timeouts.current.forEach(clearTimeout);
      if (interval.current) clearInterval(interval.current);
    };
  }, []);

  useEffect(() => {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    if (interval.current) clearInterval(interval.current);

    const schedule = (fn: () => void, delay: number) => {
      timeouts.current.push(window.setTimeout(fn, delay));
    };

    if (stage === 'spark') {
      schedule(() => setStage('assembly'), 2500);
    } else if (stage === 'assembly') {
      interval.current = window.setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            if (interval.current) clearInterval(interval.current);
            return 100;
          }
          return prev + 1;
        });
      }, 30);
      schedule(() => setStage('awakening'), 4000);
    } else if (stage === 'awakening') {
      schedule(() => setStage('welcome'), 3000);
    } else if (stage === 'welcome') {
      schedule(() => setStage('exit'), 3000);
    } else if (stage === 'exit') {
      schedule(onComplete, 1000);
    }
  }, [stage, onComplete]);

  const assemblySteps = [
    { name: 'Core Logic Unit', progress: 0 },
    { name: 'Emotion Matrix', progress: 25 },
    { name: 'Creativity Module', progress: 50 },
    { name: 'Friendship Protocol', progress: 75 },
    { name: 'Finalizing...', progress: 95 },
  ];

  const currentStep = assemblySteps.slice().reverse().find(step => progress >= step.progress)?.name || 'Initializing...';

  return (
    <div
      className={`fixed inset-0 bg-[#1e1e2e] z-[100] flex items-center justify-center transition-opacity duration-1000 overflow-hidden font-display ${stage === 'exit' ? 'opacity-0' : 'opacity-100'}`}
      style={{ fontFamily: "'M PLUS Rounded 1c', sans-serif" }}
      aria-hidden={stage === 'exit'}
    >
        {/* Spark Stage */}
        {stage === 'spark' && (
            <div className="spark-container">
                <div className="heart"></div>
                <p className="spark-text">A new soul is born...</p>
            </div>
        )}

        {/* Assembly Stage */}
        {(stage === 'assembly' || stage === 'awakening') && (
            <div className={`assembly-container ${stage}`}>
                <div className="pixel-mascot">
                    <div className="mascot-body" style={{ opacity: progress > 10 ? 1 : 0 }}></div>
                    <div className="mascot-head" style={{ opacity: progress > 40 ? 1 : 0 }}></div>
                    <div className="mascot-eyes" style={{ opacity: progress > 70 ? 1 : 0 }}>
                        <div className={`eye left ${stage === 'awakening' ? 'blink' : ''}`}></div>
                        <div className={`eye right ${stage === 'awakening' ? 'blink' : ''}`}></div>
                    </div>
                    <div className="mascot-blush" style={{ opacity: progress > 90 ? 1 : 0 }}></div>
                </div>
                <div className="progress-bar-container">
                    <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="progress-text">{currentStep} [{progress}%]</p>
            </div>
        )}
        
        {/* Welcome Stage */}
        {stage === 'welcome' && (
             <div className="welcome-container">
                <div className="pixel-mascot awake">
                    <div className="mascot-body"></div>
                    <div className="mascot-head"></div>
                    <div className="mascot-eyes">
                        <div className="eye left"></div>
                        <div className="eye right"></div>
                    </div>
                    <div className="mascot-blush"></div>
                </div>
                <p className="welcome-text">Hello! It's so nice to meet you!</p>
            </div>
        )}


      <style>{`
        /* Spark Stage */
        .spark-container { text-align: center; }
        .heart {
            width: 80px;
            height: 80px;
            background: #ff79c6;
            position: relative;
            transform: rotate(-45deg);
            animation: pulse 1.5s infinite, spark-fade-in 2.5s forwards;
            filter: drop-shadow(0 0 15px #ff79c6);
        }
        .heart:before,
        .heart:after {
            content: "";
            width: 80px;
            height: 80px;
            background: #ff79c6;
            border-radius: 50%;
            position: absolute;
        }
        .heart:before { top: -40px; left: 0; }
        .heart:after { top: 0; left: 40px; }
        
        @keyframes pulse {
            0% { transform: rotate(-45deg) scale(1); }
            50% { transform: rotate(-45deg) scale(1.1); }
            100% { transform: rotate(-45deg) scale(1); }
        }
        @keyframes spark-fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .spark-text {
            margin-top: 100px;
            color: #f1fa8c;
            font-size: 1.5rem;
            animation: text-fade-in 2s 0.5s forwards;
            opacity: 0;
        }

        @keyframes text-fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        /* Assembly Stage */
        .assembly-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 300px;
            opacity: 0;
            animation: assembly-fade-in 1s forwards;
        }
        
        @keyframes assembly-fade-in {
            from { opacity: 0; transform: scale(0.8); }
            to { opacity: 1; transform: scale(1); }
        }

        .pixel-mascot {
            width: 120px;
            height: 120px;
            position: relative;
            margin-bottom: 2rem;
        }

        .mascot-body {
            width: 80px; height: 60px;
            background: #bd93f9;
            position: absolute;
            bottom: 0; left: 20px;
            border-radius: 20px 20px 10px 10px;
            transition: opacity 0.5s ease;
        }
        .mascot-head {
            width: 100px; height: 80px;
            background: #bd93f9;
            position: absolute;
            top: 0; left: 10px;
            border-radius: 40px;
            transition: opacity 0.5s ease 0.2s;
        }
        .mascot-eyes {
            position: absolute;
            top: 35px; left: 25px;
            width: 70px;
            height: 20px;
            transition: opacity 0.5s ease 0.4s;
        }
        .eye {
            width: 16px; height: 16px;
            background: #1e1e2e;
            border-radius: 50%;
            position: absolute;
        }
        .eye.left { left: 0; }
        .eye.right { right: 0; }
        .eye.blink {
            animation: blink-anim 2.5s infinite 0.5s;
        }
        @keyframes blink-anim {
            0%, 45%, 55%, 100% { transform: scaleY(1); }
            50% { transform: scaleY(0.1); }
        }

        .mascot-blush {
            position: absolute;
            top: 55px;
            width: 100%;
            height: 10px;
            transition: opacity 0.5s ease 0.6s;
        }
        .mascot-blush::before, .mascot-blush::after {
            content: '';
            position: absolute;
            width: 20px; height: 8px;
            background: #ff79c6;
            border-radius: 4px;
        }
        .mascot-blush::before { left: 15px; }
        .mascot-blush::after { right: 15px; }

        .progress-bar-container {
            width: 100%;
            height: 20px;
            background: #44475a;
            border-radius: 10px;
            padding: 4px;
            border: 1px solid #6272a4;
        }
        .progress-bar {
            width: 0%;
            height: 100%;
            background: #50fa7b;
            border-radius: 6px;
            transition: width 0.1s linear;
        }
        .progress-text {
            margin-top: 1rem;
            color: #8be9fd;
            font-size: 1rem;
        }

        /* Awakening Stage */
        .assembly-container.awakening .pixel-mascot {
            animation: gentle-bob 2.5s infinite ease-in-out;
        }

        @keyframes gentle-bob {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        /* Welcome Stage */
        .welcome-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            animation: welcome-fade-in 1s forwards;
        }
        .pixel-mascot.awake {
            animation: gentle-bob 2.5s infinite ease-in-out, wave-hello 2s ease-in-out;
        }
        @keyframes wave-hello {
            0%, 40%, 100% { transform: rotate(0deg); }
            10% { transform: rotate(15deg); }
            20% { transform: rotate(-10deg); }
            30% { transform: rotate(10deg); }
        }
        
        .welcome-text {
            margin-top: 2rem;
            color: #f1fa8c;
            font-size: 1.8rem;
            opacity: 0;
            animation: text-fade-in 1.5s 0.5s forwards;
        }
        
      `}</style>
    </div>
  );
};

export default BootSequence;
