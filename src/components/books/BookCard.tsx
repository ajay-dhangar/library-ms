import React, { useState } from 'react';
import { Book as BookIcon, User, Calendar, BookOpen, Eye, Heart, Star } from 'lucide-react';
import { Book } from '../../types';

interface BookCardProps {
  book: Book;
  onViewDetails: (book: Book) => void;
  onBorrow: (bookId: string) => void;
  onReturn: (bookId: string) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onViewDetails, onBorrow, onReturn }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isAvailable = book.availableCopies > 0;

  const genreColors = {
    'Fiction': 'from-blue-500 to-blue-600',
    'Non-Fiction': 'from-green-500 to-green-600',
    'Science Fiction': 'from-purple-500 to-purple-600',
    'Fantasy': 'from-pink-500 to-pink-600',
    'Mystery': 'from-gray-500 to-gray-600',
    'Thriller': 'from-red-500 to-red-600',
    'Romance': 'from-rose-500 to-rose-600',
    'Biography': 'from-amber-500 to-amber-600',
    'History': 'from-orange-500 to-orange-600',
    'Science': 'from-teal-500 to-teal-600',
    'Technology': 'from-indigo-500 to-indigo-600',
    'Self-Help': 'from-emerald-500 to-emerald-600',
    'Business': 'from-slate-500 to-slate-600',
    'Philosophy': 'from-violet-500 to-violet-600',
    'Poetry': 'from-fuchsia-500 to-fuchsia-600',
    'Drama': 'from-cyan-500 to-cyan-600',
    'Adventure': 'from-lime-500 to-lime-600',
    'Horror': 'from-stone-500 to-stone-600',
    'Comedy': 'from-yellow-500 to-yellow-600',
    'Educational': 'from-sky-500 to-sky-600'
  };

  const genreGradient = genreColors[book.genre as keyof typeof genreColors] || 'from-gray-500 to-gray-600';

  const handleBorrow = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate loading
    onBorrow(book.id);
    setIsLoading(false);
  };

  const handleReturn = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate loading
    onReturn(book.id);
    setIsLoading(false);
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    onViewDetails(book);
  };

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <div 
      onClick={handleViewDetails}
      className={`group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-500 transform cursor-pointer ${
        isHovered ? 'scale-105 shadow-2xl -translate-y-2' : 'hover:shadow-xl hover:-translate-y-1'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${genreGradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
      
      {/* Favorite Button */}
      <button
        onClick={handleFavoriteToggle}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-110"
      >
        <Heart className={`h-4 w-4 transition-colors duration-300 ${
          isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'
        }`} />
      </button>

      {/* Book Cover Simulation */}
      <div className={`h-48 bg-gradient-to-br ${genreGradient} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute bottom-4 left-4 right-16">
          <h3 className="text-white font-bold text-lg line-clamp-2 drop-shadow-lg">
            {book.title}
          </h3>
          <p className="text-white/80 text-sm drop-shadow">
            by {book.author}
          </p>
        </div>
        <BookIcon className="absolute top-4 left-4 h-8 w-8 text-white/60" />
        
        {/* Animated Particles */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 20}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: '2s'
              }}
            />
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Book Info */}
        <div className="mb-4">
          <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm mb-2">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{book.publishedYear}</span>
            <BookOpen className="h-4 w-4 ml-4 mr-2" />
            <span>{book.pages} pages</span>
          </div>
        </div>

        {/* Availability Status */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${
              isAvailable ? 'bg-green-500 animate-pulse' : 'bg-red-500'
            }`} />
            <span className={`text-sm font-medium ${
              isAvailable 
                ? 'text-green-700 dark:text-green-400'
                : 'text-red-700 dark:text-red-400'
            }`}>
              {isAvailable ? 'Available' : 'Borrowed'}
            </span>
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {book.availableCopies}/{book.totalCopies} copies
          </span>
        </div>

        {/* Genre Badge */}
        <div className="mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${genreGradient} shadow-lg`}>
            <Star className="h-3 w-3 mr-1" />
            {book.genre}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 line-clamp-3 leading-relaxed">
          {book.description}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleViewDetails}
            className="flex-1 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-300 transform hover:scale-105 font-medium shadow-md"
          >
            <Eye className="h-4 w-4 mr-2" />
            Details
          </button>
          
          {isAvailable ? (
            <button
              onClick={handleBorrow}
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Loading...
                </div>
              ) : (
                'Borrow'
              )}
            </button>
          ) : (
            <button
              onClick={handleReturn}
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Loading...
                </div>
              ) : (
                'Return'
              )}
            </button>
          )}
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/5 dark:to-gray-900/5 transition-opacity duration-500 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`} />
    </div>
  );
};

export default BookCard;