'use client';
import { useEffect, useState } from 'react';
import { getData } from '@/lib/api';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({});

  useEffect(() => {
    getData('/auth/me').then((data) => setUser(data.user));
    getData('/stats').then((data) => setStats(data.stats));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
      <p className="mt-2">Your role: {user.role}</p>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {Object.keys(stats).map((title) => (
          <div key={title} className="rounded border p-4">
            <p className="text-2xl font-bold">{stats[title]}</p>
            <p>{title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
