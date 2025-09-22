import React, { useState } from 'react';
import { LogOut, Upload, FileText, BarChart3, BookOpen, Users, Plus } from 'lucide-react';
import { User, QuizResult, LiveQuiz, Unit } from '../App';
import YearSelection from './teacher/YearSelection';
import TeacherHome from './teacher/TeacherHome';
import UploadNotes from './teacher/UploadNotes';
import UploadQuiz from './teacher/UploadQuiz';
import ScoreDashboard from './teacher/ScoreDashboard';

interface TeacherDashboardProps {
  user: User;
  onLogout: () => void;
  quizResults: QuizResult[];
  liveQuizzes: LiveQuiz[];
  onAddLiveQuiz: (quiz: LiveQuiz) => void;
  onUpdateLiveQuiz: (quizId: string, isActive: boolean) => void;
  units: { [year: string]: Unit[] };
  onUpdateUnits: (year: '12' | '13', units: Unit[]) => void;
}

type View = 'home' | 'year-selection' | 'upload-notes' | 'upload-quiz' | 'scores';

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  user,
  onLogout,
  quizResults,
  liveQuizzes,
  onAddLiveQuiz,
  onUpdateLiveQuiz,
  units,
  onUpdateUnits
}) => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedYear, setSelectedYear] = useState<'12' | '13' | null>(null);
  const [actionType, setActionType] = useState<'notes' | 'quiz' | null>(null);

  const handleYearSelect = (year: '12' | '13', action: 'notes' | 'quiz') => {
    setSelectedYear(year);
    setActionType(action);
    if (action === 'notes') {
      setCurrentView('upload-notes');
    } else {
      setCurrentView('upload-quiz');
    }
  };

  const goBack = () => {
    if (currentView === 'upload-notes' || currentView === 'upload-quiz') {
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
        return <TeacherHome onNavigate={setCurrentView} />;
      case 'year-selection':
        return (
          <YearSelection
            onYearSelect={handleYearSelect}
            actionType={actionType || 'notes'}
            onBack={goBack}
          />
        );
      case 'upload-notes':
        return selectedYear ? (
          <UploadNotes
            year={selectedYear}
            units={units[selectedYear]}
            onUpdateUnits={(updatedUnits) => onUpdateUnits(selectedYear, updatedUnits)}
            onBack={goBack}
          />
        ) : null;
      case 'upload-quiz':
        return selectedYear ? (
          <UploadQuiz
            year={selectedYear}
            onAddLiveQuiz={onAddLiveQuiz}
            liveQuizzes={liveQuizzes}
            onUpdateLiveQuiz={onUpdateLiveQuiz}
            onBack={goBack}
          />
        ) : null;
      case 'scores':
        return <ScoreDashboard quizResults={quizResults} onBack={() => setCurrentView('home')} />;
      default:
        return <TeacherHome onNavigate={setCurrentView} />;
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
                <p className="text-sm text-gray-500">Teacher Portal</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Welcome, {user.name}</p>
                <p className="text-xs text-gray-500">Teacher</p>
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

export default TeacherDashboard;