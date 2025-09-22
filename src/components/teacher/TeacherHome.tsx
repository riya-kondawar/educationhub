import React from 'react';
import { Upload, FileText, BarChart3, BookOpen, Users } from 'lucide-react';

interface TeacherHomeProps {
  onNavigate: (view: 'year-selection' | 'scores') => void;
}

const TeacherHome: React.FC<TeacherHomeProps> = ({ onNavigate }) => {
  const handleUploadNotes = () => {
    onNavigate('year-selection');
  };

  const handleUploadQuiz = () => {
    onNavigate('year-selection');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Teacher Dashboard</h2>
        <p className="text-xl text-gray-600">Manage your physics courses and track student progress</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div 
          onClick={handleUploadNotes}
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 border-2 border-transparent hover:border-blue-200"
        >
          <div className="flex items-center justify-center w-16 h-16 bg-blue-900 rounded-full mb-6 mx-auto">
            <Upload className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Upload Notes</h3>
          <p className="text-gray-600 text-center mb-6">
            Upload study materials, videos, images, and create quizzes for your students
          </p>
          <div className="flex items-center justify-center space-x-2 text-blue-900 font-semibold">
            <FileText className="w-5 h-5" />
            <span>Manage Content</span>
          </div>
        </div>

        <div 
          onClick={handleUploadQuiz}
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 border-2 border-transparent hover:border-blue-200"
        >
          <div className="flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-6 mx-auto">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Upload Live Quiz</h3>
          <p className="text-gray-600 text-center mb-6">
            Create and manage live quizzes for real-time student assessment
          </p>
          <div className="flex items-center justify-center space-x-2 text-green-600 font-semibold">
            <Users className="w-5 h-5" />
            <span>Create Quiz</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div 
          onClick={() => onNavigate('scores')}
          className="cursor-pointer hover:bg-gray-50 rounded-xl p-6 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-600 rounded-full">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Score Dashboard</h3>
                <p className="text-gray-600">View and analyze student quiz results and performance</p>
              </div>
            </div>
            <div className="text-purple-600 font-semibold">View Results →</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherHome;