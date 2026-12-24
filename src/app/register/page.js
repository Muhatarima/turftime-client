'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { sendData } from '@/lib/api';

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

    const res = await sendData('/auth/register', 'POST', newUser);
    const data = await res.json();

    if (res.ok) {
      router.push('/login');
    } else {
      setError(data.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-sm flex-col gap-4 p-4">
      <h1 className="text-3xl">Create an account</h1>
      <input name="name" placeholder="Name" required className="border p-2" />
      <input name="email" type="email" placeholder="Email" required className="border p-2" />
      <input name="password" type="password" placeholder="Password (6 or more characters)" minLength={6} required className="border p-2" />
      <select name="role" className="border p-2">
        <option value="player">I want to play</option>
        <option value="owner">I own a turf</option>
      </select>
      {error && <p className="text-red-400">{error}</p>}
      <button className="bg-white p-2 font-bold text-black">Register</button>
    </form>
  );
}
