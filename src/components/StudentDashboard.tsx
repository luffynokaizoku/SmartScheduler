import React, { useState } from 'react';
import { Calendar, Clock, BookOpen, MapPin, Users, GraduationCap, AlertCircle, CheckCircle } from 'lucide-react';
import { User } from '../App';

interface StudentDashboardProps {
  user: User;
  onNavigate: (view: 'dashboard' | 'create-timetable' | 'view-timetable') => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, onNavigate }) => {
  const [selectedDay, setSelectedDay] = useState('today');

  // Mock data for student schedule
  const todaySchedule = [
    {
      time: '09:00 - 10:00',
      subject: 'Data Structures',
      faculty: 'Prof. Rajesh Kumar',
      room: 'Room 201',
      type: 'Lecture'
    },
    {
      time: '10:00 - 11:00',
      subject: 'Mathematics-III',
      faculty: 'Dr. Anita Singh',
      room: 'Room 105',
      type: 'Lecture'
    },
    {
      time: '11:30 - 12:30',
      subject: 'Database Systems',
      faculty: 'Prof. Rajesh Kumar',
      room: 'Lab 301',
      type: 'Practical'
    },
    {
      time: '02:00 - 03:00',
      subject: 'Software Engineering',
      faculty: 'Dr. Priya Sharma',
      room: 'Room 203',
      type: 'Lecture'
    }
  ];

  const academicStats = {
    totalSubjects: 8,
    attendance: 92,
    completedClasses: 64,
    upcomingExams: 3
  };

  const upcomingExams = [
    {
      subject: 'Data Structures',
      date: '2025-01-25',
      time: '10:00 AM',
      room: 'Exam Hall A',
      syllabus: 'Arrays, Linked Lists, Stacks, Queues'
    },
    {
      subject: 'Database Systems', 
      date: '2025-01-28',
      time: '02:00 PM',
      room: 'Exam Hall B',
      syllabus: 'SQL, Normalization, Transactions'
    },
    {
      subject: 'Software Engineering',
      date: '2025-02-01',
      time: '09:00 AM', 
      room: 'Exam Hall C',
      syllabus: 'SDLC, Testing, Project Management'
    }
  ];

  const assignments = [
    {
      subject: 'Data Structures',
      title: 'Implement Binary Search Tree',
      dueDate: '2025-01-22',
      status: 'pending'
    },
    {
      subject: 'Database Systems',
      title: 'Design ER Diagram for Library System',
      dueDate: '2025-01-24',
      status: 'submitted'
    },
    {
      subject: 'Software Engineering',
      title: 'Project Proposal Document',
      dueDate: '2025-01-26',
      status: 'pending'
    }
  ];

  const announcements = [
    {
      title: 'Holiday Notice',
      message: 'Republic Day holiday on January 26th, 2025. No classes scheduled.',
      time: '1 day ago',
      type: 'info'
    },
    {
      title: 'Lab Session Rescheduled',
      message: 'Database Lab session moved to Friday 2:00 PM due to maintenance.',
      time: '3 hours ago',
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
            Student Dashboard - {user.department} Department
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Subjects</p>
                <p className="text-3xl font-bold text-white mt-2">{academicStats.totalSubjects}</p>
                <p className="text-sm text-gray-300 mt-1">This Semester</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white">
                <BookOpen className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Attendance</p>
                <p className="text-3xl font-bold text-white mt-2">{academicStats.attendance}%</p>
                <p className="text-sm text-gray-300 mt-1">Overall</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white">
                <CheckCircle className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Classes</p>
                <p className="text-3xl font-bold text-white mt-2">{academicStats.completedClasses}</p>
                <p className="text-sm text-gray-300 mt-1">Completed</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white">
                <GraduationCap className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Upcoming</p>
                <p className="text-3xl font-bold text-white mt-2">{academicStats.upcomingExams}</p>
                <p className="text-sm text-gray-300 mt-1">Exams</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white">
                <Calendar className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Today's Classes</h2>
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
                        <p className="text-gray-400">{class_.faculty}</p>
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

            {/* Assignments */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6">Assignments</h2>
              <div className="space-y-4">
                {assignments.map((assignment, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white/5 rounded-lg border border-white/10"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{assignment.title}</h3>
                        <p className="text-gray-400">{assignment.subject}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-300 mt-2">
                          <Calendar className="h-4 w-4" />
                          <span>Due: {assignment.dueDate}</span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        assignment.status === 'submitted'
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-yellow-500/20 text-yellow-300'
                      }`}>
                        {assignment.status === 'submitted' ? 'Submitted' : 'Pending'}
                      </span>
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
                  <span>View Timetable</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                  <BookOpen className="h-5 w-5" />
                  <span>Course Materials</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                  <GraduationCap className="h-5 w-5" />
                  <span>Academic Records</span>
                </button>
              </div>
            </div>

            {/* Upcoming Exams */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Upcoming Exams</h2>
              <div className="space-y-4">
                {upcomingExams.slice(0, 2).map((exam, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white/5 rounded-lg border border-white/10"
                  >
                    <h3 className="text-white font-medium">{exam.subject}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-300 mt-1">
                      <Calendar className="h-4 w-4" />
                      <span>{exam.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-300 mt-1">
                      <Clock className="h-4 w-4" />
                      <span>{exam.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-300 mt-1">
                      <MapPin className="h-4 w-4" />
                      <span>{exam.room}</span>
                    </div>
                  </div>
                ))}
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

            {/* Attendance Progress */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Attendance Status</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Overall</span>
                    <span className="text-white">{academicStats.attendance}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{width: `${academicStats.attendance}%`}}></div>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Minimum 75% required for semester exams
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;