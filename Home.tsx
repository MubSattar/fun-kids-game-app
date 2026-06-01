
import React from 'react';
import { Screen } from '../types';

interface HomeProps {
  onNavigate: (screen: Screen) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="text-center space-y-8 py-4">
      <header className="space-y-4">
        <img 
          src="/logo.png" 
          alt="FUN KIDS Logo" 
          className="h-32 md:h-40 mx-auto drop-shadow-lg animate-bounce"
        />
        <h1 className="text-5xl md:text-7xl text-purple-600 drop-shadow-lg tracking-tight">
          🎯 KiddoQuest
        </h1>
        <p className="text-xl md:text-2xl text-pink-500 font-bold">
          Smart Learning Adventures! 🚀✨
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 max-w-sm mx-auto">
        <button
          onClick={() => onNavigate('games')}
          className="bg-yellow-400 hover:bg-yellow-500 text-white text-2xl py-5 rounded-[30px] shadow-lg transition-all transform hover:scale-105 active:scale-95 border-b-8 border-yellow-600 wiggle"
        >
          🎮 Play Games
        </button>

        <button
          onClick={() => onNavigate('learn')}
          className="bg-green-400 hover:bg-green-500 text-white text-2xl py-5 rounded-[30px] shadow-lg transition-all transform hover:scale-105 active:scale-95 border-b-8 border-green-600 wiggle"
        >
          📚 Learn Something
        </button>

        <button
          onClick={() => onNavigate('quiz')}
          className="bg-blue-400 hover:bg-blue-500 text-white text-2xl py-5 rounded-[30px] shadow-lg transition-all transform hover:scale-105 active:scale-95 border-b-8 border-blue-600 wiggle"
        >
          ⭐ Quiz Time
        </button>

        <button
          onClick={() => onNavigate('music-room')}
          className="bg-pink-400 hover:bg-pink-500 text-white text-2xl py-5 rounded-[30px] shadow-lg transition-all transform hover:scale-105 active:scale-95 border-b-8 border-pink-600 wiggle"
        >
          🎵 Music Room
        </button>
      </div>

      <div className="flex justify-center gap-4 text-4xl">
        <span className="bounce delay-75">🦁</span>
        <span className="bounce delay-150">🐘</span>
        <span className="bounce delay-300">🦒</span>
        <span className="bounce delay-500">🦓</span>
      </div>
    </div>
  );
};

export default Home;
