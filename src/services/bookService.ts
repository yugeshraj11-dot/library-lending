import type { Book, BookInput } from '../types/book';

const DATA_URL = `${import.meta.env.BASE_URL}data/books.json`; // defined ONCE
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

let books: Book[] | null = null; // in-memory "server"

async function load(): Promise<Book[]> {
  if (!books) {
    const res = await fetch(DATA_URL);
    if (!res.ok) throw new Error(`Could not load books (status ${res.status})`);
    books = (await res.json()) as Book[];
  }
  return books;
}

export async function getBooks(): Promise<Book[]> {
  await delay();
  return [...(await load())];
}

export async function getBook(id: number): Promise<Book> {
  await delay();
  const found = (await load()).find((b) => b.id === id);
  if (!found) throw new Error('Book not found');
  return found;
}

export async function createBook(input: BookInput): Promise<Book> {
  await delay();
  const list = await load();
  const book: Book = {
    ...input,
    year: Number(input.year),
    id: Math.max(0, ...list.map((b) => b.id)) + 1,
    status: 'available',
    dueDate: null,
  };
  books = [...list, book];
  return book;
}

export async function updateBook(id: number, input: BookInput): Promise<Book> {
  await delay();
  const list = await load();
  const existing = list.find((b) => b.id === id);
  if (!existing) throw new Error('Book not found');
  const updated: Book = { ...existing, ...input, year: Number(input.year) };
  books = list.map((b) => (b.id === id ? updated : b));
  return updated;
}

export async function deleteBook(id: number): Promise<void> {
  await delay();
  const list = await load();
  const target = list.find((b) => b.id === id);
  if (!target) throw new Error('Book not found');
  if (target.status === 'borrowed') throw new Error('Cannot delete a book that is currently borrowed');
  books = list.filter((b) => b.id !== id);
}

// ----- Lending (this is what makes your project special) -----
export async function borrowBook(id: number, dueDate: string): Promise<Book> {
  await delay();
  const list = await load();
  const book = list.find((b) => b.id === id);
  if (!book) throw new Error('Book not found');
  if (book.status === 'borrowed') throw new Error('This book is already borrowed');
  const updated: Book = { ...book, status: 'borrowed', dueDate };
  books = list.map((b) => (b.id === id ? updated : b));
  return updated;
}

export async function returnBook(id: number): Promise<Book> {
  await delay();
  const list = await load();
  const book = list.find((b) => b.id === id);
  if (!book) throw new Error('Book not found');
  const updated: Book = { ...book, status: 'available', dueDate: null };
  books = list.map((b) => (b.id === id ? updated : b));
  return updated;
}