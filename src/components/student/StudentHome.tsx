import React from 'react';
import { BookOpen, Play, Trophy, Star } from 'lucide-react';

interface StudentHomeProps {
  onNavigate: (view: 'year-selection') => void;
}

const StudentHome: React.FC<StudentHomeProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Student Dashboard</h2>
        <p className="text-xl text-gray-600">Learn physics step by step and test your knowledge</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div 
          onClick={() => onNavigate('year-selection')}
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 border-2 border-transparent hover:border-blue-200"
        >
          <div className="flex items-center justify-center w-16 h-16 bg-blue-900 rounded-full mb-6 mx-auto">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Learn Now</h3>
          <p className="text-gray-600 text-center mb-6">
            Access study materials, watch videos, and learn physics concepts step by step
          </p>
          <div className="flex items-center justify-center space-x-2 text-blue-900 font-semibold">
            <Star className="w-5 h-5" />
            <span>Start Learning</span>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('year-selection')}
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 border-2 border-transparent hover:border-green-200"
        >
          <div className="flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-6 mx-auto">
            <Play className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Take Quiz</h3>
          <p className="text-gray-600 text-center mb-6">
            Test your knowledge with live quizzes and track your progress
          </p>
          <div className="flex items-center justify-center space-x-2 text-green-600 font-semibold">
            <Trophy className="w-5 h-5" />
            <span>Take Quiz</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-8 text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Master Physics?</h3>
          <p className="text-blue-100 mb-6">
            Choose your year level and start your learning journey. Our step-by-step approach 
            makes complex physics concepts easy to understand.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Interactive Learning</h4>
              <p className="text-sm text-blue-100">Videos, images, and detailed notes</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Practice Quizzes</h4>
              <p className="text-sm text-blue-100">Test your knowledge and get instant results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentHome;