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
    <nav className="flex flex-wrap items-center justify-between gap-2 relative z-10 mx-auto min-h-28 max-w-6xl px-4 text-sm">
      <Link href="/" className="font-serif text-2xl">TurfTime</Link>
      {user ? (
        <div className="flex items-center gap-5">
          <Link href="/turfs">Turfs</Link>
          <span>{user.name}</span>
          <Link href="/dashboard">Dashboard</Link>
          <button onClick={handleLogout} className="bg-white px-4 py-2 font-bold text-black">Logout</button>
        </div>
      ) : (
        <div className="flex items-center gap-5">
          <Link href="/turfs">Turfs</Link>
          <Link href="/login">Login</Link>
          <Link href="/register" className="bg-white px-4 py-2 font-bold text-black">Register</Link>
        </div>
      )}
    </nav>
  );
}
