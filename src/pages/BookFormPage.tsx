import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TextField from '../components/TextField';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import { createBook, getBook, updateBook } from '../services/bookService';
import { validateBook } from '../utils/validation';
import type { BookInput } from '../types/book';

const empty: BookInput = { title: '', author: '', isbn: '', genre: '', year: '' };

export default function BookFormPage() {
  const { id } = useParams();
  const editId = id ? Number(id) : null;
  const navigate = useNavigate();
  const [values, setValues] = useState<BookInput>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof BookInput, boolean>>>({});
  const [loading, setLoading] = useState(editId !== null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (editId === null) return;
    getBook(editId)
      .then((b) => setValues({ title: b.title, author: b.author, isbn: b.isbn, genre: b.genre, year: String(b.year) })) // pre-populate
      .catch((e: Error) => setSubmitError(e.message))
      .finally(() => setLoading(false));
  }, [editId]);

  const errors = validateBook(values);
  const isValid = Object.keys(errors).length === 0;

  const set = (key: keyof BookInput) => (v: string) => {
    setValues((prev) => ({ ...prev, [key]: v }));
    setTouched((prev) => ({ ...prev, [key]: true })); // show error only after the user touched that field
  };
  const err = (key: keyof BookInput) => (touched[key] ? errors[key] : undefined);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    try {
      if (editId === null) await createBook(values);
      else await updateBook(editId, values);
      navigate('/books');
    } catch (e2) {
      setSubmitError(e2 instanceof Error ? e2.message : 'Save failed');
    }
  };

  if (loading) return <Spinner />;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>{editId === null ? 'Add book' : 'Edit book'}</h1>
      <TextField label="Title" value={values.title} onChange={set('title')} error={err('title')} />
      <TextField label="Author" value={values.author} onChange={set('author')} error={err('author')} />
      <TextField label="ISBN" value={values.isbn} onChange={set('isbn')} error={err('isbn')} />
      <TextField label="Genre" value={values.genre} onChange={set('genre')} error={err('genre')} />
      <TextField label="Year" type="number" value={values.year} onChange={set('year')} error={err('year')} />
      {submitError && <p role="alert" className="error">{submitError}</p>}
      <Button type="submit" disabled={!isValid}>Save</Button>
    </form>
  );
}