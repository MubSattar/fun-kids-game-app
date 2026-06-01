
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';
import CelebrationEffect from '../CelebrationEffect';
import PointsPopup from '../PointsPopup';

// Easy Level - Simple rhymes
const easyRhymes = [
    { word: 'Cat', rhymes: ['Hat', 'Bat', 'Mat'], wrong: ['Dog', 'Sun', 'Car'], emoji: '🐱' },
    { word: 'Sun', rhymes: ['Run', 'Fun', 'Bun'], wrong: ['Moon', 'Star', 'Sky'], emoji: '☀️' },
    { word: 'Tree', rhymes: ['Bee', 'Sea', 'Key'], wrong: ['Leaf', 'Bird', 'Wood'], emoji: '🌳' },
];

// Medium Level - Intermediate rhymes
const mediumRhymes = [
    { word: 'Ball', rhymes: ['Wall', 'Fall', 'Call'], wrong: ['Toy', 'Game', 'Play'], emoji: '⚽' },
    { word: 'Star', rhymes: ['Car', 'Far', 'Jar'], wrong: ['Moon', 'Sky', 'Night'], emoji: '⭐' },
    { word: 'Rain', rhymes: ['Train', 'Pain', 'Gain'], wrong: ['Water', 'Cloud', 'Storm'], emoji: '🌧️' },
    { word: 'Book', rhymes: ['Look', 'Cook', 'Hook'], wrong: ['Read', 'Page', 'Story'], emoji: '📚' },
];

// Hard Level - Advanced rhymes
const hardRhymes = [
    { word: 'Frog', rhymes: ['Dog', 'Log', 'Fog'], wrong: ['Pond', 'Jump', 'Green'], emoji: '🐸' },
    { word: 'Night', rhymes: ['Light', 'Bright', 'Flight'], wrong: ['Dark', 'Moon', 'Sleep'], emoji: '🌙' },
    { word: 'Bear', rhymes: ['Hair', 'Care', 'Share'], wrong: ['Honey', 'Forest', 'Brown'], emoji: '🐻' },
    { word: 'Cake', rhymes: ['Lake', 'Make', 'Bake'], wrong: ['Sweet', 'Party', 'Yummy'], emoji: '🎂' },
    { word: 'Flower', rhymes: ['Power', 'Tower', 'Shower'], wrong: ['Garden', 'Petal', 'Bloom'], emoji: '🌸' },
];

interface RhymeTimeProps {
    onBack: () => void;
    onWin: () => void;
}

