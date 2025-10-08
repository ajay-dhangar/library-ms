export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  isbn: string;
  pages: number;
  description: string;
  availableCopies: number;
  totalCopies: number;
  language: string;
  publisher: string;
  createdAt: string;
}

export interface BookFormData {
  title: string;
  author: string;
  genre: string;
  publishedYear: string;
  isbn: string;
  pages: string;
  description: string;
  language: string;
  publisher: string;
}

export interface FilterOptions {
  genre: string;
  availability: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export interface LibraryContextType {
  books: Book[];
  filteredBooks: Book[];
  currentPage: number;
  totalPages: number;
  searchTerm: string;
  filters: FilterOptions;
  darkMode: boolean;
  addBook: (book: BookFormData) => void;
  borrowBook: (bookId: string) => void;
  returnBook: (bookId: string) => void;
  setSearchTerm: (term: string) => void;
  setFilters: (filters: FilterOptions) => void;
  setCurrentPage: (page: number) => void;
  toggleDarkMode: () => void;
}