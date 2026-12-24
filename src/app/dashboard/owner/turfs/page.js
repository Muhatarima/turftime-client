'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getData, sendChange } from '@/lib/api';

export default function MyTurfsPage() {
  const [turfs, setTurfs] = useState(null);

  useEffect(() => {
    getData('/turfs/mine').then((data) => setTurfs(data.turfs));
  }, []);

  async function handleDelete(id) {
    if (!confirm('Delete this turf?')) return;

    await sendChange(`/turfs/${id}`, 'DELETE');
    const data = await getData('/turfs/mine');
    setTurfs(data.turfs);
  }

  if (!turfs) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">My turfs</h1>
      <Link href="/dashboard/owner/turfs/new" className="mb-4 inline-block rounded bg-green-700 px-4 py-2 text-white">Add a turf</Link>
      {turfs.length === 0 && <p>You have no turfs yet.</p>}
      {turfs.map((turf) => (
        <div key={turf.id} className="mb-3 flex flex-wrap items-center gap-3 rounded border p-3">
          <p className="flex-1">{turf.name}, {turf.city}<br />{turf.price} taka / hour</p>
          <Link href={`/dashboard/owner/turfs/${turf.id}`} className="rounded border p-2">Edit</Link>
          <button onClick={() => handleDelete(turf.id)} className="rounded border p-2 text-red-600">Delete</button>
        </div>
      ))}
    </div>
  );
}
