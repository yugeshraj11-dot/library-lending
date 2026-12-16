import { Link } from 'react-router-dom';
import type { Book } from '../types/book';
import StatusBadge from './StatusBadge';
import Button from './Button';

interface Props {
  book: Book;
  onBorrow: (book: Book) => void;
  onReturn: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export default function BookCard({ book, onBorrow, onReturn, onDelete }: Props) {
  return (
    <article className="card">
      <h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2>
      <p>by {book.author} ({book.year})</p>
      <StatusBadge status={book.status} dueDate={book.dueDate} />
      <div className="actions">
        {book.status === 'available'
          ? <Button onClick={() => onBorrow(book)}>Borrow</Button>
          : <Button variant="secondary" onClick={() => onReturn(book)}>Return</Button>}
        <Link to={`/books/${book.id}/edit`}>Edit</Link>
        <Button variant="danger" onClick={() => onDelete(book)} aria-label={`Delete ${book.title}`}>Delete</Button>
      </div>
    </article>
  );
}