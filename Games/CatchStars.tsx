import React, { useState, useEffect, useRef } from 'react';

interface Star {
    id: number;
    x: number;
    y: number;
    speed: number;
    emoji: string;
    points: number;
}

interface CatchStarsProps {
    onBack: () => void;
    onWin: () => void;
}

const STAR_EMOJIS = [
    { emoji: '⭐', points: 10 },
    { emoji: '🌟', points: 15 },
    { emoji: '✨', points: 20 },
    { emoji: '💫', points: 25 },
];

const ENCOURAGING_MESSAGES = [
    '🎉 Amazing!',
    '⭐ Superstar!',
    '🌟 Fantastic!',
    '💫 Brilliant!',
    '🎊 Wonderful!',
    '🏆 Champion!',
];

const CatchStars: React.FC<CatchStarsProps> = ({ onBack, onWin }) => {
    const [stars, setStars] = useState<Star[]>([]);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [message, setMessage] = useState('');
    const gameAreaRef = useRef<HTMLDivElement>(null);
    const starIdCounter = useRef(0);

    useEffect(() => {
        if (!isPlaying || gameOver) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setGameOver(true);
                    setIsPlaying(false);
                    if (score >= 100) {
                        onWin();
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isPlaying, gameOver, score, onWin]);

    useEffect(() => {
        if (!isPlaying || gameOver) return;

        const spawnInterval = setInterval(() => {
            spawnStar();
        }, 1000);

        return () => clearInterval(spawnInterval);
    }, [isPlaying, gameOver]);

    useEffect(() => {
        if (!isPlaying || gameOver) return;

        const moveInterval = setInterval(() => {
            setStars(prevStars => {
                return prevStars
                    .map(star => ({ ...star, y: star.y + star.speed }))
                    .filter(star => star.y < 500);
            });
        }, 50);

        return () => clearInterval(moveInterval);
    }, [isPlaying, gameOver]);

    const spawnStar = () => {
        const randomStar = STAR_EMOJIS[Math.floor(Math.random() * STAR_EMOJIS.length)];
        const newStar: Star = {
            id: starIdCounter.current++,
            x: Math.random() * 80 + 10,
            y: 0,
            speed: Math.random() * 3 + 2,
            emoji: randomStar.emoji,
            points: randomStar.points,
        };
        setStars(prev => [...prev, newStar]);
    };

    const catchStar = (starId: number) => {
        const caughtStar = stars.find(s => s.id === starId);
        if (caughtStar) {
            setScore(prev => prev + caughtStar.points);
            setStars(prev => prev.filter(s => s.id !== starId));

            const randomMessage = ENCOURAGING_MESSAGES[Math.floor(Math.random() * ENCOURAGING_MESSAGES.length)];
            setMessage(randomMessage);
            setTimeout(() => setMessage(''), 1000);
        }
    };

    const startGame = () => {
        setStars([]);
        setScore(0);
        setTimeLeft(30);
        setIsPlaying(true);
        setGameOver(false);
        setMessage('');
        starIdCounter.current = 0;
    };

    return (
        <div className="text-center">
            <h1 className="text-4xl font-black mb-4 text-purple-600">⭐ Catch the Stars!</h1>

            <div className="flex justify-between items-center mb-4 bg-gradient-to-r from-purple-200 to-pink-200 p-4 rounded-2xl">
                <div className="text-xl font-bold text-purple-700">
                    Score: <span className="text-3xl">{score}</span>
                </div>
                <div className="text-xl font-bold text-pink-700">
                    Time: <span className="text-3xl">{timeLeft}s</span>
                </div>
            </div>

            {message && (
                <div className="mb-4 p-4 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-2xl animate-bounce">
                    <p className="text-3xl font-black text-orange-800">{message}</p>
                </div>
            )}

            {!isPlaying && !gameOver && (
                <div className="mb-6">
                    <p className="text-lg font-bold text-gray-700 mb-4">
                        🎯 Tap the falling stars to catch them!<br />
                        ⏰ You have 30 seconds!<br />
                        🏆 Score 100+ points to win!
                    </p>
                    <button
                        onClick={startGame}
                        className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-10 py-5 rounded-full text-3xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                    >
                        🚀 Start Game!
                    </button>
                </div>
            )}

            {isPlaying && (
                <div
                    ref={gameAreaRef}
                    className="relative bg-gradient-to-b from-blue-900 via-purple-900 to-pink-900 rounded-3xl overflow-hidden mb-6 border-8 border-yellow-300"
                    style={{ height: '500px' }}
                >
                    {stars.map(star => (
                        <button
                            key={star.id}
                            onClick={() => catchStar(star.id)}
                            className="absolute text-5xl hover:scale-125 active:scale-150 transition-transform cursor-pointer animate-pulse"
                            style={{
                                left: `${star.x}%`,
                                top: `${star.y}px`,
                                transform: 'translate(-50%, -50%)',
                            }}
                        >
                            {star.emoji}
                        </button>
                    ))}
                </div>
            )}

            {gameOver && (
                <div className="mb-6 p-6 bg-gradient-to-r from-green-300 to-blue-300 rounded-3xl animate-bounce">
                    <p className="text-4xl font-black text-green-800 mb-2">
                        {score >= 100 ? '🎉 You Won! 🎉' : '⭐ Good Try! ⭐'}
                    </p>
                    <p className="text-2xl font-bold text-green-700">
                        Final Score: {score} points!
                    </p>
                    {score >= 100 && (
                        <p className="text-xl font-bold text-green-600 mt-2">
                            🏆 You're a Star Champion! 🏆
                        </p>
                    )}
                </div>
            )}

            <div className="flex gap-4 justify-center">
                {(gameOver || !isPlaying) && (
                    <button
                        onClick={startGame}
                        className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-8 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                    >
                        {gameOver ? '🔄 Play Again' : '🎮 Start'}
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

export default CatchStars;
