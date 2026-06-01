import React, { useState, useEffect } from 'react';

interface SpellingBeeProps {
    onBack: () => void;
    onWin: () => void;
}

type Difficulty = 'easy' | 'medium' | 'hard';

interface Word {
    word: string;
    hint: string;
    scrambled: string;
}

const WORDS = {
    easy: [
        { word: 'CAT', hint: '🐱 A pet that says meow' },
        { word: 'DOG', hint: '🐕 A pet that barks' },
        { word: 'SUN', hint: '☀️ Shines in the sky' },
        { word: 'MOON', hint: '🌙 Shines at night' },
        { word: 'STAR', hint: '⭐ Twinkles in the sky' },
        { word: 'TREE', hint: '🌳 Has leaves and branches' },
        { word: 'FISH', hint: '🐟 Swims in water' },
        { word: 'BIRD', hint: '🐦 Flies in the sky' },
        { word: 'BOOK', hint: '📚 We read this' },
        { word: 'BALL', hint: '⚽ We play with this' },
    ],
    medium: [
        { word: 'ELEPHANT', hint: '🐘 Largest land animal' },
        { word: 'RAINBOW', hint: '🌈 Colorful arc in sky' },
        { word: 'BUTTERFLY', hint: '🦋 Beautiful flying insect' },
        { word: 'MOUNTAIN', hint: '⛰️ Very tall landform' },
        { word: 'COMPUTER', hint: '💻 Machine for work' },
        { word: 'BICYCLE', hint: '🚲 Two-wheeled vehicle' },
        { word: 'UMBRELLA', hint: '☂️ Used in rain' },
        { word: 'PENCIL', hint: '✏️ Used for writing' },
        { word: 'GARDEN', hint: '🌻 Place with flowers' },
        { word: 'TEACHER', hint: '👨‍🏫 Helps us learn' },
    ],
    hard: [
        { word: 'BEAUTIFUL', hint: '✨ Very pretty' },
        { word: 'ADVENTURE', hint: '🗺️ Exciting journey' },
        { word: 'CHOCOLATE', hint: '🍫 Sweet brown treat' },
        { word: 'DINOSAUR', hint: '🦕 Ancient reptile' },
        { word: 'FANTASTIC', hint: '🌟 Extremely good' },
        { word: 'LIBRARY', hint: '📖 Place with many books' },
        { word: 'MUSICIAN', hint: '🎵 Person who plays music' },
        { word: 'SCIENTIST', hint: '🔬 Studies science' },
        { word: 'WONDERFUL', hint: '🎊 Amazing and great' },
        { word: 'CELEBRATE', hint: '🎉 Party and have fun' },
    ],
};

