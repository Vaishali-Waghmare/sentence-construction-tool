import React from 'react';

interface ResultsProps {
  submittedAnswers: string[][];
  quizData: {
    data: {
      questions: {
        question: string;
        correctAnswer: string[];
      }[];
    };
  };
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ submittedAnswers, quizData, onRestart }) => {
  let score = 0;
  const questions = quizData.data.questions;

  const results = questions.map((question, index) => {
    const isCorrect = JSON.stringify(submittedAnswers[index]?.sort()) === JSON.stringify(question.correctAnswer.sort());
    if (isCorrect) {
      score++;
    }
    return {
      questionText: question.question,
      userAnswer: submittedAnswers[index] || [],
      correctAnswer: question.correctAnswer,
      isCorrect,
    };
  });

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Quiz Results</h2>
      <p className="text-lg mb-4">
        You scored {score} out of {questions.length}
      </p>
      <ul>
        {results.map((result, index) => (
          <li key={index} className="mb-4 p-4 border rounded">
            <p className="font-semibold">{result.questionText}</p>
            <p>Your Answer: {result.userAnswer.length > 0 ? result.userAnswer.join(', ') : 'Not answered'}</p>
            <p>Correct Answer: {result.correctAnswer.join(', ')}</p>
            <p className={`font-bold ${result.isCorrect ? 'text-green-500' : 'text-red-500'}`}>
              Status: {result.isCorrect ? 'Correct' : 'Incorrect'}
            </p>
          </li>
        ))}
      </ul>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
};

export default Results;