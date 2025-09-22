import React, { useState } from 'react';
import { ArrowLeft, Plus, BookOpen, FileText, Upload, Image, Link, Pizza as Quiz } from 'lucide-react';
import { Unit, SubtopicContent, Question } from '../../App';

interface UploadNotesProps {
  year: '12' | '13';
  units: Unit[];
  onUpdateUnits: (units: Unit[]) => void;
  onBack: () => void;
}

const UploadNotes: React.FC<UploadNotesProps> = ({ year, units, onUpdateUnits, onBack }) => {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [selectedSubtopic, setSelectedSubtopic] = useState<SubtopicContent | null>(null);
  const [showAddSubtopic, setShowAddSubtopic] = useState(false);
  const [newSubtopicTitle, setNewSubtopicTitle] = useState('');

  const handleAddSubtopic = () => {
    if (!selectedUnit || !newSubtopicTitle.trim()) return;

    const newSubtopic: SubtopicContent = {
      id: `subtopic-${Date.now()}`,
      title: newSubtopicTitle,
      images: [],
      notes: '',
    };

    const updatedUnits = units.map(unit => 
      unit.id === selectedUnit.id
        ? { ...unit, subtopics: [...unit.subtopics, newSubtopic] }
        : unit
    );

    onUpdateUnits(updatedUnits);
    setNewSubtopicTitle('');
    setShowAddSubtopic(false);
  };

  const updateSubtopic = (updatedSubtopic: SubtopicContent) => {
    if (!selectedUnit) return;

    const updatedUnits = units.map(unit => 
      unit.id === selectedUnit.id
        ? {
            ...unit,
            subtopics: unit.subtopics.map(subtopic =>
              subtopic.id === updatedSubtopic.id ? updatedSubtopic : subtopic
            )
          }
        : unit
    );

    onUpdateUnits(updatedUnits);
    
    // Update selected unit state
    const updatedUnit = updatedUnits.find(u => u.id === selectedUnit.id);
    if (updatedUnit) {
      setSelectedUnit(updatedUnit);
    }
  };

  if (selectedSubtopic && selectedUnit) {
    return (
      <SubtopicEditor
        subtopic={selectedSubtopic}
        onUpdate={updateSubtopic}
        onBack={() => setSelectedSubtopic(null)}
        year={year}
        unit={selectedUnit}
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {selectedUnit.subtopics.map((subtopic) => (
            <div
              key={subtopic.id}
              onClick={() => setSelectedSubtopic(subtopic)}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all cursor-pointer transform hover:scale-105"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <FileText className="w-6 h-6 text-blue-900" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{subtopic.title}</h3>
              <p className="text-sm text-gray-600">
                {subtopic.notes ? 'Has content' : 'No content yet'}
              </p>
            </div>
          ))}
          
          <div
            onClick={() => setShowAddSubtopic(true)}
            className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-gray-200 rounded-full mb-4">
              <Plus className="w-6 h-6 text-gray-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Add Sub-topic</h3>
            <p className="text-sm text-gray-600">Create a new sub-topic</p>
          </div>
        </div>

        {showAddSubtopic && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Sub-topic</h3>
            <div className="flex space-x-4">
              <input
                type="text"
                value={newSubtopicTitle}
                onChange={(e) => setNewSubtopicTitle(e.target.value)}
                placeholder="Enter sub-topic title"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleAddSubtopic}
                className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => setShowAddSubtopic(false)}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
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
        <p className="text-xl text-gray-600">Select a unit to manage sub-topics and content</p>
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
              {unit.subtopics.length} sub-topics
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

interface SubtopicEditorProps {
  subtopic: SubtopicContent;
  onUpdate: (subtopic: SubtopicContent) => void;
  onBack: () => void;
  year: '12' | '13';
  unit: Unit;
}

const SubtopicEditor: React.FC<SubtopicEditorProps> = ({ subtopic, onUpdate, onBack, year, unit }) => {
  const [videoUrl, setVideoUrl] = useState(subtopic.videoUrl || '');
  const [notes, setNotes] = useState(subtopic.notes || '');
  const [images, setImages] = useState<string[]>(subtopic.images || []);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [quizQuestions, setQuizQuestions] = useState<Question[]>(
    subtopic.quiz?.questions || []
  );
  const [newQuestion, setNewQuestion] = useState('');
  const [newOptions, setNewOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);

  const handleSave = () => {
    const updatedSubtopic: SubtopicContent = {
      ...subtopic,
      videoUrl: videoUrl.trim() || undefined,
      notes: notes.trim(),
      images,
      quiz: quizQuestions.length > 0 ? { questions: quizQuestions } : undefined
    };
    onUpdate(updatedSubtopic);
  };

  const addImage = () => {
    if (newImageUrl.trim()) {
      setImages([...images, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const addQuizQuestion = () => {
    if (newQuestion.trim() && newOptions.every(option => option.trim())) {
      const question: Question = {
        id: `question-${Date.now()}`,
        question: newQuestion.trim(),
        options: newOptions.map(opt => opt.trim()),
        correctAnswer
      };
      setQuizQuestions([...quizQuestions, question]);
      setNewQuestion('');
      setNewOptions(['', '', '', '']);
      setCorrectAnswer(0);
    }
  };

  const removeQuestion = (index: number) => {
    setQuizQuestions(quizQuestions.filter((_, i) => i !== index));
  };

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
          {/* Video URL */}
          <div>
            <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900 mb-4">
              <Link className="w-5 h-5" />
              <span>Video URL</span>
            </label>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="Enter video URL (YouTube, Vimeo, etc.)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Images */}
          <div>
            <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900 mb-4">
              <Image className="w-5 h-5" />
              <span>Images</span>
            </label>
            <div className="flex space-x-2 mb-4">
              <input
                type="url"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="Enter image URL"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={addImage}
                className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Add Image
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((imageUrl, index) => (
                <div key={index} className="relative group">
                  <img
                    src={imageUrl}
                    alt={`Content ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900 mb-4">
              <FileText className="w-5 h-5" />
              <span>Notes</span>
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter study notes and explanations..."
              rows={8}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
            />
          </div>

          {/* Quiz Questions */}
          <div>
            <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900 mb-4">
              <Quiz className="w-5 h-5" />
              <span>Quiz Questions</span>
            </label>
            
            {quizQuestions.map((question, qIndex) => (
              <div key={question.id} className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-900">Question {qIndex + 1}</h4>
                  <button
                    onClick={() => removeQuestion(qIndex)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
                <p className="text-gray-700 mb-2">{question.question}</p>
                <div className="grid grid-cols-2 gap-2">
                  {question.options.map((option, oIndex) => (
                    <div
                      key={oIndex}
                      className={`p-2 rounded text-sm ${
                        oIndex === question.correctAnswer
                          ? 'bg-green-100 text-green-800 font-medium'
                          : 'bg-white text-gray-700'
                      }`}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-blue-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Add New Question</h4>
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Enter question"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="grid grid-cols-2 gap-4 mb-4">
                {newOptions.map((option, index) => (
                  <div key={index}>
                    <div className="flex items-center space-x-2 mb-2">
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={correctAnswer === index}
                        onChange={() => setCorrectAnswer(index)}
                        className="text-blue-600"
                      />
                      <label className="text-sm font-medium text-gray-700">
                        Option {index + 1} (Correct)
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
                      placeholder={`Option ${index + 1}`}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={addQuizQuestion}
                className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Add Question
              </button>
            </div>
          </div>

          <div className="flex justify-end space-x-4 pt-6 border-t">
            <button
              onClick={onBack}
              className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadNotes;