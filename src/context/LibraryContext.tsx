import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Book, BookFormData, FilterOptions, LibraryContextType } from '../types';
import { loadBooksFromStorage, saveBooksToStorage, loadDarkModeFromStorage, saveDarkModeToStorage } from '../utils/localStorage';
import { BOOKS_PER_PAGE } from '../utils/constants';
import toast from 'react-hot-toast';

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
};

interface LibraryProviderProps {
  children: React.ReactNode;
}

export const LibraryProvider: React.FC<LibraryProviderProps> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    genre: '',
    availability: '',
    sortBy: 'title',
    sortOrder: 'asc'
  });

  useEffect(() => {
    const loadedBooks = loadBooksFromStorage();
    setBooks(loadedBooks);
    
    const loadedDarkMode = loadDarkModeFromStorage();
    setDarkMode(loadedDarkMode);
    
    // Apply dark mode class immediately
    document.documentElement.classList.toggle('dark', loadedDarkMode);
  }, []);

  useEffect(() => {
    saveBooksToStorage(books);
  }, [books]);

  const filteredBooks = useMemo(() => {
    let filtered = books.filter(book => {
      const matchesSearch = 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesGenre = !filters.genre || book.genre === filters.genre;
      
      const matchesAvailability = 
        !filters.availability ||
        (filters.availability === 'available' && book.availableCopies > 0) ||
        (filters.availability === 'borrowed' && book.availableCopies === 0);

      return matchesSearch && matchesGenre && matchesAvailability;
    });

    // Sort books
    filtered.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (filters.sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'author':
          aValue = a.author.toLowerCase();
          bValue = b.author.toLowerCase();
          break;
        case 'year':
          aValue = a.publishedYear;
          bValue = b.publishedYear;
          break;
        case 'genre':
          aValue = a.genre.toLowerCase();
          bValue = b.genre.toLowerCase();
          break;
        default:
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
      }

      if (aValue < bValue) return filters.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return filters.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [books, searchTerm, filters]);

  const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);

  const addBook = (bookData: BookFormData) => {
    const newBook: Book = {
      id: Date.now().toString(),
      title: bookData.title,
      author: bookData.author,
      genre: bookData.genre,
      publishedYear: parseInt(bookData.publishedYear),
      isbn: bookData.isbn,
      pages: parseInt(bookData.pages),
      description: bookData.description,
      language: bookData.language,
      publisher: bookData.publisher,
      availableCopies: 1,
      totalCopies: 1,
      createdAt: new Date().toISOString()
    };

    setBooks(prev => [...prev, newBook]);
    toast.success('Book added successfully!');
  };

  const borrowBook = (bookId: string) => {
    setBooks(prev => prev.map(book => {
      if (book.id === bookId && book.availableCopies > 0) {
        toast.success(`"${book.title}" borrowed successfully!`);
        return { ...book, availableCopies: book.availableCopies - 1 };
      }
      return book;
    }));
  };

  const returnBook = (bookId: string) => {
    setBooks(prev => prev.map(book => {
      if (book.id === bookId && book.availableCopies < book.totalCopies) {
        toast.success(`"${book.title}" returned successfully!`);
        return { ...book, availableCopies: book.availableCopies + 1 };
      }
      return book;
    }));
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    saveDarkModeToStorage(newDarkMode);
    
    // Toggle dark mode class
    document.documentElement.classList.toggle('dark', newDarkMode);
  };

  const value: LibraryContextType = {
    books,
    filteredBooks,
    currentPage,
    totalPages,
    searchTerm,
    filters,
    darkMode,
    addBook,
    borrowBook,
    returnBook,
    setSearchTerm,
    setFilters,
    setCurrentPage,
    toggleDarkMode
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
};