import React, { useState, useEffect } from 'react';

interface CountingStarsProps {
    onBack: () => void;
    onWin: () => void;
}

const CountingStars: React.FC<CountingStarsProps> = ({ onBack, onWin }) => {
    const [targetNumber, setTargetNumber] = useState(5);
    const [userAnswer, setUserAnswer] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
    const [level, setLevel] = useState(1);

    useEffect(() => {
        generateNewQuestion();
    }, []);

    const generateNewQuestion = () => {
        const maxNumber = Math.min(5 + level * 2, 20);
        const newTarget = Math.floor(Math.random() * maxNumber) + 1;
        setTargetNumber(newTarget);
        setUserAnswer(null);
        setFeedback(null);
    };

    const handleAnswer = (answer: number) => {
        setUserAnswer(answer);

        if (answer === targetNumber) {
            setFeedback('correct');
            setScore(prev => prev + 1);

            if ((score + 1) % 5 === 0) {
                setLevel(prev => prev + 1);
                onWin();
            }

            setTimeout(() => {
                generateNewQuestion();
            }, 1500);
        } else {
            setFeedback('wrong');
            setTimeout(() => {
                setFeedback(null);
                setUserAnswer(null);
            }, 1000);
        }
    };

    const renderStars = () => {
        return Array.from({ length: targetNumber }).map((_, index) => (
            <span
                key={index}
                className="text-5xl animate-pulse inline-block mx-1"
                style={{
                    animationDelay: `${index * 0.1}s`
                }}
            >
                ⭐
            </span>
        ));
    };

    const renderNumberButtons = () => {
        const maxOptions = Math.min(5 + level * 2, 20);
        const options: number[] = [targetNumber];

        while (options.length < Math.min(6, maxOptions)) {
            const randomNum = Math.floor(Math.random() * maxOptions) + 1;
            if (!options.includes(randomNum)) {
                options.push(randomNum);
            }
        }

        return options.sort((a, b) => a - b).map(num => (
            <button
                key={num}
                onClick={() => handleAnswer(num)}
                disabled={feedback !== null}
                className={`
          px-8 py-6 rounded-2xl text-4xl font-black transition-all duration-300 transform
          ${userAnswer === num && feedback === 'correct'
                        ? 'bg-gradient-to-r from-green-400 to-blue-400 scale-110 animate-bounce'
                        : userAnswer === num && feedback === 'wrong'
                            ? 'bg-gradient-to-r from-red-400 to-pink-400 scale-90'
                            : 'bg-gradient-to-r from-purple-400 to-pink-400 hover:scale-110 active:scale-95'
                    }
          shadow-lg hover:shadow-xl border-4 border-white
          ${feedback !== null ? 'cursor-not-allowed' : ''}
        `}
            >
                {num}
            </button>
        ));
    };

    return (
        <div className="text-center">
            <h1 className="text-4xl font-black mb-4 text-yellow-600">⭐ Counting Stars!</h1>

            <div className="flex justify-between items-center mb-6 bg-gradient-to-r from-yellow-200 to-orange-200 p-4 rounded-2xl">
                <div className="text-xl font-bold text-yellow-700">
                    Score: <span className="text-3xl">{score}</span>
                </div>
                <div className="text-xl font-bold text-orange-700">
                    Level: <span className="text-3xl">{level}</span>
                </div>
            </div>

            <div className="mb-6 p-8 bg-gradient-to-br from-blue-900 to-purple-900 rounded-3xl border-4 border-yellow-400 min-h-[200px] flex items-center justify-center flex-wrap">
                {renderStars()}
            </div>

            <div className="mb-6">
                <p className="text-2xl font-bold text-gray-700 mb-4">
                    How many stars do you see? 🤔
                </p>

                <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
                    {renderNumberButtons()}
                </div>
            </div>

            {feedback === 'correct' && (
                <div className="mb-4 p-4 bg-gradient-to-r from-green-300 to-blue-300 rounded-2xl animate-bounce">
                    <p className="text-3xl font-black text-green-800">🎉 Correct! Great job! 🎉</p>
                </div>
            )}

            {feedback === 'wrong' && (
                <div className="mb-4 p-4 bg-gradient-to-r from-red-300 to-pink-300 rounded-2xl">
                    <p className="text-3xl font-black text-red-800">❌ Try again! ❌</p>
                </div>
            )}

            <div className="flex gap-4 justify-center">
                <button
                    onClick={() => {
                        setScore(0);
                        setLevel(1);
                        generateNewQuestion();
                    }}
                    className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-8 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition transform border-4 border-white"
                >
                    🔄 Restart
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

export default CountingStars;
