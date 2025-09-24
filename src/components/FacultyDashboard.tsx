import React, { useState } from 'react';
import { Calendar, Clock, BookOpen, MapPin, Users, AlertCircle, CheckCircle } from 'lucide-react';
import { User } from '../App';

interface FacultyDashboardProps {
  user: User;
  onNavigate: (view: 'dashboard' | 'create-timetable' | 'view-timetable') => void;
}

const FacultyDashboard: React.FC<FacultyDashboardProps> = ({ user, onNavigate }) => {
  const [selectedWeek, setSelectedWeek] = useState('current');

  // Mock data for faculty schedule
  const todaySchedule = [
    {
      time: '09:00 - 10:00',
      subject: 'Data Structures',
      room: 'Room 201',
      batch: 'CS-3A',
      students: 45,
      type: 'Lecture'
    },
    {
      time: '11:00 - 12:00',
      subject: 'Algorithms',
      room: 'Lab 301',
      batch: 'CS-3B',
      students: 30,
      type: 'Practical'
    },
    {
      time: '02:00 - 03:00',
      subject: 'Database Systems',
      room: 'Room 101',
      batch: 'CS-4A',
      students: 38,
      type: 'Lecture'
    }
  ];

  const weeklyStats = {
    totalClasses: 18,
    completedClasses: 12,
    upcomingClasses: 6,
    totalStudents: 156
  };

  const upcomingExams = [
    {
      subject: 'Data Structures',
      date: '2025-01-25',
      time: '10:00 AM',
      room: 'Exam Hall A',
      batch: 'CS-3A'
    },
    {
      subject: 'Database Systems',
      date: '2025-01-28',
      time: '02:00 PM',
      room: 'Exam Hall B',
      batch: 'CS-4A'
    }
  ];

  const announcements = [
    {
      title: 'New Lab Equipment Installed',
      message: 'Computer Lab 301 now has updated hardware for practical sessions.',
      time: '2 hours ago',
      type: 'info'
    },
    {
      title: 'Room Change Notice',
      message: 'Database Systems class moved from Room 101 to Room 205 for tomorrow.',
      time: '1 day ago',
      type: 'warning'
    }
  ];

  return (
    <div className="min-h-screen bg-transparent p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome, {user.name}
          </h1>
          <p className="text-xl text-gray-300">
            Faculty Dashboard - {user.department} Department
          </p>
          {user.subjects && (
            <div className="flex flex-wrap gap-2 mt-3">
              {user.subjects.map((subject) => (
                <span
                  key={subject}
                  className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
                >
                  {subject}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">This Week</p>
                <p className="text-3xl font-bold text-white mt-2">{weeklyStats.totalClasses}</p>
                <p className="text-sm text-gray-300 mt-1">Total Classes</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white">
                <Calendar className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Completed</p>
                <p className="text-3xl font-bold text-white mt-2">{weeklyStats.completedClasses}</p>
                <p className="text-sm text-gray-300 mt-1">Classes Done</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white">
                <CheckCircle className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Upcoming</p>
                <p className="text-3xl font-bold text-white mt-2">{weeklyStats.upcomingClasses}</p>
                <p className="text-sm text-gray-300 mt-1">Classes Left</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white">
                <Clock className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Students</p>
                <p className="text-3xl font-bold text-white mt-2">{weeklyStats.totalStudents}</p>
                <p className="text-sm text-gray-300 mt-1">Total Students</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white">
                <Users className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Today's Schedule</h2>
                <button
                  onClick={() => onNavigate('view-timetable')}
                  className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-all duration-300"
                >
                  View Full Timetable
                </button>
              </div>

              <div className="space-y-4">
                {todaySchedule.map((class_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{class_.subject}</h3>
                        <p className="text-gray-400">{class_.batch} • {class_.students} students</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-300 mt-1">
                          <Clock className="h-4 w-4" />
                          <span>{class_.time}</span>
                          <MapPin className="h-4 w-4 ml-2" />
                          <span>{class_.room}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        class_.type === 'Lecture' 
                          ? 'bg-blue-500/20 text-blue-300'
                          : 'bg-green-500/20 text-green-300'
                      }`}>
                        {class_.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Exams */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6">Upcoming Exams</h2>
              <div className="space-y-4">
                {upcomingExams.map((exam, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white/5 rounded-lg border border-white/10"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{exam.subject}</h3>
                        <p className="text-gray-400">{exam.batch}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-300 mt-2">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exam.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{exam.time}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exam.room}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('view-timetable')}
                  className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  <Calendar className="h-5 w-5" />
                  <span>View My Timetable</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                  <BookOpen className="h-5 w-5" />
                  <span>Course Materials</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                  <Users className="h-5 w-5" />
                  <span>Student Records</span>
                </button>
              </div>
            </div>

            {/* Announcements */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Announcements</h2>
              <div className="space-y-4">
                {announcements.map((announcement, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white/5 rounded-lg border border-white/10"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        announcement.type === 'warning' 
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        <AlertCircle className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-medium text-sm">{announcement.title}</h3>
                        <p className="text-gray-400 text-sm mt-1">{announcement.message}</p>
                        <p className="text-gray-500 text-xs mt-2">{announcement.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Teaching Load */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Teaching Load</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">This Week</span>
                    <span className="text-white">18/20 hours</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">This Month</span>
                    <span className="text-white">72/80 hours</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;