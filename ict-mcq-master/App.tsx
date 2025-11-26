import React, { useState, useMemo, useEffect } from 'react';
import { ALL_QUESTIONS, SECTIONS } from './data/questions';
import { UserAnswers } from './types';
import QuizCard from './components/QuizCard';
import ResultView from './components/ResultView';

// Simple SVG Icons
const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
);

const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
);

const App: React.FC = () => {
  // Screen state: 'menu' | 'quiz' | 'result'
  const [screen, setScreen] = useState<'menu' | 'quiz' | 'result'>('menu');
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});

  // Filter questions based on selection
  const activeQuestions = useMemo(() => {
    if (selectedSectionId === 'all') {
      return ALL_QUESTIONS;
    }
    return ALL_QUESTIONS.filter(q => q.sectionId === selectedSectionId);
  }, [selectedSectionId]);

  // Reset logic
  const startQuiz = (sectionId: string) => {
    setSelectedSectionId(sectionId);
    setScreen('quiz');
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    window.scrollTo(0, 0);
  };

  const handleAnswer = (optionIndex: number) => {
    const currentQ = activeQuestions[currentQuestionIndex];
    setUserAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      setScreen('result');
      window.scrollTo(0, 0);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const goHome = () => {
    setScreen('menu');
    setUserAnswers({});
    setCurrentQuestionIndex(0);
  };

  // Render Content
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {screen === 'quiz' && (
              <button 
                onClick={goHome}
                className="p-2 -ml-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-full transition-colors"
                aria-label="Back to Menu"
              >
                <BackIcon />
              </button>
            )}
            <div className="flex items-center gap-2 text-blue-700 cursor-pointer" onClick={goHome} role="button">
              <BookIcon />
              <h1 className="text-xl font-bold tracking-tight">ICT MCQ Master</h1>
            </div>
          </div>
          {screen === 'quiz' && (
             <div className="text-sm font-medium text-slate-500 hidden sm:block">
                {activeQuestions[currentQuestionIndex]?.sectionId.toUpperCase()}
             </div>
          )}
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8">
        
        {/* Menu Screen */}
        {screen === 'menu' && (
          <div className="w-full max-w-2xl animate-fade-in-up">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4">
                HSC ICT Chapter 4 Practice
              </h2>
              <p className="text-slate-600 text-lg">
                Master Web Design & HTML with {ALL_QUESTIONS.length} interactive questions.
              </p>
            </div>

            <div className="grid gap-4">
              {SECTIONS.map(section => {
                const count = section.id === 'all' 
                  ? ALL_QUESTIONS.length 
                  : ALL_QUESTIONS.filter(q => q.sectionId === section.id).length;

                return (
                  <button
                    key={section.id}
                    onClick={() => startQuiz(section.id)}
                    className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all text-left flex justify-between items-center"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {section.title}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        {count} Questions
                      </p>
                    </div>
                    <div className="bg-slate-100 p-2 rounded-full group-hover:bg-blue-100 transition-colors">
                      <svg className="w-6 h-6 text-slate-400 group-hover:text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quiz Screen */}
        {screen === 'quiz' && activeQuestions.length > 0 && (
          <div className="w-full flex justify-center">
             <QuizCard 
                question={activeQuestions[currentQuestionIndex]}
                onAnswer={handleAnswer}
                userAnswer={userAnswers[activeQuestions[currentQuestionIndex].id]}
                showExplanation={true}
                onNext={handleNext}
                onPrev={handlePrev}
                isLast={currentQuestionIndex === activeQuestions.length - 1}
                isFirst={currentQuestionIndex === 0}
                questionNumber={currentQuestionIndex + 1}
                totalQuestions={activeQuestions.length}
             />
          </div>
        )}

        {/* Result Screen */}
        {screen === 'result' && (
          <ResultView 
            questions={activeQuestions}
            userAnswers={userAnswers}
            onRetry={() => startQuiz(selectedSectionId)}
            onHome={goHome}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-slate-400 text-sm">
        <p>© 2024 ICT MCQ Master. Based on Instructor Khairul Islam Sumon's Content.</p>
      </footer>
    </div>
  );
};

export default App;