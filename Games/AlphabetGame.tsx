
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';
import CelebrationEffect from '../CelebrationEffect';
import PointsPopup from '../PointsPopup';

// Easy Level - Basic letters (A-D)
const easyAlphabets = [
  { char: 'A', icon: '🍎', name: 'Apple' },
  { char: 'B', icon: '🍌', name: 'Banana' },
  { char: 'C', icon: '🐱', name: 'Cat' },
  { char: 'D', icon: '🐕', name: 'Dog' },
];

// Medium Level - Next set of letters (E-L)
const mediumAlphabets = [
  { char: 'E', icon: '🐘', name: 'Elephant' },
  { char: 'F', icon: '🐟', name: 'Fish' },
  { char: 'G', icon: '🍇', name: 'Grapes' },
  { char: 'H', icon: '🏠', name: 'House' },
  { char: 'I', icon: '🍦', name: 'Ice Cream' },
  { char: 'J', icon: '🤹', name: 'Juggler' },
  { char: 'K', icon: '🔑', name: 'Key' },
  { char: 'L', icon: '🦁', name: 'Lion' },
];

// Hard Level - Advanced letters (M-T)
const hardAlphabets = [
  { char: 'M', icon: '🌙', name: 'Moon' },
  { char: 'N', icon: '🥜', name: 'Nut' },
  { char: 'O', icon: '🐙', name: 'Octopus' },
  { char: 'P', icon: '🍕', name: 'Pizza' },
  { char: 'Q', icon: '👸', name: 'Queen' },
  { char: 'R', icon: '🌈', name: 'Rainbow' },
  { char: 'S', icon: '☀️', name: 'Sun' },
  { char: 'T', icon: '🐯', name: 'Tiger' },
];

interface AlphabetGameProps {
  onBack: () => void;
  onWin: () => void;
}

