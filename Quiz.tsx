
import React, { useState } from 'react';
import { quizQuestions } from '../data/quizData';
import { sounds } from '../utils/SoundManager';

interface QuizProps {
  onBack: () => void;
  onWin: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ onBack, onWin }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);

  const handleAnswer = (answer: string) => {
    const isCorrect = answer === quizQuestions[currentQuestionIndex].correctAnswer;
    
    if (isCorrect) {
      sounds.playSound('clapping');
      setScore((s) => s + 1);
      setFeedback({ message: "Great Job! ⭐ Clapping for you 👏", isCorrect: true });
    } else {
      sounds.playSound('wrong');
      setFeedback({ message: "Try again, you can do it! 💪", isCorrect: false });
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex((idx) => idx + 1);
      } else {
        sounds.playSound('win');
        onWin(score + (isCorrect ? 1 : 0));
        setShowResult(true);
      }
    }, 2000);
  };

  const getFinalFeedback = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 80) return { text: "Excellent!", color: "text-green-600", emoji: "🏆" };
    if (percentage >= 50) return { text: "Good Effort!", color: "text-blue-600", emoji: "✨" };
    return { text: "Keep Practicing!", color: "text-orange-600", emoji: "🌱" };
  };

  if (showResult) {
    const result = getFinalFeedback();
    return (
      <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <h2 className="text-5xl font-bold text-purple-600">Quiz Over!</h2>
        <div className="text-9xl bounce">{result.emoji}</div>
        <div className="space-y-2">
          <p className={`text-4xl font-bold ${result.color}`}>{result.text}</p>
          <p className="text-2xl text-gray-600">Your Score: {score} / {quizQuestions.length}</p>
          <p className="text-yellow-500 font-bold text-2xl">+ {score} Stars Earned!</p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => {
              sounds.playSound('click');
              setCurrentQuestionIndex(0);
              setScore(0);
              setShowResult(false);
            }}
            className="bg-purple-500 text-white text-xl px-10 py-4 rounded-full font-bold shadow-lg hover:bg-purple-600 transition wiggle"
          >
            Try Again
          </button>
          <button
            onClick={() => {
              sounds.playSound('click');
              onBack();
            }}
            className="bg-gray-200 text-gray-700 text-xl px-10 py-4 rounded-full font-bold shadow-lg hover:bg-gray-300 transition"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <button onClick={() => { sounds.playSound('click'); onBack(); }} className="text-4xl hover:scale-110 transition">🔙</button>
        <div className="text-center">
          <h2 className="text-3xl text-blue-600 font-bold">Quiz Time</h2>
        </div>
        <div className="text-3xl font-bold text-yellow-500">⭐ {score}</div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-6 rounded-full overflow-hidden border-2 border-white shadow-inner">
        <div 
          className="bg-blue-500 h-full transition-all duration-500 ease-out flex items-center justify-end px-2"
          style={{ width: `${progress}%` }}
        >
          <span className="text-[10px] text-white font-bold">🚀</span>
        </div>
      </div>

      <div className="bg-blue-50 p-8 rounded-[40px] border-4 border-blue-200 min-h-[150px] flex items-center justify-center text-center shadow-inner">
        <h3 className="text-3xl font-bold text-blue-800">{question.question}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option) => (
          <button
            key={option}
            disabled={!!feedback}
            onClick={() => handleAnswer(option)}
            className="bg-white border-4 border-blue-400 text-blue-600 text-2xl py-6 rounded-[30px] font-bold shadow-md hover:bg-blue-400 hover:text-white transition-all disabled:opacity-50 wiggle active:scale-95"
          >
            {option}
          </button>
        ))}
      </div>

      {feedback && (
        <div className={`fixed inset-0 flex items-center justify-center z-50 bg-white bg-opacity-80`}>
           <div className={`text-center p-10 rounded-[50px] shadow-2xl scale-110 transform transition-all ${feedback.isCorrect ? 'bg-green-100 border-4 border-green-500' : 'bg-red-100 border-4 border-red-500'}`}>
              <p className={`text-4xl font-bold ${feedback.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                {feedback.message}
              </p>
              {feedback.isCorrect && <div className="text-9xl mt-4 bounce">👏🎉</div>}
           </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;
