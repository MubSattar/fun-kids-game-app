
import React, { useState, useEffect } from 'react';
import { Screen, Sticker } from './types';
import Home from './components/Home';
import Learn from './components/Learn';
import GameMenu from './components/GameMenu';
import Quiz from './components/Quiz';
import MusicRoom from './components/MusicRoom';
import StickerBook from './components/StickerBook';
import AlphabetGame from './components/Games/AlphabetGame';
import NumberGame from './components/Games/NumberGame';
import ColorGame from './components/Games/ColorGame';
import ShadowMatch from './components/Games/ShadowMatch';
import BalloonPop from './components/Games/BalloonPop';
import AnimalSoundsGame from './components/Games/AnimalSoundsGame';
import OddOneOut from './components/Games/OddOneOut';
import ShapeMatch from './components/Games/ShapeMatch';
import ABCKaraoke from './components/ABCKaraoke';
import NumberBeat from './components/Games/NumberBeat';
import AnimalJive from './components/Games/AnimalJive';
import MemoryMatch from './components/Games/MemoryMatch';
import FruitSlice from './components/Games/FruitSlice';
import CatchStars from './components/Games/CatchStars';
import DrawingBoard from './components/Games/DrawingBoard';
import CountingStars from './components/Games/CountingStars';
import RhymeTime from './components/Games/RhymeTime';
import EmotionMatch from './components/Games/EmotionMatch';
import MathQuiz from './components/Games/MathQuiz';
import SpellingBee from './components/Games/SpellingBee';
import { sounds } from './utils/SoundManager';

