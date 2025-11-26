import React from 'react';
import { UserAnswers, Question } from '../types';

interface ResultViewProps {
  questions: Question[];
  userAnswers: UserAnswers;
  onRetry: () => void;
  onHome: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ questions, userAnswers, onRetry, onHome }) => {
  let correctCount = 0;
  questions.forEach(q => {
    if (userAnswers[q.id] === q.correctAnswer) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-slate-200 p-8 text-center animate-fade-in">
      <div className="mb-8">
        <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-blue-50 mb-6">
          <span className={`text-4xl font-bold ${percentage >= 80 ? 'text-emerald-600' : percentage >= 50 ? 'text-blue-600' : 'text-rose-600'}`}>
            {percentage}%
          </span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Quiz Completed!</h2>
        <p className="text-slate-500">
          You scored <span className="font-bold text-slate-800">{correctCount}</span> out of <span className="font-bold text-slate-800">{questions.length}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button 
          onClick={onRetry}
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold shadow-md hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
        <button 
          onClick={onHome}
          className="w-full py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-lg font-bold hover:bg-slate-50 transition-colors"
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
};

export default ResultView;