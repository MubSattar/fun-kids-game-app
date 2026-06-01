
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';

const levels = [
  { group: ['🍎', '🍌', '🍇'], odd: '🚗', name: 'fruits', oddName: 'car' },
  { group: ['🐶', '🐱', '🐭'], odd: '🍦', name: 'animals', oddName: 'ice cream' },
  { group: ['🚗', '🚲', '🚁'], odd: '🥦', name: 'vehicles', oddName: 'broccoli' },
  { group: ['⚽', '🏀', '🎾'], odd: '🦁', name: 'balls', oddName: 'lion' },
];

const OddOneOut: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [level, setLevel] = useState(0);
  const [items, setItems] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    generateLevel();
  }, [level]);

  const generateLevel = () => {
    const current = levels[level % levels.length];
    const display = [...current.group, current.odd].sort(() => 0.5 - Math.random());
    setItems(display);
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const handleChoice = (item: string) => {
    const current = levels[level % levels.length];
    if (item === current.odd) {
      sounds.playSound('clapping');
      speak(`Smart choice! The ${current.oddName} is the odd one out!`);
      setFeedback("CLEVER! 🧠✨");
      onWin();
      setTimeout(() => {
        setFeedback(null);
        setLevel(l => l + 1);
      }, 2000);
    } else {
      sounds.playSound('wrong');
      speak("Look closely! One of these is not like the others.");
    }
  };

  return (
    <div className="text-center space-y-8">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="text-4xl">🔙</button>
        <h2 className="text-3xl font-bold text-blue-600">Odd One Out</h2>
        <div className="w-8"></div>
      </div>

      <p className="text-2xl font-bold text-gray-600">Which one is different? 🤔</p>

      <div className="grid grid-cols-2 gap-6 p-4 bg-blue-50 rounded-[50px] border-4 border-blue-200 shadow-inner">
        {items.map((item, idx) => (
          <button
            key={idx}
            onClick={() => handleChoice(item)}
            className="bg-white p-8 rounded-3xl shadow-xl text-7xl hover:scale-105 active:scale-95 transition"
          >
            {item}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/80">
          <div className="text-5xl font-bold text-blue-600 p-10 bg-blue-100 rounded-[50px] shadow-2xl border-8 border-blue-500">
            {feedback}
          </div>
        </div>
      )}
    </div>
  );
};

export default OddOneOut;
