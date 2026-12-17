import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBook } from '../services/bookService';
import StatusBadge from '../components/StatusBadge';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import type { Book } from '../types/book';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState<Book | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getBook(Number(id))
      .then(setBook)
      .catch((e: Error) => setError(e.message));
  }, [id]);

  if (error) return <ErrorMessage message={error} />;
  if (!book) return <Spinner />;

  return (
    <article>
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>ISBN: {book.isbn} | Genre: {book.genre} | Year: {book.year}</p>
      <StatusBadge status={book.status} dueDate={book.dueDate} />
      <p><Link to="/books">Back to books</Link></p>
    </article>
  );
}