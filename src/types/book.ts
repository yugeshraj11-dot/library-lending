export type BookStatus = 'available' | 'borrowed';

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  year: number;
  status: BookStatus;
  dueDate: string | null;
}

// What the form edits (no id; status and dueDate are controlled by borrow/return)
export type BookInput = Pick<Book, 'title' | 'author' | 'isbn' | 'genre'> & { year: string };