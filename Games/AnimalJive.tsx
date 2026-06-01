
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { sounds } from '../../utils/SoundManager';

const animals = [
  { icon: '🦁', name: 'Lion', sound: 'ROAR' },
  { icon: '🐮', name: 'Cow', sound: 'MOO MOO' },
  { icon: '🐶', name: 'Dog', sound: 'WOOF WOOF' },
  { icon: '🐱', name: 'Cat', sound: 'MEOW' },
  { icon: '🦆', name: 'Duck', sound: 'QUACK QUACK' },
];

const AnimalJive: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [activeAnimal, setActiveAnimal] = useState<typeof animals[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  // Fix: Use ReturnType<typeof setTimeout> instead of NodeJS.Timeout to avoid namespace errors in browser environments
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const playAnimalSequence = (index: number) => {
    if (index >= animals.length) {
      setIsFinished(true);
      const finale = new SpeechSynthesisUtterance("What a party! Everyone is dancing!");
      finale.onend = () => onWin();
      window.speechSynthesis.speak(finale);
      return;
    }

    const a = animals[index];
    const intro = new SpeechSynthesisUtterance(`The ${a.name} goes...`);
    intro.rate = 0.9;
    
    intro.onstart = () => {
      setActiveAnimal(a);
    };

    intro.onend = () => {
      timerRef.current = setTimeout(() => {
        const sound = new SpeechSynthesisUtterance(a.sound);
        sound.rate = 0.7;
        sound.onstart = () => sounds.playSound('win'); // Sync a "beat" sound
        sound.onend = () => {
          timerRef.current = setTimeout(() => {
            playAnimalSequence(index + 1);
          }, 1000);
        };
        window.speechSynthesis.speak(sound);
      }, 500);
    };

    window.speechSynthesis.speak(intro);
  };

  const startJive = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(true);
    setIsFinished(false);
    playAnimalSequence(0);
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="text-center space-y-8 min-h-[400px] flex flex-col justify-center">
      <button onClick={() => { window.speechSynthesis.cancel(); onBack(); }} className="absolute top-6 left-6 text-4xl">🔙</button>
      
      {!isPlaying && !isFinished && (
        <div className="space-y-6">
          <div className="text-9xl bounce">🦁🕺</div>
          <button 
            onClick={startJive}
            className="bg-green-500 text-white text-3xl px-12 py-6 rounded-full font-black shadow-xl hover:bg-green-600 transition"
          >
            START JIVE!
          </button>
        </div>
      )}

      {isPlaying && !isFinished && activeAnimal && (
        <div className="space-y-4">
          <div className="text-[12rem] animate-pulse drop-shadow-2xl transition-all duration-300 transform scale-110">
            {activeAnimal.icon}
          </div>
          <h3 className="text-4xl font-black text-green-600 uppercase tracking-widest">{activeAnimal.name}</h3>
          <p className="text-2xl font-bold text-green-400 italic">" {activeAnimal.sound}! "</p>
        </div>
      )}

      {isFinished && (
        <div className="space-y-6 animate-in slide-in-from-bottom">
          <div className="flex justify-center gap-4 text-6xl">
            {animals.map(a => <span key={a.name} className="bounce">{a.icon}</span>)}
          </div>
          <h3 className="text-4xl font-black text-green-600">ANIMAL PARTY!</h3>
          <button onClick={onBack} className="bg-green-500 text-white px-8 py-4 rounded-full font-bold shadow-lg">Back to Music</button>
        </div>
      )}
    </div>
  );
};

export default AnimalJive;
