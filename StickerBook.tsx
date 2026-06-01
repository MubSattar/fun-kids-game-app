
import React from 'react';
import { Sticker } from '../types';
import { sounds } from '../utils/SoundManager';

interface StickerBookProps {
  onBack: () => void;
  stickers: Sticker[];
  unlockedIds: string[];
}

const StickerBook: React.FC<StickerBookProps> = ({ onBack, stickers, unlockedIds }) => {
  return (
    <div className="text-center space-y-8">
      <div className="flex items-center justify-between">
        <button onClick={() => { sounds.playSound('click'); onBack(); }} className="text-4xl hover:scale-110 transition">🔙</button>
        <h2 className="text-4xl text-pink-600 font-bold">My Stickers</h2>
        <div className="w-8"></div>
      </div>

      <div className="bg-yellow-50 p-6 rounded-[40px] border-4 border-dashed border-yellow-300 min-h-[300px]">
        <div className="grid grid-cols-3 gap-6">
          {stickers.map((sticker) => {
            const isUnlocked = unlockedIds.includes(sticker.id);
            return (
              <div 
                key={sticker.id}
                className={`aspect-square flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-500 transform ${
                  isUnlocked 
                  ? 'bg-white shadow-lg scale-100 rotate-3 border-2 border-pink-200' 
                  : 'bg-gray-200 grayscale opacity-40 scale-90 rotate-0'
                }`}
              >
                <div className="text-5xl md:text-6xl mb-2">{isUnlocked ? sticker.emoji : '❓'}</div>
                <p className={`text-xs md:text-sm font-bold ${isUnlocked ? 'text-pink-500' : 'text-gray-400'}`}>
                  {isUnlocked ? sticker.name : 'Locked'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-blue-100 p-4 rounded-3xl">
        <p className="text-blue-700 font-bold">
          Play games to earn more Stars! <br/>
          Every 10 Stars unlocks a new Surprise! 🎁
        </p>
      </div>
    </div>
  );
};

export default StickerBook;
