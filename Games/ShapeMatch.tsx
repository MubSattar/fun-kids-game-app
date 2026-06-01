
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';

const shapes = [
  { char: '⭕', name: 'Circle', color: 'text-red-500' },
  { char: '⭐', name: 'Star', color: 'text-yellow-500' },
  { char: '❤️', name: 'Heart', color: 'text-pink-500' },
  { char: '⬛', name: 'Square', color: 'text-blue-500' },
  { char: '🔺', name: 'Triangle', color: 'text-green-500' },
];

const ShapeMatch: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [target, setTarget] = useState(shapes[0]);
  const [options, setOptions] = useState<typeof shapes>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    generateLevel();
  }, []);

  const generateLevel = () => {
    const t = shapes[Math.floor(Math.random() * shapes.length)];
    setTarget(t);
    const others = shapes.filter(s => s.name !== t.name).sort(() => 0.5 - Math.random()).slice(0, 3);
    setOptions([t, ...others].sort(() => 0.5 - Math.random()));
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const handleChoice = (shape: typeof shapes[0]) => {
    if (shape.name === target.name) {
      sounds.playSound('clapping');
      speak(`Correct! You found the ${target.name}`);
      setFeedback("SHAPE MASTER! 🏆⭕");
      onWin();
      setTimeout(() => {
        setFeedback(null);
        generateLevel();
      }, 1500);
    } else {
      sounds.playSound('wrong');
      speak(`That's a ${shape.name}. Find the ${target.name}`);
    }
  };

  return (
    <div className="text-center space-y-8">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="text-4xl">🔙</button>
        <h2 className="text-3xl font-bold text-yellow-600">Shape Match</h2>
        <div className="w-8"></div>
      </div>

      <div className="bg-yellow-50 p-8 rounded-[50px] border-4 border-yellow-200">
        <p className="text-2xl font-bold text-gray-600 mb-2">Find the:</p>
        <h3 className={`text-6xl font-black ${target.color} bounce`}>{target.name}</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {options.map((opt) => (
          <button
            key={opt.name}
            onClick={() => handleChoice(opt)}
            className="bg-white border-4 border-gray-100 p-8 rounded-3xl shadow-lg text-7xl hover:border-yellow-400 transition"
          >
            {opt.char}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/80">
          <div className="text-4xl font-bold text-yellow-600 p-10 bg-yellow-100 rounded-[50px] shadow-2xl border-8 border-yellow-400">
            {feedback}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShapeMatch;
