import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-10 text-center">
      <h1 className="text-4xl font-bold">Book a turf by the hour</h1>
      <p className="mt-4">Find a turf, pick a time and play.</p>
      <Link href="/turfs" className="mt-6 inline-block rounded bg-green-700 px-6 py-3 text-white">Find a turf</Link>
    </main>
  );
}
