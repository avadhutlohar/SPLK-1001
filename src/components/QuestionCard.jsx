import React from 'react';

const QuestionCard = ({ 
  questionData, 
  selectedOption, 
  isChecked, 
  onOptionSelect, 
  onCheck, 
  onNext 
}) => {
  const { question, options, answer, explanation } = questionData;

  const handleOptionClick = (option) => {
    if (isChecked) return; // Prevent changing after checking
    onOptionSelect(option);
  };

  const getOptionStyle = (option) => {
    // Handle option format "A. Text" or just "Text"
    // We assume the option string contains the letter at the start
    const optionLetter = option.trim().charAt(0);
    const isSelected = selectedOption === option;
    const isCorrect = optionLetter === answer;
    
    let baseStyle = "p-4 border rounded-lg cursor-pointer transition-all duration-200 flex items-center gap-3 ";
    
    if (isChecked) {
      if (isCorrect) {
        return baseStyle + "bg-green-100 dark:bg-green-900/30 border-green-500 text-green-800 dark:text-green-200";
      }
      if (isSelected && !isCorrect) {
        return baseStyle + "bg-red-100 dark:bg-red-900/30 border-red-500 text-red-800 dark:text-red-200";
      }
      return baseStyle + "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 opacity-50";
    }

    if (isSelected) {
      return baseStyle + "bg-blue-50 dark:bg-blue-900/20 border-blue-500 shadow-sm";
    }
    
    return baseStyle + "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500";
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-200">
      <div className="p-4 sm:p-8">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-6 leading-relaxed">
          {question}
        </h2>

        <div className="space-y-3">
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => handleOptionClick(option)}
              className={getOptionStyle(option)}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors
                ${selectedOption === option 
                  ? (isChecked && option.trim().charAt(0) === answer ? 'border-green-500 bg-green-500' : (isChecked ? 'border-red-500 bg-red-500' : 'border-blue-500 bg-blue-500'))
                  : 'border-gray-300 dark:border-gray-500'
                }`}
              >
                {selectedOption === option && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <span className="text-gray-700 dark:text-gray-200">{option}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end gap-4">
          {!isChecked ? (
            <button
              onClick={onCheck}
              disabled={!selectedOption}
              className={`px-6 py-2 rounded-lg font-medium transition-colors
                ${selectedOption 
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                }`}
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={onNext}
              className="px-6 py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-900 dark:hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg flex items-center gap-2"
            >
              Next Question
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
        
        {isChecked && (
          <div className={`mt-6 p-4 rounded-lg ${selectedOption.trim().charAt(0) === answer ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200' : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200'}`}>
            <p className="font-medium flex items-center gap-2">
              {selectedOption.trim().charAt(0) === answer ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Correct!
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  Incorrect. The correct answer is {answer}.
                </>
              )}
            </p>
            {explanation && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold mb-1">Explanation:</p>
                <p className="text-sm whitespace-pre-wrap">{explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;
