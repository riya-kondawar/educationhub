import React, { useState } from 'react';
import { ArrowLeft, BarChart3, User, Calendar, Award, Filter } from 'lucide-react';
import { QuizResult } from '../../App';

interface ScoreDashboardProps {
  quizResults: QuizResult[];
  onBack: () => void;
}

const ScoreDashboard: React.FC<ScoreDashboardProps> = ({ quizResults, onBack }) => {
  const [filterYear, setFilterYear] = useState<'all' | '12' | '13'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'score' | 'student'>('date');

  const filteredResults = quizResults
    .filter(result => filterYear === 'all' || result.year === filterYear)
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        case 'score':
          return (b.score / b.totalQuestions) - (a.score / a.totalQuestions);
        case 'student':
          return a.studentName.localeCompare(b.studentName);
        default:
          return 0;
      }
    });

  const getScoreColor = (score: number, total: number) => {
    const percentage = (score / total) * 100;
    if (percentage >= 80) return 'text-green-600 bg-green-100';
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getAverageScore = () => {
    if (filteredResults.length === 0) return 0;
    const total = filteredResults.reduce((sum, result) => 
      sum + (result.score / result.totalQuestions) * 100, 0
    );
    return (total / filteredResults.length).toFixed(1);
  };

  const getTopPerformers = () => {
    const studentScores = filteredResults.reduce((acc, result) => {
      const key = result.studentName;
      if (!acc[key]) {
        acc[key] = { scores: [], totalQuizzes: 0 };
      }
      acc[key].scores.push((result.score / result.totalQuestions) * 100);
      acc[key].totalQuizzes++;
      return acc;
    }, {} as Record<string, { scores: number[], totalQuizzes: number }>);

    return Object.entries(studentScores)
      .map(([name, data]) => ({
        name,
        averageScore: data.scores.reduce((sum, score) => sum + score, 0) / data.scores.length,
        totalQuizzes: data.totalQuizzes
      }))
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, 5);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Dashboard</span>
      </button>

      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Score Dashboard</h2>
        <p className="text-xl text-gray-600">Track student performance and quiz results</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Quiz Attempts</h3>
              <p className="text-3xl font-bold text-blue-900">{filteredResults.length}</p>
            </div>
            <BarChart3 className="w-12 h-12 text-blue-900" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Average Score</h3>
              <p className="text-3xl font-bold text-green-600">{getAverageScore()}%</p>
            </div>
            <Award className="w-12 h-12 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Unique Students</h3>
              <p className="text-3xl font-bold text-purple-600">
                {new Set(filteredResults.map(r => r.studentName)).size}
              </p>
            </div>
            <User className="w-12 h-12 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Top Performers */}
      {getTopPerformers().length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Top Performers</h3>
          <div className="space-y-4">
            {getTopPerformers().map((student, index) => (
              <div key={student.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    index === 0 ? 'bg-yellow-500' :
                    index === 1 ? 'bg-gray-400' :
                    index === 2 ? 'bg-orange-600' : 'bg-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{student.name}</h4>
                    <p className="text-sm text-gray-600">{student.totalQuizzes} quiz{student.totalQuizzes !== 1 ? 'es' : ''} completed</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-green-600">{student.averageScore.toFixed(1)}%</span>
                  <p className="text-sm text-gray-600">Average Score</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <span className="font-semibold text-gray-900">Filters:</span>
          </div>
          <div className="flex flex-wrap items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value as 'all' | '12' | '13')}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Years</option>
                <option value="12">Year 12</option>
                <option value="13">Year 13</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'score' | 'student')}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="date">Date</option>
                <option value="score">Score</option>
                <option value="student">Student Name</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900">Quiz Results</h3>
        </div>
        
        {filteredResults.length === 0 ? (
          <div className="p-12 text-center">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Results Yet</h3>
            <p className="text-gray-600">Quiz results will appear here once students start taking quizzes</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quiz Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Percentage</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredResults.map((result, index) => {
                  const percentage = ((result.score / result.totalQuestions) * 100).toFixed(1);
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{result.studentName}</div>
                            <div className="text-sm text-gray-500">ID: {result.studentId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
                          Year {result.year}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {result.unit && result.subtopic ? (
                          <div>
                            <div className="font-medium">{result.unit}</div>
                            <div className="text-gray-500">{result.subtopic}</div>
                          </div>
                        ) : (
                          'Live Quiz'
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getScoreColor(result.score, result.totalQuestions)}`}>
                          {result.score}/{result.totalQuestions}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                        {percentage}%
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(result.timestamp).toLocaleDateString()}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreDashboard;