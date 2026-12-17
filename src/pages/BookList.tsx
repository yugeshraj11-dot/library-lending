import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';
import BookCard from '../components/BookCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmDialog from '../components/ConfirmDialog';
import Button from '../components/Button';
import { validateDueDate } from '../utils/validation';
import type { Book } from '../types/book';

type Pending = { kind: 'delete' | 'return'; book: Book } | null;

export default function BookList() {
  const { books, loading, error, actionError, refresh, remove, borrow, giveBack } = useBooks();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | 'available' | 'borrowed'>('all');
  const [pending, setPending] = useState<Pending>(null);       // local UI state, NOT global
  const [borrowing, setBorrowing] = useState<Book | null>(null);
  const [dueDate, setDueDate] = useState('');

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} onRetry={refresh} />;

  const q = query.toLowerCase();
  const visible = books.filter(
    (b) =>
      (status === 'all' || b.status === status) &&
      (b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
  );

  const dueError = borrowing && dueDate ? validateDueDate(dueDate) : undefined;

  return (
    <section>
      <h1>Library books</h1>
      <p>Note: changes are stored in memory and reset when you refresh the page.</p>
      {actionError && <p role="alert" className="error">{actionError}</p>}

      <Link to="/books/new">Add book</Link>

      <label htmlFor="search">Search title or author</label>
      <input id="search" value={query} onChange={(e) => setQuery(e.target.value)} />

      <label htmlFor="status">Show</label>
      <select id="status" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
        <option value="all">All</option>
        <option value="available">Available</option>
        <option value="borrowed">Borrowed</option>
      </select>

      {visible.length === 0 ? (
        <p>No books found.</p>
      ) : (
        <ul className="grid">
          {visible.map((b) => (
            <li key={b.id}>
              <BookCard
                book={b}
                onBorrow={(book) => { setBorrowing(book); setDueDate(''); }}
                onReturn={(book) => setPending({ kind: 'return', book })}
                onDelete={(book) => setPending({ kind: 'delete', book })}
              />
            </li>
          ))}
        </ul>
      )}

      {/* Borrow form (with validation) */}
      {borrowing && (
        <form
          onSubmit={(e) => { e.preventDefault(); void borrow(borrowing.id, dueDate); setBorrowing(null); }}
        >
          <h2>Borrow "{borrowing.title}"</h2>
          <label htmlFor="due">Return date</label>
          <input id="due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)}
                 aria-invalid={!!dueError} aria-describedby={dueError ? 'due-err' : undefined} />
          {dueError && <p id="due-err" role="alert" className="error">{dueError}</p>}
          <Button type="submit" disabled={!dueDate || !!validateDueDate(dueDate)}>Confirm borrow</Button>
          <Button type="button" variant="secondary" onClick={() => setBorrowing(null)}>Cancel</Button>
        </form>
      )}

      <ConfirmDialog
        open={pending !== null}
        title={pending?.kind === 'delete' ? 'Delete book?' : 'Return book?'}
        message={pending ? `${pending.kind === 'delete' ? 'Delete' : 'Return'} "${pending.book.title}"?` : ''}
        confirmLabel={pending?.kind === 'delete' ? 'Delete' : 'Return'}
        onCancel={() => setPending(null)}
        onConfirm={() => {
          if (pending) void (pending.kind === 'delete' ? remove(pending.book.id) : giveBack(pending.book.id));
          setPending(null);
        }}
      />
    </section>
  );
}