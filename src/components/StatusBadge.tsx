import type { BookStatus } from '../types/book';

interface Props { status: BookStatus; dueDate: string | null }

export default function StatusBadge({ status, dueDate }: Props) {
  const text = status === 'available' ? 'Available' : `Borrowed (due ${dueDate})`;
  // Text AND colour, so meaning does not depend on colour alone (accessibility)
  return <span className={`badge badge-${status}`}>{text}</span>;
}