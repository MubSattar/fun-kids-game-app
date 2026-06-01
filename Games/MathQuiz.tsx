import React, { useState, useEffect } from 'react';

interface MathQuizProps {
    onBack: () => void;
    onWin: () => void;
}

type Difficulty = 'easy' | 'medium' | 'hard';
type Operation = '+' | '-' | '×' | '÷';

interface Question {
    num1: number;
    num2: number;
    operation: Operation;
    answer: number;
    options: number[];
}

const ENCOURAGING_MESSAGES = [
    '🎉 Excellent!',
    '⭐ Great Job!',
    '🌟 Perfect!',
    '💫 Amazing!',
    '🏆 Brilliant!',
    '🎊 Superb!',
];

const MathQuiz: React.FC<MathQuizProps> = ({ onBack, onWin }) => {
    const [difficulty, setDifficulty] = useState<Difficulty>('easy');
    const [question, setQuestion] = useState<Question | null>(null);
    const [score, setScore] = useState(0);
    const [questionsAnswered, setQuestionsAnswered] = useState(0);
    const [message, setMessage] = useState('');
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [gameStarted, setGameStarted] = useState(false);

    const generateQuestion = (diff: Difficulty): Question => {
        let num1: number, num2: number, operation: Operation, answer: number;

        if (diff === 'easy') {
            // Class 1-2: Simple addition and subtraction (1-20)
            operation = Math.random() > 0.5 ? '+' : '-';
            num1 = Math.floor(Math.random() * 20) + 1;
            num2 = Math.floor(Math.random() * (operation === '+' ? 20 : num1)) + 1;
        } else if (diff === 'medium') {
            // Class 3-4: Multiplication and division (tables up to 10)
            const ops: Operation[] = ['+', '-', '×', '÷'];
            operation = ops[Math.floor(Math.random() * ops.length)];

            if (operation === '×') {
                num1 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 10) + 1;
            } else if (operation === '÷') {
                num2 = Math.floor(Math.random() * 10) + 1;
                answer = Math.floor(Math.random() * 10) + 1;
                num1 = num2 * answer;
            } else {
                num1 = Math.floor(Math.random() * 50) + 1;
                num2 = Math.floor(Math.random() * (operation === '+' ? 50 : num1)) + 1;
            }
        } else {
            // Class 5: Advanced operations (larger numbers)
            const ops: Operation[] = ['+', '-', '×', '÷'];
            operation = ops[Math.floor(Math.random() * ops.length)];

            if (operation === '×') {
                num1 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
            } else if (operation === '÷') {
                num2 = Math.floor(Math.random() * 12) + 1;
                answer = Math.floor(Math.random() * 20) + 1;
                num1 = num2 * answer;
            } else {
                num1 = Math.floor(Math.random() * 100) + 1;
                num2 = Math.floor(Math.random() * (operation === '+' ? 100 : num1)) + 1;
            }
        }

        // Calculate answer if not already set (for division)
        if (operation === '+') answer = num1 + num2;
        else if (operation === '-') answer = num1 - num2;
        else if (operation === '×') answer = num1 * num2;
        // Division answer already set above

        // Generate options
        const options = [answer];
        while (options.length < 4) {
            const offset = Math.floor(Math.random() * 20) - 10;
            const option = answer + offset;
            if (option > 0 && !options.includes(option)) {
                options.push(option);
            }
        }

        // Shuffle options
        for (let i = options.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [options[i], options[j]] = [options[j], options[i]];
        }

        return { num1, num2, operation, answer, options };
    };

    const startGame = (diff: Difficulty) => {
        setDifficulty(diff);
        setGameStarted(true);
        setScore(0);
        setQuestionsAnswered(0);
        setMessage('');
        setIsCorrect(null);
        setQuestion(generateQuestion(diff));
    };

    const handleAnswer = (selectedAnswer: number) => {
        if (!question) return;

        const correct = selectedAnswer === question.answer;
        setIsCorrect(correct);

        if (correct) {
            setScore(prev => prev + 10);
            const randomMessage = ENCOURAGING_MESSAGES[Math.floor(Math.random() * ENCOURAGING_MESSAGES.length)];
            setMessage(randomMessage);
        } else {
            setMessage(`❌ Oops! Answer was ${question.answer}`);
        }

        setTimeout(() => {
            const newQuestionsAnswered = questionsAnswered + 1;
            setQuestionsAnswered(newQuestionsAnswered);

            if (newQuestionsAnswered >= 10) {
                if (score >= 70) {
                    onWin();
                }
            } else {
                setQuestion(generateQuestion(difficulty));
                setMessage('');
                setIsCorrect(null);
            }
        }, 1500);
    };

    const getDifficultyLabel = (diff: Difficulty) => {
        if (diff === 'easy') return 'Class 1-2 (Easy)';
        if (diff === 'medium') return 'Class 3-4 (Medium)';
        return 'Class 5 (Hard)';
    };

    return (
        <div className="text-center">
            <h1 className="text-4xl font-black mb-4 text-blue-600">🧮 Math Challenge!</h1>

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
                            <span className="text-lg">Addition & Subtraction (1-20)</span>
                        </button>

                        <button
                            onClick={() => startGame('medium')}
                            className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-8 py-6 rounded-3xl text-2xl font-black shadow-lg hover:scale-105 active:scale-95 transition transform border-4 border-white"
                        >
                            🟡 Medium (Class 3-4)<br />
                            <span className="text-lg">All Operations (Tables)</span>
                        </button>

                        <button
                            onClick={() => startGame('hard')}
                            className="w-full bg-gradient-to-r from-red-400 to-pink-400 text-white px-8 py-6 rounded-3xl text-2xl font-black shadow-lg hover:scale-105 active:scale-95 transition transform border-4 border-white"
                        >
                            🔴 Hard (Class 5)<br />
                            <span className="text-lg">Advanced Math (1-100)</span>
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex justify-between items-center mb-6 bg-gradient-to-r from-blue-200 to-purple-200 p-4 rounded-2xl">
                        <div className="text-lg font-bold text-blue-700">
                            Score: <span className="text-2xl">{score}</span>
                        </div>
                        <div className="text-lg font-bold text-purple-700">
                            Question: <span className="text-2xl">{questionsAnswered + 1}/10</span>
                        </div>
                    </div>

                    <div className="mb-4 p-3 bg-gradient-to-r from-purple-300 to-pink-300 rounded-2xl">
                        <p className="text-lg font-bold text-purple-800">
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

                    {question && questionsAnswered < 10 && (
                        <>
                            <div className="mb-8 p-8 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-3xl border-4 border-yellow-400">
                                <p className="text-6xl font-black text-gray-800">
                                    {question.num1} {question.operation} {question.num2} = ?
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                {question.options.map((option, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleAnswer(option)}
                                        disabled={isCorrect !== null}
                                        className={`p-6 rounded-2xl text-3xl font-black shadow-lg transition transform hover:scale-105 active:scale-95 border-4 border-white ${isCorrect === null
                                                ? 'bg-gradient-to-br from-blue-400 to-purple-400 text-white'
                                                : option === question.answer
                                                    ? 'bg-gradient-to-br from-green-400 to-green-600 text-white'
                                                    : 'bg-gradient-to-br from-gray-300 to-gray-400 text-gray-600'
                                            }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}

                    {questionsAnswered >= 10 && (
                        <div className="mb-6 p-6 bg-gradient-to-r from-green-300 to-blue-300 rounded-3xl animate-bounce">
                            <p className="text-4xl font-black text-green-800 mb-2">
                                {score >= 70 ? '🎉 Excellent! 🎉' : '👍 Good Try! 👍'}
                            </p>
                            <p className="text-2xl font-bold text-green-700">
                                Final Score: {score}/100
                            </p>
                            {score >= 70 && (
                                <p className="text-xl font-bold text-green-600 mt-2">
                                    🏆 You're a Math Champion! 🏆
                                </p>
                            )}
                        </div>
                    )}
                </>
            )}

            <div className="flex gap-4 justify-center mt-6">
                {(questionsAnswered >= 10 || gameStarted) && (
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

export default MathQuiz;
