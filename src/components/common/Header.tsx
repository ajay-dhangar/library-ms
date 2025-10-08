import React, { useState } from 'react';
import { Library, Moon, Sun, Menu, X, Sparkles } from 'lucide-react';
import { useLibrary } from '../../context/LibraryContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const { darkMode, toggleDarkMode } = useLibrary();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠', gradient: 'from-blue-500 to-purple-600' },
    { id: 'books', label: 'Books', icon: '📚', gradient: 'from-green-500 to-teal-600' },
    { id: 'add', label: 'Add Book', icon: '➕', gradient: 'from-orange-500 to-red-600' },
    { id: 'statistics', label: 'Statistics', icon: '📊', gradient: 'from-purple-500 to-pink-600' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 transition-all duration-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="relative">
              <Library className="h-8 w-8 text-blue-600 dark:text-blue-400 transition-transform duration-300 group-hover:scale-110" />
              <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-yellow-500 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                LibraryHub
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 -mt-1">Management System</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative px-4 py-2 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 group overflow-hidden ${
                  currentPage === item.id
                    ? 'text-white shadow-lg transform scale-105'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {currentPage === item.id && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-xl`} />
                )}
                <span className="relative z-10">{item.icon}</span>
                <span className="relative z-10">{item.label}</span>
                {currentPage === item.id && (
                  <div className="absolute inset-0 bg-white/20 rounded-xl animate-pulse" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="relative p-3 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <div className="relative">
                {darkMode ? (
                  <Sun className="h-5 w-5 text-yellow-500 animate-spin" style={{ animationDuration: '8s' }} />
                ) : (
                  <Moon className="h-5 w-5 text-gray-700 animate-bounce" style={{ animationDuration: '2s' }} />
                )}
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-600 dark:text-gray-300" />
              ) : (
                <Menu className="h-6 w-6 text-gray-600 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <nav className="grid grid-cols-2 gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`relative p-4 rounded-xl text-sm font-medium transition-all duration-300 overflow-hidden ${
                  currentPage === item.id
                    ? 'text-white shadow-lg transform scale-105'
                    : 'text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {currentPage === item.id && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-xl`} />
                )}
                <div className="relative z-10 flex flex-col items-center space-y-2">
                  <span className="text-2xl">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;