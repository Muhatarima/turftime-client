import Link from 'next/link';
import { showHour } from '@/lib/turf';

export default function TurfCard({ turf }) {
  return (
    <Link href={`/turfs/${turf.id}`} className="border bg-white/5 p-5 hover:bg-white/10">
      <h2 className="text-2xl">{turf.name}</h2>
      <p className="mt-2 text-gray-400">{turf.address}, {turf.city}</p>
      <p className="text-gray-400">{showHour(turf.open_hour)} to {showHour(turf.close_hour)}</p>
      <p className="mt-6 border-t pt-4 font-bold">{turf.price} taka / hour</p>
    </Link>
  );
}
