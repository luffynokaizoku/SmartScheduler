import React, { useState } from 'react';
import { ArrowLeft, UserCheck, GraduationCap, BookOpen, Settings, Eye, EyeOff } from 'lucide-react';
import { User } from '../App';

interface LoginPageProps {
  onLogin: (user: User) => void;
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'faculty' | 'student'>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    department: '',
    subjects: ''
  });

  // Demo users for quick access
  const demoUsers = {
    admin: {
      email: 'admin@university.edu',
      password: 'admin123',
      name: 'Dr. Priya Sharma',
      department: 'Administration'
    },
    faculty: {
      email: 'faculty@university.edu',
      password: 'faculty123',
      name: 'Prof. Rajesh Kumar',
      department: 'Computer Science'
    },
    student: {
      email: 'student@university.edu',
      password: 'student123',
      name: 'Aarav Patel',
      department: 'Computer Science'
    }
  };

  const roleConfigs = [
    {
      role: 'admin' as const,
      title: 'Administrator',
      description: 'Manage timetables, faculty, and system settings',
      icon: <Settings className="h-8 w-8" />,
      color: 'from-red-500 to-orange-500'
    },
    {
      role: 'faculty' as const,
      title: 'Faculty Member',
      description: 'View schedules and manage teaching assignments',
      icon: <UserCheck className="h-8 w-8" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      role: 'student' as const,
      title: 'Student',
      description: 'Access your class schedules and academic calendar',
      icon: <GraduationCap className="h-8 w-8" />,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple demo authentication - accept any credentials
    const userData: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || `Demo ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`,
      email: formData.email || `${selectedRole}@university.edu`,
      role: selectedRole,
      department: formData.department || (selectedRole === 'admin' ? 'Administration' : 'Computer Science'),
      subjects: selectedRole === 'faculty' ? formData.subjects.split(',').map(s => s.trim()).filter(Boolean) : undefined
    };

    onLogin(userData);
  };

  const handleDemoLogin = (role: 'admin' | 'faculty' | 'student') => {
    const demo = demoUsers[role];
    const userData: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: demo.name,
      email: demo.email,
      role: role,
      department: demo.department,
      subjects: role === 'faculty' ? ['Data Structures', 'Algorithms', 'Database Systems'] : undefined
    };

    onLogin(userData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div>
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </button>

          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 blur-xl bg-gradient-to-r from-purple-400 to-pink-400 opacity-30 animate-pulse"></div>
                <BookOpen className="relative h-16 w-16 text-purple-400" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white">
              {isLogin ? 'Welcome Back' : 'Join EduScheduler'}
            </h2>
            <p className="mt-2 text-gray-400">
              {isLogin ? 'Sign in to your account' : 'Create your account to get started'}
            </p>
          </div>
        </div>

        {/* Role Selection */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 text-center">Select Your Role</h3>
          <div className="grid grid-cols-3 gap-2">
            {roleConfigs.map((config) => (
              <button
                key={config.role}
                onClick={() => setSelectedRole(config.role)}
                className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                  selectedRole === config.role
                    ? 'border-purple-400 bg-purple-400/20'
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${config.color} flex items-center justify-center text-white mb-2 mx-auto`}>
                  {config.icon}
                </div>
                <div className="text-xs text-white font-medium text-center">{config.title}</div>
              </button>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
            <p className="text-sm text-gray-300 text-center">
              {roleConfigs.find(c => c.role === selectedRole)?.description}
            </p>
          </div>
        </div>

        {/* Demo Login Buttons */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 text-center">Quick Demo Access</h3>
          <div className="space-y-3">
            {roleConfigs.map((config) => (
              <button
                key={`demo-${config.role}`}
                onClick={() => handleDemoLogin(config.role)}
                className={`w-full flex items-center justify-between p-3 rounded-lg bg-gradient-to-r ${config.color} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
              >
                <div className="flex items-center space-x-3">
                  <div className="text-white">
                    {config.icon}
                  </div>
                  <div className="text-left">
                    <div className="text-white font-medium">Demo {config.title}</div>
                    <div className="text-white/80 text-sm">{demoUsers[config.role].name}</div>
                  </div>
                </div>
                <div className="text-white text-sm">
                  Login →
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Manual Login Form */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <div className="flex justify-center mb-4">
            <div className="flex bg-white/10 rounded-lg p-1">
              <button
                onClick={() => setIsLogin(true)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  isLogin ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  !isLogin ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Register
              </button>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                  placeholder="Enter your full name"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <>
                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-gray-300 mb-1">
                    Department
                  </label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                    placeholder="Enter your department"
                  />
                </div>

                {selectedRole === 'faculty' && (
                  <div>
                    <label htmlFor="subjects" className="block text-sm font-medium text-gray-300 mb-1">
                      Subjects (comma-separated)
                    </label>
                    <input
                      id="subjects"
                      name="subjects"
                      type="text"
                      value={formData.subjects}
                      onChange={(e) => setFormData({...formData, subjects: e.target.value})}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                      placeholder="Mathematics, Physics, Chemistry"
                    />
                  </div>
                )}
              </>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-400">
              Demo Mode: Any email/password combination will work for testing purposes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;