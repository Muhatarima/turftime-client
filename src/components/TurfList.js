'use client';
import { useEffect, useState } from 'react';
import TurfCard from '@/components/TurfCard';
import { getData } from '@/lib/api';
import { cities } from '@/lib/turf';

export default function TurfList({ firstSearch, firstCity }) {
  const [search, setSearch] = useState(firstSearch);
  const [city, setCity] = useState(firstCity);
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
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-4xl">Find a turf</h1>

      <form onSubmit={handleSearch} className="mb-8 flex flex-wrap gap-3">
        <input name="search" defaultValue={search} placeholder="Turf name" className="border p-2" />
        <select name="city" defaultValue={city} className="border p-2">
          <option value="">All cities</option>
          {cities.map((name) => <option key={name}>{name}</option>)}
        </select>
        <select name="sort" className="border p-2">
          <option value="">Newest</option>
          <option value="low">Lowest price</option>
          <option value="high">Highest price</option>
        </select>
        <button className="bg-white px-4 py-2 font-bold text-black">Search</button>
      </form>

      {data.turfs.length === 0 && <p>No turf found. Try another search.</p>}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {data.turfs.map((turf) => <TurfCard key={turf.id} turf={turf} />)}
      </div>

      {data.totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button disabled={page === 1} onClick={() => setPage(page - 1)} className="border px-3 py-1 disabled:opacity-40">Previous</button>
          <span>Page {page} of {data.totalPages}</span>
          <button disabled={page === data.totalPages} onClick={() => setPage(page + 1)} className="border px-3 py-1 disabled:opacity-40">Next</button>
        </div>
      )}
    </main>
  );
}
