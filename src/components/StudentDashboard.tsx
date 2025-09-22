import React, { useState } from 'react';
import { LogOut, BookOpen, Play, FileText, Trophy } from 'lucide-react';
import { User, LiveQuiz, Unit, QuizResult } from '../App';
import StudentHome from './student/StudentHome';
import StudentYearSelection from './student/StudentYearSelection';
import LearnNow from './student/LearnNow';
import TakeQuiz from './student/TakeQuiz';

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
  liveQuizzes: LiveQuiz[];
  units: { [year: string]: Unit[] };
  onAddQuizResult: (result: QuizResult) => void;
}

type View = 'home' | 'year-selection' | 'learn-now' | 'take-quiz';

const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  onLogout,
  liveQuizzes,
  units,
  onAddQuizResult
}) => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedYear, setSelectedYear] = useState<'12' | '13' | null>(null);
  const [actionType, setActionType] = useState<'learn' | 'quiz' | null>(null);

  const handleYearSelect = (year: '12' | '13', action: 'learn' | 'quiz') => {
    setSelectedYear(year);
    setActionType(action);
    if (action === 'learn') {
      setCurrentView('learn-now');
    } else {
      setCurrentView('take-quiz');
    }
  };

  const goBack = () => {
    if (currentView === 'learn-now' || currentView === 'take-quiz') {
      setCurrentView('year-selection');
    } else if (currentView === 'year-selection') {
      setCurrentView('home');
    } else {
      setCurrentView('home');
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <StudentHome onNavigate={setCurrentView} />;
      case 'year-selection':
        return (
          <StudentYearSelection
            onYearSelect={handleYearSelect}
            actionType={actionType || 'learn'}
            onBack={goBack}
          />
        );
      case 'learn-now':
        return selectedYear ? (
          <LearnNow
            year={selectedYear}
            units={units[selectedYear]}
            user={user}
            onAddQuizResult={onAddQuizResult}
            onBack={goBack}
          />
        ) : null;
      case 'take-quiz':
        return selectedYear ? (
          <TakeQuiz
            year={selectedYear}
            liveQuizzes={liveQuizzes}
            user={user}
            onAddQuizResult={onAddQuizResult}
            onBack={goBack}
          />
        ) : null;
      default:
        return <StudentHome onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <BookOpen className="w-8 h-8 text-blue-900" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Physics Step by Step</h1>
                <p className="text-sm text-gray-500">Student Portal</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Welcome, {user.name}</p>
                <p className="text-xs text-gray-500">Student</p>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default StudentDashboard;