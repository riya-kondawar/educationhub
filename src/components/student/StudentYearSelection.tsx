import React from 'react';
import { ArrowLeft, BookOpen, GraduationCap, Play } from 'lucide-react';

interface StudentYearSelectionProps {
  onYearSelect: (year: '12' | '13', action: 'learn' | 'quiz') => void;
  actionType: 'learn' | 'quiz';
  onBack: () => void;
}

const StudentYearSelection: React.FC<StudentYearSelectionProps> = ({ onYearSelect, actionType, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Dashboard</span>
      </button>

      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Select Year - {actionType === 'learn' ? 'Learn Now' : 'Take Quiz'}
        </h2>
        <p className="text-xl text-gray-600">
          Choose your year level to {actionType === 'learn' ? 'start learning' : 'take quizzes'}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div 
          onClick={() => onYearSelect('12', actionType)}
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 border-2 border-transparent hover:border-blue-200"
        >
          <div className="flex items-center justify-center w-20 h-20 bg-blue-900 rounded-full mb-6 mx-auto">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-4 text-center">YEAR 12</h3>
          <p className="text-gray-600 text-center mb-6">
            {actionType === 'learn' 
              ? 'Access Year 12 physics content and materials' 
              : 'Take quizzes for Year 12 physics topics'
            }
          </p>
          <div className="text-center">
            <span className="inline-flex items-center space-x-2 bg-blue-900 text-white px-6 py-2 rounded-full font-semibold">
              {actionType === 'learn' ? <BookOpen className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>Select Year 12</span>
            </span>
          </div>
        </div>

        <div 
          onClick={() => onYearSelect('13', actionType)}
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 border-2 border-transparent hover:border-green-200"
        >
          <div className="flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-6 mx-auto">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-4 text-center">YEAR 13</h3>
          <p className="text-gray-600 text-center mb-6">
            {actionType === 'learn' 
              ? 'Access Year 13 physics content and materials' 
              : 'Take quizzes for Year 13 physics topics'
            }
          </p>
          <div className="text-center">
            <span className="inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded-full font-semibold">
              {actionType === 'learn' ? <BookOpen className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>Select Year 13</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentYearSelection;