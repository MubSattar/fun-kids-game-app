
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { sounds } from '../utils/SoundManager';

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// Slower, nursery-rhyme timings (in milliseconds)
const rhythmicDelays = [
  800, 800, 800, 800, // A B C D
  800, 800, 1500,    // E F G (pause)
  800, 800, 800, 800, // H I J K
  500, 500, 500, 500, 1000, // L M N O P (slower than before)
  800, 800, 1500,    // Q R S (pause)
  800, 800, 1500,    // T U V (pause)
  1000, 1000,         // W X
  1000, 1500          // Y Z
];

const ABCKaraoke: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [isFinished, setIsFinished] = useState(false);
  // Fix: Use ReturnType<typeof setTimeout> instead of NodeJS.Timeout to avoid namespace errors in browser environments
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const speakLetter = (index: number) => {
    if (index >= letters.length) {
      // Finale
      timerRef.current = setTimeout(() => {
        setCurrentIdx(-1);
        const finale = new SpeechSynthesisUtterance("Now I know my ABCs, next time won't you sing with me!");
        finale.rate = 0.9;
        finale.onstart = () => setIsFinished(true);
        finale.onend = () => {
          sounds.playSound('win');
          onWin();
        };
        window.speechSynthesis.speak(finale);
      }, 1000);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(letters[index]);
    utterance.rate = 0.8; // Slower rate
    utterance.pitch = 1.2;

    utterance.onstart = () => {
      setCurrentIdx(index);
    };

    utterance.onend = () => {
      timerRef.current = setTimeout(() => {
        speakLetter(index + 1);
      }, rhythmicDelays[index]);
    };

    window.speechSynthesis.speak(utterance);
  };

  const startSinging = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(true);
    setCurrentIdx(-1);
    setIsFinished(false);
    
    // Short intro before starting
    const intro = new SpeechSynthesisUtterance("Let's sing the A B C!");
    intro.onend = () => speakLetter(0);
    window.speechSynthesis.speak(intro);
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="text-center space-y-8 min-h-[450px] flex flex-col justify-center relative">
      <div className="flex justify-between items-center absolute top-2 left-0 right-0">
        <button onClick={() => { window.speechSynthesis.cancel(); onBack(); }} className="text-4xl p-2">🔙</button>
        <h2 className="text-3xl font-bold text-pink-600">ABC Sing-Along</h2>
        <div className="w-8"></div>
      </div>

      {!isPlaying && !isFinished && (
        <div className="space-y-6">
          <div className="text-9xl bounce">🎤✨</div>
          <button 
            onClick={startSinging}
            className="bg-pink-500 text-white text-3xl px-12 py-6 rounded-full font-black shadow-xl hover:bg-pink-600 transition"
          >
            SING ABC!
          </button>
        </div>
      )}

      {isPlaying && !isFinished && (
        <div className="space-y-8">
          <div className="h-64 flex items-center justify-center">
            <div className="text-[14rem] font-black text-pink-600 transition-all duration-100 drop-shadow-2xl transform scale-110">
              {currentIdx >= 0 ? letters[currentIdx] : "🎵"}
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-1 max-w-sm mx-auto bg-white/50 p-4 rounded-3xl shadow-inner border-2 border-pink-100">
            {letters.map((l, i) => (
              <span 
                key={l} 
                className={`text-xl font-bold transition-all duration-200 ${
                  i === currentIdx ? 'text-pink-600 scale-150 drop-shadow-md' : 'text-gray-300'
                } ${i < currentIdx ? 'text-pink-300' : ''}`}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      )}

      {isFinished && (
        <div className="space-y-6 animate-in zoom-in duration-500">
          <div className="text-9xl">🌟🎙️🌟</div>
          <h3 className="text-4xl font-black text-purple-600">YOU'RE A STAR!</h3>
          <p className="text-xl text-pink-500 font-bold">Excellent Singing!</p>
          <div className="flex gap-4 justify-center">
            <button onClick={startSinging} className="bg-pink-500 text-white px-8 py-4 rounded-full font-bold">Sing Again</button>
            <button onClick={onBack} className="bg-gray-200 text-gray-700 px-8 py-4 rounded-full font-bold">Go Back</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ABCKaraoke;
