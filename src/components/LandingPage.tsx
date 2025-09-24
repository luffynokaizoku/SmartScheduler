import React from 'react';
import { Calendar, Users, BookOpen, Settings, ArrowRight, CheckCircle, Sparkles, GraduationCap, Clock, MapPin, UserCheck } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const features = [
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Smart Scheduling",
      description: "AI-powered timetable generation that optimizes resource utilization and minimizes conflicts."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Multi-User Support",
      description: "Separate dashboards for administrators, faculty members, and students with role-based access."
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Subject Management",
      description: "Comprehensive subject and curriculum management with flexible course combinations."
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Resource Optimization",
      description: "Maximize classroom and laboratory utilization while considering capacity constraints."
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Real-time Updates",
      description: "Dynamic scheduling adjustments for faculty availability and special requirements."
    },
    {
      icon: <UserCheck className="h-8 w-8" />,
      title: "Workflow Management",
      description: "Built-in review and approval process for generated timetables."
    }
  ];

  const benefits = [
    "Maximized utilization of classrooms and laboratories",
    "Minimized workload on faculty members and students",
    "Achievement of required learning outcomes",
    "Support for multi-department and multi-shift scheduling",
    "NEP 2020 compliant multidisciplinary curricula support"
  ];

  return (
    <div className="min-h-screen relative">
      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 blur-xl bg-gradient-to-r from-purple-400 to-pink-400 opacity-30 animate-pulse"></div>
              <GraduationCap className="relative h-20 w-20 text-purple-400" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Smart Classroom &
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Timetable Scheduler
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Revolutionize your educational institution's scheduling with AI-powered timetable generation, 
            optimizing resources and enhancing learning outcomes for the NEP 2020 era.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={onGetStarted}
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
            >
              <span className="flex items-center space-x-2">
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            
            <button className="px-8 py-4 border-2 border-purple-400 text-purple-400 font-semibold rounded-lg hover:bg-purple-400 hover:text-white transition-all duration-300">
              Learn More
            </button>
          </div>

          {/* Problem Statement Badge */}
          <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 mb-16">
            <Sparkles className="h-5 w-5 text-yellow-400 mr-2" />
            <span className="text-white font-medium">Problem Statement ID: 25028 | Government of Jharkhand</span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
            >
              <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Key Benefits</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-12 border border-purple-400/30">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Institution?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join the educational revolution with our intelligent timetable scheduling system. 
            Start optimizing your resources today.
          </p>
          <button
            onClick={onGetStarted}
            className="group relative px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg text-xl hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
          >
            <span className="flex items-center space-x-2">
              <span>Start Your Journey</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;