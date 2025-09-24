import React, { useState } from 'react';
import { ArrowLeft, Download, Share, Calendar, Clock, MapPin, User, Filter, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

interface TimetableViewProps {
  onBack: () => void;
  userRole: 'admin' | 'faculty' | 'student';
}

const TimetableView: React.FC<TimetableViewProps> = ({ onBack, userRole }) => {
  const [selectedWeek, setSelectedWeek] = useState('current');
  const [viewMode, setViewMode] = useState<'week' | 'day'>('week');
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedDepartment, setSelectedDepartment] = useState('Computer Science');

  const timeSlots = [
    '09:00 - 10:00',
    '10:00 - 11:00', 
    '11:15 - 12:15',
    '12:15 - 13:15',
    '14:15 - 15:15',
    '15:15 - 16:15'
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Sample timetable data
  const timetableData = {
    'Monday': {
      '09:00 - 10:00': {
        subject: 'Data Structures',
        faculty: 'Prof. Rajesh Kumar',
        room: 'Room 201',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '10:00 - 11:00': {
        subject: 'Mathematics-III',
        faculty: 'Dr. Anita Singh',
        room: 'Room 105',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '11:15 - 12:15': {
        subject: 'Database Systems',
        faculty: 'Dr. Priya Sharma',
        room: 'Room 203',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '14:15 - 15:15': {
        subject: 'DS Lab',
        faculty: 'Prof. Rajesh Kumar',
        room: 'Lab 301',
        batch: 'CS-3A',
        type: 'Practical'
      }
    },
    'Tuesday': {
      '09:00 - 10:00': {
        subject: 'Algorithms',
        faculty: 'Prof. Rajesh Kumar',
        room: 'Room 201',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '10:00 - 11:00': {
        subject: 'Software Engineering',
        faculty: 'Dr. Priya Sharma',
        room: 'Room 105',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '11:15 - 12:15': {
        subject: 'Mathematics-III',
        faculty: 'Dr. Anita Singh',
        room: 'Room 203',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '12:15 - 13:15': {
        subject: 'Database Lab',
        faculty: 'Dr. Priya Sharma',
        room: 'Lab 302',
        batch: 'CS-3A',
        type: 'Practical'
      }
    },
    'Wednesday': {
      '09:00 - 10:00': {
        subject: 'Data Structures',
        faculty: 'Prof. Rajesh Kumar',
        room: 'Room 201',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '10:00 - 11:00': {
        subject: 'Database Systems',
        faculty: 'Dr. Priya Sharma',
        room: 'Room 105',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '14:15 - 15:15': {
        subject: 'Software Engineering',
        faculty: 'Dr. Priya Sharma',
        room: 'Room 203',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '15:15 - 16:15': {
        subject: 'Algorithms Lab',
        faculty: 'Prof. Rajesh Kumar',
        room: 'Lab 301',
        batch: 'CS-3A',
        type: 'Practical'
      }
    },
    'Thursday': {
      '09:00 - 10:00': {
        subject: 'Mathematics-III',
        faculty: 'Dr. Anita Singh',
        room: 'Room 105',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '10:00 - 11:00': {
        subject: 'Algorithms',
        faculty: 'Prof. Rajesh Kumar',
        room: 'Room 201',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '11:15 - 12:15': {
        subject: 'Software Engineering',
        faculty: 'Dr. Priya Sharma',
        room: 'Room 203',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '12:15 - 13:15': {
        subject: 'Database Systems',
        faculty: 'Dr. Priya Sharma',
        room: 'Room 105',
        batch: 'CS-3A',
        type: 'Theory'
      }
    },
    'Friday': {
      '09:00 - 10:00': {
        subject: 'Data Structures',
        faculty: 'Prof. Rajesh Kumar',
        room: 'Room 201',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '11:15 - 12:15': {
        subject: 'Mathematics-III',
        faculty: 'Dr. Anita Singh',
        room: 'Room 105',
        batch: 'CS-3A',
        type: 'Theory'
      },
      '14:15 - 15:15': {
        subject: 'Project Work',
        faculty: 'Dr. Priya Sharma',
        room: 'Lab 301',
        batch: 'CS-3A',
        type: 'Project'
      },
      '15:15 - 16:15': {
        subject: 'Project Work',
        faculty: 'Dr. Priya Sharma',
        room: 'Lab 301',
        batch: 'CS-3A',
        type: 'Project'
      }
    }
  };

  const getClassColor = (type: string) => {
    switch (type) {
      case 'Theory':
        return 'bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30';
      case 'Practical':
        return 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30';
      case 'Project':
        return 'bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30';
      default:
        return 'bg-gradient-to-br from-gray-500/20 to-gray-600/20 border-gray-400/30';
    }
  };

  const renderWeekView = () => (
    <div className="overflow-x-auto">
      <div className="min-w-[800px]">
        {/* Header */}
        <div className="grid grid-cols-6 gap-2 mb-4">
          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="text-center text-white font-medium">Time</div>
          </div>
          {days.map((day) => (
            <div key={day} className="p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="text-center text-white font-medium">{day}</div>
              <div className="text-center text-gray-400 text-sm">
                {new Date(2025, 0, ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].indexOf(day) + 20).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </div>
            </div>
          ))}
        </div>

        {/* Timetable Grid */}
        <div className="space-y-2">
          {timeSlots.map((timeSlot) => (
            <div key={timeSlot} className="grid grid-cols-6 gap-2">
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-white font-medium text-sm">{timeSlot}</div>
                </div>
              </div>
              {days.map((day) => {
                const classInfo = timetableData[day as keyof typeof timetableData]?.[timeSlot as keyof typeof timetableData['Monday']];
                return (
                  <div key={`${day}-${timeSlot}`} className="min-h-[100px]">
                    {classInfo ? (
                      <div className={`p-4 rounded-lg border transition-all duration-300 hover:scale-105 cursor-pointer ${getClassColor(classInfo.type)}`}>
                        <div className="text-white font-semibold text-sm mb-1">{classInfo.subject}</div>
                        <div className="text-gray-300 text-xs mb-2">{classInfo.faculty}</div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-1 text-gray-400">
                            <MapPin className="h-3 w-3" />
                            <span>{classInfo.room}</span>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            classInfo.type === 'Theory' 
                              ? 'bg-blue-500/30 text-blue-200'
                              : classInfo.type === 'Practical'
                              ? 'bg-green-500/30 text-green-200'
                              : 'bg-purple-500/30 text-purple-200'
                          }`}>
                            {classInfo.type}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">Free</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderDayView = () => {
    const dayClasses = timetableData[selectedDay as keyof typeof timetableData];
    
    return (
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">{selectedDay}</h3>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => {
                const currentIndex = days.indexOf(selectedDay);
                if (currentIndex > 0) {
                  setSelectedDay(days[currentIndex - 1]);
                }
              }}
              disabled={days.indexOf(selectedDay) === 0}
              className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button 
              onClick={() => {
                const currentIndex = days.indexOf(selectedDay);
                if (currentIndex < days.length - 1) {
                  setSelectedDay(days[currentIndex + 1]);
                }
              }}
              disabled={days.indexOf(selectedDay) === days.length - 1}
              className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {timeSlots.map((timeSlot) => {
            const classInfo = dayClasses?.[timeSlot as keyof typeof dayClasses];
            return (
              <div key={timeSlot} className="flex items-center space-x-4">
                <div className="w-32 text-right">
                  <div className="text-white font-medium">{timeSlot.split(' - ')[0]}</div>
                  <div className="text-gray-400 text-sm">{timeSlot.split(' - ')[1]}</div>
                </div>
                <div className="flex-1">
                  {classInfo ? (
                    <div className={`p-6 rounded-lg border ${getClassColor(classInfo.type)}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-xl font-semibold text-white mb-1">{classInfo.subject}</h4>
                          <p className="text-gray-300">{classInfo.batch}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          classInfo.type === 'Theory' 
                            ? 'bg-blue-500/30 text-blue-200'
                            : classInfo.type === 'Practical'
                            ? 'bg-green-500/30 text-green-200'
                            : 'bg-purple-500/30 text-purple-200'
                        }`}>
                          {classInfo.type}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-300">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{classInfo.faculty}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{classInfo.room}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 bg-white/5 rounded-lg border border-white/10 text-center">
                      <span className="text-gray-500">No class scheduled</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-transparent p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors duration-300 mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Timetable View</h1>
              <p className="text-xl text-gray-300">
                {selectedDepartment} - Semester 3A
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              {userRole === 'admin' && (
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                >
                  <option value="Computer Science" className="bg-gray-800">Computer Science</option>
                  <option value="Electronics" className="bg-gray-800">Electronics</option>
                  <option value="Mechanical" className="bg-gray-800">Mechanical</option>
                  <option value="Civil" className="bg-gray-800">Civil</option>
                </select>
              )}
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                <Share className="h-4 w-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex bg-white/10 rounded-lg p-1">
              <button
                onClick={() => setViewMode('week')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  viewMode === 'week' ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Week View
              </button>
              <button
                onClick={() => setViewMode('day')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  viewMode === 'day' ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Day View
              </button>
            </div>

            {viewMode === 'day' && (
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
              >
                {days.map((day) => (
                  <option key={day} value={day} className="bg-gray-800">{day}</option>
                ))}
              </select>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(e.target.value)}
              className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
            >
              <option value="current" className="bg-gray-800">Current Week</option>
              <option value="next" className="bg-gray-800">Next Week</option>
              <option value="previous" className="bg-gray-800">Previous Week</option>
            </select>
            
            <button className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-300">
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Timetable */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          {viewMode === 'week' ? renderWeekView() : renderDayView()}
        </div>

        {/* Legend */}
        <div className="mt-6 bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">Legend</h3>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded bg-gradient-to-br from-blue-500/40 to-blue-600/40 border border-blue-400/50"></div>
              <span className="text-gray-300">Theory Classes</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded bg-gradient-to-br from-green-500/40 to-green-600/40 border border-green-400/50"></div>
              <span className="text-gray-300">Practical/Lab Sessions</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded bg-gradient-to-br from-purple-500/40 to-purple-600/40 border border-purple-400/50"></div>
              <span className="text-gray-300">Project Work</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded bg-white/10 border border-white/20"></div>
              <span className="text-gray-300">Free Period</span>
            </div>
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="mt-6 grid md:grid-cols-4 gap-6">
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">28</div>
              <div className="text-gray-400 text-sm">Total Classes</div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">18</div>
              <div className="text-gray-400 text-sm">Theory Classes</div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">8</div>
              <div className="text-gray-400 text-sm">Practical Sessions</div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">2</div>
              <div className="text-gray-400 text-sm">Project Hours</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimetableView;