'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import TurfCard from '@/components/TurfCard';
import { getData } from '@/lib/api';
import { cities } from '@/lib/turf';

export default function Home() {
  const [turfs, setTurfs] = useState([]);

  useEffect(() => {
    getData('/turfs').then((data) => setTurfs(data.turfs.slice(0, 3)));
  }, []);

  return (
    <main>
      {/* -mt-28 pulls the photo up behind the navbar */}
      <section className="-mt-28 bg-[url(/turf.jpg)] bg-cover bg-center">
        <div className="bg-linear-to-b from-black/20 via-transparent to-[#0b120f]">
          <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center gap-10 px-4 pt-32 pb-10">
            <h1 className="text-5xl leading-tight sm:text-7xl md:text-8xl">Book a turf<br />by the hour</h1>

            <p className="max-w-xs border-l border-white bg-white/10 p-4 text-sm backdrop-blur md:self-end">
              Find a football turf near you, see which hours are free and pay online.
            </p>

            {/* Opens /turfs?search=...&city=... */}
            <form action="/turfs" className="flex max-w-2xl flex-col border bg-black/50 sm:flex-row">
              <input name="search" placeholder="Turf name" className="flex-1 p-4" />
              <select name="city" className="bg-[#0b120f] p-4">
                <option value="">All cities</option>
                {cities.map((name) => <option key={name}>{name}</option>)}
              </select>
              <button className="bg-white px-8 py-4 font-bold text-black">Search</button>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl">New turfs</h2>
          <Link href="/turfs" className="underline">See all</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {turfs.map((turf) => <TurfCard key={turf.id} turf={turf} />)}
        </div>
      </section>
    </main>
  );
}
