import React, { useState } from 'react';
import { ArrowLeft, BookOpen, FileText, Image, Play, Pizza as Quiz, Trophy } from 'lucide-react';
import { Unit, SubtopicContent, User, QuizResult, Question } from '../../App';

interface LearnNowProps {
  year: '12' | '13';
  units: Unit[];
  user: User;
  onAddQuizResult: (result: QuizResult) => void;
  onBack: () => void;
}

const LearnNow: React.FC<LearnNowProps> = ({ year, units, user, onAddQuizResult, onBack }) => {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [selectedSubtopic, setSelectedSubtopic] = useState<SubtopicContent | null>(null);

  if (selectedSubtopic && selectedUnit) {
    return (
      <SubtopicViewer
        subtopic={selectedSubtopic}
        unit={selectedUnit}
        year={year}
        user={user}
        onAddQuizResult={onAddQuizResult}
        onBack={() => setSelectedSubtopic(null)}
      />
    );
  }

  if (selectedUnit) {
    return (
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => setSelectedUnit(null)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Units</span>
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedUnit.title} - Sub-topics</h2>
          <p className="text-gray-600">Year {year} Physics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedUnit.subtopics.length === 0 ? (
            <div className="col-span-full bg-white rounded-xl shadow-lg p-12 text-center">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Content Yet</h3>
              <p className="text-gray-600">Your teacher hasn't uploaded content for this unit yet</p>
            </div>
          ) : (
            selectedUnit.subtopics.map((subtopic) => (
              <div
                key={subtopic.id}
                onClick={() => setSelectedSubtopic(subtopic)}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all cursor-pointer transform hover:scale-105"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                  <FileText className="w-6 h-6 text-blue-900" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{subtopic.title}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  {subtopic.videoUrl && (
                    <div className="flex items-center space-x-2">
                      <Play className="w-4 h-4" />
                      <span>Video available</span>
                    </div>
                  )}
                  {subtopic.images.length > 0 && (
                    <div className="flex items-center space-x-2">
                      <Image className="w-4 h-4" />
                      <span>{subtopic.images.length} image{subtopic.images.length !== 1 ? 's' : ''}</span>
                    </div>
                  )}
                  {subtopic.notes && (
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4" />
                      <span>Notes available</span>
                    </div>
                  )}
                  {subtopic.quiz && (
                    <div className="flex items-center space-x-2">
                      <Quiz className="w-4 h-4" />
                      <span>Quiz available</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Year Selection</span>
      </button>

      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Year {year} Units</h2>
        <p className="text-xl text-gray-600">Select a unit to explore topics and start learning</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {units.map((unit, index) => (
          <div
            key={unit.id}
            onClick={() => setSelectedUnit(unit)}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-blue-900 rounded-full mb-4 mx-auto">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">Unit {index + 1}</h3>
            <p className="text-gray-600 text-center text-sm">
              {unit.subtopics.length} sub-topic{unit.subtopics.length !== 1 ? 's' : ''} available
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

interface SubtopicViewerProps {
  subtopic: SubtopicContent;
  unit: Unit;
  year: '12' | '13';
  user: User;
  onAddQuizResult: (result: QuizResult) => void;
  onBack: () => void;
}

const SubtopicViewer: React.FC<SubtopicViewerProps> = ({ 
  subtopic, 
  unit, 
  year, 
  user, 
  onAddQuizResult, 
  onBack 
}) => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const handleQuizStart = () => {
    if (subtopic.quiz) {
      setShowQuiz(true);
      setCurrentQuestion(0);
      setAnswers([]);
      setQuizCompleted(false);
      setScore(0);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (!subtopic.quiz) return;

    if (currentQuestion < subtopic.quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate score
      let correctCount = 0;
      subtopic.quiz.questions.forEach((question, index) => {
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
        quizId: `${subtopic.id}-quiz`,
        score: correctCount,
        totalQuestions: subtopic.quiz.questions.length,
        year,
        unit: unit.title,
        subtopic: subtopic.title,
        timestamp: new Date()
      };
      onAddQuizResult(result);
    }
  };

  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      return url.replace('youtube.com/watch?v=', 'youtube.com/embed/');
    }
    if (url.includes('youtu.be/')) {
      return url.replace('youtu.be/', 'youtube.com/embed/');
    }
    return url;
  };

  if (showQuiz && subtopic.quiz) {
    if (quizCompleted) {
      const percentage = ((score / subtopic.quiz.questions.length) * 100).toFixed(0);
      return (
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 mx-auto">
              <Trophy className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Complete!</h2>
            <div className="mb-6">
              <div className="text-5xl font-bold text-green-600 mb-2">
                {score}/{subtopic.quiz.questions.length}
              </div>
              <p className="text-2xl text-gray-600">
                Congratulations! You scored {percentage}% on the test
              </p>
            </div>
            <div className="space-y-4">
              <button
                onClick={() => setShowQuiz(false)}
                className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
              >
                Continue Learning
              </button>
              <button
                onClick={handleQuizStart}
                className="block w-full bg-gray-200 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      );
    }

    const question = subtopic.quiz.questions[currentQuestion];
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Quiz: {subtopic.title}</h2>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                Question {currentQuestion + 1} of {subtopic.quiz.questions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / subtopic.quiz.questions.length) * 100}%` }}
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
                      ? 'border-blue-500 bg-blue-50 text-blue-900'
                      : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <span className="font-semibold">{String.fromCharCode(65 + index)}.</span> {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setShowQuiz(false)}
              className="px-6 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Back to Content
            </button>
            <button
              onClick={handleNextQuestion}
              disabled={answers[currentQuestion] === undefined}
              className="bg-blue-900 text-white px-8 py-2 rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion === subtopic.quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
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
        <span>Back to Sub-topics</span>
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{subtopic.title}</h2>
          <p className="text-gray-600">{unit.title} - Year {year}</p>
        </div>

        <div className="space-y-8">
          {subtopic.videoUrl && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Play className="w-6 h-6 mr-2" />
                Video Lesson
              </h3>
              <div className="aspect-video rounded-lg overflow-hidden shadow-md">
                <iframe
                  src={getEmbedUrl(subtopic.videoUrl)}
                  title="Video lesson"
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {subtopic.images.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Image className="w-6 h-6 mr-2" />
                Images
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subtopic.images.map((imageUrl, index) => (
                  <div key={index} className="rounded-lg overflow-hidden shadow-md">
                    <img
                      src={imageUrl}
                      alt={`Content ${index + 1}`}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {subtopic.notes && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="w-6 h-6 mr-2" />
                Study Notes
              </h3>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="prose prose-lg max-w-none text-gray-700 whitespace-pre-wrap">
                  {subtopic.notes}
                </div>
              </div>
            </div>
          )}

          {subtopic.quiz && (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Quiz className="w-6 h-6 mr-2" />
                Practice Quiz
              </h3>
              <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">Test your understanding</h4>
                    <p className="text-gray-600 text-sm">
                      {subtopic.quiz.questions.length} questions • Multiple choice
                    </p>
                  </div>
                  <button
                    onClick={handleQuizStart}
                    className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors font-semibold flex items-center space-x-2"
                  >
                    <Play className="w-5 h-5" />
                    <span>Start Quiz</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {!subtopic.videoUrl && subtopic.images.length === 0 && !subtopic.notes && !subtopic.quiz && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Content Available</h3>
              <p className="text-gray-600">Your teacher hasn't uploaded content for this topic yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LearnNow;