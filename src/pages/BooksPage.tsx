import React, { useState, useMemo } from 'react';
import { useLibrary } from '../context/LibraryContext';
import BookCard from '../components/books/BookCard';
import BookModal from '../components/books/BookModal';
import BookFilters from '../components/books/BookFilters';
import Pagination from '../components/books/Pagination';
import { Book } from '../types';
import { BOOKS_PER_PAGE } from '../utils/constants';

const BooksPage: React.FC = () => {
  const {
    filteredBooks,
    currentPage,
    setCurrentPage,
    searchTerm,
    setSearchTerm,
    filters,
    setFilters,
    borrowBook,
    returnBook
  } = useLibrary();

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const paginatedBooks = useMemo(() => {
    const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
    return filteredBooks.slice(startIndex, startIndex + BOOKS_PER_PAGE);
  }, [filteredBooks, currentPage]);

  const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);

  const handleViewDetails = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
    setIsModalOpen(false);
  };

  const handleBorrowBook = (bookId: string) => {
    borrowBook(bookId);
  };

  const handleReturnBook = (bookId: string) => {
    returnBook(bookId);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Book Collection
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Browse and manage your library collection. Found {filteredBooks.length} books.
          </p>
        </div>

        <BookFilters
          searchTerm={searchTerm}
          filters={filters}
          onSearchChange={setSearchTerm}
          onFiltersChange={setFilters}
        />

        {filteredBooks.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 text-lg mb-4">
              No books found matching your criteria
            </div>
            <p className="text-gray-500 dark:text-gray-400">
              Try adjusting your search terms or filters
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {paginatedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={handleViewDetails}
                  onBorrow={handleBorrowBook}
                  onReturn={handleReturnBook}
                />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}

        {selectedBook && (
          <BookModal
            book={selectedBook}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onBorrow={handleBorrowBook}
            onReturn={handleReturnBook}
          />
        )}
      </div>
    </div>
  );
};

export default BooksPage;