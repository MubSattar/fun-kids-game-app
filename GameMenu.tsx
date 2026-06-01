
import React from 'react';
import { Screen } from '../types';
import { sounds } from '../utils/SoundManager';

interface GameMenuProps {
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

const GameMenu: React.FC<GameMenuProps> = ({ onNavigate, onBack }) => {
  const games = [
    { id: 'alphabet-game', title: 'Alphabet', emoji: '🔤', color: 'bg-pink-400', stars: 5 },
    { id: 'number-game', title: 'Numbers', emoji: '🔢', color: 'bg-indigo-400', stars: 3 },
    { id: 'color-game', title: 'Colors', emoji: '🎨', color: 'bg-orange-400', stars: 3 },
    { id: 'shadow-match', title: 'Shadows', emoji: '👥', color: 'bg-purple-500', stars: 5 },
    { id: 'balloon-pop', title: 'Balloon Pop', emoji: '🎈', color: 'bg-red-400', stars: 4 },
    { id: 'animal-sounds', title: 'Sounds', emoji: '🦁', color: 'bg-green-400', stars: 4 },
    { id: 'odd-one-out', title: 'Odd One Out', emoji: '🔍', color: 'bg-blue-400', stars: 6 },
    { id: 'shape-match', title: 'Shapes', emoji: '⭕', color: 'bg-yellow-500', stars: 4 },
    { id: 'memory-match', title: 'Memory', emoji: '🧠', color: 'bg-purple-400', stars: 7 },
    { id: 'fruit-slice', title: 'Fruit Slice', emoji: '🔪', color: 'bg-orange-500', stars: 5 },
    { id: 'puzzle-game', title: 'Catch Stars', emoji: '⭐', color: 'bg-blue-500', stars: 6 },
    { id: 'drawing-board', title: 'Draw', emoji: '✏️', color: 'bg-pink-500', stars: 10 },
    { id: 'counting-stars', title: 'Count Stars', emoji: '⭐', color: 'bg-yellow-400', stars: 3 },
    { id: 'rhyme-time', title: 'Rhyme Time', emoji: '🎵', color: 'bg-purple-600', stars: 8 },
    { id: 'emotion-match', title: 'Emotions', emoji: '😊', color: 'bg-teal-400', stars: 6 },
    { id: 'math-quiz', title: 'Math Quiz', emoji: '🧮', color: 'bg-indigo-500', stars: 10 },
    { id: 'spelling-bee', title: 'Spelling', emoji: '🐝', color: 'bg-amber-500', stars: 10 },
  ] as const;

  return (
    <div className="space-y-8 text-center max-h-[80vh] overflow-y-auto px-2">
      <div className="flex items-center justify-between sticky top-0 bg-white pt-2 pb-4 z-20">
        <button onClick={() => { sounds.playSound('click'); onBack(); }} className="text-4xl hover:scale-110 transition">🔙</button>
        <h2 className="text-4xl text-purple-600 font-bold">Game Zone</h2>
        <div className="w-8"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 pb-8">
        {games.map((game) => (
          <button
            key={game.id}
            onClick={() => onNavigate(game.id as Screen)}
            className={`${game.color} p-4 rounded-[30px] shadow-xl border-b-8 border-black border-opacity-20 transition-all hover:-translate-y-1 active:scale-95 group relative overflow-hidden`}
          >
            <div className="relative z-10 flex flex-col items-center">
              <div className="text-5xl mb-1 group-hover:bounce">{game.emoji}</div>
              <div className="text-white text-lg font-black uppercase">{game.title}</div>
              <div className="flex text-yellow-300 text-xs">
                {Array.from({ length: 3 }).map((_, i) => <span key={i}>⭐</span>)}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default GameMenu;