const ALL_STICKERS: Sticker[] = [
  { id: '1', emoji: '🦖', name: 'Dino Friend', unlocked: false },
  { id: '2', emoji: '🚀', name: 'Space Rocket', unlocked: false },
  { id: '3', emoji: '🦄', name: 'Magic Unicorn', unlocked: false },
  { id: '4', emoji: '🍦', name: 'Sweet Cream', unlocked: false },
  { id: '5', emoji: '🎈', name: 'Party Pop', unlocked: false },
  { id: '6', emoji: '🏎️', name: 'Fast Car', unlocked: false },
  { id: '7', emoji: '🐼', name: 'Cuddly Panda', unlocked: false },
  { id: '8', emoji: '🛸', name: 'UFO Pilot', unlocked: false },
];

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [isMuted, setIsMuted] = useState(true);
  const [stars, setStars] = useState(0);
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);

  const toggleMusic = () => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
    sounds.playSound('click');
  };

  const navigateTo = (screen: Screen) => {
    sounds.playSound('click');
    setCurrentScreen(screen);
  };

  const addStar = (count: number = 1) => {
    setStars(prev => prev + count);
    const stickerIndex = Math.floor((stars + count) / 20);
    if (stickerIndex > 0 && stickerIndex <= ALL_STICKERS.length) {
      const sticker = ALL_STICKERS[stickerIndex - 1];
      if (!unlockedIds.includes(sticker.id)) {
        setUnlockedIds(prev => [...prev, sticker.id]);
        sounds.playSound('win');
      }
    }
  };

  const resetProgress = () => {
    if (window.confirm('🔄 Kya aap sach mein apne saare stars aur stickers reset karna chahte hain?')) {
      setStars(0);
      setUnlockedIds([]);
      sounds.playSound('click');
    }
  };

  const renderScreen = () => {
    const backToMenu = () => navigateTo('games');
    const backToHome = () => navigateTo('home');
    const backToMusic = () => navigateTo('music-room');

    switch (currentScreen) {
      case 'home': return <Home onNavigate={navigateTo} />;
      case 'learn': return <Learn onBack={backToHome} />;
      case 'games': return <GameMenu onNavigate={navigateTo} onBack={backToHome} />;
      case 'quiz': return <Quiz onBack={backToHome} onWin={(s) => addStar(s)} />;
      case 'music-room': return <MusicRoom onNavigate={navigateTo} onBack={backToHome} />;
      case 'sticker-book': return <StickerBook onBack={backToHome} stickers={ALL_STICKERS} unlockedIds={unlockedIds} />;
      case 'alphabet-game': return <AlphabetGame onBack={backToMenu} onWin={() => addStar(5)} />;
      case 'number-game': return <NumberGame onBack={backToMenu} onWin={() => addStar(3)} />;
      case 'color-game': return <ColorGame onBack={backToMenu} onWin={() => addStar(3)} />;
      case 'shadow-match': return <ShadowMatch onBack={backToMenu} onWin={() => addStar(5)} />;
      case 'balloon-pop': return <BalloonPop onBack={backToMenu} onWin={() => addStar(4)} />;
      case 'animal-sounds': return <AnimalSoundsGame onBack={backToMenu} onWin={() => addStar(4)} />;
      case 'odd-one-out': return <OddOneOut onBack={backToMenu} onWin={() => addStar(6)} />;
      case 'shape-match': return <ShapeMatch onBack={backToMenu} onWin={() => addStar(4)} />;
      case 'abc-karaoke': return <ABCKaraoke onBack={backToMusic} onWin={() => addStar(10)} />;
      case 'number-beat': return <NumberBeat onBack={backToMusic} onWin={() => addStar(8)} />;
      case 'animal-jive': return <AnimalJive onBack={backToMusic} onWin={() => addStar(8)} />;
      case 'memory-match': return <MemoryMatch onBack={backToMenu} onWin={() => addStar(7)} />;
      case 'fruit-slice': return <FruitSlice onBack={backToMenu} onWin={() => addStar(5)} />;
      case 'puzzle-game': return <CatchStars onBack={backToMenu} onWin={() => addStar(6)} />;
      case 'drawing-board': return <DrawingBoard onBack={backToMenu} onWin={() => addStar(10)} />;
      case 'counting-stars': return <CountingStars onBack={backToMenu} onWin={() => addStar(3)} />;
      case 'rhyme-time': return <RhymeTime onBack={backToMenu} onWin={() => addStar(8)} />;
      case 'emotion-match': return <EmotionMatch onBack={backToMenu} onWin={() => addStar(6)} />;
      case 'math-quiz': return <MathQuiz onBack={backToMenu} onWin={() => addStar(10)} />;
      case 'spelling-bee': return <SpellingBee onBack={backToMenu} onWin={() => addStar(10)} />;
      default: return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 transition-all duration-500 bg-gradient-to-br from-blue-100 via-pink-100 to-yellow-100">

      <div className="fixed top-4 left-4 right-4 z-50 flex justify-between items-center pointer-events-none">
        <div className="bg-white px-6 py-2 rounded-full shadow-lg border-4 border-yellow-400 pointer-events-auto flex items-center gap-2 transform hover:scale-110 transition">
          <span className="text-2xl">⭐</span>
          <span className="text-2xl font-black text-yellow-600">{stars}</span>
        </div>

        <div className="flex gap-2 pointer-events-auto">
          <button
            onClick={() => navigateTo('sticker-book')}
            className="bg-white p-3 rounded-full shadow-lg text-2xl hover:scale-110 transition active:scale-90 border-4 border-pink-400"
          >
            📖
          </button>
          <button
            onClick={toggleMusic}
            className="bg-white p-3 rounded-full shadow-lg text-2xl hover:scale-110 transition active:scale-90 border-4 border-blue-400"
          >
            {isMuted ? '🔇' : '🎵'}
          </button>
          <button
            onClick={resetProgress}
            className="bg-white p-3 rounded-full shadow-lg text-2xl hover:scale-110 transition active:scale-90 border-4 border-red-400"
            title="Reset Progress"
          >
            🔄
          </button>
        </div>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden border-8 border-yellow-300 relative mt-12 mb-8">
        <div className="relative z-10 p-6 md:p-10">
          {renderScreen()}
        </div>
      </div>
    </div>
  );
};

export default App;
