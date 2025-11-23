import React from 'react';

const ResultView = ({ questions, userAnswers, onRestart }) => {
  const totalQuestions = questions.length;
  let correctCount = 0;
  const topicStats = {};

  questions.forEach((q, index) => {
    const userAnswer = userAnswers[index];
    const isCorrect = userAnswer && userAnswer.charAt(0) === q.answer;
    
    if (isCorrect) {
      correctCount++;
    }

    if (!topicStats[q.topic]) {
      topicStats[q.topic] = { total: 0, correct: 0 };
    }
    topicStats[q.topic].total++;
    if (isCorrect) {
      topicStats[q.topic].correct++;
    }
  });

  const score = Math.round((correctCount / totalQuestions) * 100);

  // Sort topics by accuracy (ascending) to show weak areas first
  const sortedTopics = Object.entries(topicStats).sort(([, a], [, b]) => {
    const accA = a.total > 0 ? (a.correct / a.total) : 0;
    const accB = b.total > 0 ? (b.correct / b.total) : 0;
    return accA - accB;
  });

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg transition-colors duration-200">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">Quiz Results</h2>
      
      <div className="text-center mb-10">
        <div className="text-6xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">{score}%</div>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          You answered {correctCount} out of {totalQuestions} questions correctly.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Topics to Revise</h3>
          <div className="space-y-4">
            {sortedTopics.map(([topic, stats]) => {
              const accuracy = Math.round((stats.correct / stats.total) * 100);
              const isWeak = accuracy < 70;
              return (
                <div key={topic} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700 dark:text-gray-200">{topic}</span>
                    <span className={`font-bold ${isWeak ? 'text-red-500' : 'text-green-500'}`}>
                      {accuracy}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${isWeak ? 'bg-red-500' : 'bg-green-500'}`} 
                      style={{ width: `${accuracy}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {stats.correct}/{stats.total} correct
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Performance Summary</h3>
           <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-100 dark:border-blue-800">
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Great job completing the exam! Focus on the topics listed on the left to improve your score.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                <li>Review the explanations for incorrect answers.</li>
                <li>Re-take the quiz to test your knowledge again.</li>
              </ul>
           </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onRestart}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg text-lg"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
};

export default ResultView;
