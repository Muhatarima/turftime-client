'use client';
import { useEffect, useState } from 'react';
import { getData } from '@/lib/api';

export default function DashboardPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getData('/auth/me').then((data) => setUser(data.user));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
      <p className="mt-2">Your role: {user.role}</p>
    </div>
  );
}
