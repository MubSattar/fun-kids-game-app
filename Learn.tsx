
import React, { useState } from 'react';
import { sounds } from '../utils/SoundManager';

const flashcards = [
  { char: 'A', word: 'Apple', icon: '🍎', color: 'bg-red-100', sound: 'Apple!' },
  { char: 'B', word: 'Ball', icon: '⚽', color: 'bg-blue-100', sound: 'Ball!' },
  { char: 'C', word: 'Cat', icon: '🐱', color: 'bg-orange-100', sound: 'Meow!' },
  { char: '1', word: 'One', icon: '☝️', color: 'bg-purple-100', sound: 'One!' },
  { char: '2', word: 'Two', icon: '✌️', color: 'bg-yellow-100', sound: 'Two!' },
  { char: 'Red', word: 'Color', icon: '🎈', color: 'bg-red-500', sound: 'Red Color!' },
];

const animals = [
  { name: 'Lion', icon: '🦁', sound: 'Roar!' },
  { name: 'Dog', icon: '🐶', sound: 'Woof Woof!' },
  { name: 'Cow', icon: '🐮', sound: 'Moo!' },
  { name: 'Duck', icon: '🦆', sound: 'Quack Quack!' },
];

interface LearnProps {
  onBack: () => void;
}

const Learn: React.FC<LearnProps> = ({ onBack }) => {
  const [tab, setTab] = useState<'cards' | 'animals'>('cards');
  const [currentIndex, setCurrentIndex] = useState(0);

  const speak = (text: string) => {
    sounds.playSound('click');
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const nextCard = () => { sounds.playSound('click'); setCurrentIndex((prev) => (prev + 1) % flashcards.length); };
  const prevCard = () => { sounds.playSound('click'); setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length); };

  const current = flashcards[currentIndex];

  return (
    <div className="text-center space-y-8">
      <div className="flex items-center justify-between">
        <button onClick={() => { sounds.playSound('click'); onBack(); }} className="text-4xl hover:scale-110 transition">🔙</button>
        <h2 className="text-4xl text-green-600">Learning Hub</h2>
        <div className="w-8"></div>
      </div>

      <div className="flex justify-center gap-4 bg-gray-100 p-2 rounded-full">
        <button 
          onClick={() => { sounds.playSound('click'); setTab('cards'); }}
          className={`px-6 py-2 rounded-full font-bold transition ${tab === 'cards' ? 'bg-green-500 text-white shadow-md' : 'text-gray-500'}`}
        >
          🔠 Cards
        </button>
        <button 
          onClick={() => { sounds.playSound('click'); setTab('animals'); }}
          className={`px-6 py-2 rounded-full font-bold transition ${tab === 'animals' ? 'bg-green-500 text-white shadow-md' : 'text-gray-500'}`}
        >
          🐾 Animals
        </button>
      </div>

      {tab === 'cards' ? (
        <div className="space-y-6">
          <div 
            onClick={() => speak(current.word)}
            className={`${current.color} p-12 rounded-[50px] shadow-inner flex flex-col items-center justify-center min-h-[300px] transition-all duration-500 border-4 border-dashed border-gray-300 cursor-pointer hover:scale-105 active:scale-95`}
          >
            <span className="text-9xl mb-4 bounce">{current.icon}</span>
            <h3 className="text-6xl font-bold text-gray-800 mb-2">{current.char}</h3>
            <p className="text-3xl text-gray-600">{current.word}</p>
            <p className="mt-4 text-green-600 font-bold">Tap to Hear! 🔊</p>
          </div>

          <div className="flex justify-center gap-6">
            <button
              onClick={prevCard}
              className="bg-white border-4 border-green-500 text-green-500 text-xl px-8 py-3 rounded-full font-bold hover:bg-green-50 transition wiggle"
            >
              Previous
            </button>
            <button
              onClick={nextCard}
              className="bg-green-500 text-white text-xl px-8 py-3 rounded-full font-bold shadow-lg hover:bg-green-600 transition wiggle"
            >
              Next Card
            </button>
          </div>
          <p className="text-gray-400 font-bold">Card {currentIndex + 1} of {flashcards.length}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6">
          {animals.map(animal => (
            <div 
              key={animal.name}
              onClick={() => speak(animal.sound)}
              className="bg-orange-50 p-6 rounded-[30px] border-4 border-orange-200 cursor-pointer hover:scale-105 transition active:scale-95 group shadow-lg"
            >
              <div className="text-7xl mb-2 group-hover:bounce">{animal.icon}</div>
              <p className="text-2xl font-bold text-orange-600">{animal.name}</p>
              <p className="text-gray-400 font-bold">Tap for Sound! 🔊</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Learn;
