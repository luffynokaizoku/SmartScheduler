import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, RefreshCw, Save, Download, CheckCircle, AlertTriangle } from 'lucide-react';

interface TimetableCreatorProps {
  onBack: () => void;
}

const TimetableCreator: React.FC<TimetableCreatorProps> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOptions, setGeneratedOptions] = useState<any[]>([]);

  // Form states
  const [basicInfo, setBasicInfo] = useState({
    department: '',
    semester: '',
    academicYear: '2024-25',
    effectiveFrom: ''
  });

  const [parameters, setParameters] = useState({
    maxClassesPerDay: 6,
    maxConsecutiveClasses: 3,
    breakDuration: 15,
    lunchBreakDuration: 60,
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    timeSlots: [
      { start: '09:00', end: '10:00' },
      { start: '10:00', end: '11:00' },
      { start: '11:15', end: '12:15' },
      { start: '12:15', end: '13:15' },
      { start: '14:15', end: '15:15' },
      { start: '15:15', end: '16:15' }
    ]
  });

  const [resources, setResources] = useState({
    classrooms: [
      { name: 'Room 101', capacity: 60, type: 'Classroom' },
      { name: 'Room 201', capacity: 45, type: 'Classroom' },
      { name: 'Lab 301', capacity: 30, type: 'Computer Lab' },
      { name: 'Lab 302', capacity: 25, type: 'Electronics Lab' }
    ],
    faculty: [
      { name: 'Prof. Rajesh Kumar', subjects: ['Data Structures', 'Algorithms'], maxHours: 20 },
      { name: 'Dr. Priya Sharma', subjects: ['Database Systems', 'Software Engineering'], maxHours: 18 },
      { name: 'Dr. Anita Singh', subjects: ['Mathematics-III', 'Statistics'], maxHours: 22 }
    ]
  });

  const [subjects, setSubjects] = useState([
    { name: 'Data Structures', faculty: 'Prof. Rajesh Kumar', hoursPerWeek: 4, type: 'Theory', batch: 'CS-3A' },
    { name: 'Database Systems', faculty: 'Dr. Priya Sharma', hoursPerWeek: 4, type: 'Theory', batch: 'CS-3A' },
    { name: 'Mathematics-III', faculty: 'Dr. Anita Singh', hoursPerWeek: 3, type: 'Theory', batch: 'CS-3A' },
    { name: 'DS Lab', faculty: 'Prof. Rajesh Kumar', hoursPerWeek: 2, type: 'Practical', batch: 'CS-3A' }
  ]);

  const steps = [
    { number: 1, title: 'Basic Information', description: 'Department and semester details' },
    { number: 2, title: 'Parameters', description: 'Scheduling constraints and preferences' },
    { number: 3, title: 'Resources', description: 'Classrooms and faculty information' },
    { number: 4, title: 'Subjects', description: 'Subject details and requirements' },
    { number: 5, title: 'Generate', description: 'Create optimized timetables' }
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation process
    setTimeout(() => {
      const mockOptions = [
        {
          id: 1,
          name: 'Balanced Distribution',
          score: 95,
          conflicts: 0,
          utilization: 88,
          description: 'Even distribution of subjects across the week with no conflicts',
          highlights: ['No scheduling conflicts', 'High room utilization', 'Balanced faculty workload']
        },
        {
          id: 2,
          name: 'Morning Focused',
          score: 92,
          conflicts: 1,
          utilization: 85,
          description: 'Prioritizes morning classes with minimal afternoon sessions',
          highlights: ['Morning heavy schedule', 'Single minor conflict', 'Good for commuting students']
        },
        {
          id: 3,
          name: 'Lab Optimized',
          score: 89,
          conflicts: 0,
          utilization: 82,
          description: 'Optimizes laboratory session scheduling and equipment usage',
          highlights: ['Optimal lab utilization', 'Theory-practical alignment', 'Resource efficient']
        }
      ];
      
      setGeneratedOptions(mockOptions);
      setIsGenerating(false);
      setCurrentStep(5);
    }, 3000);
  };

  const addTimeSlot = () => {
    setParameters({
      ...parameters,
      timeSlots: [...parameters.timeSlots, { start: '', end: '' }]
    });
  };

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { name: '', faculty: '', hoursPerWeek: 1, type: 'Theory', batch: '' }
    ]);
  };

  const removeSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">Basic Information</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Department</label>
                <select
                  value={basicInfo.department}
                  onChange={(e) => setBasicInfo({...basicInfo, department: e.target.value})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                >
                  <option value="" className="bg-gray-800">Select Department</option>
                  <option value="Computer Science" className="bg-gray-800">Computer Science</option>
                  <option value="Electronics" className="bg-gray-800">Electronics</option>
                  <option value="Mechanical" className="bg-gray-800">Mechanical</option>
                  <option value="Civil" className="bg-gray-800">Civil</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Semester</label>
                <select
                  value={basicInfo.semester}
                  onChange={(e) => setBasicInfo({...basicInfo, semester: e.target.value})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                >
                  <option value="" className="bg-gray-800">Select Semester</option>
                  {[1,2,3,4,5,6,7,8].map(sem => (
                    <option key={sem} value={`Semester ${sem}`} className="bg-gray-800">Semester {sem}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Academic Year</label>
                <input
                  type="text"
                  value={basicInfo.academicYear}
                  onChange={(e) => setBasicInfo({...basicInfo, academicYear: e.target.value})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Effective From</label>
                <input
                  type="date"
                  value={basicInfo.effectiveFrom}
                  onChange={(e) => setBasicInfo({...basicInfo, effectiveFrom: e.target.value})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">Scheduling Parameters</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Max Classes Per Day</label>
                <input
                  type="number"
                  value={parameters.maxClassesPerDay}
                  onChange={(e) => setParameters({...parameters, maxClassesPerDay: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                  min="1"
                  max="10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Max Consecutive Classes</label>
                <input
                  type="number"
                  value={parameters.maxConsecutiveClasses}
                  onChange={(e) => setParameters({...parameters, maxConsecutiveClasses: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                  min="1"
                  max="5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Break Duration (minutes)</label>
                <input
                  type="number"
                  value={parameters.breakDuration}
                  onChange={(e) => setParameters({...parameters, breakDuration: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                  min="5"
                  max="30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Lunch Break (minutes)</label>
                <input
                  type="number"
                  value={parameters.lunchBreakDuration}
                  onChange={(e) => setParameters({...parameters, lunchBreakDuration: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                  min="30"
                  max="120"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-4">Time Slots</label>
              <div className="space-y-3">
                {parameters.timeSlots.map((slot, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <input
                      type="time"
                      value={slot.start}
                      onChange={(e) => {
                        const newSlots = [...parameters.timeSlots];
                        newSlots[index].start = e.target.value;
                        setParameters({...parameters, timeSlots: newSlots});
                      }}
                      className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                    />
                    <span className="text-white">to</span>
                    <input
                      type="time"
                      value={slot.end}
                      onChange={(e) => {
                        const newSlots = [...parameters.timeSlots];
                        newSlots[index].end = e.target.value;
                        setParameters({...parameters, timeSlots: newSlots});
                      }}
                      className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                    />
                    {parameters.timeSlots.length > 1 && (
                      <button
                        onClick={() => {
                          const newSlots = parameters.timeSlots.filter((_, i) => i !== index);
                          setParameters({...parameters, timeSlots: newSlots});
                        }}
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-white/10 rounded-lg transition-all duration-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={addTimeSlot}
                  className="flex items-center space-x-2 px-3 py-2 text-purple-400 hover:text-purple-300 hover:bg-white/10 rounded-lg transition-all duration-300"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Time Slot</span>
                </button>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">Resources</h3>
            
            {/* Classrooms */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Available Classrooms</h4>
              <div className="grid gap-4">
                {resources.classrooms.map((room, index) => (
                  <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex justify-between items-center">
                      <div>
                        <h5 className="text-white font-medium">{room.name}</h5>
                        <p className="text-gray-400 text-sm">{room.type} • Capacity: {room.capacity}</p>
                      </div>
                      <button className="text-red-400 hover:text-red-300 transition-colors duration-300">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
                <button className="flex items-center justify-center space-x-2 p-4 border-2 border-dashed border-white/20 rounded-lg text-purple-400 hover:text-purple-300 hover:border-purple-400/50 transition-all duration-300">
                  <Plus className="h-4 w-4" />
                  <span>Add Classroom</span>
                </button>
              </div>
            </div>

            {/* Faculty */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Faculty Members</h4>
              <div className="grid gap-4">
                {resources.faculty.map((faculty, index) => (
                  <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="text-white font-medium">{faculty.name}</h5>
                        <p className="text-gray-400 text-sm">Max Hours: {faculty.maxHours}/week</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {faculty.subjects.map((subject) => (
                            <span key={subject} className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs">
                              {subject}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button className="text-red-400 hover:text-red-300 transition-colors duration-300">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
                <button className="flex items-center justify-center space-x-2 p-4 border-2 border-dashed border-white/20 rounded-lg text-purple-400 hover:text-purple-300 hover:border-purple-400/50 transition-all duration-300">
                  <Plus className="h-4 w-4" />
                  <span>Add Faculty</span>
                </button>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-white">Subject Configuration</h3>
              <button
                onClick={addSubject}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <Plus className="h-4 w-4" />
                <span>Add Subject</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {subjects.map((subject, index) => (
                <div key={index} className="p-6 bg-white/5 rounded-lg border border-white/10">
                  <div className="grid md:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Subject Name</label>
                      <input
                        type="text"
                        value={subject.name}
                        onChange={(e) => {
                          const newSubjects = [...subjects];
                          newSubjects[index].name = e.target.value;
                          setSubjects(newSubjects);
                        }}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                        placeholder="Subject name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Faculty</label>
                      <select
                        value={subject.faculty}
                        onChange={(e) => {
                          const newSubjects = [...subjects];
                          newSubjects[index].faculty = e.target.value;
                          setSubjects(newSubjects);
                        }}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                      >
                        <option value="" className="bg-gray-800">Select Faculty</option>
                        {resources.faculty.map((faculty) => (
                          <option key={faculty.name} value={faculty.name} className="bg-gray-800">
                            {faculty.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Hours/Week</label>
                      <input
                        type="number"
                        value={subject.hoursPerWeek}
                        onChange={(e) => {
                          const newSubjects = [...subjects];
                          newSubjects[index].hoursPerWeek = parseInt(e.target.value);
                          setSubjects(newSubjects);
                        }}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                        min="1"
                        max="10"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Type</label>
                      <select
                        value={subject.type}
                        onChange={(e) => {
                          const newSubjects = [...subjects];
                          newSubjects[index].type = e.target.value as 'Theory' | 'Practical';
                          setSubjects(newSubjects);
                        }}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                      >
                        <option value="Theory" className="bg-gray-800">Theory</option>
                        <option value="Practical" className="bg-gray-800">Practical</option>
                      </select>
                    </div>

                    <div className="flex items-end">
                      <button
                        onClick={() => removeSubject(index)}
                        className="w-full py-2 text-red-400 hover:text-red-300 hover:bg-white/10 rounded-lg transition-all duration-300"
                      >
                        <Trash2 className="h-4 w-4 mx-auto" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
              <h4 className="text-purple-300 font-medium mb-2">Summary</h4>
              <div className="text-sm text-gray-300">
                <p>Total Subjects: {subjects.length}</p>
                <p>Total Hours per Week: {subjects.reduce((sum, s) => sum + s.hoursPerWeek, 0)}</p>
                <p>Theory Classes: {subjects.filter(s => s.type === 'Theory').length}</p>
                <p>Practical Classes: {subjects.filter(s => s.type === 'Practical').length}</p>
              </div>
            </div>
          </div>
        );

      case 5:
        if (isGenerating) {
          return (
            <div className="text-center py-12">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                  <RefreshCw className="absolute inset-0 m-auto h-8 w-8 text-purple-400 animate-pulse" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Generating Optimized Timetables</h3>
              <p className="text-gray-300 mb-6">Our AI is analyzing your requirements and creating multiple optimized options...</p>
              <div className="max-w-md mx-auto bg-white/5 rounded-lg p-4">
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span>Analyzing scheduling constraints</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span>Optimizing resource allocation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
                    <span>Generating alternative options</span>
                  </div>
                </div>
              </div>
            </div>
          );
        }

        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">Generated Timetable Options</h3>
            
            <div className="grid gap-6">
              {generatedOptions.map((option) => (
                <div
                  key={option.id}
                  className="p-6 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold text-white mb-2">{option.name}</h4>
                      <p className="text-gray-300">{option.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white mb-1">{option.score}%</div>
                      <div className="text-sm text-gray-400">Optimization Score</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-lg font-semibold text-white">{option.conflicts}</div>
                      <div className="text-sm text-gray-400">Conflicts</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-lg font-semibold text-white">{option.utilization}%</div>
                      <div className="text-sm text-gray-400">Room Utilization</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-lg font-semibold text-white">{option.score}%</div>
                      <div className="text-sm text-gray-400">Overall Score</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h5 className="text-sm font-medium text-gray-300 mb-2">Key Highlights:</h5>
                    <ul className="space-y-1">
                      {option.highlights.map((highlight: string, idx: number) => (
                        <li key={idx} className="flex items-center space-x-2 text-sm text-gray-300">
                          <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex space-x-3">
                    <button className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                      Preview Timetable
                    </button>
                    <button className="flex-1 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                      Select & Publish
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleGenerate}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Generate New Options</span>
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-transparent p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors duration-300 mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Dashboard</span>
          </button>
          
          <h1 className="text-4xl font-bold text-white mb-2">Create New Timetable</h1>
          <p className="text-xl text-gray-300">Follow the steps to generate optimized timetables</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                    currentStep >= step.number
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-white/10 text-gray-400 border border-white/20'
                  }`}>
                    {step.number}
                  </div>
                  <div className="text-center mt-2">
                    <div className={`text-sm font-medium ${
                      currentStep >= step.number ? 'text-white' : 'text-gray-400'
                    }`}>
                      {step.title}
                    </div>
                    <div className="text-xs text-gray-500">{step.description}</div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 transition-all duration-300 ${
                    currentStep > step.number 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                      : 'bg-white/20'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        {currentStep < 5 && (
          <div className="flex justify-between mt-8">
            <button
              onClick={() => currentStep > 1 && setCurrentStep(currentStep - 1)}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                currentStep === 1
                  ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Previous
            </button>
            
            <button
              onClick={() => {
                if (currentStep === 4) {
                  handleGenerate();
                } else {
                  setCurrentStep(currentStep + 1);
                }
              }}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
            >
              {currentStep === 4 ? 'Generate Timetables' : 'Next'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimetableCreator;