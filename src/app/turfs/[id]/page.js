'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import BookingForm from '@/components/BookingForm';
import { getData } from '@/lib/api';
import { showHour } from '@/lib/turf';

export default function TurfDetailsPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getData(`/turfs/${id}`).then((result) => setData(result));
  }, [id]);

  if (!data) return <p className="p-10 text-center">Loading...</p>;
  if (!data.turf) return <p className="p-10 text-center">{data.message}</p>;

  const turf = data.turf;
  return (
    <main className="mx-auto max-w-2xl p-4">
      <h1 className="text-3xl font-bold">{turf.name}</h1>
      <p className="mt-2">{turf.address}, {turf.city}</p>
      <p>Open from {showHour(turf.open_hour)} to {showHour(turf.close_hour)}</p>
      <p className="mt-2 text-xl font-bold">{turf.price} taka / hour</p>
      <BookingForm turf={turf} />
    </main>
  );
}
