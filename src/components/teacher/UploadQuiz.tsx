import React, { useState } from 'react';
import { ArrowLeft, Plus, Play, Pause, Trash2, Edit3 } from 'lucide-react';
import { LiveQuiz, Question } from '../../App';

interface UploadQuizProps {
  year: '12' | '13';
  onAddLiveQuiz: (quiz: LiveQuiz) => void;
  liveQuizzes: LiveQuiz[];
  onUpdateLiveQuiz: (quizId: string, isActive: boolean) => void;
  onBack: () => void;
}

const UploadQuiz: React.FC<UploadQuizProps> = ({ 
  year, 
  onAddLiveQuiz, 
  liveQuizzes, 
  onUpdateLiveQuiz, 
  onBack 
}) => {
  const [showCreateQuiz, setShowCreateQuiz] = useState(false);
  const [quizTitle, setQuizTitle] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [newQuestion, setNewQuestion] = useState('');
  const [newOptions, setNewOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);

  const yearQuizzes = liveQuizzes.filter(quiz => quiz.year === year);

  const handleCreateQuiz = () => {
    if (!quizTitle.trim() || questions.length === 0) return;

    const newQuiz: LiveQuiz = {
      id: `quiz-${Date.now()}`,
      title: quizTitle.trim(),
      year,
      questions,
      isActive: false,
      createdBy: 'teacher',
      createdAt: new Date()
    };

    onAddLiveQuiz(newQuiz);
    setQuizTitle('');
    setQuestions([]);
    setShowCreateQuiz(false);
  };

  const addQuestion = () => {
    if (newQuestion.trim() && newOptions.every(option => option.trim())) {
      const question: Question = {
        id: `question-${Date.now()}`,
        question: newQuestion.trim(),
        options: newOptions.map(opt => opt.trim()),
        correctAnswer
      };
      setQuestions([...questions, question]);
      setNewQuestion('');
      setNewOptions(['', '', '', '']);
      setCorrectAnswer(0);
    }
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const toggleQuizStatus = (quizId: string, currentStatus: boolean) => {
    onUpdateLiveQuiz(quizId, !currentStatus);
  };

  if (showCreateQuiz) {
    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setShowCreateQuiz(false)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Quiz List</span>
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Live Quiz</h2>
            <p className="text-gray-600">Year {year} Physics</p>
          </div>

          <div className="space-y-8">
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">Quiz Title</label>
              <input
                type="text"
                value={quizTitle}
                onChange={(e) => setQuizTitle(e.target.value)}
                placeholder="Enter quiz title"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">Questions</label>
              
              {questions.map((question, qIndex) => (
                <div key={question.id} className="bg-gray-50 rounded-lg p-6 mb-4">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-medium text-gray-900 text-lg">Question {qIndex + 1}</h4>
                    <button
                      onClick={() => removeQuestion(qIndex)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-gray-700 mb-4 text-lg">{question.question}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {question.options.map((option, oIndex) => (
                      <div
                        key={oIndex}
                        className={`p-3 rounded-lg text-sm ${
                          oIndex === question.correctAnswer
                            ? 'bg-green-100 text-green-800 font-medium border-2 border-green-300'
                            : 'bg-white text-gray-700 border border-gray-200'
                        }`}
                      >
                        <span className="font-semibold">{String.fromCharCode(65 + oIndex)}.</span> {option}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                <h4 className="font-semibold text-gray-900 mb-4 text-lg">Add New Question</h4>
                <input
                  type="text"
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Enter your question"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {newOptions.map((option, index) => (
                    <div key={index}>
                      <div className="flex items-center space-x-2 mb-2">
                        <input
                          type="radio"
                          name="correctAnswer"
                          checked={correctAnswer === index}
                          onChange={() => setCorrectAnswer(index)}
                          className="text-blue-600 w-4 h-4"
                        />
                        <label className="text-sm font-medium text-gray-700">
                          Option {String.fromCharCode(65 + index)} (Correct Answer)
                        </label>
                      </div>
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => {
                          const updated = [...newOptions];
                          updated[index] = e.target.value;
                          setNewOptions(updated);
                        }}
                        placeholder={`Option ${String.fromCharCode(65 + index)}`}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={addQuestion}
                  disabled={!newQuestion.trim() || !newOptions.every(opt => opt.trim())}
                  className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-5 h-5 inline mr-2" />
                  Add Question
                </button>
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t">
              <button
                onClick={() => setShowCreateQuiz(false)}
                className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateQuiz}
                disabled={!quizTitle.trim() || questions.length === 0}
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Quiz
              </button>
            </div>
          </div>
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

      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Live Quiz Management</h2>
        <p className="text-xl text-gray-600">Year {year} Physics Quizzes</p>
      </div>

      <div className="mb-8">
        <button
          onClick={() => setShowCreateQuiz(true)}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Create New Quiz</span>
        </button>
      </div>

      <div className="grid gap-6">
        {yearQuizzes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Play className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Quizzes Yet</h3>
            <p className="text-gray-600 mb-6">Create your first live quiz for Year {year} students</p>
            <button
              onClick={() => setShowCreateQuiz(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Create Quiz
            </button>
          </div>
        ) : (
          yearQuizzes.map((quiz) => (
            <div key={quiz.id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{quiz.title}</h3>
                  <p className="text-gray-600">
                    {quiz.questions.length} questions • Created {quiz.createdAt.toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      quiz.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {quiz.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <button
                    onClick={() => toggleQuizStatus(quiz.id, quiz.isActive)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      quiz.isActive
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {quiz.isActive ? (
                      <>
                        <Pause className="w-4 h-4" />
                        <span>Deactivate</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>Activate</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-900 mb-3">Questions Preview:</h4>
                <div className="space-y-2">
                  {quiz.questions.slice(0, 3).map((question, index) => (
                    <div key={question.id} className="text-sm text-gray-600">
                      <span className="font-medium">{index + 1}.</span> {question.question}
                    </div>
                  ))}
                  {quiz.questions.length > 3 && (
                    <div className="text-sm text-gray-500 italic">
                      ...and {quiz.questions.length - 3} more questions
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UploadQuiz;