import React, { useEffect, useState } from 'react';
import { BookOpen, Plus, Search, BarChart3, TrendingUp, Users, Clock, Sparkles, Zap, Target } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { books } = useLibrary();
  const [animatedStats, setAnimatedStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    borrowedBooks: 0,
    totalGenres: 0
  });

  const stats = {
    totalBooks: books.length,
    availableBooks: books.filter(book => book.availableCopies > 0).length,
    borrowedBooks: books.filter(book => book.availableCopies === 0).length,
    totalGenres: new Set(books.map(book => book.genre)).size
  };

  // Animate numbers on mount
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setAnimatedStats({
        totalBooks: Math.floor(stats.totalBooks * easeOutQuart),
        availableBooks: Math.floor(stats.availableBooks * easeOutQuart),
        borrowedBooks: Math.floor(stats.borrowedBooks * easeOutQuart),
        totalGenres: Math.floor(stats.totalGenres * easeOutQuart)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedStats(stats);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [stats.totalBooks, stats.availableBooks, stats.borrowedBooks, stats.totalGenres]);

  const quickActions = [
    {
      title: 'Browse Books',
      description: 'Explore our vast collection of books',
      icon: BookOpen,
      gradient: 'from-blue-500 via-blue-600 to-purple-600',
      action: () => onNavigate('books'),
      delay: '0ms'
    },
    {
      title: 'Add New Book',
      description: 'Expand the library collection',
      icon: Plus,
      gradient: 'from-green-500 via-emerald-600 to-teal-600',
      action: () => onNavigate('add'),
      delay: '100ms'
    },
    {
      title: 'Search Books',
      description: 'Find your next great read',
      icon: Search,
      gradient: 'from-purple-500 via-violet-600 to-indigo-600',
      action: () => onNavigate('books'),
      delay: '200ms'
    },
    {
      title: 'View Analytics',
      description: 'Discover reading insights',
      icon: BarChart3,
      gradient: 'from-amber-500 via-orange-600 to-red-600',
      action: () => onNavigate('statistics'),
      delay: '300ms'
    }
  ];

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Quick search and instant results',
      color: 'text-yellow-500'
    },
    {
      icon: Target,
      title: 'Smart Filtering',
      description: 'Advanced filters for precise results',
      color: 'text-blue-500'
    },
    {
      icon: Sparkles,
      title: 'Beautiful Interface',
      description: 'Modern and intuitive design',
      color: 'text-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-blue-900/10 dark:to-purple-900/10 transition-all duration-500">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 rounded-3xl blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6 shadow-lg">
              <Sparkles className="h-4 w-4" />
              <span>Welcome to the Future of Library Management</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent">
                Your Digital Library
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
                Explore the Future of Reading
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover, manage, and explore your book collection with our cutting-edge library management system.
              Experience the perfect blend of functionality and beautiful design.
            </p>
          </div>
        </div>

        {/* Animated Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            { 
              label: 'Total Books', 
              value: animatedStats.totalBooks, 
              icon: BookOpen, 
              gradient: 'from-blue-500 to-blue-600',
              bgGradient: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20'
            },
            { 
              label: 'Available', 
              value: animatedStats.availableBooks, 
              icon: TrendingUp, 
              gradient: 'from-green-500 to-emerald-600',
              bgGradient: 'from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-800/20'
            },
            { 
              label: 'Borrowed', 
              value: animatedStats.borrowedBooks, 
              icon: Clock, 
              gradient: 'from-amber-500 to-orange-600',
              bgGradient: 'from-amber-50 to-orange-100 dark:from-amber-900/20 dark:to-orange-800/20'
            },
            { 
              label: 'Genres', 
              value: animatedStats.totalGenres, 
              icon: Users, 
              gradient: 'from-purple-500 to-pink-600',
              bgGradient: 'from-purple-50 to-pink-100 dark:from-purple-900/20 dark:to-pink-800/20'
            }
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`relative bg-gradient-to-br ${stat.bgGradient} rounded-2xl shadow-xl border border-white/50 dark:border-gray-700/50 p-8 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
                <div className={`p-4 bg-gradient-to-r ${stat.gradient} rounded-xl shadow-lg`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${stat.gradient} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${Math.min((stat.value / Math.max(stats.totalBooks, 1)) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Everything you need at your fingertips
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickActions.map((action, index) => (
              <div
                key={index}
                onClick={action.action}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
                style={{ animationDelay: action.delay }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className={`w-16 h-16 bg-gradient-to-r ${action.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                  {action.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {action.description}
                </p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose LibraryHub?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Built with modern technology for the best user experience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gray-100 dark:bg-gray-700 mb-6`}>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              System Status
            </h2>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-green-600 dark:text-green-400 font-medium">All Systems Operational</span>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { 
                status: 'success', 
                message: `Library initialized with ${stats.totalBooks} books`,
                time: 'Just now',
                color: 'bg-green-500'
              },
              { 
                status: 'info', 
                message: `${stats.availableBooks} books available for borrowing`,
                time: '2 minutes ago',
                color: 'bg-blue-500'
              },
              { 
                status: 'warning', 
                message: `${stats.totalGenres} genres in collection`,
                time: '5 minutes ago',
                color: 'bg-purple-500'
              }
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                <div className={`w-3 h-3 ${activity.color} rounded-full animate-pulse`} />
                <div className="flex-1">
                  <span className="text-gray-700 dark:text-gray-300">{activity.message}</span>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;