import React, { useState, useEffect } from 'react';
import Question from './Question';
import Results from './Results';

interface QuestionData {
  question: string;
  options: string[];
  correctAnswer: string[];
}

interface Quiz {
  data: {
    questions: QuestionData[];
  };
}

const App: React.FC = () => {
  const [quizData, setQuizData] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [submittedAnswers, setSubmittedAnswers] = useState<string[][]>([]);
  const [showResults, setShowResults] = useState(false);
  const [timer, setTimer] = useState(30);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(() => {
    // Fetch data from your JSON Server
    fetch('http://localhost:3000/questions') // Adjust the URL if needed
      .then((response) => response.json())
      .then((data) => setQuizData({ data }))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  useEffect(() => {
    if (!isTimerRunning) return;
    if (timer > 0) {
      const intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
      return () => clearInterval(intervalId);
    } else {
      setIsTimerRunning(false);
      handleSubmitAnswer(selectedWords);
    }
  }, [timer, isTimerRunning]);

  if (!quizData) {
    return <div>Loading...</div>;
  }

  const currentQuestion = quizData.data.questions[currentQuestionIndex];
  const totalQuestions = quizData.data.questions.length;
  const blanksCount = currentQuestion.question.split('_____________').length - 1;

  const handleWordSelect = (word: string) => {
    if (selectedWords.length < blanksCount && !selectedWords.includes(word)) {
      setSelectedWords([...selectedWords, word]);
    }
  };

  const handleBlankClick = (index: number) => {
    const newSelectedWords = [...selectedWords];
    newSelectedWords.splice(index, 1);
    setSelectedWords(newSelectedWords);
  };

  const handleSubmitAnswer = (currentAnswer: string[]) => {
    setSubmittedAnswers([...submittedAnswers, currentAnswer]);
    setSelectedWords([]);
    setTimer(30);
    setIsTimerRunning(true);
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleNextQuestionButtonClick = () => {
    if (selectedWords.length === blanksCount) {
      handleSubmitAnswer(selectedWords);
    } else {
      alert('Please fill all the blanks.');
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedWords([]);
    setSubmittedAnswers([]);
    setShowResults(false);
    setTimer(30);
    setIsTimerRunning(true);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Sentence Construction</h1>
      {!showResults ? (
        <div className="max-w-lg mx-auto bg-white shadow-md rounded-md p-6">
          <Question
            questionData={currentQuestion}
            questionIndex={currentQuestionIndex}
            totalQuestions={totalQuestions}
            selectedWords={selectedWords}
            onWordSelect={handleWordSelect}
            onBlankClick={handleBlankClick}
            onSubmitAnswer={handleSubmitAnswer}
            timer={timer}
          />
          <button
            className={`bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mt-4 ${
              selectedWords.length === blanksCount ? '' : 'opacity-50 cursor-not-allowed'
            }`}
            onClick={handleNextQuestionButtonClick}
            disabled={selectedWords.length < blanksCount}
          >
            Next
          </button>
        </div>
      ) : (
        <Results submittedAnswers={submittedAnswers} quizData={quizData} onRestart={handleRestartQuiz} />
      )}
    </div>
  );
};

export default App;
