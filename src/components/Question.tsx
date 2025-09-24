import React, { useState, useEffect } from 'react';

interface QuestionProps {
  questionData: {
    question: string;
    options: string[];
    correctAnswer: string[];
  };
  questionIndex: number;
  totalQuestions: number;
  selectedWords: string[];
  onWordSelect: (word: string) => void;
  onBlankClick: (index: number) => void;
  onSubmitAnswer: (answers: string[]) => void;
  timer: number;
}

const Question: React.FC<QuestionProps> = ({
  questionData,
  questionIndex,
  totalQuestions,
  selectedWords,
  onWordSelect,
  onBlankClick,
  onSubmitAnswer,
  timer,
}) => {
  const [blanksFilled, setBlanksFilled] = useState(false);
  const blanksCount = questionData.question.split('_____________').length - 1;

  useEffect(() => {
    setBlanksFilled(selectedWords.length === blanksCount);
  }, [selectedWords, blanksCount]);

  useEffect(() => {
    if (timer === 0) {
      onSubmitAnswer(selectedWords);
    }
  }, [timer, onSubmitAnswer, selectedWords]);

  const renderQuestionText = () => {
    const parts = questionData.question.split('_____________');
    const elements: JSX.Element[] = [];

    parts.forEach((part, index) => {
      elements.push(<span key={`part-${index}`}>{part}</span>);
      if (index < parts.length - 1) {
        elements.push(
          <span
            key={`blank-${index}`}
            className="inline-block border border-gray-300 rounded px-2 py-1 mx-1 cursor-pointer"
            onClick={() => onBlankClick(index)}
          >
            {selectedWords[index] || '_____'}
          </span>
        );
      }
    });

    return <div>{elements}</div>;
  };

  const renderOptions = () => (
    <div className="mt-4 grid grid-cols-2 gap-2">
      {questionData.options.map((option) => (
        <button
          key={option}
          className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2 ${
            selectedWords.includes(option) ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          onClick={() => onWordSelect(option)}
          disabled={selectedWords.includes(option) || selectedWords.length >= blanksCount}
        >
          {option}
        </button>
      ))}
    </div>
  );

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-2">
        Question {questionIndex + 1} / {totalQuestions}
      </h2>
      <p className="mb-2">Time remaining: {timer} seconds</p>
      {renderQuestionText()}
      {renderOptions()}
    </div>
  );
};

export default Question;