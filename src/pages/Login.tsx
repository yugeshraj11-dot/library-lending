import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import TextField from '../components/TextField';
import Button from '../components/Button';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/books';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ username: false, password: false });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const usernameError = !username.trim() ? 'Username is required.' : undefined;
  const passwordError = !password
    ? 'Password is required.'
    : password.length < 6 ? 'Password must be at least 6 characters.' : undefined;
  const valid = !usernameError && !passwordError;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    setBusy(true);
    setError(null);
    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Login</h1>
      <p>Demo login: username <code>student</code>, password <code>demo1234</code></p>
      <TextField label="Username" value={username}
        onChange={(v) => { setUsername(v); setTouched((t) => ({ ...t, username: true })); }}
        error={touched.username ? usernameError : undefined} />
      <TextField label="Password" type="password" value={password}
        onChange={(v) => { setPassword(v); setTouched((t) => ({ ...t, password: true })); }}
        error={touched.password ? passwordError : undefined} />
      {error && <p role="alert" className="error">{error}</p>}
      <Button type="submit" disabled={!valid || busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
    </form>
  );
}