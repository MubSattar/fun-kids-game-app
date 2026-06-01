
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';

const colorOptions = [
  { name: 'Red', hex: '#ef4444' },
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Green', hex: '#22c55e' },
  { name: 'Yellow', hex: '#eab308' },
  { name: 'Purple', hex: '#a855f7' },
  { name: 'Orange', hex: '#f97316' },
];

interface ColorGameProps {
  onBack: () => void;
}

const ColorGame: React.FC<ColorGameProps> = ({ onBack }) => {
  const [targetColor, setTargetColor] = useState(colorOptions[0]);
  const [shuffledColors, setShuffledColors] = useState(colorOptions);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    generateLevel();
  }, []);

  const generateLevel = () => {
    const target = colorOptions[Math.floor(Math.random() * colorOptions.length)];
    setTargetColor(target);
    setShuffledColors([...colorOptions].sort(() => 0.5 - Math.random()));
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const handleChoice = (colorName: string) => {
    if (colorName === targetColor.name) {
      sounds.playSound('clapping');
      speak(`Beautiful! This is the color ${targetColor.name}`);
      setFeedback(`Amazing! It is ${targetColor.name}! 🌈 👏`);
      setTimeout(() => {
        setFeedback(null);
        generateLevel();
      }, 2000);
    } else {
      sounds.playSound('wrong');
      speak("Look closely! Find the color " + targetColor.name);
      setFeedback("Not that one, keep looking! 🔍");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="space-y-8 text-center">
      <div className="flex items-center justify-between">
        <button onClick={() => { sounds.playSound('click'); onBack(); }} className="text-4xl hover:scale-110 transition">🔙</button>
        <h2 className="text-3xl text-orange-500 font-bold">Color Identify</h2>
        <div className="w-8"></div>
      </div>

      <div className="p-8 rounded-[50px] bg-gray-50 border-4 border-gray-200 shadow-inner">
        <h3 className="text-3xl font-bold text-gray-700">Find the color:</h3>
        <p className="text-6xl font-black mt-2 uppercase tracking-widest bounce" style={{ color: targetColor.hex }}>
          {targetColor.name}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 p-4">
        {shuffledColors.map((color) => (
          <button
            key={color.name}
            onClick={() => handleChoice(color.name)}
            className="aspect-square rounded-[30px] shadow-xl border-4 border-white transition-transform hover:scale-110 active:scale-90 flex items-center justify-center text-4xl wiggle"
            style={{ backgroundColor: color.hex }}
          >
            🎈
          </button>
        ))}
      </div>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50 p-4">
          <div className="flex flex-col items-center gap-6 text-center max-w-sm font-bold text-orange-600 p-10 bg-orange-50 rounded-[50px] border-8 border-orange-400 shadow-2xl">
            <span className="text-3xl md:text-5xl bounce">{feedback}</span>
            <span className="text-9xl animate-pulse">👏</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorGame;
