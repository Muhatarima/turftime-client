'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getData } from '@/lib/api';
import { cities, showHour } from '@/lib/turf';

export default function TurfsPage() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);

  // Runs again when the search, city, sort or page changes
  useEffect(() => {
    const query = new URLSearchParams({ search, city, sort, page });
    getData(`/turfs?${query}`).then((result) => setData(result));
  }, [search, city, sort, page]);

  function handleSearch(e) {
    e.preventDefault();
    const form = e.target;
    setSearch(form.search.value);
    setCity(form.city.value);
    setSort(form.sort.value);
    setPage(1);
  }

  if (!data) return <p className="p-10 text-center">Loading...</p>;

  return (
    <main className="mx-auto max-w-5xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Find a turf</h1>

      <form onSubmit={handleSearch} className="mb-6 flex flex-wrap gap-3">
        <input name="search" placeholder="Turf name" className="rounded border p-2" />
        <select name="city" className="rounded border p-2">
          <option value="">All cities</option>
          {cities.map((name) => <option key={name}>{name}</option>)}
        </select>
        <select name="sort" className="rounded border p-2">
          <option value="">Newest</option>
          <option value="low">Lowest price</option>
          <option value="high">Highest price</option>
        </select>
        <button className="rounded bg-green-700 px-4 py-2 text-white">Search</button>
      </form>

      {data.turfs.length === 0 && <p>No turf found. Try another search.</p>}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {data.turfs.map((turf) => (
          <Link key={turf.id} href={`/turfs/${turf.id}`} className="rounded border p-4">
            <h2 className="text-lg font-bold">{turf.name}</h2>
            <p>{turf.address}, {turf.city}</p>
            <p>{showHour(turf.open_hour)} to {showHour(turf.close_hour)}</p>
            <p className="mt-2 font-bold">{turf.price} taka / hour</p>
          </Link>
        ))}
      </div>

      {data.totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button disabled={page === 1} onClick={() => setPage(page - 1)} className="rounded border px-3 py-1 disabled:opacity-40">Previous</button>
          <span>Page {page} of {data.totalPages}</span>
          <button disabled={page === data.totalPages} onClick={() => setPage(page + 1)} className="rounded border px-3 py-1 disabled:opacity-40">Next</button>
        </div>
      )}
    </main>
  );
}
