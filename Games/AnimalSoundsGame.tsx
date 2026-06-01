
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';

const animals = [
  { icon: '🦁', name: 'Lion', sound: 'Roar' },
  { icon: '🐶', name: 'Dog', sound: 'Woof Woof' },
  { icon: '🐱', name: 'Cat', sound: 'Meow' },
  { icon: '🐮', name: 'Cow', sound: 'Moo' },
  { icon: '🦆', name: 'Duck', sound: 'Quack Quack' },
  { icon: '🐔', name: 'Chicken', sound: 'Cluck Cluck' },
];

const AnimalSoundsGame: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [target, setTarget] = useState(animals[0]);
  const [options, setOptions] = useState<typeof animals>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    generateLevel();
  }, []);

  const generateLevel = () => {
    const t = animals[Math.floor(Math.random() * animals.length)];
    setTarget(t);
    const others = animals.filter(a => a.name !== t.name).sort(() => 0.5 - Math.random()).slice(0, 3);
    setOptions([t, ...others].sort(() => 0.5 - Math.random()));
    setTimeout(() => speak(t.sound), 500);
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const handleChoice = (animal: typeof animals[0]) => {
    if (animal.name === target.name) {
      sounds.playSound('clapping');
      setFeedback(`YES! It is the ${target.name}! 👏`);
      onWin();
      setTimeout(() => {
        setFeedback(null);
        generateLevel();
      }, 1500);
    } else {
      sounds.playSound('wrong');
      speak("Listen again!");
    }
  };

  return (
    <div className="text-center space-y-8">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="text-4xl">🔙</button>
        <h2 className="text-3xl font-bold text-green-600">Animal Sounds</h2>
        <div className="w-8"></div>
      </div>

      <div className="bg-green-50 p-10 rounded-[50px] border-4 border-green-200">
        <button 
          onClick={() => speak(target.sound)}
          className="text-9xl hover:scale-110 transition active:scale-95 p-4 bg-white rounded-full shadow-lg border-4 border-green-400"
        >
          🔊
        </button>
        <p className="mt-4 text-xl font-bold text-green-700">Tap to hear the sound!</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {options.map((opt) => (
          <button
            key={opt.name}
            onClick={() => handleChoice(opt)}
            className="bg-white border-4 border-green-300 p-6 rounded-[30px] shadow-lg text-6xl hover:bg-green-100 transition"
          >
            {opt.icon}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/80">
          <div className="text-4xl font-bold text-green-600 animate-bounce p-10 bg-green-100 rounded-[50px] shadow-2xl border-8 border-green-500">
            {feedback}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnimalSoundsGame;
