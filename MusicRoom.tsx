
import React from 'react';
import { Screen } from '../types';
import { sounds } from '../utils/SoundManager';

const playlist = [
  { id: 'abc-karaoke', title: 'ABC Sing-Along', emoji: '🎶', description: 'Sing the full ABC song!' },
  { id: 'number-beat', title: 'Number Beat', emoji: '🔢', description: 'Rhythmic 1 to 10 counting!' },
  { id: 'animal-jive', title: 'Animal Jive', emoji: '🦁', description: 'Dance with animal sounds!' },
];

interface MusicRoomProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const MusicRoom: React.FC<MusicRoomProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="text-center space-y-8">
      <div className="flex items-center justify-between">
        <button onClick={() => { sounds.playSound('click'); onBack(); }} className="text-4xl hover:scale-110 transition">🔙</button>
        <h2 className="text-4xl text-pink-600 font-bold">Music Room</h2>
        <div className="w-8"></div>
      </div>

      <div className="bg-pink-50 p-6 rounded-[40px] border-4 border-pink-200">
        <p className="text-xl text-gray-500 font-bold">Pick a Rhythmic Stage! 💃🕺</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {playlist.map((song) => (
          <button
            key={song.id}
            onClick={() => onNavigate(song.id as Screen)}
            className="w-full flex items-center justify-between p-6 rounded-[30px] border-4 border-white bg-white shadow-lg hover:border-pink-300 hover:scale-105 active:scale-95 transition-all group"
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl group-hover:bounce">{song.emoji}</span>
              <div className="text-left">
                <span className="text-2xl font-bold text-gray-700 block">{song.title}</span>
                <span className="text-xs text-pink-400 font-bold uppercase tracking-widest">{song.description}</span>
              </div>
            </div>
            <div className="text-4xl text-pink-500 opacity-50 group-hover:opacity-100">▶️</div>
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-8 text-5xl py-4 opacity-30">
        <span className="animate-pulse">🎸</span>
        <span className="animate-bounce delay-100">🎹</span>
        <span className="animate-pulse delay-200">🥁</span>
      </div>
    </div>
  );
};

export default MusicRoom;
