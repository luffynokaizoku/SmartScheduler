import React, { useState, useEffect } from 'react';
import { Calendar, Users, BookOpen, Settings, LogIn, LogOut, Home, Clock, MapPin, User, ChevronRight, Sparkles, GraduationCap, BookOpenCheck, UserCheck } from 'lucide-react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import AdminDashboard from './components/AdminDashboard';
import FacultyDashboard from './components/FacultyDashboard';
import StudentDashboard from './components/StudentDashboard';
import TimetableCreator from './components/TimetableCreator';
import TimetableView from './components/TimetableView';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'faculty' | 'student';
  department?: string;
  subjects?: string[];
}

export interface TimeSlot {
  id: string;
  day: string;
  time: string;
  subject: string;
  faculty: string;
  room: string;
  batch: string;
  department: string;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'dashboard' | 'create-timetable' | 'view-timetable'>('landing');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleLogin = (userData: User) => {
    setCurrentUser(userData);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
  };

  const handleNavigation = (view: typeof currentView) => {
    setCurrentView(view);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage onGetStarted={() => setCurrentView('login')} />;
      case 'login':
        return <LoginPage onLogin={handleLogin} onBack={() => setCurrentView('landing')} />;
      case 'dashboard':
        if (!currentUser) return <LandingPage onGetStarted={() => setCurrentView('login')} />;
        switch (currentUser.role) {
          case 'admin':
            return <AdminDashboard user={currentUser} onNavigate={handleNavigation} />;
          case 'faculty':
            return <FacultyDashboard user={currentUser} onNavigate={handleNavigation} />;
          case 'student':
            return <StudentDashboard user={currentUser} onNavigate={handleNavigation} />;
          default:
            return <LandingPage onGetStarted={() => setCurrentView('login')} />;
        }
      case 'create-timetable':
        return <TimetableCreator onBack={() => setCurrentView('dashboard')} />;
      case 'view-timetable':
        return <TimetableView onBack={() => setCurrentView('dashboard')} userRole={currentUser?.role || 'student'} />;
      default:
        return <LandingPage onGetStarted={() => setCurrentView('login')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Custom Cursor */}
      <div 
        className="fixed pointer-events-none z-50 w-6 h-6 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-75 transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: 'scale(1)',
        }}
      />
      <div 
        className="fixed pointer-events-none z-40 w-8 h-8 rounded-full border-2 border-purple-400 opacity-25"
        style={{
          left: mousePosition.x - 16,
          top: mousePosition.y - 16,
          transition: 'all 0.15s ease-out',
        }}
      />

      {/* Navigation Bar */}
      {currentUser && (
        <nav className="fixed top-0 left-0 right-0 z-30 bg-black/20 backdrop-blur-lg border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <GraduationCap className="h-8 w-8 text-purple-400" />
                  <span className="text-xl font-bold text-white">EduScheduler</span>
                </div>
              </div>

              <div className="hidden md:flex items-center space-x-6">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all duration-300"
                >
                  <Home className="h-4 w-4" />
                  <span>Dashboard</span>
                </button>
                
                {currentUser.role === 'admin' && (
                  <button
                    onClick={() => setCurrentView('create-timetable')}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all duration-300"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Create Timetable</span>
                  </button>
                )}

                <button
                  onClick={() => setCurrentView('view-timetable')}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all duration-300"
                >
                  <BookOpenCheck className="h-4 w-4" />
                  <span>View Timetable</span>
                </button>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="text-white">
                    <div className="text-sm font-medium">{currentUser.name}</div>
                    <div className="text-xs text-purple-300 capitalize">{currentUser.role}</div>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 transition-all duration-300"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-10 opacity-50">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            >
              <Sparkles className="h-4 w-4 text-purple-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className={currentUser ? 'pt-16' : ''}>
        {renderCurrentView()}
      </div>
    </div>
  );
}

export default App;