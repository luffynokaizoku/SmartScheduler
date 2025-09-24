import React, { useState } from 'react';
import { Calendar, Users, BookOpen, Settings, BarChart3, Clock, MapPin, UserCheck, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { User } from '../App';

interface AdminDashboardProps {
  user: User;
  onNavigate: (view: 'dashboard' | 'create-timetable' | 'view-timetable') => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onNavigate }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: 'Total Classrooms',
      value: '24',
      change: '+2 this month',
      icon: <MapPin className="h-8 w-8" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Active Faculty',
      value: '156',
      change: '+8 new hires',
      icon: <UserCheck className="h-8 w-8" />,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Student Batches',
      value: '48',
      change: '12 departments',
      icon: <Users className="h-8 w-8" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Subjects',
      value: '89',
      change: 'Across all semesters',
      icon: <BookOpen className="h-8 w-8" />,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const recentTimetables = [
    {
      id: '1',
      department: 'Computer Science',
      semester: 'Semester 5',
      status: 'Published',
      lastModified: '2 hours ago',
      conflicts: 0
    },
    {
      id: '2',
      department: 'Electronics',
      semester: 'Semester 3',
      status: 'Draft',
      lastModified: '1 day ago',
      conflicts: 2
    },
    {
      id: '3',
      department: 'Mechanical',
      semester: 'Semester 7',
      status: 'Under Review',
      lastModified: '3 days ago',
      conflicts: 1
    }
  ];

  const quickActions = [
    {
      title: 'Create New Timetable',
      description: 'Generate optimized schedules for departments',
      icon: <Calendar className="h-6 w-6" />,
      action: () => onNavigate('create-timetable'),
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Manage Faculty',
      description: 'Add, edit, or remove faculty members',
      icon: <UserCheck className="h-6 w-6" />,
      action: () => setActiveTab('faculty'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Room Management',
      description: 'Configure classrooms and laboratories',
      icon: <MapPin className="h-6 w-6" />,
      action: () => setActiveTab('rooms'),
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'System Settings',
      description: 'Configure scheduling parameters',
      icon: <Settings className="h-6 w-6" />,
      action: () => setActiveTab('settings'),
      color: 'from-orange-500 to-red-500'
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
            Administrator Dashboard - {user.department}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-white/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                  <p className="text-sm text-gray-300 mt-1">{stat.change}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className="group bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 text-left transform hover:scale-105"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {action.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{action.title}</h3>
              <p className="text-gray-400 text-sm">{action.description}</p>
            </button>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden mb-8">
          <div className="flex border-b border-white/20">
            {[
              { id: 'overview', label: 'Overview', icon: <BarChart3 className="h-4 w-4" /> },
              { id: 'timetables', label: 'Timetables', icon: <Calendar className="h-4 w-4" /> },
              { id: 'faculty', label: 'Faculty', icon: <UserCheck className="h-4 w-4" /> },
              { id: 'rooms', label: 'Rooms', icon: <MapPin className="h-4 w-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-purple-500/20 text-purple-300 border-b-2 border-purple-400'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">System Overview</h3>
                
                {/* Recent Activity */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-white mb-4">Recent Timetables</h4>
                  <div className="space-y-3">
                    {recentTimetables.map((timetable) => (
                      <div
                        key={timetable.id}
                        className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300"
                      >
                        <div>
                          <h5 className="text-white font-medium">{timetable.department} - {timetable.semester}</h5>
                          <p className="text-gray-400 text-sm">Last modified {timetable.lastModified}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          {timetable.conflicts > 0 && (
                            <span className="text-red-400 text-sm">{timetable.conflicts} conflicts</span>
                          )}
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            timetable.status === 'Published'
                              ? 'bg-green-500/20 text-green-300'
                              : timetable.status === 'Draft'
                              ? 'bg-yellow-500/20 text-yellow-300'
                              : 'bg-blue-500/20 text-blue-300'
                          }`}>
                            {timetable.status}
                          </span>
                          <button className="text-purple-400 hover:text-purple-300 transition-colors duration-300">
                            <Eye className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Utilization Chart Placeholder */}
                <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                  <h4 className="text-lg font-semibold text-white mb-4">Resource Utilization</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Classrooms</span>
                        <span className="text-white">85%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{width: '85%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Laboratories</span>
                        <span className="text-white">72%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full" style={{width: '72%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Faculty Load</span>
                        <span className="text-white">68%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-2 rounded-full" style={{width: '68%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'timetables' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-white">Timetable Management</h3>
                  <button
                    onClick={() => onNavigate('create-timetable')}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Create New</span>
                  </button>
                </div>

                <div className="grid gap-4">
                  {recentTimetables.map((timetable) => (
                    <div
                      key={timetable.id}
                      className="p-6 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-white">{timetable.department}</h4>
                          <p className="text-gray-400">{timetable.semester}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-blue-400 hover:text-blue-300 hover:bg-white/10 rounded-lg transition-all duration-300">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-green-400 hover:text-green-300 hover:bg-white/10 rounded-lg transition-all duration-300">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-red-400 hover:text-red-300 hover:bg-white/10 rounded-lg transition-all duration-300">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span>Modified {timetable.lastModified}</span>
                          {timetable.conflicts > 0 && (
                            <span className="text-red-400">{timetable.conflicts} conflicts</span>
                          )}
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          timetable.status === 'Published'
                            ? 'bg-green-500/20 text-green-300'
                            : timetable.status === 'Draft'
                            ? 'bg-yellow-500/20 text-yellow-300'
                            : 'bg-blue-500/20 text-blue-300'
                        }`}>
                          {timetable.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'faculty' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-white">Faculty Management</h3>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                    <Plus className="h-4 w-4" />
                    <span>Add Faculty</span>
                  </button>
                </div>

                <div className="grid gap-4">
                  {[
                    { name: 'Dr. Priya Sharma', department: 'Computer Science', subjects: ['Data Structures', 'Algorithms'], load: '18 hrs/week' },
                    { name: 'Prof. Rajesh Kumar', department: 'Electronics', subjects: ['Digital Circuits', 'Microprocessors'], load: '16 hrs/week' },
                    { name: 'Dr. Anita Singh', department: 'Mathematics', subjects: ['Calculus', 'Linear Algebra'], load: '20 hrs/week' }
                  ].map((faculty, index) => (
                    <div
                      key={index}
                      className="p-6 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-lg font-semibold text-white">{faculty.name}</h4>
                          <p className="text-gray-400 mb-2">{faculty.department}</p>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {faculty.subjects.map((subject) => (
                              <span
                                key={subject}
                                className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
                              >
                                {subject}
                              </span>
                            ))}
                          </div>
                          <p className="text-sm text-gray-400">Teaching Load: {faculty.load}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-green-400 hover:text-green-300 hover:bg-white/10 rounded-lg transition-all duration-300">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-red-400 hover:text-red-300 hover:bg-white/10 rounded-lg transition-all duration-300">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'rooms' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-white">Room Management</h3>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
                    <Plus className="h-4 w-4" />
                    <span>Add Room</span>
                  </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: 'Room 101', type: 'Classroom', capacity: 60, floor: 'Ground Floor', status: 'Available' },
                    { name: 'Lab 201', type: 'Computer Lab', capacity: 30, floor: 'First Floor', status: 'Occupied' },
                    { name: 'Room 301', type: 'Lecture Hall', capacity: 120, floor: 'Third Floor', status: 'Available' },
                    { name: 'Lab 202', type: 'Electronics Lab', capacity: 25, floor: 'Second Floor', status: 'Maintenance' },
                    { name: 'Room 401', type: 'Classroom', capacity: 50, floor: 'Fourth Floor', status: 'Available' },
                    { name: 'Auditorium', type: 'Auditorium', capacity: 500, floor: 'Ground Floor', status: 'Available' }
                  ].map((room, index) => (
                    <div
                      key={index}
                      className="p-6 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-white">{room.name}</h4>
                          <p className="text-gray-400">{room.type}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          room.status === 'Available'
                            ? 'bg-green-500/20 text-green-300'
                            : room.status === 'Occupied'
                            ? 'bg-red-500/20 text-red-300'
                            : 'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {room.status}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-400">
                          <span>Capacity:</span>
                          <span className="text-white">{room.capacity} students</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                          <span>Location:</span>
                          <span className="text-white">{room.floor}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 mt-4">
                        <button className="flex-1 py-2 text-blue-400 hover:text-blue-300 hover:bg-white/10 rounded-lg transition-all duration-300 text-sm">
                          View Schedule
                        </button>
                        <button className="p-2 text-green-400 hover:text-green-300 hover:bg-white/10 rounded-lg transition-all duration-300">
                          <Edit className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;