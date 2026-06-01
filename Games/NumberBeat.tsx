
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { sounds } from '../../utils/SoundManager';

const NumberBeat: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [currentNum, setCurrentNum] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  // Fix: Use ReturnType<typeof setTimeout> instead of NodeJS.Timeout to avoid namespace errors in browser environments
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const countNumber = (n: number) => {
    if (n > 10) {
      timerRef.current = setTimeout(() => {
        setCurrentNum(null);
        const finale = new SpeechSynthesisUtterance("Great Job! We counted to ten!");
        finale.onstart = () => setIsFinished(true);
        finale.onend = () => onWin();
        window.speechSynthesis.speak(finale);
      }, 1000);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(n.toString());
    utterance.rate = 0.9;
    utterance.pitch = 1.3;
    
    utterance.onstart = () => {
      setCurrentNum(n);
      sounds.playSound('click');
    };

    utterance.onend = () => {
      timerRef.current = setTimeout(() => {
        countNumber(n + 1);
      }, 800);
    };

    window.speechSynthesis.speak(utterance);
  };

  const startBeat = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(true);
    setIsFinished(false);
    countNumber(1);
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
          <div className="text-9xl bounce">🔢</div>
          <button 
            onClick={startBeat}
            className="bg-indigo-500 text-white text-3xl px-12 py-6 rounded-full font-black shadow-xl hover:bg-indigo-600 transition"
          >
            START BEAT!
          </button>
        </div>
      )}

      {isPlaying && !isFinished && (
        <div className="space-y-8">
          <div className="text-[15rem] font-black text-indigo-600 drop-shadow-2xl animate-bounce">
            {currentNum}
          </div>
          <div className="flex justify-center gap-2">
            {Array.from({ length: 10 }).map((_, i) => (
              <div 
                key={i} 
                className={`w-4 h-4 rounded-full transition-all duration-300 ${i < (currentNum || 0) ? 'bg-indigo-500 scale-125' : 'bg-gray-200'}`}
              />
            ))}
          </div>
        </div>
      )}

      {isFinished && (
        <div className="space-y-6 animate-in zoom-in">
          <div className="text-9xl">🎈🎉🎈</div>
          <h3 className="text-4xl font-black text-indigo-600">NUMBER MASTER!</h3>
          <button onClick={onBack} className="bg-indigo-500 text-white px-8 py-4 rounded-full font-bold shadow-lg">Back to Music</button>
        </div>
      )}
    </div>
  );
};

export default NumberBeat;