const AlphabetGame: React.FC<AlphabetGameProps> = ({ onBack, onWin }) => {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | null>(null);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showPoints, setShowPoints] = useState(false);

  useEffect(() => {
    if (difficulty) {
      generateLevel();
    }
  }, [currentLevel, difficulty]);

  const getItemsForDifficulty = () => {
    if (!difficulty) return easyAlphabets;
    switch (difficulty) {
      case 'easy': return easyAlphabets;
      case 'medium': return mediumAlphabets;
      case 'hard': return hardAlphabets;
    }
  };

  const getAllAlphabets = () => {
    return [...easyAlphabets, ...mediumAlphabets, ...hardAlphabets];
  };

  const getPointsForDifficulty = () => {
    switch (difficulty) {
      case 'easy': return 5;
      case 'medium': return 10;
      case 'hard': return 15;
      default: return 5;
    }
  };

  const generateLevel = () => {
    if (!difficulty) return;
    const items = getItemsForDifficulty();
    const allAlphabets = getAllAlphabets();
    const correct = items[currentLevel % items.length].char;
    const numOptions = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 3 : 4;

    const others = allAlphabets
      .filter((a) => a.char !== correct)
      .sort(() => 0.5 - Math.random())
      .slice(0, numOptions - 1)
      .map((a) => a.char);

    setOptions([correct, ...others].sort(() => 0.5 - Math.random()));
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const handleChoice = (choice: string) => {
    const items = getItemsForDifficulty();
    const currentItem = items[currentLevel % items.length];

    if (choice === currentItem.char) {
      const points = getPointsForDifficulty();
      setScore(score + points);
      sounds.playSound('clapping');
      speak(`Yes! ${currentItem.char} is for ${currentItem.name}`);
      setFeedback(`Well Done! ${currentItem.char} for ${currentItem.name} 🌟 👏`);
      setShowCelebration(true);
      setShowPoints(true);

      setTimeout(() => {
        setFeedback(null);
        setShowCelebration(false);
        setShowPoints(false);

        const maxLevel = items.length - 1;
        if (currentLevel < maxLevel) {
          setCurrentLevel(currentLevel + 1);
        } else {
          // Level completed, check if we can go to next difficulty
          sounds.playSound('win');
          onWin();

          if (difficulty === 'easy') {
            speak("Amazing! Ready for Medium Level with new letters?");
            alert(`🎉 Easy Level Complete! Score: ${score + points}\n\nNow try Medium Level with E to L!`);
            setDifficulty('medium');
            setCurrentLevel(0);
          } else if (difficulty === 'medium') {
            speak("Superb! Ready for Hard Level with even more letters?");
            alert(`🌟 Medium Level Complete! Score: ${score + points}\n\nNow try Hard Level with M to T!`);
            setDifficulty('hard');
            setCurrentLevel(0);
          } else {
            speak("Wow! You are an Alphabet Master!");
            alert(`🏆 AMAZING! You completed ALL levels!\n\nFinal Score: ${score + points} ⭐`);
            onBack();
          }
        }
      }, 2500);
    } else {
      sounds.playSound('wrong');
      speak("Try again! You can find it!");
      setFeedback("Oops! Try again! 🤗");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const startGame = (level: 'easy' | 'medium' | 'hard') => {
    sounds.playSound('click');
    setDifficulty(level);
    setCurrentLevel(0);
    setScore(0);
  };

  if (!difficulty) {
    return (
      <div className="space-y-8 text-center">
        <div className="flex items-center justify-between">
          <button onClick={() => { sounds.playSound('click'); onBack(); }} className="text-4xl hover:scale-110 transition">🔙</button>
          <h2 className="text-3xl text-pink-500 font-bold">Alphabet Match</h2>
          <div className="w-8"></div>
        </div>

        <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-10 rounded-[50px] border-4 border-pink-300 shadow-xl">
          <h3 className="text-4xl mb-6 font-black text-pink-600">Choose Your Level!</h3>
          <div className="text-8xl mb-6">🎯</div>

          <div className="space-y-4">
            <button
              onClick={() => startGame('easy')}
              className="w-full bg-gradient-to-r from-green-400 to-green-500 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
            >
              🌱 Easy (A-D) - 5 Points Each
            </button>
            <button
              onClick={() => startGame('medium')}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
            >
              ⭐ Medium (E-L) - 10 Points Each
            </button>
            <button
              onClick={() => startGame('hard')}
              className="w-full bg-gradient-to-r from-red-400 to-pink-500 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
            >
              🔥 Hard (M-T) - 15 Points Each
            </button>
          </div>
        </div>
      </div>
    );
  }

  const items = getItemsForDifficulty();
  const currentItem = items[currentLevel % items.length];
  const progress = ((currentLevel + 1) / items.length) * 100;

  return (
    <div className="space-y-8 text-center">
      <CelebrationEffect show={showCelebration} type="flowers" />
      <PointsPopup points={getPointsForDifficulty()} show={showPoints} />

      <div className="flex items-center justify-between">
        <button onClick={() => { sounds.playSound('click'); setDifficulty(null); }} className="text-4xl hover:scale-110 transition">🔙</button>
        <div className="flex flex-col items-center">
          <h2 className="text-3xl text-pink-500 font-bold">Alphabet Match</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-bold text-purple-600 uppercase">{difficulty} Level</span>
            <span className="text-xl">⭐ {score}</span>
          </div>
        </div>
        <div className="w-8"></div>
      </div>

      <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden border-2 border-white shadow-inner">
        <div className="bg-gradient-to-r from-pink-400 to-purple-400 h-full transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>

      <div className="bg-pink-50 p-10 rounded-[50px] border-4 border-pink-200 shadow-inner">
        <p className="text-2xl text-gray-600 mb-4 font-bold">What letter does this start with?</p>
        <div className="text-9xl mb-4 bounce">{currentItem.icon}</div>
        <p className="text-xl text-pink-600 font-bold">{currentItem.name}</p>
      </div>

      <div className={`grid gap-4 ${options.length === 2 ? 'grid-cols-2' : options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleChoice(opt)}
            className="bg-white border-4 border-pink-400 text-pink-600 text-5xl p-6 rounded-[30px] font-bold shadow-lg hover:bg-pink-400 hover:text-white transition-all wiggle active:scale-90"
          >
            {opt}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50 p-4">
          <div className="flex flex-col items-center gap-6 text-center max-w-sm font-bold text-pink-600 p-10 bg-pink-100 rounded-[50px] border-8 border-pink-500 shadow-2xl">
            <span className="text-3xl md:text-5xl bounce">{feedback}</span>
            <span className="text-9xl animate-pulse">👏</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlphabetGame;
