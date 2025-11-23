import React, { useState } from 'react';
import QuestionCard from './QuestionCard';
import ResultView from './ResultView';
import questions from '../data/questions.json';

const QuizManager = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [index]: { selectedOption, isChecked } }
  const [showResult, setShowResult] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  const currentQuestionState = userAnswers[currentQuestionIndex] || { selectedOption: null, isChecked: false };

  const handleOptionSelect = (option) => {
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: { ...prev[currentQuestionIndex], selectedOption: option }
    }));
  };

  const handleCheck = () => {
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: { ...prev[currentQuestionIndex], isChecked: true }
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleJump = (index) => {
    setCurrentQuestionIndex(index);
    setShowGrid(false);
    setShowResult(false);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResult(false);
    setShowGrid(false);
  };

  const getGridItemColor = (index) => {
    const answer = userAnswers[index];
    if (!answer) return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600';
    
    if (answer.isChecked) {
      const isCorrect = answer.selectedOption.trim().charAt(0) === questions[index].answer;
      return isCorrect 
        ? 'bg-green-500 text-white' 
        : 'bg-red-500 text-white';
    }
    
    if (answer.selectedOption) {
      return 'bg-blue-500 text-white';
    }
    
    return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400';
  };

  if (showResult) {
    // Transform userAnswers to simple map for ResultView
    const simpleUserAnswers = {};
    Object.keys(userAnswers).forEach(key => {
      if (userAnswers[key]?.selectedOption) {
        simpleUserAnswers[key] = userAnswers[key].selectedOption;
      }
    });

    return (
      <ResultView 
        questions={questions} 
        userAnswers={simpleUserAnswers} 
        onRestart={handleRestart} 
      />
    );
  }

  return (
    <div className="w-full relative">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span>{showGrid ? 'Hide Grid' : 'Jump to Question'}</span>
          </button>
          <span className="font-medium whitespace-nowrap">Question {currentQuestionIndex + 1} of {questions.length}</span>
        </div>
        
        <div className="w-full sm:w-64 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {showGrid && (
        <div className="mb-8 p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 animate-fade-in">
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleJump(idx)}
                className={`p-2 rounded-md text-sm font-medium transition-all ${getGridItemColor(idx)} ${currentQuestionIndex === idx ? 'ring-2 ring-blue-400 ring-offset-2 dark:ring-offset-gray-800' : ''}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400 justify-center border-t border-gray-100 dark:border-gray-700 pt-4">
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded"></div> Correct</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded"></div> Incorrect</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded"></div> Answered</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded"></div> Unanswered</div>
          </div>
        </div>
      )}
      
      <QuestionCard 
        key={currentQuestionIndex}
        questionData={questions[currentQuestionIndex]} 
        selectedOption={currentQuestionState.selectedOption}
        isChecked={currentQuestionState.isChecked}
        onOptionSelect={handleOptionSelect}
        onCheck={handleCheck}
        onNext={handleNext} 
      />
    </div>
  );
};

export default QuizManager;
