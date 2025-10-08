import React, { useEffect, useState } from 'react';
import { X, User, Calendar, BookOpen, Hash, Globe, Building, FileText, Star, Heart } from 'lucide-react';
import { Book } from '../../types';

interface BookModalProps {
  book: Book;
  isOpen: boolean;
  onClose: () => void;
  onBorrow: (bookId: string) => void;
  onReturn: (bookId: string) => void;
}

const BookModal: React.FC<BookModalProps> = ({ book, isOpen, onClose, onBorrow, onReturn }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isVisible) return null;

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

  const handleBorrow = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    onBorrow(book.id);
    setIsLoading(false);
    onClose();
  };

  const handleReturn = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    onReturn(book.id);
    setIsLoading(false);
    onClose();
  };

  return (
    <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-all duration-300 ${
      isOpen ? 'opacity-100' : 'opacity-0'
    }`}>
      <div className={`bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden transition-all duration-500 transform ${
        isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
      }`}>
        {/* Header with Book Cover */}
        <div className={`relative h-64 bg-gradient-to-br ${genreGradient} overflow-hidden`}>
          <div className="absolute inset-0 bg-black/20" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full transition-all duration-200 transform hover:scale-110"
          >
            <X className="h-6 w-6 text-white" />
          </button>

          {/* Favorite Button */}
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-6 left-6 z-10 p-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full transition-all duration-200 transform hover:scale-110"
          >
            <Heart className={`h-6 w-6 transition-colors duration-300 ${
              isFavorite ? 'text-red-400 fill-current' : 'text-white'
            }`} />
          </button>

          {/* Book Info Overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">{book.title}</h2>
            <p className="text-white/90 text-lg drop-shadow">by {book.author}</p>
            <div className="flex items-center mt-4 space-x-4">
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                isAvailable ? 'bg-green-500/80' : 'bg-red-500/80'
              } backdrop-blur-sm`}>
                <div className={`w-2 h-2 rounded-full ${
                  isAvailable ? 'bg-green-200 animate-pulse' : 'bg-red-200'
                }`} />
                <span className="text-white text-sm font-medium">
                  {isAvailable ? 'Available' : 'Borrowed'}
                </span>
              </div>
              <span className="text-white/80 text-sm">
                {book.availableCopies}/{book.totalCopies} copies
              </span>
            </div>
          </div>

          {/* Animated Background Elements */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
                style={{
                  left: `${10 + i * 12}%`,
                  top: `${20 + (i % 3) * 25}%`,
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: '3s'
                }}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-16rem)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Book Details */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Book Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: User, label: 'Author', value: book.author },
                    { icon: Calendar, label: 'Published', value: book.publishedYear },
                    { icon: BookOpen, label: 'Pages', value: book.pages },
                    { icon: Hash, label: 'ISBN', value: book.isbn },
                    { icon: Globe, label: 'Language', value: book.language },
                    { icon: Building, label: 'Publisher', value: book.publisher }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
                      <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                        <item.icon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{item.label}</p>
                        <p className="text-gray-900 dark:text-white font-semibold">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Genre</h4>
                <span className={`inline-flex items-center px-4 py-2 rounded-xl text-white bg-gradient-to-r ${genreGradient} shadow-lg font-medium`}>
                  <Star className="h-4 w-4 mr-2" />
                  {book.genre}
                </span>
              </div>
            </div>

            {/* Description and Actions */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <FileText className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Description</h4>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{book.description}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Actions</h4>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={onClose}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-300 transform hover:scale-105 font-medium shadow-lg"
                  >
                    Close
                  </button>
                  
                  {isAvailable ? (
                    <button
                      onClick={handleBorrow}
                      disabled={isLoading}
                      className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Processing...
                        </div>
                      ) : (
                        'Borrow Book'
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={handleReturn}
                      disabled={isLoading}
                      className="flex-1 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Processing...
                        </div>
                      ) : (
                        'Return Book'
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Quick Stats</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{book.pages}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Pages</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{book.publishedYear}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Published</p>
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

export default BookModal;