import React, { useState, useEffect, useRef } from 'react';

interface Fruit {
    id: number;
    emoji: string;
    x: number;
    y: number;
    speed: number;
    sliced: boolean;
}

interface FruitSliceProps {
    onBack: () => void;
    onWin: () => void;
}

const FRUITS = ['🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍑', '🥝', '🍍'];

const FruitSlice: React.FC<FruitSliceProps> = ({ onBack, onWin }) => {
    const [fruits, setFruits] = useState<Fruit[]>([]);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isGameOver, setIsGameOver] = useState(false);
    const gameAreaRef = useRef<HTMLDivElement>(null);
    const nextIdRef = useRef(0);

    useEffect(() => {
        const timer = setInterval(() => {
            if (timeLeft > 0 && !isGameOver) {
                setTimeLeft(prev => prev - 1);
            } else if (timeLeft === 0) {
                setIsGameOver(true);
                if (score >= 20) {
                    onWin();
                }
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, isGameOver, score, onWin]);

    useEffect(() => {
        if (isGameOver) return;

        const spawnInterval = setInterval(() => {
            spawnFruit();
        }, 1000);

        return () => clearInterval(spawnInterval);
    }, [isGameOver]);

    useEffect(() => {
        if (isGameOver) return;

        const moveInterval = setInterval(() => {
            setFruits(prev =>
                prev
                    .map(fruit => ({ ...fruit, y: fruit.y - fruit.speed }))
                    .filter(fruit => fruit.y > -100 && !fruit.sliced)
            );
        }, 50);

        return () => clearInterval(moveInterval);
    }, [isGameOver]);

    const spawnFruit = () => {
        const newFruit: Fruit = {
            id: nextIdRef.current++,
            emoji: FRUITS[Math.floor(Math.random() * FRUITS.length)],
            x: Math.random() * 80 + 10,
            y: 100,
            speed: Math.random() * 2 + 1,
            sliced: false
        };
        setFruits(prev => [...prev, newFruit]);
    };

    const sliceFruit = (id: number) => {
        setFruits(prev =>
            prev.map(fruit =>
                fruit.id === id ? { ...fruit, sliced: true } : fruit
            )
        );
        setScore(prev => prev + 1);
    };

    const resetGame = () => {
        setFruits([]);
        setScore(0);
        setTimeLeft(30);
        setIsGameOver(false);
        nextIdRef.current = 0;
    };

    return (
        <div className="text-center">
            <h1 className="text-4xl font-black mb-4 text-orange-600">🔪 Fruit Slice!</h1>

            <div className="flex justify-between items-center mb-4 bg-gradient-to-r from-orange-200 to-red-200 p-4 rounded-2xl">
                <div className="text-xl font-bold text-orange-700">
                    Score: <span className="text-3xl">{score}</span>
                </div>
                <div className="text-xl font-bold text-red-700">
                    Time: <span className="text-3xl">{timeLeft}s</span>
                </div>
            </div>

            <div
                ref={gameAreaRef}
                className="relative bg-gradient-to-b from-sky-200 to-green-200 rounded-3xl border-4 border-orange-400 overflow-hidden mb-4"
                style={{ height: '400px' }}
            >
                {fruits.map(fruit => (
                    <button
                        key={fruit.id}
                        onClick={() => sliceFruit(fruit.id)}
                        className={`
              absolute text-6xl transition-all duration-100 transform hover:scale-125 active:scale-75
              ${fruit.sliced ? 'opacity-0' : 'opacity-100'}
            `}
                        style={{
                            left: `${fruit.x}%`,
                            bottom: `${fruit.y}%`,
                            transform: fruit.sliced ? 'rotate(180deg) scale(0)' : 'rotate(0deg)'
                        }}
                    >
                        {fruit.emoji}
                    </button>
                ))}

                {fruits.length === 0 && !isGameOver && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <p className="text-3xl font-bold text-gray-600">Tap the fruits! 👆</p>
                    </div>
                )}
            </div>

            {isGameOver && (
                <div className="mb-4 p-6 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-3xl">
                    <p className="text-4xl font-black text-orange-800 mb-2">
                        {score >= 20 ? '🎉 Amazing! 🎉' : '⏰ Time\'s Up!'}
                    </p>
                    <p className="text-2xl font-bold text-orange-700">Final Score: {score}</p>
                </div>
            )}

            <div className="flex gap-4 justify-center">
                <button
                    onClick={resetGame}
                    className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-8 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                >
                    🔄 Play Again
                </button>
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

export default FruitSlice;
