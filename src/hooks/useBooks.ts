import { useCallback, useEffect, useState } from 'react';
import type { Book } from '../types/book';
import { getBooks, deleteBook, borrowBook, returnBook } from '../services/bookService';

const msg = (e: unknown, fallback: string) => (e instanceof Error ? e.message : fallback);

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);       // load error
  const [actionError, setActionError] = useState<string | null>(null); // delete/borrow/return error

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setBooks(await getBooks());
    } catch (e) {
      setError(msg(e, 'Something went wrong'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const replace = (updated: Book) =>
    setBooks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));

  const remove = async (id: number) => {
    setActionError(null);
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((b) => b.id !== id));
    } catch (e) { setActionError(msg(e, 'Delete failed')); }
  };

  const borrow = async (id: number, dueDate: string) => {
    setActionError(null);
    try { replace(await borrowBook(id, dueDate)); }
    catch (e) { setActionError(msg(e, 'Borrow failed')); }
  };

  const giveBack = async (id: number) => {
    setActionError(null);
    try { replace(await returnBook(id)); }
    catch (e) { setActionError(msg(e, 'Return failed')); }
  };

  return { books, loading, error, actionError, refresh, remove, borrow, giveBack };
}