const SpellingBee: React.FC<SpellingBeeProps> = ({ onBack, onWin }) => {
    const [difficulty, setDifficulty] = useState<Difficulty>('easy');
    const [currentWord, setCurrentWord] = useState<Word | null>(null);
    const [userInput, setUserInput] = useState('');
    const [score, setScore] = useState(0);
    const [wordsCompleted, setWordsCompleted] = useState(0);
    const [message, setMessage] = useState('');
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [gameStarted, setGameStarted] = useState(false);
    const [usedWords, setUsedWords] = useState<string[]>([]);

    const scrambleWord = (word: string): string => {
        const arr = word.split('');
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join('');
    };

    const getNewWord = (diff: Difficulty) => {
        const availableWords = WORDS[diff].filter(w => !usedWords.includes(w.word));

        if (availableWords.length === 0) {
            setUsedWords([]);
            return WORDS[diff][Math.floor(Math.random() * WORDS[diff].length)];
        }

        const wordData = availableWords[Math.floor(Math.random() * availableWords.length)];
        setUsedWords(prev => [...prev, wordData.word]);

        return {
            ...wordData,
            scrambled: scrambleWord(wordData.word),
        };
    };

    const startGame = (diff: Difficulty) => {
        setDifficulty(diff);
        setGameStarted(true);
        setScore(0);
        setWordsCompleted(0);
        setMessage('');
        setIsCorrect(null);
        setUserInput('');
        setUsedWords([]);
        setCurrentWord(getNewWord(diff));
    };

    const handleSubmit = () => {
        if (!currentWord || !userInput.trim()) return;

        const correct = userInput.toUpperCase() === currentWord.word;
        setIsCorrect(correct);

        if (correct) {
            setScore(prev => prev + 10);
            setMessage('🎉 Perfect Spelling!');
        } else {
            setMessage(`❌ Correct: ${currentWord.word}`);
        }

        setTimeout(() => {
            const newWordsCompleted = wordsCompleted + 1;
            setWordsCompleted(newWordsCompleted);

            if (newWordsCompleted >= 10) {
                if (score >= 70) {
                    onWin();
                }
            } else {
                setCurrentWord(getNewWord(difficulty));
                setUserInput('');
                setMessage('');
                setIsCorrect(null);
            }
        }, 2000);
    };

    const getDifficultyLabel = (diff: Difficulty) => {
        if (diff === 'easy') return 'Class 1-2 (Easy)';
        if (diff === 'medium') return 'Class 3-4 (Medium)';
        return 'Class 5 (Hard)';
    };

    return (
        <div className="text-center">
            <h1 className="text-4xl font-black mb-4 text-purple-600">🐝 Spelling Bee!</h1>

            {!gameStarted ? (
                <div className="space-y-6">
                    <p className="text-xl font-bold text-gray-700 mb-6">
                        Choose your level:
                    </p>

                    <div className="space-y-4">
                        <button
                            onClick={() => startGame('easy')}
                            className="w-full bg-gradient-to-r from-green-400 to-blue-400 text-white px-8 py-6 rounded-3xl text-2xl font-black shadow-lg hover:scale-105 active:scale-95 transition transform border-4 border-white"
                        >
                            🟢 Easy (Class 1-2)<br />
                            <span className="text-lg">3-4 Letter Words</span>
                        </button>

                        <button
                            onClick={() => startGame('medium')}
                            className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-8 py-6 rounded-3xl text-2xl font-black shadow-lg hover:scale-105 active:scale-95 transition transform border-4 border-white"
                        >
                            🟡 Medium (Class 3-4)<br />
                            <span className="text-lg">6-8 Letter Words</span>
                        </button>

                        <button
                            onClick={() => startGame('hard')}
                            className="w-full bg-gradient-to-r from-red-400 to-pink-400 text-white px-8 py-6 rounded-3xl text-2xl font-black shadow-lg hover:scale-105 active:scale-95 transition transform border-4 border-white"
                        >
                            🔴 Hard (Class 5)<br />
                            <span className="text-lg">9+ Letter Words</span>
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex justify-between items-center mb-6 bg-gradient-to-r from-purple-200 to-pink-200 p-4 rounded-2xl">
                        <div className="text-lg font-bold text-purple-700">
                            Score: <span className="text-2xl">{score}</span>
                        </div>
                        <div className="text-lg font-bold text-pink-700">
                            Word: <span className="text-2xl">{wordsCompleted + 1}/10</span>
                        </div>
                    </div>

                    <div className="mb-4 p-3 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-2xl">
                        <p className="text-lg font-bold text-orange-800">
                            {getDifficultyLabel(difficulty)}
                        </p>
                    </div>

                    {message && (
                        <div className={`mb-6 p-4 rounded-2xl animate-bounce ${isCorrect
                                ? 'bg-gradient-to-r from-green-300 to-blue-300'
                                : 'bg-gradient-to-r from-red-300 to-orange-300'
                            }`}>
                            <p className="text-3xl font-black">{message}</p>
                        </div>
                    )}

                    {currentWord && wordsCompleted < 10 && (
                        <>
                            <div className="mb-6 p-6 bg-gradient-to-br from-blue-200 to-purple-200 rounded-3xl border-4 border-blue-400">
                                <p className="text-2xl font-bold text-gray-700 mb-3">
                                    {currentWord.hint}
                                </p>
                                <p className="text-5xl font-black text-purple-800 tracking-widest">
                                    {currentWord.scrambled}
                                </p>
                                <p className="text-sm text-gray-600 mt-2">
                                    (Unscramble the letters)
                                </p>
                            </div>

                            <div className="mb-6">
                                <input
                                    type="text"
                                    value={userInput}
                                    onChange={(e) => setUserInput(e.target.value.toUpperCase())}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                                    disabled={isCorrect !== null}
                                    placeholder="Type your answer..."
                                    className="w-full p-6 text-3xl font-black text-center rounded-2xl border-4 border-purple-400 focus:border-purple-600 focus:outline-none uppercase"
                                    autoFocus
                                />
                            </div>

                            <button
                                onClick={handleSubmit}
                                disabled={!userInput.trim() || isCorrect !== null}
                                className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-12 py-5 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                ✓ Check Answer
                            </button>
                        </>
                    )}

                    {wordsCompleted >= 10 && (
                        <div className="mb-6 p-6 bg-gradient-to-r from-green-300 to-blue-300 rounded-3xl animate-bounce">
                            <p className="text-4xl font-black text-green-800 mb-2">
                                {score >= 70 ? '🎉 Spelling Champion! 🎉' : '👍 Good Effort! 👍'}
                            </p>
                            <p className="text-2xl font-bold text-green-700">
                                Final Score: {score}/100
                            </p>
                            {score >= 70 && (
                                <p className="text-xl font-bold text-green-600 mt-2">
                                    🏆 You're a Spelling Star! 🏆
                                </p>
                            )}
                        </div>
                    )}
                </>
            )}

            <div className="flex gap-4 justify-center mt-6">
                {(wordsCompleted >= 10 || gameStarted) && (
                    <button
                        onClick={() => setGameStarted(false)}
                        className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-8 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                    >
                        🔄 New Game
                    </button>
                )}
                <button
                    onClick={onBack}
                    className="bg-gradient-to-r from-red-400 to-pink-400 text-white px-8 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                >
                    ← Back
                </button>
            </div>
        </div>
    );
};

export default SpellingBee;
