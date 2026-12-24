'use client';
import { useEffect, useState } from 'react';
import { getData, sendChange } from '@/lib/api';
import { showHour } from '@/lib/turf';

export default function OwnerBookingsPage() {
  const [bookings, setBookings] = useState(null);

  useEffect(() => {
    getData('/bookings/owner').then((data) => setBookings(data.bookings));
  }, []);

  async function changeStatus(id, status) {
    await sendChange(`/bookings/${id}/status`, 'PATCH', { status });
    const data = await getData('/bookings/owner');
    setBookings(data.bookings);
  }

  if (!bookings) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Bookings on my turfs</h1>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      {bookings.map((booking) => (
        <div key={booking.id} className="mb-3 rounded border p-3">
          <p className="font-bold">{booking.turf_name}</p>
          <p>{booking.date}, {showHour(booking.hour)} to {showHour(booking.hour + 1)}</p>
          <p>Player: {booking.player_name}, {booking.price} taka</p>
          {booking.note && <p>Note: {booking.note}</p>}
          <p>Status: {booking.status}</p>
          {booking.status === 'paid' && (
            <div className="mt-2 flex gap-2">
              <button onClick={() => changeStatus(booking.id, 'approved')} className="rounded bg-green-700 px-3 py-1 text-white">Approve</button>
              <button onClick={() => changeStatus(booking.id, 'cancelled')} className="rounded border px-3 py-1 text-red-600">Decline</button>
            </div>
          )}
          {booking.status === 'approved' && (
            <button onClick={() => changeStatus(booking.id, 'completed')} className="mt-2 rounded border px-3 py-1">Completed</button>
          )}
        </div>
      ))}
    </div>
  );
}
