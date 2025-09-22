import React, { useState } from 'react';
import { User, BookOpen, Upload, FileText, Play, BarChart3, GraduationCap, Users } from 'lucide-react';
import LoginPage from './components/LoginPage';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';

export interface User {
  id: string;
  name: string;
  role: 'teacher' | 'student';
  email: string;
}

export interface QuizResult {
  studentId: string;
  studentName: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  year: '12' | '13';
  unit?: string;
  subtopic?: string;
  timestamp: Date;
}

export interface LiveQuiz {
  id: string;
  title: string;
  year: '12' | '13';
  questions: Question[];
  isActive: boolean;
  createdBy: string;
  createdAt: Date;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface SubtopicContent {
  id: string;
  title: string;
  videoUrl?: string;
  images: string[];
  notes: string;
  quiz?: {
    questions: Question[];
  };
}

export interface Unit {
  id: string;
  title: string;
  subtopics: SubtopicContent[];
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [liveQuizzes, setLiveQuizzes] = useState<LiveQuiz[]>([]);
  const [units, setUnits] = useState<{ [year: string]: Unit[] }>({
    '12': Array.from({ length: 10 }, (_, i) => ({
      id: `unit-12-${i + 1}`,
      title: `Unit ${i + 1}`,
      subtopics: []
    })),
    '13': Array.from({ length: 10 }, (_, i) => ({
      id: `unit-13-${i + 1}`,
      title: `Unit ${i + 1}`,
      subtopics: []
    }))
  });

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const addQuizResult = (result: QuizResult) => {
    setQuizResults(prev => [...prev, result]);
  };

  const addLiveQuiz = (quiz: LiveQuiz) => {
    setLiveQuizzes(prev => [...prev, quiz]);
  };

  const updateLiveQuiz = (quizId: string, isActive: boolean) => {
    setLiveQuizzes(prev => prev.map(quiz => 
      quiz.id === quizId ? { ...quiz, isActive } : quiz
    ));
  };

  const updateUnits = (year: '12' | '13', updatedUnits: Unit[]) => {
    setUnits(prev => ({
      ...prev,
      [year]: updatedUnits
    }));
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {user.role === 'teacher' ? (
        <TeacherDashboard 
          user={user}
          onLogout={handleLogout}
          quizResults={quizResults}
          liveQuizzes={liveQuizzes}
          onAddLiveQuiz={addLiveQuiz}
          onUpdateLiveQuiz={updateLiveQuiz}
          units={units}
          onUpdateUnits={updateUnits}
        />
      ) : (
        <StudentDashboard 
          user={user}
          onLogout={handleLogout}
          liveQuizzes={liveQuizzes}
          units={units}
          onAddQuizResult={addQuizResult}
        />
      )}
    </div>
  );
}

export default App;