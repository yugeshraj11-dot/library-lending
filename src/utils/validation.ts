import type { BookInput } from '../types/book';

export type BookErrors = Partial<Record<keyof BookInput, string>>;

export function validateBook(v: BookInput): BookErrors {
  const errors: BookErrors = {};
  const title = v.title.trim();
  const author = v.author.trim();
  const isbn = v.isbn.replace(/[-\s]/g, '');
  const year = Number(v.year);
  const thisYear = new Date().getFullYear();

  if (!title) errors.title = 'Title is required.';
  else if (title.length < 2) errors.title = 'Title must be at least 2 characters.';
  else if (title.length > 100) errors.title = 'Title must be 100 characters or fewer.';

  if (!author) errors.author = 'Author is required.';
  else if (!/^[\p{L}\s.'-]+$/u.test(author)) errors.author = 'Author can only contain letters, spaces, . \' and -';

  if (!/^\d{10}$|^\d{13}$/.test(isbn)) errors.isbn = 'ISBN must be 10 or 13 digits.';

  if (!v.year) errors.year = 'Year is required.';
  else if (!Number.isInteger(year) || year < 1000 || year > thisYear)
    errors.year = `Year must be between 1000 and ${thisYear}.`;

  if (!v.genre.trim()) errors.genre = 'Genre is required.';

  return errors;
}

export function validateDueDate(date: string): string | undefined {
  const today = new Date().toISOString().slice(0, 10);
  if (!date) return 'Return date is required.';
  if (date < today) return 'Return date cannot be in the past.';
  return undefined;
}