'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const newUser = {
      name: form.name.value,
      email: form.email.value,
      password: form.password.value,
      role: form.role.value,
    };

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser),
    });
    const data = await res.json();

    if (res.ok) {
      router.push('/login');
    } else {
      setError(data.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-sm flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">Create an account</h1>
      <input name="name" placeholder="Name" required className="rounded border p-2" />
      <input name="email" type="email" placeholder="Email" required className="rounded border p-2" />
      <input name="password" type="password" placeholder="Password (6 or more characters)" minLength={6} required className="rounded border p-2" />
      <select name="role" className="rounded border p-2">
        <option value="player">I want to play</option>
        <option value="owner">I own a turf</option>
      </select>
      {error && <p className="text-red-600">{error}</p>}
      <button className="rounded bg-green-700 p-2 text-white">Register</button>
    </form>
  );
}
