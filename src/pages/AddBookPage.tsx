import React, { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { BookFormData } from '../types';
import { GENRES, LANGUAGES } from '../utils/constants';
import { ArrowLeft, Book, Save } from 'lucide-react';

interface AddBookPageProps {
  onNavigate: (page: string) => void;
}

const AddBookPage: React.FC<AddBookPageProps> = ({ onNavigate }) => {
  const { addBook } = useLibrary();
  
  const [formData, setFormData] = useState<BookFormData>({
    title: '',
    author: '',
    genre: '',
    publishedYear: '',
    isbn: '',
    pages: '',
    description: '',
    language: 'English',
    publisher: ''
  });

  const [errors, setErrors] = useState<Partial<BookFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<BookFormData> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }

    if (!formData.genre) {
      newErrors.genre = 'Genre is required';
    }

    if (!formData.publishedYear) {
      newErrors.publishedYear = 'Published year is required';
    } else {
      const year = parseInt(formData.publishedYear);
      const currentYear = new Date().getFullYear();
      if (isNaN(year) || year < 1000 || year > currentYear) {
        newErrors.publishedYear = `Year must be between 1000 and ${currentYear}`;
      }
    }

    if (!formData.isbn.trim()) {
      newErrors.isbn = 'ISBN is required';
    }

    if (!formData.pages) {
      newErrors.pages = 'Number of pages is required';
    } else {
      const pages = parseInt(formData.pages);
      if (isNaN(pages) || pages < 1 || pages > 10000) {
        newErrors.pages = 'Pages must be between 1 and 10000';
      }
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.publisher.trim()) {
      newErrors.publisher = 'Publisher is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      addBook(formData);
      
      // Reset form
      setFormData({
        title: '',
        author: '',
        genre: '',
        publishedYear: '',
        isbn: '',
        pages: '',
        description: '',
        language: 'English',
        publisher: ''
      });
      
      // Navigate to books page after a short delay
      setTimeout(() => {
        onNavigate('books');
      }, 1000);
      
    } catch (error) {
      console.error('Error adding book:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof BookFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const inputClassName = (field: keyof BookFormData) => `
    w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
    ${errors[field] 
      ? 'border-red-500 dark:border-red-400' 
      : 'border-gray-300 dark:border-gray-600'
    }
  `;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center mb-8">
            <button
              onClick={() => onNavigate('books')}
              className="mr-4 p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div className="flex items-center space-x-3">
              <Book className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Add New Book
              </h1>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title and Author */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    className={inputClassName('title')}
                    placeholder="Enter book title"
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Author *
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => handleChange('author', e.target.value)}
                    className={inputClassName('author')}
                    placeholder="Enter author name"
                  />
                  {errors.author && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.author}</p>
                  )}
                </div>
              </div>

              {/* Genre and Language */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Genre *
                  </label>
                  <select
                    value={formData.genre}
                    onChange={(e) => handleChange('genre', e.target.value)}
                    className={inputClassName('genre')}
                  >
                    <option value="">Select a genre</option>
                    {GENRES.map((genre) => (
                      <option key={genre} value={genre}>
                        {genre}
                      </option>
                    ))}
                  </select>
                  {errors.genre && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.genre}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Language
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => handleChange('language', e.target.value)}
                    className={inputClassName('language')}
                  >
                    {LANGUAGES.map((language) => (
                      <option key={language} value={language}>
                        {language}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Year and Pages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Published Year *
                  </label>
                  <input
                    type="number"
                    value={formData.publishedYear}
                    onChange={(e) => handleChange('publishedYear', e.target.value)}
                    className={inputClassName('publishedYear')}
                    placeholder="e.g., 2023"
                    min="1000"
                    max={new Date().getFullYear()}
                  />
                  {errors.publishedYear && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.publishedYear}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Pages *
                  </label>
                  <input
                    type="number"
                    value={formData.pages}
                    onChange={(e) => handleChange('pages', e.target.value)}
                    className={inputClassName('pages')}
                    placeholder="e.g., 300"
                    min="1"
                    max="10000"
                  />
                  {errors.pages && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.pages}</p>
                  )}
                </div>
              </div>

              {/* ISBN and Publisher */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    ISBN *
                  </label>
                  <input
                    type="text"
                    value={formData.isbn}
                    onChange={(e) => handleChange('isbn', e.target.value)}
                    className={inputClassName('isbn')}
                    placeholder="e.g., 978-0-123456-78-9"
                  />
                  {errors.isbn && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.isbn}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Publisher *
                  </label>
                  <input
                    type="text"
                    value={formData.publisher}
                    onChange={(e) => handleChange('publisher', e.target.value)}
                    className={inputClassName('publisher')}
                    placeholder="Enter publisher name"
                  />
                  {errors.publisher && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.publisher}</p>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={4}
                  className={inputClassName('description')}
                  placeholder="Enter a brief description of the book"
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('books')}
                  className="flex-1 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-medium flex items-center justify-center space-x-2"
                >
                  <Save className="h-5 w-5" />
                  <span>{isSubmitting ? 'Adding...' : 'Add Book'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBookPage;