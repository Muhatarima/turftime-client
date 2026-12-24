'use client';
import { useEffect, useState } from 'react';
import { getData, sendChange, sendData } from '@/lib/api';
import { showHour } from '@/lib/turf';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState(null);

  useEffect(() => {
    getData('/bookings/mine').then((data) => setBookings(data.bookings));
  }, []);

  async function changeBooking(path, method, body) {
    await sendChange(path, method, body);
    const data = await getData('/bookings/mine');
    setBookings(data.bookings);
  }

  function handleNote(booking) {
    const note = prompt('Note for the owner', booking.note || '');
    // note is null when the player presses Cancel
    if (note !== null) {
      changeBooking(`/bookings/${booking.id}/note`, 'PATCH', { note });
    }
  }

  async function handlePay(id) {
    const res = await sendData(`/payments/start/${id}`, 'POST');
    const data = await res.json();

    if (res.ok) {
      // Go to the SSLCommerz payment page
      window.location.href = data.url;
    } else {
      alert(data.message);
    }
  }

  if (!bookings) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="mb-4 text-3xl">My bookings</h1>
      <p className="mb-4">Pay within 15 minutes to keep your booking.</p>
      {bookings.length === 0 && <p>You have no bookings yet.</p>}
      {bookings.map((booking) => (
        <div key={booking.id} className="mb-3 border p-3">
          <p className="font-bold">{booking.turf_name}</p>
          <p>{booking.date}, {showHour(booking.hour)} to {showHour(booking.hour + 1)}</p>
          <p>{booking.price} taka</p>
          {booking.note && <p>Note: {booking.note}</p>}
          <p>Status: {booking.status}</p>
          {booking.payment_status && <p>Payment: {booking.payment_status}</p>}
          <div className="mt-2 flex gap-2">
            {booking.status !== 'cancelled' && (
              <button onClick={() => handleNote(booking)} className="border px-3 py-1">Edit note</button>
            )}
            {booking.status === 'pending' && (
              <button onClick={() => handlePay(booking.id)} className="bg-white px-3 py-1 font-bold text-black">Pay now</button>
            )}
            {booking.status === 'pending' && (
              <button onClick={() => changeBooking(`/bookings/${booking.id}/cancel`, 'PATCH')} className="border px-3 py-1 text-red-400">Cancel</button>
            )}
            {booking.status === 'cancelled' && (
              <button onClick={() => changeBooking(`/bookings/${booking.id}`, 'DELETE')} className="border px-3 py-1 text-red-400">Delete</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
