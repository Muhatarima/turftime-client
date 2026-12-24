'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getData, sendData } from '@/lib/api';
import { showHour } from '@/lib/turf';

// Today's date in Bangladesh, written like 2026-12-24
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });

export default function BookingForm({ turf }) {
  const [date, setDate] = useState(today);
  const [hour, setHour] = useState(null);
  const [bookedHours, setBookedHours] = useState([]);
  const [error, setError] = useState('');
  const router = useRouter();

  // Load the booked hours again when the date changes
  useEffect(() => {
    getData(`/bookings/hours?turf=${turf.id}&date=${date}`).then((data) => setBookedHours(data.bookedHours));
  }, [turf.id, date]);

  // All open hours of this turf, like 6, 7, 8
  const hours = [];
  for (let i = turf.open_hour; i < turf.close_hour; i++) {
    hours.push(i);
  }

  function handleDate(e) {
    if (!e.target.value) return;
    setDate(e.target.value);
    setHour(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const booking = { turf_id: turf.id, date, hour, note: e.target.note.value };
    const res = await sendData('/bookings', 'POST', booking);

    if (res.ok) {
      router.push('/dashboard/player/bookings');
    } else if (res.status === 401) {
      router.push(`/login?next=/turfs/${turf.id}`);
    } else {
      const data = await res.json();
      setError(data.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
      <label>
        Date
        <input type="date" min={today} value={date} onChange={handleDate} className="block rounded border p-2" />
      </label>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {hours.map((h) => (
          <button
            key={h}
            type="button"
            disabled={bookedHours.includes(h)}
            onClick={() => setHour(h)}
            className={`rounded border p-2 disabled:bg-gray-200 disabled:line-through ${h === hour ? 'bg-green-700 text-white' : ''}`}
          >
            {showHour(h)}
          </button>
        ))}
      </div>

      <input name="note" placeholder="Note for the owner (optional)" className="rounded border p-2" />
      {error && <p className="text-red-600">{error}</p>}
      <button className="rounded bg-green-700 p-2 text-white">Book this hour</button>
    </form>
  );
}
