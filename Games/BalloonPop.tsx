
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';

const optionsPool = ['A', 'B', 'C', '1', '2', '3', '🍎', '🐱', '⭐'];

const BalloonPop: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [target, setTarget] = useState('');
  const [balloons, setBalloons] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    generateLevel();
  }, []);

  const generateLevel = () => {
    const t = optionsPool[Math.floor(Math.random() * optionsPool.length)];
    setTarget(t);
    const others = optionsPool.filter(o => o !== t).sort(() => 0.5 - Math.random()).slice(0, 3);
    setBalloons([t, ...others].sort(() => 0.5 - Math.random()));
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  };

  const handlePop = (val: string) => {
    if (val === target) {
      sounds.playSound('clapping');
      speak(`POP! You found ${target}!`);
      setFeedback("POP! GREAT JOB! 🎈💥");
      onWin();
      setTimeout(() => {
        setFeedback(null);
        generateLevel();
      }, 1500);
    } else {
      sounds.playSound('wrong');
      speak("Try again!");
    }
  };

  return (
    <div className="text-center space-y-8">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="text-4xl">🔙</button>
        <h2 className="text-3xl font-bold text-red-500">Balloon Pop</h2>
        <div className="w-8"></div>
      </div>
      
      <div className="bg-red-50 p-6 rounded-[40px] border-4 border-red-200 shadow-inner">
        <p className="text-xl font-bold text-gray-600 mb-2">Find and Pop:</p>
        <div className="text-7xl font-black text-red-600 bounce">{target}</div>
      </div>

      <div className="grid grid-cols-2 gap-8 py-8">
        {balloons.map((val, idx) => (
          <button
            key={idx}
            onClick={() => handlePop(val)}
            className="relative flex flex-col items-center group active:scale-90 transition"
          >
            <div className="w-32 h-40 bg-red-400 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-xl relative">
              {val}
              <div className="absolute -bottom-4 w-1 h-12 bg-gray-300 rounded-full"></div>
            </div>
          </button>
        ))}
      </div>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/80">
          <div className="text-5xl font-bold text-red-600 animate-bounce p-10 bg-red-100 rounded-[50px] shadow-2xl border-8 border-red-400">
            {feedback}
          </div>
        </div>
      )}
    </div>
  );
};

export default BalloonPop;
