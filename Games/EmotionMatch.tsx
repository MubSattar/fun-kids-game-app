
import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/SoundManager';
import CelebrationEffect from '../CelebrationEffect';
import PointsPopup from '../PointsPopup';

// Easy Level - Basic emotions
const easyEmotions = [
    { emotion: 'Happy', emoji: '😊', description: 'When you smile and feel good!' },
    { emotion: 'Sad', emoji: '😢', description: 'When you feel like crying' },
    { emotion: 'Angry', emoji: '😠', description: 'When you feel mad' },
    { emotion: 'Surprised', emoji: '😲', description: 'When something unexpected happens!' },
];

// Medium Level - More emotions
const mediumEmotions = [
    { emotion: 'Excited', emoji: '🤩', description: 'When you are very happy about something!' },
    { emotion: 'Sleepy', emoji: '😴', description: 'When you feel tired' },
    { emotion: 'Silly', emoji: '🤪', description: 'When you want to be funny!' },
    { emotion: 'Loved', emoji: '🥰', description: 'When you feel warm and cared for' },
    { emotion: 'Scared', emoji: '😨', description: 'When you feel afraid' },
];

// Hard Level - Complex emotions
const hardEmotions = [
    { emotion: 'Proud', emoji: '😌', description: 'When you did something great!' },
    { emotion: 'Confused', emoji: '😕', description: 'When you don\'t understand something' },
    { emotion: 'Shy', emoji: '😳', description: 'When you feel nervous around people' },
    { emotion: 'Brave', emoji: '💪', description: 'When you are strong and fearless!' },
    { emotion: 'Calm', emoji: '😊', description: 'When you feel peaceful and relaxed' },
    { emotion: 'Curious', emoji: '🤔', description: 'When you want to learn more!' },
];

interface EmotionMatchProps {
    onBack: () => void;
    onWin: () => void;
}

const EmotionMatch: React.FC<EmotionMatchProps> = ({ onBack, onWin }) => {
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
        if (!difficulty) return easyEmotions;
        switch (difficulty) {
            case 'easy': return easyEmotions;
            case 'medium': return mediumEmotions;
            case 'hard': return hardEmotions;
        }
    };

    const getAllEmotions = () => {
        return [...easyEmotions, ...mediumEmotions, ...hardEmotions];
    };

    const getPointsForDifficulty = () => {
        switch (difficulty) {
            case 'easy': return 6;
            case 'medium': return 10;
            case 'hard': return 15;
            default: return 6;
        }
    };

    const generateLevel = () => {
        if (!difficulty) return;
        const items = getItemsForDifficulty();
        const allEmotions = getAllEmotions();
        const currentItem = items[currentLevel % items.length];
        const numOptions = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 3 : 4;

        const others = allEmotions
            .filter((e) => e.emotion !== currentItem.emotion)
            .sort(() => 0.5 - Math.random())
            .slice(0, numOptions - 1)
            .map((e) => e.emotion);

        setOptions([currentItem.emotion, ...others].sort(() => 0.5 - Math.random()));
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

        if (choice === currentItem.emotion) {
            const points = getPointsForDifficulty();
            setScore(score + points);
            sounds.playSound('clapping');
            speak(`Yes! This is ${currentItem.emotion}!`);
            setFeedback(`Great! This is ${currentItem.emotion}! 💖`);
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
                        speak("Wonderful! Ready for Medium Level with new emotions?");
                        alert(`🎉 Easy Level Complete! Score: ${score + points}\n\nReady for Medium Level with different feelings?`);
                        setDifficulty('medium');
                        setCurrentLevel(0);
                    } else if (difficulty === 'medium') {
                        speak("Amazing! Ready for Hard Level with complex emotions?");
                        alert(`🌟 Medium Level Complete! Score: ${score + points}\n\nReady for Hard Level?`);
                        setDifficulty('hard');
                        setCurrentLevel(0);
                    } else {
                        speak("Wow! You understand emotions so well!");
                        alert(`🏆 FANTASTIC! You completed ALL levels!\n\nFinal Score: ${score + points} ⭐`);
                        onBack();
                    }
                }
            }, 2500);
        } else {
            sounds.playSound('wrong');
            speak("Try again!");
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
                    <h2 className="text-3xl text-orange-500 font-bold">Emotion Match</h2>
                    <div className="w-8"></div>
                </div>

                <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-10 rounded-[50px] border-4 border-orange-300 shadow-xl">
                    <h3 className="text-4xl mb-6 font-black text-orange-600">Choose Your Level!</h3>
                    <div className="text-8xl mb-6">😊</div>

                    <div className="space-y-4">
                        <button
                            onClick={() => startGame('easy')}
                            className="w-full bg-gradient-to-r from-green-400 to-green-500 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
                        >
                            🌱 Easy (Basic Feelings) - 6 Points Each
                        </button>
                        <button
                            onClick={() => startGame('medium')}
                            className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
                        >
                            ⭐ Medium (More Feelings) - 10 Points Each
                        </button>
                        <button
                            onClick={() => startGame('hard')}
                            className="w-full bg-gradient-to-r from-red-400 to-pink-500 text-white text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:scale-105 transition-all border-4 border-white"
                        >
                            🔥 Hard (Complex Feelings) - 15 Points Each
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
                    <h2 className="text-3xl text-orange-500 font-bold">Emotion Match</h2>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-bold text-pink-600 uppercase">{difficulty} Level</span>
                        <span className="text-xl">⭐ {score}</span>
                    </div>
                </div>
                <div className="w-8"></div>
            </div>

            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden border-2 border-white shadow-inner">
                <div className="bg-gradient-to-r from-orange-400 to-pink-400 h-full transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>

            <div className="bg-orange-50 p-10 rounded-[50px] border-4 border-orange-200 shadow-inner">
                <p className="text-2xl text-gray-600 mb-4 font-bold">What emotion is this?</p>
                <div className="text-9xl mb-6 bounce">{currentItem.emoji}</div>
                <p className="text-lg text-orange-600 font-semibold italic">{currentItem.description}</p>
            </div>

            <div className={`grid gap-4 ${options.length === 2 ? 'grid-cols-2' : options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                {options.map((opt) => (
                    <button
                        key={opt}
                        onClick={() => handleChoice(opt)}
                        className="bg-white border-4 border-orange-400 text-orange-600 text-2xl p-6 rounded-[30px] font-bold shadow-lg hover:bg-orange-400 hover:text-white transition-all wiggle active:scale-90"
                    >
                        {opt}
                    </button>
                ))}
            </div>

            {feedback && (
                <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50 p-4">
                    <div className="flex flex-col items-center gap-6 text-center max-w-sm font-bold text-orange-600 p-10 bg-orange-100 rounded-[50px] border-8 border-orange-500 shadow-2xl">
                        <span className="text-3xl md:text-5xl bounce">{feedback}</span>
                        <span className="text-9xl animate-pulse">💖</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmotionMatch;
