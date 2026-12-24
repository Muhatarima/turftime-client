'use client';
import { useState } from 'react';
import GoogleButton from '@/components/GoogleButton';

export default function LoginPage() {
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const user = {
      email: form.email.value,
      password: form.password.value,
    };

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    const data = await res.json();

    if (res.ok) {
      // Reload the site so the navbar shows the user's name
      window.location.href = '/';
    } else {
      setError(data.message);
    }
  }

  return (
    <main>
      <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-sm flex-col gap-4 p-4">
        <h1 className="text-2xl font-bold">Login</h1>
        <input name="email" type="email" placeholder="Email" required className="rounded border p-2" />
        <input name="password" type="password" placeholder="Password" required className="rounded border p-2" />
        {error && <p className="text-red-600">{error}</p>}
        <button className="rounded bg-green-700 p-2 text-white">Login</button>
      </form>
      <GoogleButton />
    </main>
  );
}