const RhymeTime: React.FC<RhymeTimeProps> = ({ onBack, onWin }) => {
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
        if (!difficulty) return easyRhymes;
        switch (difficulty) {
            case 'easy': return easyRhymes;
            case 'medium': return mediumRhymes;
            case 'hard': return hardRhymes;
        }
    };

    const getPointsForDifficulty = () => {
        switch (difficulty) {
            case 'easy': return 8;
            case 'medium': return 12;
            case 'hard': return 18;
            default: return 8;
        }
    };

    const generateLevel = () => {
        if (!difficulty) return;
        const items = getItemsForDifficulty();
        const currentItem = items[currentLevel % items.length];
        const numOptions = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 3 : 4;

        const correctRhyme = currentItem.rhymes[Math.floor(Math.random() * currentItem.rhymes.length)];
        const wrongOnes = [...currentItem.wrong, ...currentItem.rhymes.filter(r => r !== correctRhyme)]
            .sort(() => 0.5 - Math.random())
            .slice(0, numOptions - 1);

        setOptions([correctRhyme, ...wrongOnes].sort(() => 0.5 - Math.random()));
    };

    const speak = (text: string) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.85;
        utterance.pitch = 1.2;
        window.speechSynthesis.speak(utterance);
    };

    const handleChoice = (choice: string) => {
        const items = getItemsForDifficulty();
        const currentItem = items[currentLevel % items.length];

        if (currentItem.rhymes.includes(choice)) {
            const points = getPointsForDifficulty();
            setScore(score + points);
            sounds.playSound('clapping');
            speak(`Yes! ${choice} rhymes with ${currentItem.word}!`);
            setFeedback(`Perfect! ${choice} rhymes with ${currentItem.word}! 🎵`);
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
                        speak("Fantastic! Ready for Medium Level with new rhymes?");
                        alert(`🎉 Easy Level Complete! Score: ${score + points}\n\nReady for Medium Level with different words?`);
                        setDifficulty('medium');
                        setCurrentLevel(0);
                    } else if (difficulty === 'medium') {
                        speak("Superb! Ready for Hard Level with challenging rhymes?");
                        alert(`🌟 Medium Level Complete! Score: ${score + points}\n\nReady for Hard Level?`);
                        setDifficulty('hard');
                        setCurrentLevel(0);
                    } else {
                        speak("Wow! You are a Rhyme Master!");
                        alert(`🏆 AMAZING! You completed ALL levels!\n\nFinal Score: ${score + points} ⭐`);
                        onBack();
                    }
                }
            }, 2500);
        } else {
            sounds.playSound('wrong');
            speak("That doesn't rhyme. Try again!");
            setFeedback("Oops! That doesn't rhyme! 🤗");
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
                    <h2 className="text-3xl text-purple-500 font-bold">Rhyme Time</h2>
                    <div className="w-8"></div>
                </div>

                <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-10 rounded-[50px] border-4 border-purple-300 shadow-xl">
                    <h3 className="text-4xl mb-6 font-black text-purple-600">Choose Your Level!</h3>
                    <div className="text-8xl mb-6">🎵</div>

                    <div className="space-y-4">
                        <button
                            onClick={() => startGame('easy')}
                            className="w-full bg-gradient-to-r from-green-400 to-green-500 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
                        >
                            🌱 Easy (Simple Rhymes) - 8 Points Each
                        </button>
                        <button
                            onClick={() => startGame('medium')}
                            className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
                        >
                            ⭐ Medium (New Rhymes) - 12 Points Each
                        </button>
                        <button
                            onClick={() => startGame('hard')}
                            className="w-full bg-gradient-to-r from-red-400 to-pink-500 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
                        >
                            🔥 Hard (Tricky Rhymes) - 18 Points Each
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
            <CelebrationEffect show={showCelebration} type="hearts" />
            <PointsPopup points={getPointsForDifficulty()} show={showPoints} />

            <div className="flex items-center justify-between">
                <button onClick={() => { sounds.playSound('click'); setDifficulty(null); }} className="text-4xl hover:scale-110 transition">🔙</button>
                <div className="flex flex-col items-center">
                    <h2 className="text-3xl text-purple-500 font-bold">Rhyme Time</h2>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-bold text-pink-600 uppercase">{difficulty} Level</span>
                        <span className="text-xl">⭐ {score}</span>
                    </div>
                </div>
                <div className="w-8"></div>
            </div>

            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden border-2 border-white shadow-inner">
                <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-full transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>

            <div className="bg-purple-50 p-10 rounded-[50px] border-4 border-purple-200 shadow-inner">
                <p className="text-2xl text-gray-600 mb-4 font-bold">Find a word that rhymes with:</p>
                <div className="text-9xl mb-4 bounce">{currentItem.emoji}</div>
                <p className="text-6xl text-purple-600 font-black mb-2">{currentItem.word}</p>
                <p className="text-lg text-gray-500">Words that sound the same at the end!</p>
            </div>

            <div className={`grid gap-4 ${options.length === 2 ? 'grid-cols-2' : options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                {options.map((opt) => (
                    <button
                        key={opt}
                        onClick={() => handleChoice(opt)}
                        className="bg-white border-4 border-purple-400 text-purple-600 text-3xl p-6 rounded-[30px] font-bold shadow-lg hover:bg-purple-400 hover:text-white transition-all wiggle active:scale-90"
                    >
                        {opt}
                    </button>
                ))}
            </div>

            {feedback && (
                <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50 p-4">
                    <div className="flex flex-col items-center gap-6 text-center max-w-sm font-bold text-purple-600 p-10 bg-purple-100 rounded-[50px] border-8 border-purple-500 shadow-2xl">
                        <span className="text-3xl md:text-5xl bounce">{feedback}</span>
                        <span className="text-9xl animate-pulse">🎵</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RhymeTime;
