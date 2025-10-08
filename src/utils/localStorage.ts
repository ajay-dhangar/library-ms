import { Book } from '../types';
import { SAMPLE_BOOKS } from './constants';

const STORAGE_KEY = 'library_books';
const DARK_MODE_KEY = 'library_dark_mode';

export const loadBooksFromStorage = (): Book[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Initialize with sample data
      saveBooksToStorage(SAMPLE_BOOKS);
      return SAMPLE_BOOKS;
    }
  } catch (error) {
    console.error('Error loading books from storage:', error);
    return SAMPLE_BOOKS;
  }
};

export const saveBooksToStorage = (books: Book[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  } catch (error) {
    console.error('Error saving books to storage:', error);
  }
};

export const loadDarkModeFromStorage = (): boolean => {
  try {
    const stored = localStorage.getItem(DARK_MODE_KEY);
    return stored ? JSON.parse(stored) : false;
  } catch (error) {
    console.error('Error loading dark mode from storage:', error);
    return false;
  }
};

export const saveDarkModeToStorage = (darkMode: boolean): void => {
  try {
    localStorage.setItem(DARK_MODE_KEY, JSON.stringify(darkMode));
  } catch (error) {
    console.error('Error saving dark mode to storage:', error);
  }
};