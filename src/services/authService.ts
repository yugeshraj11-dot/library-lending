// DEMO ONLY: not real security. Credentials are visible in client code.
export async function loginRequest(username: string, password: string): Promise<{ token: string }> {
  await new Promise((r) => setTimeout(r, 500));
  if (username === 'student' && password === 'demo1234') {
    return { token: `fake-jwt-${Date.now()}` };
  }
  throw new Error('Invalid username or password');
}