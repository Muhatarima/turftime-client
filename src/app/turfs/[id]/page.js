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
    <main>
      <div className="-mt-28 bg-[url(/turf.jpg)] bg-cover bg-bottom">
        <div className="bg-linear-to-b from-transparent to-[#0b120f] pt-48 pb-8">
          <h1 className="mx-auto max-w-4xl px-4 text-5xl md:text-6xl">{turf.name}</h1>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 pb-16">
        <p className="text-gray-300">{turf.address}, {turf.city}</p>
        <p className="text-gray-300">Open from {showHour(turf.open_hour)} to {showHour(turf.close_hour)}</p>
        <p className="mt-2 text-xl font-bold">{turf.price} taka / hour</p>
        <BookingForm turf={turf} />
      </div>
    </main>
  );
}
