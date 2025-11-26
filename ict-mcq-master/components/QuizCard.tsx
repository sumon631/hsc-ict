import React, { useState } from 'react';
import { Question } from '../types';

interface QuizCardProps {
  question: Question;
  onAnswer: (index: number) => void;
  userAnswer: number | undefined;
  showExplanation: boolean;
  onNext: () => void;
  onPrev: () => void;
  isLast: boolean;
  isFirst: boolean;
  questionNumber: number;
  totalQuestions: number;
}

const QuizCard: React.FC<QuizCardProps> = ({ 
  question, onAnswer, userAnswer, showExplanation, onNext, onPrev, isLast, isFirst, questionNumber, totalQuestions 
}) => {
  
  const hasAnswered = userAnswer !== undefined;

  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-slate-200 p-6 md:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
          Question {questionNumber} / {totalQuestions}
        </span>
        <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">
          {question.id}
        </span>
      </div>

      {/* Question Text */}
      <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 leading-relaxed">
        {question.question}
      </h2>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, idx) => {
          let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 text-lg flex items-start gap-3";
          
          if (hasAnswered) {
             if (idx === question.correctAnswer) {
                btnClass += " border-emerald-500 bg-emerald-50 text-emerald-800 font-semibold";
             } else if (idx === userAnswer) {
                btnClass += " border-rose-500 bg-rose-50 text-rose-800";
             } else {
                btnClass += " border-slate-100 text-slate-400 opacity-60";
             }
          } else {
            btnClass += " border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700";
          }

          return (
            <button
              key={idx}
              onClick={() => !hasAnswered && onAnswer(idx)}
              disabled={hasAnswered}
              className={btnClass}
            >
               <span className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-current text-sm">
                  {['a', 'b', 'c', 'd'][idx]}
               </span>
               <span>{option}</span>
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showExplanation && hasAnswered && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r">
          <h3 className="text-blue-800 font-bold mb-1">সঠিক উত্তর: {question.options[question.correctAnswer]}</h3>
          <p className="text-blue-700 text-sm leading-relaxed">
            <span className="font-semibold">ব্যাখ্যা:</span> {question.explanation}
          </p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
        <button 
          onClick={onPrev} 
          disabled={isFirst}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isFirst 
              ? 'text-slate-300 cursor-not-allowed' 
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Previous
        </button>

        {hasAnswered ? (
          <button 
            onClick={onNext}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold shadow-md hover:bg-blue-700 transition-transform active:scale-95"
          >
            {isLast ? 'Finish Quiz' : 'Next Question'}
          </button>
        ) : (
          <span className="text-sm text-slate-400 italic">Select an answer to continue</span>
        )}
      </div>
    </div>
  );
};

export default QuizCard;