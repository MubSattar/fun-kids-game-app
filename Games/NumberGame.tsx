
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';
import CelebrationEffect from '../CelebrationEffect';
import PointsPopup from '../PointsPopup';

// Easy Level - Numbers 1-3
const easyNumbers = [
  { num: 1, emoji: '🍎', count: 1 },
  { num: 2, emoji: '🍌', count: 2 },
  { num: 3, emoji: '🐱', count: 3 },
];

// Medium Level - Numbers 4-7
const mediumNumbers = [
  { num: 4, emoji: '⭐', count: 4 },
  { num: 5, emoji: '🌸', count: 5 },
  { num: 6, emoji: '🦋', count: 6 },
  { num: 7, emoji: '🌈', count: 7 },
];

// Hard Level - Numbers 8-12
const hardNumbers = [
  { num: 8, emoji: '🎈', count: 8 },
  { num: 9, emoji: '🍭', count: 9 },
  { num: 10, emoji: '🎁', count: 10 },
  { num: 11, emoji: '🌟', count: 11 },
  { num: 12, emoji: '🎨', count: 12 },
];

interface NumberGameProps {
  onBack: () => void;
  onWin: () => void;
}

const NumberGame: React.FC<NumberGameProps> = ({ onBack, onWin }) => {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | null>(null);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [options, setOptions] = useState<number[]>([]);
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
    if (!difficulty) return easyNumbers;
    switch (difficulty) {
      case 'easy': return easyNumbers;
      case 'medium': return mediumNumbers;
      case 'hard': return hardNumbers;
    }
  };

  const getAllNumbers = () => {
    return [...easyNumbers, ...mediumNumbers, ...hardNumbers];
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
    const allNumbers = getAllNumbers();
    const correct = items[currentLevel % items.length].num;
    const numOptions = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 3 : 4;

    const others = allNumbers
      .filter((n) => n.num !== correct)
      .sort(() => 0.5 - Math.random())
      .slice(0, numOptions - 1)
      .map((n) => n.num);

    setOptions([correct, ...others].sort(() => 0.5 - Math.random()));
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const handleChoice = (choice: number) => {
    const items = getItemsForDifficulty();
    const currentItem = items[currentLevel % items.length];

    if (choice === currentItem.num) {
      const points = getPointsForDifficulty();
      setScore(score + points);
      sounds.playSound('clapping');
      speak(`Excellent! The answer is ${currentItem.num}`);
      setFeedback(`Perfect! ${currentItem.num} is correct! 🎉`);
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
          sounds.playSound('win');
          onWin();

          if (difficulty === 'easy') {
            speak("Wonderful! Ready for Medium Level with bigger numbers?");
            alert(`🎉 Easy Level Complete! Score: ${score + points}\n\nNow try Medium Level with 4 to 7!`);
            setDifficulty('medium');
            setCurrentLevel(0);
          } else if (difficulty === 'medium') {
            speak("Amazing! Ready for Hard Level with even bigger numbers?");
            alert(`🌟 Medium Level Complete! Score: ${score + points}\n\nNow try Hard Level with 8 to 12!`);
            setDifficulty('hard');
            setCurrentLevel(0);
          } else {
            speak("Wow! You are a Number Master!");
            alert(`🏆 INCREDIBLE! You completed ALL levels!\n\nFinal Score: ${score + points} ⭐`);
            onBack();
          }
        }
      }, 2500);
    } else {
      sounds.playSound('wrong');
      speak("Try counting again!");
      setFeedback("Oops! Count carefully! 🤗");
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
          <h2 className="text-3xl text-blue-500 font-bold">Number Counting</h2>
          <div className="w-8"></div>
        </div>

        <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-10 rounded-[50px] border-4 border-blue-300 shadow-xl">
          <h3 className="text-4xl mb-6 font-black text-blue-600">Choose Your Level!</h3>
          <div className="text-8xl mb-6">🔢</div>

          <div className="space-y-4">
            <button
              onClick={() => startGame('easy')}
              className="w-full bg-gradient-to-r from-green-400 to-green-500 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
            >
              🌱 Easy (1-3) - 5 Points Each
            </button>
            <button
              onClick={() => startGame('medium')}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
            >
              ⭐ Medium (4-7) - 10 Points Each
            </button>
            <button
              onClick={() => startGame('hard')}
              className="w-full bg-gradient-to-r from-red-400 to-pink-500 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
            >
              🔥 Hard (8-12) - 15 Points Each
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
      <CelebrationEffect show={showCelebration} type="stars" />
      <PointsPopup points={getPointsForDifficulty()} show={showPoints} />

      <div className="flex items-center justify-between">
        <button onClick={() => { sounds.playSound('click'); setDifficulty(null); }} className="text-4xl hover:scale-110 transition">🔙</button>
        <div className="flex flex-col items-center">
          <h2 className="text-3xl text-blue-500 font-bold">Number Counting</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-bold text-purple-600 uppercase">{difficulty} Level</span>
            <span className="text-xl">⭐ {score}</span>
          </div>
        </div>
        <div className="w-8"></div>
      </div>

      <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden border-2 border-white shadow-inner">
        <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-full transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>

      <div className="bg-blue-50 p-10 rounded-[50px] border-4 border-blue-200 shadow-inner">
        <p className="text-2xl text-gray-600 mb-6 font-bold">Count the items!</p>
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {Array.from({ length: currentItem.count }).map((_, i) => (
            <span key={i} className="text-6xl animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
              {currentItem.emoji}
            </span>
          ))}
        </div>
        <p className="text-xl text-blue-600 font-bold">How many are there?</p>
      </div>

      <div className={`grid gap-4 ${options.length === 2 ? 'grid-cols-2' : options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleChoice(opt)}
            className="bg-white border-4 border-blue-400 text-blue-600 text-5xl p-6 rounded-[30px] font-bold shadow-lg hover:bg-blue-400 hover:text-white transition-all wiggle active:scale-90"
          >
            {opt}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50 p-4">
          <div className="flex flex-col items-center gap-6 text-center max-w-sm font-bold text-blue-600 p-10 bg-blue-100 rounded-[50px] border-8 border-blue-500 shadow-2xl">
            <span className="text-3xl md:text-5xl bounce">{feedback}</span>
            <span className="text-9xl animate-pulse">🎯</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default NumberGame;
