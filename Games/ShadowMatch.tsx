
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';

const animals = [
  { icon: '🦁', name: 'Lion' },
  { icon: '🐘', name: 'Elephant' },
  { icon: '🦒', name: 'Giraffe' },
  { icon: '🦓', name: 'Zebra' },
  { icon: '🐢', name: 'Turtle' },
  { icon: '🐧', name: 'Penguin' },
];

interface ShadowMatchProps {
  onBack: () => void;
  onWin: () => void;
}

const ShadowMatch: React.FC<ShadowMatchProps> = ({ onBack, onWin }) => {
  const [target, setTarget] = useState(animals[0]);
  const [options, setOptions] = useState<typeof animals>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    generateLevel();
  }, []);

  const generateLevel = () => {
    const correct = animals[Math.floor(Math.random() * animals.length)];
    setTarget(correct);
    const others = animals.filter(a => a.name !== correct.name).sort(() => 0.5 - Math.random()).slice(0, 3);
    setOptions([correct, ...others].sort(() => 0.5 - Math.random()));
  };

  const handleChoice = (animal: typeof animals[0]) => {
    if (animal.name === target.name) {
      sounds.playSound('clapping');
      setFeedback("Perfect Match! 👏");
      onWin();
      setTimeout(() => {
        setFeedback(null);
        generateLevel();
      }, 1500);
    } else {
      sounds.playSound('wrong');
      setFeedback("Oops! Look closer... 🔍");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="space-y-8 text-center">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-4xl hover:scale-110 transition">🔙</button>
        <h2 className="text-3xl text-purple-600 font-bold">Shadow Match</h2>
        <div className="w-8"></div>
      </div>

      <div className="flex flex-col items-center">
        <div className="bg-gray-800 p-10 rounded-full shadow-inner border-4 border-gray-600 mb-6 transition-all duration-500">
          <div className="text-9xl grayscale brightness-0 opacity-80 animate-pulse">{target.icon}</div>
        </div>
        <p className="text-xl text-gray-500 font-bold">Find my real body!</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {options.map((opt) => (
          <button
            key={opt.name}
            onClick={() => handleChoice(opt)}
            className="bg-white border-4 border-purple-300 p-6 rounded-[30px] shadow-lg hover:border-purple-500 transition-all active:scale-90 text-6xl"
          >
            {opt.icon}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-white bg-opacity-80">
          <div className="bg-purple-100 p-10 rounded-[50px] border-8 border-purple-500 text-purple-700 text-5xl font-bold animate-bounce shadow-2xl">
            {feedback}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShadowMatch;
