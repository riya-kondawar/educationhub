import React, { useState } from 'react';
import { ArrowLeft, Play, Trophy, Clock, AlertCircle } from 'lucide-react';
import { LiveQuiz, User, QuizResult } from '../../App';

interface TakeQuizProps {
  year: '12' | '13';
  liveQuizzes: LiveQuiz[];
  user: User;
  onAddQuizResult: (result: QuizResult) => void;
  onBack: () => void;
}

const TakeQuiz: React.FC<TakeQuizProps> = ({ year, liveQuizzes, user, onAddQuizResult, onBack }) => {
  const [selectedQuiz, setSelectedQuiz] = useState<LiveQuiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const activeQuizzes = liveQuizzes.filter(quiz => quiz.year === year && quiz.isActive);

  const handleQuizStart = (quiz: LiveQuiz) => {
    setSelectedQuiz(quiz);
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizCompleted(false);
    setScore(0);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (!selectedQuiz) return;

    if (currentQuestion < selectedQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate score
      let correctCount = 0;
      selectedQuiz.questions.forEach((question, index) => {
        if (answers[index] === question.correctAnswer) {
          correctCount++;
        }
      });
      setScore(correctCount);
      setQuizCompleted(true);

      // Add quiz result
      const result: QuizResult = {
        studentId: user.id,
        studentName: user.name,
        quizId: selectedQuiz.id,
        score: correctCount,
        totalQuestions: selectedQuiz.questions.length,
        year,
        timestamp: new Date()
      };
      onAddQuizResult(result);
    }
  };

  const resetQuiz = () => {
    setSelectedQuiz(null);
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizCompleted(false);
    setScore(0);
  };

  if (selectedQuiz) {
    if (quizCompleted) {
      const percentage = ((score / selectedQuiz.questions.length) * 100).toFixed(0);
      return (
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 mx-auto">
              <Trophy className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Live Quiz Complete!</h2>
            <div className="mb-6">
              <div className="text-5xl font-bold text-green-600 mb-2">
                {score}/{selectedQuiz.questions.length}
              </div>
              <p className="text-2xl text-gray-600">
                Congratulations! You scored {percentage}% on the test
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Quiz: {selectedQuiz.title}</h3>
              <p className="text-gray-600">Year {year} Physics</p>
            </div>
            <div className="space-y-4">
              <button
                onClick={resetQuiz}
                className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
              >
                Back to Quizzes
              </button>
              <button
                onClick={() => handleQuizStart(selectedQuiz)}
                className="block w-full bg-gray-200 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      );
    }

    const question = selectedQuiz.questions[currentQuestion];
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedQuiz.title}</h2>
                <p className="text-gray-600">Live Quiz • Year {year}</p>
              </div>
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Question {currentQuestion + 1} of {selectedQuiz.questions.length}</span>
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / selectedQuiz.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">{question.question}</h3>
            <div className="space-y-4">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    answers[currentQuestion] === index
                      ? 'border-blue-500 bg-blue-50 text-blue-900 shadow-md'
                      : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      answers[currentQuestion] === index
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {answers[currentQuestion] === index && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="font-semibold">{String.fromCharCode(65 + index)}.</span>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={resetQuiz}
              className="px-6 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Exit Quiz
            </button>
            <button
              onClick={handleNextQuestion}
              disabled={answers[currentQuestion] === undefined}
              className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {currentQuestion === selectedQuiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Year Selection</span>
      </button>

      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Live Quizzes</h2>
        <p className="text-xl text-gray-600">Year {year} Physics</p>
      </div>

      {activeQuizzes.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">No Live Quiz Available</h3>
          <p className="text-gray-600 text-lg">
            Your teacher hasn't uploaded any live quizzes for Year {year} yet. 
            Check back later or try the practice quizzes in the learning materials.
          </p>
          <button
            onClick={onBack}
            className="mt-6 bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
          >
            Go Back
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {activeQuizzes.map((quiz) => (
            <div key={quiz.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                      LIVE
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{quiz.title}</h3>
                  <div className="flex items-center space-x-4 text-gray-600 mb-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{quiz.questions.length} questions</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-4 h-4" />
                      <span>Multiple Choice</span>
                    </div>
                  </div>
                  <p className="text-gray-600">
                    Created by your teacher • Available now
                  </p>
                </div>
                <div className="ml-6">
                  <button
                    onClick={() => handleQuizStart(quiz)}
                    className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center space-x-2 shadow-lg"
                  >
                    <Play className="w-5 h-5" />
                    <span>Start Quiz</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TakeQuiz;