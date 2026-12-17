import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <h1>Welcome to the Library</h1>
      <p>Browse books, borrow them and return them. Log in to get started.</p>
      <Link to="/books">View books</Link>
    </section>
  );
}