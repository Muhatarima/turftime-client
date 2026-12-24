'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getData, sendData } from '@/lib/api';

export default function Navbar() {
  const [user, setUser] = useState(null);

  // Ask the server who is logged in
  useEffect(() => {
    getData('/auth/me').then((data) => setUser(data.user));
  }, []);

  async function handleLogout() {
    await sendData('/auth/logout', 'POST');
    window.location.href = '/';
  }

  return (
    <nav className="flex flex-wrap items-center justify-between gap-2 bg-green-800 p-4 text-white">
      <Link href="/" className="text-xl font-bold">TurfTime</Link>
      {user ? (
        <div className="flex gap-4">
          <Link href="/turfs">Turfs</Link>
          <span>{user.name}</span>
          <Link href="/dashboard">Dashboard</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div className="flex gap-4">
          <Link href="/turfs">Turfs</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>
      )}
    </nav>
  );
}
